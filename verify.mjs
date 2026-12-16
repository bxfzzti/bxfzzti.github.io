import { readFile, readdir, stat } from "node:fs/promises";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
import { projects } from "./projects.mjs";
import { projectsEn } from "./projects-en.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "dist");

const ALLOWED_DAYAI_HOSTS = new Set([
  "dayai.vip",
  "desk.dayai.vip",
  "home.dayai.vip",
  "speedtest.dayai.vip",
  "resume.dayai.vip",
  "gps.dayai.vip",
  "draw.dayai.vip",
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
const htmlFiles = files.filter((f) => f.endsWith(".html"));
let checkedLinks = 0;

for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  assert.match(html, /<title>[^<]+<\/title>/, `Missing title in ${file}`);
  assert.match(html, /name="viewport"/, `Missing viewport in ${file}`);
  assert.match(html, /hreflang="zh-CN"/, `Missing zh-CN hreflang in ${file}`);
  assert.match(html, /hreflang="en"/, `Missing en hreflang in ${file}`);
  assert.match(html, /property="og:image"/, `Missing og:image in ${file}`);
  assert(!html.includes("/Users/"), `Local absolute path leaked in ${file}`);
  assert(!html.includes("localhost:"), `Localhost URL leaked in ${file}`);

  for (const match of html.matchAll(/(?:[a-z0-9-]+\.)*dayai\.vip/gi)) {
    const host = match[0].toLowerCase();
    assert(ALLOWED_DAYAI_HOSTS.has(host), `Unlisted dayai.vip host "${host}" in ${file}`);
  }

  for (const match of html.matchAll(/https:\/\/github\.com\/bxfzzti\/([A-Za-z0-9_.-]+)/g)) {
    const repo = match[1].replace(/\.+$/, "");
    assert(ALLOWED_GITHUB_REPOS.has(repo), `Unlisted GitHub repo "${repo}" in ${file}`);
  }

  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = match[1];
    if (url.startsWith("https://")) continue;
    assert(!url.includes(":"), `Unexpected protocol in ${file}: ${url}`);
    const pathPart = url.split("#")[0].split("?")[0];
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

assert.equal(projects.length, 8, "Expected 8 Chinese products");
assert.equal(projectsEn.length, 8, "Expected 8 English products");
assert.deepEqual(
  projects.map((p) => p.id),
  projectsEn.map((p) => p.id),
  "zh and en product IDs must stay in 1:1 sync",
);

for (const list of [projects, projectsEn]) {
  const gps = list.find((p) => p.id === "ios-gps");
  assert(
    gps && gps.url === "https://gps.dayai.vip" && gps.repo === undefined,
    "gps.dayai.vip must remain public-site only without a repo link",
  );
}

for (const [label, relPath, expectedLang] of [
  ["zh home", "index.html", 'lang="zh-CN"'],
  ["en home", join("en", "index.html"), 'lang="en"'],
]) {
  const html = await readFile(join(root, relPath), "utf8");
  assert(html.includes(expectedLang), `Expected ${expectedLang} in ${label}`);
  assert.equal((html.match(/data-slide-index="/g) || []).length, 8, `Expected 8 slides in ${label}`);
  assert.equal((html.match(/class="promo-tile /g) || []).length, 8, `Expected 8 tiles in ${label}`);
  for (const host of ALLOWED_DAYAI_HOSTS) {
    assert(html.includes(`https://${host}`), `Missing expected URL https://${host} in ${label}`);
  }
  for (const parent of ["progressrdx", "houshanren"]) {
    assert(html.includes(parent), `Missing fork upstream attribution ${parent} in ${label}`);
  }
  if (expectedLang === 'lang="en"') {
    assert(!html.includes("杭州购房知识"), `Untranslated Chinese fork title leaked into ${label}`);
  }
}

await stat(join(root, "assets", "og.jpg"));
await stat(join(root, "ads.txt"));
await stat(join(root, "privacy", "index.html"));
await stat(join(root, "en", "privacy", "index.html"));
await stat(join(root, "about", "index.html"));
await stat(join(root, "en", "about", "index.html"));

const privacyZh = await readFile(join(root, "privacy", "index.html"), "utf8");
assert(privacyZh.includes("adssettings.google.com"), "Chinese privacy policy must disclose Google Ads opt-out");
const privacyEn = await readFile(join(root, "en", "privacy", "index.html"), "utf8");
assert(privacyEn.includes("adssettings.google.com"), "English privacy policy must disclose Google Ads opt-out");

await stat(join(root, "404.html"));
await stat(join(root, "robots.txt"));
const sitemap = await readFile(join(root, "sitemap.xml"), "utf8");
assert(sitemap.includes("https://dayai.vip/en/"), "Sitemap must include /en/");
assert(sitemap.includes("https://dayai.vip/privacy/"), "Sitemap must include /privacy/");
assert(sitemap.includes("https://dayai.vip/about/"), "Sitemap must include /about/");
assert(sitemap.includes("https://dayai.vip/en/projects/landesk/"), "Sitemap must include English detail pages");

console.log(
  `PASS: bilingual (zh-CN + en) ${htmlFiles.length} HTML pages, ${checkedLinks} local links/assets verified against strict allowlists.`,
);
