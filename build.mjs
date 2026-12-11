import { mkdir, writeFile, copyFile, rm, readdir, readFile } from "node:fs/promises";
import { resolve, join, relative, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { siteMeta, projects, forks } from "./projects.mjs";

const rootDir = dirname(fileURLToPath(import.meta.url));

export const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const groups = [
  {
    key: "web",
    anchor: "web-tools",
    badge: "打开网页就能用",
    title: "点开浏览器，现在就能动手",
    desc: "不用下载、不用注册，打开就能算房贷、测网速、改简历、开会抽签。",
  },
  {
    key: "desktop",
    anchor: "desktop-tools",
    badge: "配合电脑使用",
    title: "连另一台电脑或连 iPhone 时用",
    desc: "轻量不占后台、不弹广告，专为远程控 Mac 和 iPhone 定位调试准备。",
  },
  {
    key: "ai",
    anchor: "ai-tools",
    badge: "发给你的 AI 直接用",
    title: "复制一句话，让 AI 按好方法帮你干活",
    desc: "不用自己琢磨复杂提示词，点「一键复制给 AI」发给 Antigravity、Claude、Codex 或 Cursor 即可上手。",
  },
];

function header(home = "./", prefix = "./") {
  return `<header class="glass-nav"><div class="nav-inner"><a class="brand" href="${home}"><img class="brand-icon" src="${prefix}assets/icon.svg" alt="${esc(siteMeta.brand)}" width="28" height="28"><span>${esc(siteMeta.brand)}</span><span class="brand-sep">·</span><span class="brand-sub">${esc(siteMeta.tagline)}</span></a><nav class="nav-links" aria-label="快速导航"><a href="${home}#web-tools">网页直接用</a><a href="${home}#desktop-tools">电脑连设备</a><a href="${home}#ai-tools">发给 AI 用</a><a class="nav-pill" href="${home}#faq">放心用说明</a></nav></div></header>`;
}

function footer(home = "./") {
  const quickLinks = projects
    .filter((p) => p.group !== "ai")
    .map(
      (p) =>
        `<a href="${p.url}" target="_blank" rel="noopener noreferrer">${esc(p.scene)}</a>`,
    )
    .join("");
  return `<footer class="footer"><div class="footer-inner"><span><a href="${home}">${esc(siteMeta.brand)}</a> · 顺手好用的工具箱 · 无广告 · 隐私留在本地</span><div class="footer-links">${quickLinks}<a href="${siteMeta.githubProfile}" target="_blank" rel="noopener noreferrer">开源代码 ↗</a></div></div></footer>`;
}

function shell({ title, description, body, prefix = "./", canonicalPath = "/" }) {
  const canonicalUrl = `${siteMeta.canonicalOrigin}${canonicalPath}`;
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#f5f5f7"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${esc(canonicalUrl)}"><meta property="og:type" content="website"><meta property="og:site_name" content="${esc(siteMeta.brand)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${esc(canonicalUrl)}"><meta property="og:locale" content="zh_CN"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><link rel="icon" href="${prefix}assets/icon.svg" type="image/svg+xml"><link rel="stylesheet" href="${prefix}assets/styles.css"></head><body>${body}<script src="${prefix}assets/app.js" defer></script></body></html>`;
}

function visual(p) {
  return `<div class="visual ${p.tone}" aria-label="${esc(p.name)}功能示意"><div class="mock-window"><div class="window-dots" aria-hidden="true"><i></i><i></i><i></i><span>${esc(p.windowTitle)}</span></div><div class="mock-content">${p.visual.trim()}</div></div></div>`;
}

function card(p) {
  const isPureAI = p.group === "ai";
  const primaryAction = isPureAI
    ? `<button class="card-btn primary" type="button" data-copy-text="${esc(p.prompt)}">${esc(p.ctaLabel)}</button>`
    : `<a class="card-btn primary" href="${p.url}" target="_blank" rel="noopener noreferrer">${esc(p.ctaLabel)} ↗</a>`;

  const chips = (p.chips || [])
    .map((c) => `<span>${esc(c)}</span>`)
    .join("");

  return `<article class="project-card" id="card-${p.id}" data-tags="${esc(p.tags.join(" "))}"><a class="card-art" href="projects/${p.id}/" aria-label="查看${esc(p.name)}怎么用">${visual(p)}</a><div class="card-copy"><div class="card-meta"><span class="card-scene">${esc(p.scene)}</span><span class="status ${p.statusTone}">${esc(p.status)}</span></div><h3><a href="projects/${p.id}/">${esc(p.name)}</a></h3><p class="pain-line">${esc(p.pain)}</p><p class="card-summary">${esc(p.summary)}</p>${chips ? `<div class="card-chips">${chips}</div>` : ""}<div class="card-links">${primaryAction}<a class="card-more" href="projects/${p.id}/">详细怎么用 →</a></div><p class="inline-copy-status" role="status" aria-live="polite"></p></div></article>`;
}

function buildIndex() {
  const counts = {
    all: projects.length,
    web: projects.filter((p) => p.tags.includes("web")).length,
    desktop: projects.filter((p) => p.tags.includes("desktop")).length,
    skill: projects.filter((p) => p.tags.includes("skill")).length,
  };

  const quickPills = projects
    .map(
      (p) =>
        `<a class="quick-pill" href="#card-${p.id}"><span class="pill-icon ${p.tone}">${p.symbol}</span>${esc(p.scene)}</a>`,
    )
    .join("");

  const sections = groups
    .map((g) => {
      const list = projects.filter((p) => p.group === g.key);
      return `<div class="group-block" id="${g.anchor}" data-group="${g.key}"><div class="group-head"><div><span class="group-badge ${g.key}">${g.badge}</span><h2>${g.title} <small>${list.length} 个</small></h2></div><p>${g.desc}</p></div><div class="project-grid">${list.map(card).join("")}</div></div>`;
    })
    .join("");

  const forkList = forks
    .map(
      (f) =>
        `<li><a href="${f.repo}" target="_blank" rel="noopener noreferrer">${esc(f.name)} ↗</a> <span class="muted">（${esc(f.note)} · 原作者：<a href="${f.upstreamUrl}" target="_blank" rel="noopener noreferrer">${esc(f.upstreamName)}</a>）</span></li>`,
    )
    .join("");

  const body =
    header("./", "./") +
    `<main>
      <div class="hero-wrap">
        <section class="hero">
          <p class="eyebrow"><span class="live-dot"></span> 不用注册 · 没有广告 · 点开直接解决麻烦事</p>
          <h1>手头正卡在什么事上？<br><span>拿个顺手工具直接搞定。</span></h1>
          <p class="hero-desc">算房贷和买后余钱、查家里网速为什么慢、改一页纸简历、开会公平抽签、在家远程控另一台 Mac、调试 iPhone 定位——<strong>点下面你现在需要的场景，直接上手用。</strong></p>
          <div class="quick-pills" aria-label="选一个你现在要做的事">${quickPills}</div>
        </section>
      </div>
      <section class="section projects-section" id="tools">
        <div class="filters-bar">
          <div class="filters" role="group" aria-label="按使用方式筛选">
            <button type="button" aria-pressed="true" data-filter="all">全部工具 <b>${counts.all}</b></button>
            <button type="button" aria-pressed="false" data-filter="web">打开网页就能用 <b>${counts.web}</b></button>
            <button type="button" aria-pressed="false" data-filter="desktop">配合电脑使用 <b>${counts.desktop}</b></button>
            <button type="button" aria-pressed="false" data-filter="skill">支持发给 AI 用 <b>${counts.skill}</b></button>
          </div>
          <p id="filter-status" class="filter-hint" role="status" aria-live="polite">当前显示 ${counts.all} 个工具</p>
        </div>
        ${sections}
      </section>
      <section class="section faq-section" id="faq">
        <div class="faq-head">
          <h2>用之前，你可能最关心的 3 件事</h2>
        </div>
        <div class="faq-grid">
          <article class="faq-card">
            <div class="faq-icon" aria-hidden="true">⚡</div>
            <h3>需要注册账号或填手机号吗？</h3>
            <p>不需要。网页工具打开就能直接算、直接测、直接抽；下载类工具也是点开即用，不弹登录墙，不塞推广弹窗。</p>
          </article>
          <article class="faq-card">
            <div class="faq-icon" aria-hidden="true">🔒</div>
            <h3>我填的金额、名单和设备数据安全吗？</h3>
            <p>你的房贷金额、抽签名单、局域网画面和 iPhone 数据线通信都留在你自己的电脑或浏览器本地，不会偷偷上传云端保存。</p>
          </article>
          <article class="faq-card">
            <div class="faq-icon" aria-hidden="true">♡</div>
            <h3>这些工具收不收费？</h3>
            <p>没有第三方广告，绝大多数工具完全免费且代码开源（iPhone 定位调试每周可免费体验 1 次，超出按次 ¥0.99 覆盖服务器成本）。</p>
          </article>
        </div>
        <details class="more-box">
          <summary>想查看开源源码或致谢说明？点这里展开</summary>
          <div class="more-inner">
            <div class="more-col">
              <h4>代码透明，欢迎自查或自行部署</h4>
              <p>大部分工具已在 <a href="${siteMeta.githubProfile}" target="_blank" rel="noopener noreferrer">GitHub 开源 ↗</a>，你随时可以审阅源码或部署到自己的环境；本页也不加任何第三方流量统计代码。</p>
            </div>
            <div class="more-col">
              <h4>延伸开源学习仓库（保留原作者归属）</h4>
              <ul>${forkList}</ul>
            </div>
          </div>
        </details>
      </section>
    </main>` +
    footer("./");

  return shell({
    title: "dayai.vip · 顺手好用的免费小工具",
    description:
      "不用注册、没有广告的顺手工具箱：算房贷和买后余钱、测家里网速并调快路由器、改一页纸简历、开会随机抽签、局域网远程控 Mac、调试 iPhone 定位，以及现成 AI 指令。",
    body,
    prefix: "./",
    canonicalPath: "/",
  });
}

function buildDetail(p) {
  const prefix = "../../";
  const home = "../../";
  const repoUrl = p.repo ? `https://github.com/bxfzzti/${p.repo}` : null;
  const isPureAI = p.group === "ai";
  const primaryCall = isPureAI
    ? `<a class="button" href="#start">一键复制给 AI <span>↓</span></a>`
    : `<a class="button" href="${p.url}" target="_blank" rel="noopener noreferrer">${esc(p.ctaLabel)} <span>↗</span></a>`;

  const startCardBody = isPureAI
    ? `<div class="start-card-header"><span>复制下面这段话，发给你的 AI 助手</span><button class="copy" type="button" data-copy="install-prompt">一键复制</button></div><pre id="install-prompt">${esc(p.prompt)}</pre><p class="copy-hint">支持 Antigravity、Claude Code、Codex、Cursor 等可读取链接的 AI 助手。</p><p class="copy-status" role="status" aria-live="polite"></p>`
    : `<span class="product-icon ${p.tone}">${p.symbol}</span><h3>现在就能直接开始。</h3><p>不需要注册登录，也没有广告弹窗，点下面按钮就能直接用。</p><a class="button" href="${p.url}" target="_blank" rel="noopener noreferrer">${esc(p.ctaLabel)} <span>↗</span></a>${
        p.prompt
          ? `<hr class="start-divider"><div class="start-card-header"><span>也可以发给你的 AI 助手配合用</span><button class="copy" type="button" data-copy="install-prompt">一键复制</button></div>${p.promptNote ? `<p class="prompt-note">${esc(p.promptNote)}</p>` : ""}<pre id="install-prompt">${esc(p.prompt)}</pre><p class="copy-hint">粘贴发给 Antigravity、Claude Code、Codex 或 Cursor 即可。</p><p class="copy-status" role="status" aria-live="polite"></p>`
          : ""
      }`;

  const related = projects
    .filter((other) => other.id !== p.id)
    .slice(0, 4)
    .map(
      (other) =>
        `<a class="related-item" href="../${other.id}/"><span>${esc(other.scene)}</span><strong>${esc(other.name)}</strong><small>${esc(other.pain)}</small></a>`,
    )
    .join("");

  const body =
    header(home, prefix) +
    `<main class="detail">
      <section class="detail-hero section">
        <div class="detail-text">
          <a class="back" href="${home}#tools">← 看看其他顺手工具</a>
          <p class="eyebrow"><span class="live-dot"></span> ${esc(p.scene)} · ${esc(p.status)}</p>
          <p class="product-name"><span class="product-icon ${p.tone}">${p.symbol}</span>${esc(p.name)}</p>
          <h1>${esc(p.headline).replace("\n", "<br>")}</h1>
          <p class="hero-desc">${esc(p.summary)}</p>
          <div class="hero-actions">${primaryCall}${repoUrl ? `<a class="quiet-link" href="${repoUrl}" target="_blank" rel="noopener noreferrer">想看代码实现？查看开源仓库 ↗</a>` : ""}</div>
        </div>
        ${visual(p)}
      </section>
      <section id="features" class="section feature-section">
        <p class="eyebrow">能帮你解决什么</p>
        <h2>用它能省下哪些麻烦？</h2>
        <div class="feature-grid">
          ${p.features
            .map(
              ([h, t], i) =>
                `<article><span class="step-number">0${i + 1}</span><h3>${esc(h)}</h3><p>${esc(t)}</p></article>`,
            )
            .join("")}
        </div>
      </section>
      <section id="start" class="section start-section">
        <div>
          <p class="eyebrow">怎么上手</p>
          <h2>跟着这 3 步就能用。</h2>
          <ol>${p.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
        </div>
        <div class="start-card">${startCardBody}</div>
      </section>
      <section class="section boundary">
        <div>
          <h3>用之前先说清楚</h3>
          <p>${esc(p.boundary)}</p>
        </div>
        <div>
          <h3>你的数据会不会被上传？</h3>
          <p>${esc(p.privacy)}</p>
        </div>
      </section>
      <section class="section related-section">
        <h2>还有别的事要顺手解决？</h2>
        <div class="related-grid">${related}</div>
      </section>
    </main>` +
    footer(home);

  return shell({
    title: `${p.name} · ${p.scene} | dayai.vip`,
    description: p.summary,
    body,
    prefix,
    canonicalPath: `/projects/${p.id}/`,
  });
}

function buildNotFound() {
  const body =
    header("/", "/") +
    `<main class="not-found"><p class="eyebrow">404 · 页面不存在</p><h1>没找到你要找的页面。</h1><p>链接可能已经调整，点下面直接回到首页，看看你需要哪个工具。</p><a class="button" href="/">回到工具首页 <span>→</span></a></main>` +
    footer("/");

  return shell({
    title: "页面未找到 · dayai.vip",
    description: "返回 dayai.vip 首页挑选你需要的顺手工具。",
    body,
    prefix: "/",
    canonicalPath: "/",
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

console.log(`Built user-first dayai.vip + ${projects.length} tool guide pages.`);
