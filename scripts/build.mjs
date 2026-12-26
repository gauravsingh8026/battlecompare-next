import { spawnSync } from "node:child_process";

const isPagesCi = process.env.CF_PAGES === "1" || process.env.CF_PAGES === "true";

function run(command, args) {
  const result = spawnSync(command, args, {
    stdio: "inherit",
    env: process.env,
    shell: process.platform === "win32",
  });
  if (result.error) {
    console.error(result.error);
    process.exit(1);
  }
  process.exit(result.status ?? 1);
}

if (isPagesCi) {
  console.error(`
ShareOff cannot deploy as a static Cloudflare Pages site.

This app uses SSR and API routes, so Pages presets that run a Next.js build
and look for an \`out/\` directory will fail.

Create a Cloudflare Worker connected to this repo, then set:
  Build command:  npm run cf-build
  Deploy command: npx wrangler deploy
  Preview command: npx wrangler preview

wrangler.jsonc also runs \`npm run cf-build\` during deploy and preview, so
the OpenNext Worker entrypoint is generated even when the dashboard build
command is the default Next.js build.
`);
  process.exit(1);
}

// OpenNext runs `npm run build`. Keep this a plain Next.js build so the
// adapter can wrap the Next output. Wrangler generates `.open-next` via
// the custom build command in wrangler.jsonc.
run("npx", ["next", "build"]);
