// Removes stale temporary config files that Next.js can leave in the project root
// when config transpilation fails on a host (e.g. "6b20bcf35538c.next.config.ts").
// Runs automatically via the npm "prebuild" hook before every production build.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const pattern = /^[0-9a-f]{8,32}\.next\.config\.(ts|mts|cts|mjs|cjs|js)$/i;
let removed = 0;

for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
  if (entry.isFile() && pattern.test(entry.name)) {
    fs.rmSync(path.join(root, entry.name), { force: true });
    console.log(`[clean-next-temp] removed stale ${entry.name}`);
    removed += 1;
  }
}

if (!removed) console.log("[clean-next-temp] no stale Next.js temp configs found");
