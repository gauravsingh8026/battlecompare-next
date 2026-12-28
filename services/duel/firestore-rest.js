// Firestore REST transactions for Cloudflare Workers. The Admin SDK pulls in
// gRPC and protobufjs, and protobufjs calls `new Function()` while loading.
// Workers reject that, so `/api/duel` cannot use firebase-admin there.

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const DATASTORE_SCOPE = "https://www.googleapis.com/auth/datastore";

let cachedToken = null;

function documentsRoot(projectId) {
  return `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents`;
}

function documentName(projectId, id) {
  return `projects/${projectId}/databases/(default)/documents/privateDuels/${id}`;
}

export function encodeValue(value) {
  if (value === null) return { nullValue: null };
  if (value instanceof Date) return { timestampValue: value.toISOString() };
  if (typeof value === "string") return { stringValue: value };
  if (typeof value === "boolean") return { booleanValue: value };
  if (typeof value === "number") {
    if (!Number.isFinite(value)) throw new Error("Duel state cannot store a non-finite number");
    return Number.isInteger(value) ? { integerValue: String(value) } : { doubleValue: value };
  }
  if (Array.isArray(value)) return { arrayValue: { values: value.map(encodeValue) } };
  if (typeof value === "object") return { mapValue: { fields: encodeFields(value) } };
  throw new Error(`Duel state cannot store ${typeof value}`);
}

export function encodeFields(data) {
  const fields = {};
  for (const [key, value] of Object.entries(data)) {
    if (value !== undefined) fields[key] = encodeValue(value);
  }
  return fields;
}

export function decodeValue(value) {
  if (!value || typeof value !== "object") return undefined;
  if ("nullValue" in value) return null;
  if ("stringValue" in value) return value.stringValue;
  if ("booleanValue" in value) return value.booleanValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("doubleValue" in value) return value.doubleValue;
  if ("timestampValue" in value) return new Date(value.timestampValue);
  if ("arrayValue" in value) return (value.arrayValue.values || []).map(decodeValue);
  if ("mapValue" in value) return decodeFields(value.mapValue.fields || {});
  return undefined;
}

export function decodeFields(fields) {
  const data = {};
  for (const [key, value] of Object.entries(fields || {})) data[key] = decodeValue(value);
  return data;
}

function base64Url(bytes) {
  let binary = "";
  const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  for (const byte of view) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function pemToPkcs8(pem) {
  const body = pem.replace(/-----BEGIN [^-]+-----/, "").replace(/-----END [^-]+-----/, "").replace(/\s+/g, "");
  const binary = atob(body);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

async function accessToken(account) {
  const now = Math.floor(Date.now() / 1000);
  if (cachedToken && cachedToken.email === account.client_email && cachedToken.expiresAt > now + 60) {
    return cachedToken.token;
  }

  const header = base64Url(new TextEncoder().encode(JSON.stringify({ alg: "RS256", typ: "JWT" })));
  const claim = base64Url(new TextEncoder().encode(JSON.stringify({
    iss: account.client_email,
    scope: DATASTORE_SCOPE,
    aud: TOKEN_URL,
    iat: now,
    exp: now + 3600,
  })));
  const unsigned = `${header}.${claim}`;
  const key = await crypto.subtle.importKey(
    "pkcs8",
    pemToPkcs8(account.private_key),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(unsigned));
  const assertion = `${unsigned}.${base64Url(signature)}`;
  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || !payload.access_token) {
    throw new Error("Could not authorize Firestore access");
  }
  cachedToken = {
    email: account.client_email,
    token: payload.access_token,
    expiresAt: now + Number(payload.expires_in || 3600),
  };
  return cachedToken.token;
}

async function firestoreFetch(token, url, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      authorization: `Bearer ${token}`,
      "content-type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.error?.message || "Firestore request failed");
    error.status = response.status;
    error.code = payload.error?.status;
    throw error;
  }
  return payload;
}

function isConflict(error) {
  return error.status === 409 || error.code === "ABORTED" || error.code === "ALREADY_EXISTS";
}

async function runOnce(account, token, work) {
  const root = documentsRoot(account.project_id);
  const begun = await firestoreFetch(token, `${root}:beginTransaction`, { options: { readWrite: {} } });
  const transaction = begun.transaction;
  const writes = new Map();

  try {
    const value = await work({
      async get(id) {
        const url = `${root}/privateDuels/${encodeURIComponent(id)}?transaction=${encodeURIComponent(transaction)}`;
        const response = await fetch(url, { headers: { authorization: `Bearer ${token}` } });
        if (response.status === 404) return undefined;
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) {
          const error = new Error(payload.error?.message || "Firestore read failed");
          error.status = response.status;
          error.code = payload.error?.status;
          throw error;
        }
        return payload.fields ? decodeFields(payload.fields) : undefined;
      },
      set(id, data) {
        writes.set(id, data);
      },
    });

    await firestoreFetch(token, `${root}:commit`, {
      transaction,
      writes: [...writes].map(([id, data]) => ({
        update: {
          name: documentName(account.project_id, id),
          fields: encodeFields(data),
        },
      })),
    });
    return value;
  } catch (error) {
    await firestoreFetch(token, `${root}:rollback`, { transaction }).catch(() => {});
    throw error;
  }
}

export async function restTransaction(account, work) {
  const token = await accessToken(account);
  let lastError;
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      return await runOnce(account, token, work);
    } catch (error) {
      lastError = error;
      if (!isConflict(error)) throw error;
    }
  }
  throw lastError;
}
