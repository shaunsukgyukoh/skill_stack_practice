import test from "node:test";
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));

test("PWA install metadata and icons use repository-relative URLs", async () => {
  const manifest = JSON.parse(await readFile(resolve(root, "manifest.webmanifest"), "utf8"));
  assert.equal(manifest.start_url, "./");
  assert.equal(manifest.scope, "./");
  assert.equal(manifest.display, "standalone");
  for (const icon of manifest.icons) {
    assert.ok(icon.src.startsWith("./"));
    assert.ok((await stat(resolve(root, icon.src.slice(2)))).isFile());
  }
  const html = await readFile(resolve(root, "index.html"), "utf8");
  assert.match(html, /apple-mobile-web-app-capable/);
  assert.match(html, /apple-touch-icon/);
});

test("service worker caches only the same-origin app shell and has a subpath-safe scope", async () => {
  const [html, worker, main] = await Promise.all(["index.html", "sw.js", "src/main.js"].map((path) => readFile(resolve(root, path), "utf8")));
  assert.match(worker, /self\.registration\.scope/);
  assert.match(worker, /url\.origin !== self\.location\.origin/);
  assert.match(main, /new URL\("\.\/sw\.js", document\.baseURI\)/);
  assert.match(html, /src="\.\/src\/main\.js"/);
  assert.doesNotMatch(html, /src="\//);
});
