import { readFile, readdir, stat } from "node:fs/promises";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
import { projects } from "./projects.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "dist");

const ALLOWED_DAYAI_HOSTS = new Set([
  "dayai.vip",
  "desk.dayai.vip",
  "home.dayai.vip",
  "speedtest.dayai.vip",
  "resume.dayai.vip",
  "gps.dayai.vip",
]);

const ALLOWED_GITHUB_REPOS = new Set([
  "LanDesk",
  "home",
  "WiFidoctor",
  "one-page-resume-editor-skill",
  "team-lottery-web",
  "content-pipeline",
  "web-search-router",
  "codex-auto-resume",
  "hangzhou_house_knowledge",
]);

async function walk(dir) {
  const files = [];
  for (const item of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, item.name);
    files.push(...(item.isDirectory() ? await walk(p) : [p]));
  }
  return files;
}

const files = await walk(root);
let checkedLinks = 0;

for (const file of files.filter((f) => f.endsWith(".html"))) {
  const html = await readFile(file, "utf8");
  assert.match(html, /<title>[^<]+<\/title>/, `Missing title in ${file}`);
  assert.match(html, /name="viewport"/, `Missing viewport in ${file}`);
  assert(!html.includes("/Users/"), `Local absolute path leaked in ${file}`);
  assert(!html.includes("localhost:"), `Localhost URL leaked in ${file}`);

  for (const match of html.matchAll(/(?:[a-z0-9-]+\.)*dayai\.vip/gi)) {
    const host = match[0].toLowerCase();
    assert(ALLOWED_DAYAI_HOSTS.has(host), `Unlisted dayai.vip host "${host}" in ${file}`);
  }

  for (const match of html.matchAll(/https:\/\/github\.com\/bxfzzti\/([A-Za-z0-9_.-]+)/g)) {
    const repo = match[1];
    assert(ALLOWED_GITHUB_REPOS.has(repo), `Unlisted GitHub repo "${repo}" in ${file}`);
  }

  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = match[1];
    if (url.startsWith("https://")) continue;
    assert(!url.includes(":"), `Unexpected protocol in ${file}: ${url}`);
    const pathPart = url.split("#")[0];
    if (!pathPart) continue;
    let target = pathPart.startsWith("/")
      ? join(root, pathPart)
      : resolve(dirname(file), pathPart);
    assert(target.startsWith(root), `Path escapes dist in ${file}: ${url}`);
    if ((await stat(target)).isDirectory()) {
      target = join(target, "index.html");
    }
    await stat(target);
    checkedLinks++;
  }
}

assert.equal(projects.length, 8, "Expected 8 public tools/guides");
assert.equal(projects.filter((p) => p.group === "web").length, 4, "Expected 4 web tools");
assert.equal(projects.filter((p) => p.group === "desktop").length, 2, "Expected 2 desktop/device tools");
assert.equal(projects.filter((p) => p.group === "ai").length, 2, "Expected 2 AI workflow guides");

const gps = projects.find((p) => p.id === "ios-gps");
assert(
  gps && gps.url === "https://gps.dayai.vip" && gps.repo === undefined,
  "gps.dayai.vip must remain public-site only without a repo link",
);

const indexHtml = await readFile(join(root, "index.html"), "utf8");
for (const host of ALLOWED_DAYAI_HOSTS) {
  assert(indexHtml.includes(`https://${host}`), `Missing expected URL https://${host}`);
}
for (const parent of ["progressrdx", "houshanren"]) {
  assert(indexHtml.includes(parent), `Missing fork upstream attribution: ${parent}`);
}

await stat(join(root, "404.html"));
await stat(join(root, "robots.txt"));
await stat(join(root, "sitemap.xml"));

console.log(
  `PASS: ${projects.length} user-first tool pages + index + 404, ${checkedLinks} local links/assets verified against strict allowlists.`,
);
