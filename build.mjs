import { mkdir, writeFile, copyFile, rm, readdir, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { resolve, join, relative, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { siteMeta, projects, forks } from "./projects.mjs";

const rootDir = dirname(fileURLToPath(import.meta.url));
const assetHash = async (name) =>
  createHash("sha256")
    .update(await readFile(join(rootDir, "assets", name)))
    .digest("hex")
    .slice(0, 8);
const CSS_VER = await assetHash("styles.css");
const JS_VER = await assetHash("app.js");

export const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

function globalNav(home = "./", prefix = "./", darkBar = false) {
  const navItems = projects
    .map((p) => {
      const href = home === "./" ? `#${p.id}` : `${home}projects/${p.id}/`;
      return `<a href="${href}">${esc(p.navLabel)}</a>`;
    })
    .join("");
  return `<header class="apple-nav${darkBar ? " is-dark" : ""}">
    <div class="apple-nav-inner">
      <a class="apple-brand" href="${home}" aria-label="${esc(siteMeta.brand)} 首页">
        <img src="${prefix}assets/icon.svg" alt="" width="20" height="20">
        <span>${esc(siteMeta.brand)}</span>
      </a>
      <nav class="apple-nav-links" aria-label="全部产品">${navItems}</nav>
      <a class="apple-nav-extra" href="${home}#notes">使用说明</a>
    </div>
  </header>`;
}

function appleFooter(home = "./") {
  const colWeb = projects
    .filter((p) => p.category === "web")
    .map((p) => `<li><a href="${p.url}" target="_blank" rel="noopener noreferrer">${esc(p.name)}</a></li>`)
    .join("");
  const colDesktop = projects
    .filter((p) => p.category === "desktop")
    .map((p) => `<li><a href="${p.url}" target="_blank" rel="noopener noreferrer">${esc(p.name)}</a></li>`)
    .join("");
  const colAI = projects
    .filter((p) => p.category === "ai")
    .map((p) => {
      const detailHref = home === "./" ? `projects/${p.id}/` : `${home}projects/${p.id}/`;
      return `<li><a href="${detailHref}">${esc(p.name)}</a></li>`;
    })
    .join("");
  const colDetail = projects
    .slice(0, 4)
    .map((p) => {
      const detailHref = home === "./" ? `projects/${p.id}/` : `${home}projects/${p.id}/`;
      return `<li><a href="${detailHref}">${esc(p.name)} 详情</a></li>`;
    })
    .join("");
  const forkLinks = forks
    .map(
      (f) =>
        `<a href="${f.repo}" target="_blank" rel="noopener noreferrer">${esc(f.name)}</a>（上游：<a href="${f.upstreamUrl}" target="_blank" rel="noopener noreferrer">${esc(f.upstreamName)}</a>）`,
    )
    .join(" · ");

  return `<footer class="apple-footer" id="notes">
    <div class="apple-footer-inner">
      <section class="footnotes" aria-label="使用与隐私说明">
        <ol>
          <li>无需注册账号，全站不含第三方广告与流量追踪脚本；房贷现金流、一页纸简历、WiFidoctor 与团队抽签点开浏览器即可直接使用。</li>
          <li>隐私优先：你的房贷金额、抽签名单、局域网远程画面与 iPhone USB 定位通信均留在你自己的设备或局域网本地，不会上传云端保存。</li>
          <li>费用透明：除 iOS GPS 定位工作台提供每周 1 次免费体验（5 分钟）、超出按次 ¥0.99 用于覆盖边缘服务成本外，其余工具全部免费。</li>
          <li>代码透明：主力产品开源托管于 <a href="${siteMeta.githubProfile}" target="_blank" rel="noopener noreferrer">GitHub</a>，随时可自行审阅或部署；延伸开源学习 Fork 保留原作者归属：${forkLinks}。</li>
        </ol>
      </section>
      <div class="footer-cols">
        <div>
          <h3>网页直接用</h3>
          <ul>${colWeb}</ul>
        </div>
        <div>
          <h3>电脑连设备</h3>
          <ul>${colDesktop}</ul>
        </div>
        <div>
          <h3>发给 AI 用</h3>
          <ul>${colAI}</ul>
        </div>
        <div>
          <h3>了解更多</h3>
          <ul>${colDetail}<li><a href="${siteMeta.githubProfile}" target="_blank" rel="noopener noreferrer">GitHub 开源主页 ↗</a></li></ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>${esc(siteMeta.brand)} · 顺手好用的工具，打开即用。</span>
        <span>无广告 · 免注册 · 隐私留在本地</span>
      </div>
    </div>
  </footer>`;
}

function shell({ title, description, body, prefix = "./", canonicalPath = "/", themeColor = "#f5f5f7" }) {
  const canonicalUrl = `${siteMeta.canonicalOrigin}${canonicalPath}`;
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="${themeColor}"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${esc(canonicalUrl)}"><meta property="og:type" content="website"><meta property="og:site_name" content="${esc(siteMeta.brand)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${esc(canonicalUrl)}"><meta property="og:locale" content="zh_CN"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><link rel="icon" href="${prefix}assets/icon.svg" type="image/svg+xml"><link rel="stylesheet" href="${prefix}assets/styles.css?v=${CSS_VER}"></head><body>${body}<div id="copy-toast" class="copy-toast" role="status" aria-live="polite"></div><script src="${prefix}assets/app.js?v=${JS_VER}" defer></script></body></html>`;
}

function actionPair(p, isDetail = false, alignLeft = false) {
  const isAI = p.category === "ai";
  const primaryBtn = isAI
    ? `<button class="ap-btn ap-btn-solid" type="button" data-copy-text="${esc(p.prompt)}">${esc(p.ctaLabel)}</button>`
    : `<a class="ap-btn ap-btn-solid" href="${p.url}" target="_blank" rel="noopener noreferrer">${esc(p.ctaLabel)}</a>`;
  const secondaryBtn = isDetail
    ? p.repo
      ? `<a class="ap-btn ap-btn-outline" href="https://github.com/bxfzzti/${p.repo}" target="_blank" rel="noopener noreferrer">查看开源代码</a>`
      : `<a class="ap-btn ap-btn-outline" href="#start">查看上手步骤</a>`
    : `<a class="ap-btn ap-btn-outline" href="projects/${p.id}/">进一步了解</a>`;
  return `<div class="ap-cta-row${alignLeft ? " is-left" : ""}">${primaryBtn}${secondaryBtn}</div>`;
}

function buildCarouselSlide(p, idx) {
  return `<article class="c-slide theme-${p.theme} ${p.stageClass}${idx === 0 ? " is-active" : ""}" data-slide-index="${idx}" aria-label="${esc(p.name)}">
    <div class="c-slide-copy">
      <p class="c-kicker">${esc(p.kicker)}</p>
      <h2 class="c-title">${esc(p.name)}</h2>
      <p class="c-sub">${esc(p.heroSub)}</p>
      <p class="c-note">${esc(p.heroNote)}</p>
      ${actionPair(p, false, true)}
    </div>
    <div class="c-slide-art">${p.artwork.trim()}</div>
  </article>`;
}

function buildTileUnit(p) {
  return `<article class="promo-tile theme-${p.theme} ${p.stageClass}" id="${p.id}">
    <div class="tile-copy">
      <p class="tile-kicker">${esc(p.kicker)}</p>
      <h2 class="tile-title">${esc(p.name)}</h2>
      <p class="tile-sub">${esc(p.heroSub)}</p>
      <p class="tile-intro">${esc(p.cardIntro)}</p>
      ${actionPair(p)}
    </div>
    <div class="tile-stage">${p.artwork.trim()}</div>
  </article>`;
}

function buildIndex() {
  const slides = projects.map((p, i) => buildCarouselSlide(p, i)).join("");
  const tabs = projects
    .map(
      (p, i) =>
        `<button type="button" class="c-tab${i === 0 ? " is-active" : ""}" data-go-slide="${i}" aria-pressed="${i === 0 ? "true" : "false"}"><span>${esc(p.navLabel)}</span><i class="c-progress" aria-hidden="true"></i></button>`,
    )
    .join("");

  const body =
    globalNav("./", "./", false) +
    `<div class="ribbon">不用注册，没有广告。8 款顺手工具点开即用，数据留在你本地。<a href="#notes">查看隐私说明 ›</a></div>
    <main class="storefront">
      <section class="gallery-hero" id="showcase" aria-label="全部产品横向浏览">
        <div class="gallery-head">
          <h1>这里一共有 8 款顺手工具，<span>左右滑着看。</span></h1>
          <p class="gallery-hint">自动轮播 · 也可左右切换或点下方直达</p>
        </div>
        <div class="carousel-shell" data-carousel tabindex="0" aria-roledescription="carousel" aria-label="全部 8 款工具动态展示">
          <div class="carousel-viewport">
            <div class="carousel-track">${slides}</div>
          </div>
          <button class="c-arrow c-prev" type="button" aria-label="上一款产品">‹</button>
          <button class="c-arrow c-next" type="button" aria-label="下一款产品">›</button>
        </div>
        <div class="carousel-controls">
          <div class="c-tabs" role="group" aria-label="选择预览产品">${tabs}</div>
          <button class="c-toggle" type="button" data-carousel-toggle aria-label="暂停自动轮播" title="暂停 / 播放自动轮播">⏸</button>
        </div>
      </section>
      <section class="catalog-section" id="catalog" aria-label="全部产品与详细介绍">
        <div class="catalog-head">
          <h2>全部产品一览</h2>
          <p>每款独立解决一个具体问题，点按钮直接上手，或进详情页看 3 步说明。</p>
        </div>
        <div class="promo-grid">
          ${projects.map(buildTileUnit).join("")}
        </div>
      </section>
    </main>` +
    appleFooter("./");

  return shell({
    title: "dayai.vip · 顺手好用的工具，打开即用",
    description:
      "不用注册、没有广告的 8 款顺手工具：LanDesk 局域网远程控 Mac、房贷现金流、一页纸简历、WiFidoctor 测速调路由、iOS GPS 定位调试、团队抽签，以及内容创作流与搜索路由 AI 指令。",
    body,
    prefix: "./",
    canonicalPath: "/",
    themeColor: "#ffffff",
  });
}

function buildDetail(p) {
  const prefix = "../../";
  const home = "../../";
  const isAI = p.category === "ai";

  const subNavCta = isAI
    ? `<button class="subnav-cta" type="button" data-copy-text="${esc(p.prompt)}">${esc(p.ctaLabel)}</button>`
    : `<a class="subnav-cta" href="${p.url}" target="_blank" rel="noopener noreferrer">${esc(p.ctaLabel)}</a>`;

  const specStrip = (p.specs || [])
    .map(([big, label]) => `<div><strong>${esc(big)}</strong><span>${esc(label)}</span></div>`)
    .join("");

  const startRight = isAI
    ? `<div class="start-card-top"><span>复制这段话，发给你的 AI 助手</span><button class="ap-btn ap-btn-solid ap-btn-sm" type="button" data-copy="install-prompt">一键复制</button></div><pre id="install-prompt">${esc(p.prompt)}</pre><p class="start-hint">支持 Antigravity、Claude Code、Codex、Cursor 等可读取链接的 AI 助手。</p>`
    : `<h3>现在就能开始用。</h3><p>不需要注册登录，也没有广告弹窗，直接打开即可体验。</p><a class="ap-btn ap-btn-solid" href="${p.url}" target="_blank" rel="noopener noreferrer">${esc(p.ctaLabel)} ↗</a>${
        p.prompt
          ? `<hr class="start-hr"><div class="start-card-top"><span>也可以发给你的 AI 助手配合用</span><button class="ap-btn ap-btn-outline ap-btn-sm" type="button" data-copy="install-prompt">复制给 AI</button></div>${p.promptNote ? `<p class="start-note">${esc(p.promptNote)}</p>` : ""}<pre id="install-prompt">${esc(p.prompt)}</pre>`
          : ""
      }`;

  const related = projects
    .filter((o) => o.id !== p.id)
    .slice(0, 4)
    .map(
      (o) =>
        `<a class="rel-tile theme-${o.theme}" href="../${o.id}/"><strong>${esc(o.name)}</strong><span>${esc(o.heroSub)}</span><em>进一步了解 ›</em></a>`,
    )
    .join("");

  const body =
    globalNav(home, prefix, p.theme === "dark") +
    `<div class="product-subnav theme-${p.theme}">
      <div class="product-subnav-inner">
        <a class="subnav-name" href="#top">${esc(p.name)}</a>
        <div class="subnav-right">
          <a href="#highlights">亮点</a>
          <a href="#start">上手步骤</a>
          <a href="#privacy">隐私与边界</a>
          ${subNavCta}
        </div>
      </div>
    </div>
    <main id="top" class="detail-page">
      <section class="hero-unit detail-hero-unit theme-${p.theme} ${p.stageClass}">
        <div class="unit-copy detail-copy">
          <p class="detail-kicker">${esc(p.kicker)}</p>
          <h1 class="detail-h1">${esc(p.headline).replace("\n", "<br>")}</h1>
          <p class="detail-lead">${esc(p.summary)}</p>
          ${actionPair(p, true)}
        </div>
        <div class="unit-stage">${p.artwork.trim()}</div>
      </section>
      <section class="spec-band theme-${p.theme}">
        <div class="spec-grid">${specStrip}</div>
      </section>
      <section id="highlights" class="detail-section bg-white">
        <div class="detail-container">
          <p class="sec-kicker">为什么好用</p>
          <h2 class="sec-title">用它能省下哪些麻烦。</h2>
          <div class="bento-three">
            ${p.features
              .map(
                ([h, t], idx) =>
                  `<article class="bento-card"><span>0${idx + 1}</span><h3>${esc(h)}</h3><p>${esc(t)}</p></article>`,
              )
              .join("")}
          </div>
        </div>
      </section>
      <section id="start" class="detail-section bg-gray">
        <div class="detail-container start-two">
          <div>
            <p class="sec-kicker">上手方式</p>
            <h2 class="sec-title">3 步就能用起来。</h2>
            <ol class="step-list">${p.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
          </div>
          <div class="start-panel">${startRight}</div>
        </div>
      </section>
      <section id="privacy" class="detail-section bg-white">
        <div class="detail-container privacy-two">
          <div>
            <h3>用之前先说清楚</h3>
            <p>${esc(p.boundary)}</p>
          </div>
          <div>
            <h3>你的数据会不会被上传？</h3>
            <p>${esc(p.privacy)}</p>
          </div>
        </div>
      </section>
      <section class="detail-section bg-gray">
        <div class="detail-container">
          <h2 class="rel-title">继续看看其他工具</h2>
          <div class="rel-grid">${related}</div>
        </div>
      </section>
    </main>` +
    appleFooter(home);

  return shell({
    title: `${p.name} · ${p.heroSub} | dayai.vip`,
    description: p.summary,
    body,
    prefix,
    canonicalPath: `/projects/${p.id}/`,
    themeColor: p.theme === "dark" ? "#000000" : "#f5f5f7",
  });
}

function buildNotFound() {
  const body =
    globalNav("/", "/", false) +
    `<main class="not-found"><p class="detail-kicker">404</p><h1>你要找的页面不存在。</h1><p>链接可能已经更新，回到首页看看哪款工具正合手。</p><a class="ap-btn ap-btn-solid" href="/">回到 dayai.vip 首页</a></main>` +
    appleFooter("/");

  return shell({
    title: "页面未找到 · dayai.vip",
    description: "返回 dayai.vip 首页浏览全部顺手工具。",
    body,
    prefix: "/",
    canonicalPath: "/",
    themeColor: "#f5f5f7",
  });
}

function buildSitemap() {
  const urls = [
    `${siteMeta.canonicalOrigin}/`,
    ...projects.map((p) => `${siteMeta.canonicalOrigin}/projects/${p.id}/`),
  ];
  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n") +
    `\n</urlset>\n`
  );
}

async function copyStaticAssets(targetDir) {
  await mkdir(join(targetDir, "assets"), { recursive: true });
  for (const name of ["styles.css", "app.js", "icon.svg"]) {
    await copyFile(join(rootDir, "assets", name), join(targetDir, "assets", name));
  }
}

async function collectFiles(rootDirPath) {
  const out = [];
  async function walk(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        await walk(full);
      } else {
        out.push(full);
      }
    }
  }
  await walk(rootDirPath);
  return out.sort();
}

const dist = join(rootDir, "dist");
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await copyStaticAssets(dist);
await writeFile(join(dist, "index.html"), buildIndex());
await writeFile(join(dist, "404.html"), buildNotFound());
await writeFile(join(dist, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${siteMeta.canonicalOrigin}/sitemap.xml\n`);
await writeFile(join(dist, "sitemap.xml"), buildSitemap());
await writeFile(join(dist, ".nojekyll"), "");

for (const p of projects) {
  const dir = join(dist, "projects", p.id);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "index.html"), buildDetail(p));
}

const bundleFlagIdx = process.argv.indexOf("--worker-bundle");
if (bundleFlagIdx !== -1 && process.argv[bundleFlagIdx + 1]) {
  const bundlePath = resolve(process.argv[bundleFlagIdx + 1]);
  const allFiles = await collectFiles(dist);
  const routes = {};
  for (const full of allFiles) {
    const rel = relative(dist, full).replaceAll("\\", "/");
    if (rel === ".nojekyll") continue;
    const content = await readFile(full, "utf8");
    const routeKey = rel === "index.html"
      ? "/"
      : rel.endsWith("/index.html")
        ? `/${rel.slice(0, -"index.html".length)}`
        : `/${rel}`;
    routes[routeKey] = content;
  }
  await mkdir(dirname(bundlePath), { recursive: true });
  const ts = `// Auto-generated by ../build.mjs — do not edit directly.\nexport const SITE_FILES: Record<string, string> = ${JSON.stringify(routes, null, 2)};\n`;
  await writeFile(bundlePath, ts);
  console.log(`Generated Cloudflare Worker bundle (${Object.keys(routes).length} routes) -> ${bundlePath}`);
}

console.log(`Built Apple-carousel + 2x4 catalog dayai.vip + ${projects.length} product pages.`);
