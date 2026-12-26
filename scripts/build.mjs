import { spawnSync } from "node:child_process";

const isWorkersCi = process.env.WORKERS_CI === "1" || process.env.WORKERS_CI === "true";
const isPagesCi = process.env.CF_PAGES === "1" || process.env.CF_PAGES === "true";
const isInnerNextBuild = process.env.SHAREOFF_INNER_NEXT_BUILD === "1";

function run(command, args, extraEnv = {}) {
  const result = spawnSync(command, args, {
    stdio: "inherit",
    env: { ...process.env, ...extraEnv },
    shell: process.platform === "win32",
  });
  if (result.error) {
    console.error(result.error);
    process.exit(1);
  }
  process.exit(result.status ?? 1);
}

if (isPagesCi && !isInnerNextBuild) {
  console.error(`
ShareOff cannot deploy as a static Cloudflare Pages site.

This app uses SSR and API routes, so Pages presets that run a Next.js build
and look for an \`out/\` directory will fail.

Create a Cloudflare Worker connected to this repo, then set:
  Build command:  npm run build
  Deploy command: npx wrangler deploy

Workers Builds sets WORKERS_CI=1, and \`npm run build\` then runs the OpenNext
Cloudflare adapter to generate .open-next/worker.js.
`);
  process.exit(1);
}

// OpenNext itself runs `npm run build`. Keep that inner call as a plain Next.js build.
if (isWorkersCi && !isInnerNextBuild) {
  console.log("Workers CI detected: building with @opennextjs/cloudflare");
  run("npx", ["opennextjs-cloudflare", "build"], {
    SHAREOFF_INNER_NEXT_BUILD: "1",
  });
}

run("npx", ["next", "build"]);
