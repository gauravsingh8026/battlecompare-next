import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

// Local development uses a single process. Serialize transactions and commit
// only after every read and game rule has succeeded.
function localTransaction(work) {
  const store = globalThis.battleCompareDuels ??= { docs: new Map(), tail: Promise.resolve() };
  const result = store.tail.then(async () => {
    const writes = new Map();
    for (const [id, doc] of store.docs) {
      if (doc.expiresAt <= Date.now()) store.docs.delete(id);
    }
    const value = await work({
      get: async (id) => structuredClone(store.docs.get(id)),
      set: (id, data) => writes.set(id, structuredClone(data)),
    });
    for (const [id, doc] of writes) store.docs.set(id, doc);
    return value;
  });
  store.tail = result.catch(() => {});
  return result;
}

export function transaction(work) {
  if (process.env.NODE_ENV === "test") return localTransaction(work);
  const config = process.env.FIREBASE_ADMIN_SERVICE_ACCOUNT;
  if (!config && !process.env.FIRESTORE_EMULATOR_HOST) {
    if (process.env.NODE_ENV !== "production") return localTransaction(work);
    throw new Error("Shared matchmaking is not configured");
  }

  const app = getApps().find((item) => item.name === "duels") || initializeApp(
    config ? { credential: cert(JSON.parse(config)) } : { projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID },
    "duels"
  );
  const db = getFirestore(app);
  const docs = db.collection("privateDuels");
  return db.runTransaction((tx) => work({
    async get(id) {
      const data = (await tx.get(docs.doc(id))).data();
      if (data?.expiresAt) data.expiresAt = data.expiresAt.toDate();
      return data;
    },
    set: (id, data) => tx.set(docs.doc(id), data),
  }));
}
