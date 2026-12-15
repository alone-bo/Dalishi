// Stages the WebAssembly SWC fallback where Next.js 16.5.x looks for it at build time.
//
// Why this exists:
//   On Linux hosts with glibc < 2.29 the native @next/swc-linux-x64-gnu binary cannot load.
//   Next.js then falls back to the WASM SWC bindings and expects them unpacked under
//   node_modules/next/wasm/@next/swc-wasm-nodejs (it normally downloads them with npm
//   at build time). In 16.5.x the direct import of the npm-installed package does not resolve,
//   so this postinstall step copies the package we install as an optionalDependency into
//   that expected folder. Result: `next build --webpack` can use the WASM fallback even when
//   the build host has no npm registry access.
//
// The script is best-effort: if the optional package is absent it exits quietly and
// Next.js falls back to its own on-demand download.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const pkg = "@next/swc-wasm-nodejs";
const src = path.join(root, "node_modules", pkg);
const dest = path.join(root, "node_modules", "next", "wasm", pkg);

try {
  if (!fs.existsSync(path.join(src, "wasm.js"))) {
    console.log(`[setup-wasm-fallback] ${pkg} not installed — skipping (native SWC will be used, or Next will download WASM on demand).`);
    process.exit(0);
  }
  if (fs.existsSync(path.join(dest, "wasm.js"))) {
    console.log("[setup-wasm-fallback] WASM SWC fallback already staged.");
    process.exit(0);
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.cpSync(src, dest, { recursive: true });
  console.log("[setup-wasm-fallback] staged @next/swc-wasm-nodejs for glibc fallback →", path.relative(root, dest));
} catch (err) {
  console.warn("[setup-wasm-fallback] skipped:", err?.message || err);
}
process.exit(0);
