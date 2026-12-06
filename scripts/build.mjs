import { cp, mkdir, rm, stat } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const output = resolve(root, "dist");
const entries = ["index.html", "manifest.webmanifest", "sw.js", "assets", "src"];

for (const entry of entries) {
  await stat(resolve(root, entry));
}
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const entry of entries) {
  await cp(resolve(root, entry), resolve(output, entry), { recursive: true });
}
process.stdout.write(`Static site built in ${output}\n`);
