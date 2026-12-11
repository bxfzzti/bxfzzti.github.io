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
    key: "flagship",
    anchor: "products",
    badge: "dayai.vip 核心产品",
    title: "独立上线的在线与桌面产品",
    desc: "每个产品都有独立子域名直达，面向桌面控制、买房算账、家庭网络优化、简历审计与 iOS 定位调试等真实高频痛点。",
    gridClass: "project-grid",
  },
  {
    key: "open",
    anchor: "more",
    badge: "开源小工具与 AI Skills",
    title: "更多免费效率工具与 AI 说明书",
    desc: "开会抽签打开即用；AI Skills 一键复制给 Antigravity、Claude Code、Codex 或 Cursor，按现成专业流程直接跑通。",
    gridClass: "project-grid three-col",
  },
];

function header(home = "./", prefix = "./") {
  return `<header class="glass-nav"><div class="nav-inner"><a class="brand" href="${home}"><img class="brand-icon" src="${prefix}assets/icon.svg" alt="${esc(siteMeta.brand)}" width="28" height="28"><span>${esc(siteMeta.brand)}</span><span class="brand-sep">/</span><span class="brand-sub">${esc(siteMeta.tagline)}</span></a><nav class="nav-links" aria-label="主导航"><a href="${home}#products">核心产品</a><a href="${home}#more">工具 &amp; Skills</a><a class="nav-hide-sm" href="${home}#about">开源与说明</a><a class="nav-github" href="${siteMeta.githubProfile}" target="_blank" rel="noopener noreferrer">GitHub ↗</a></nav></div></header>`;
}

function footer(home = "./") {
  const flagshipLinks = projects
    .filter((p) => p.group === "flagship")
    .map(
      (p) =>
        `<a href="${p.url}" target="_blank" rel="noopener noreferrer">${esc(p.domain)}</a>`,
    )
    .join("");
  return `<footer class="footer"><div class="footer-inner"><span>© 2026 <a href="${home}">${esc(siteMeta.brand)}</a> · ${esc(siteMeta.author)} · 实用优先 · 隐私留在本地</span><div class="footer-links">${flagshipLinks}<a href="${siteMeta.githubProfile}" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></div></footer>`;
}

function shell({ title, description, body, prefix = "./", canonicalPath = "/" }) {
  const canonicalUrl = `${siteMeta.canonicalOrigin}${canonicalPath}`;
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#f5f5f7"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${esc(canonicalUrl)}"><meta property="og:type" content="website"><meta property="og:site_name" content="${esc(siteMeta.brand)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${esc(canonicalUrl)}"><meta property="og:locale" content="zh_CN"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><link rel="icon" href="${prefix}assets/icon.svg" type="image/svg+xml"><link rel="stylesheet" href="${prefix}assets/styles.css"></head><body>${body}<script src="${prefix}assets/app.js" defer></script></body></html>`;
}

function visual(p) {
  return `<div class="visual ${p.tone}" aria-label="${esc(p.name)}功能示意"><div class="mock-window"><div class="window-dots" aria-hidden="true"><i></i><i></i><i></i><span>${esc(p.domain)}</span></div><div class="mock-content">${p.visual.trim()}</div></div></div>`;
}

function card(p) {
  const isPureSkill = p.tags.includes("skill") && !p.tags.includes("tool");
  const primaryAction = isPureSkill
    ? `<button class="card-btn primary" type="button" data-copy-text="${esc(p.prompt)}">${esc(p.ctaLabel)}</button>`
    : `<a class="card-btn primary" href="${p.url}" target="_blank" rel="noopener noreferrer">${esc(p.ctaLabel)} ↗</a>`;

  const repoLink = p.repo
    ? `<a class="card-more" href="https://github.com/bxfzzti/${p.repo}" target="_blank" rel="noopener noreferrer">源码 ↗</a>`
    : "";

  const chips = (p.chips || [])
    .map((c) => `<span>${esc(c)}</span>`)
    .join("");

  return `<article class="project-card${p.featured ? " featured" : ""}" id="card-${p.id}" data-tags="${esc(p.tags.join(" "))}"><a class="card-art" href="projects/${p.id}/" aria-label="了解${esc(p.name)}详情">${visual(p)}</a><div class="card-copy"><div class="card-meta"><span class="card-domain">${esc(p.domain)}</span><span class="status ${p.statusTone}">${esc(p.status)}</span></div><h3><a href="projects/${p.id}/">${esc(p.name)}</a></h3><p class="card-sub">${esc(p.subtitle)}</p><p class="pain-line">${esc(p.pain)}</p><p class="card-summary">${esc(p.summary)}</p>${chips ? `<div class="card-chips">${chips}</div>` : ""}<div class="card-links">${primaryAction}<div class="card-actions-right"><a class="card-more" href="projects/${p.id}/">详细用法 →</a>${repoLink}</div></div><p class="inline-copy-status" role="status" aria-live="polite"></p></div></article>`;
}

function buildIndex() {
  const counts = {
    all: projects.length,
    flagship: projects.filter((p) => p.tags.includes("flagship")).length,
    tool: projects.filter((p) => p.tags.includes("tool")).length,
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
      return `<div class="group-block" id="${g.anchor}" data-group="${g.key}"><div class="group-head"><div><span class="group-badge ${g.key}">${g.badge}</span><h2>${g.title} <small>${list.length} 个</small></h2></div><p>${g.desc}</p></div><div class="${g.gridClass}">${list.map(card).join("")}</div></div>`;
    })
    .join("");

  const forkList = forks
    .map(
      (f) =>
        `<li><a href="${f.repo}" target="_blank" rel="noopener noreferrer">${esc(f.name)} ↗</a> <span class="muted">（${esc(f.note)} · 上游：<a href="${f.upstreamUrl}" target="_blank" rel="noopener noreferrer">${esc(f.upstreamName)}</a>）</span></li>`,
    )
    .join("");

  const body =
    header("./", "./") +
    `<main>
      <div class="hero-wrap">
        <section class="hero">
          <p class="eyebrow"><span class="live-dot"></span> ${esc(siteMeta.brand)} · ${counts.all} 个实用工具与 AI 产品 · 无需注册</p>
          <h1>把生活与工作里的麻烦事，<br><span>做成顺手好用的工具。</span></h1>
          <p class="hero-desc">从局域网 60fps 远程桌面、房贷现金流测算、家庭网络测速调优、一页纸简历，到轻量化 iOS 定位调试与 AI Skills——<strong>挑一个你现在遇到的场景，点开直接用。</strong></p>
          <div class="quick-pills" aria-label="按场景快速直达">${quickPills}</div>
        </section>
        <section class="section principles-section" aria-label="产品理念">
          <div class="principles-grid">
            <article class="principle-card">
              <div class="principle-icon" aria-hidden="true">⚡</div>
              <div>
                <h3>开箱即用，零注册无广告</h3>
                <p>打开网页或轻量本地端直接解决具体问题，不强制建账号、不塞推销弹窗。</p>
              </div>
            </article>
            <article class="principle-card">
              <div class="principle-icon" aria-hidden="true">🔒</div>
              <div>
                <h3>隐私优先，数据留在本地</h3>
                <p>账本金额、局域网画面、设备通信与测速流量均留在本地或直连公共节点，不做多余收集。</p>
              </div>
            </article>
            <article class="principle-card">
              <div class="principle-icon" aria-hidden="true">✦</div>
              <div>
                <h3>开源透明 + 配套 AI Skills</h3>
                <p>主力项目开源可审计，多项产品附带一键复制的 AI Skill，可接入你自己的 AI 助手协作。</p>
              </div>
            </article>
          </div>
        </section>
      </div>
      <section class="section projects-section" id="projects">
        <div class="filters-bar">
          <div class="filters" role="group" aria-label="按类别筛选项目">
            <button type="button" aria-pressed="true" data-filter="all">全部项目 <b>${counts.all}</b></button>
            <button type="button" aria-pressed="false" data-filter="flagship">dayai.vip 核心产品 <b>${counts.flagship}</b></button>
            <button type="button" aria-pressed="false" data-filter="tool">打开即用 <b>${counts.tool}</b></button>
            <button type="button" aria-pressed="false" data-filter="skill">含 AI Skill <b>${counts.skill}</b></button>
          </div>
          <p id="filter-status" class="filter-hint" role="status" aria-live="polite">当前显示 ${counts.all} 个项目</p>
        </div>
        ${sections}
      </section>
      <section class="section about-section" id="about">
        <details class="more-box">
          <summary>关于 dayai.vip、开源归属与学习 Fork</summary>
          <div class="more-inner">
            <div class="more-col">
              <h4>关于本站</h4>
              <p>dayai.vip 是独立开发者 <strong>bxfzzti</strong> 的个人产品主页，收录当前公开维护的 ${counts.flagship} 个 dayai.vip 子域产品以及 ${counts.all - counts.flagship} 个开源工具与 AI Skills。本页与 <a href="https://bxfzzti.github.io/" target="_blank" rel="noopener noreferrer">bxfzzti.github.io ↗</a> 保持同源同步，不含第三方统计追踪脚本。</p>
            </div>
            <div class="more-col">
              <h4>开源学习 Fork（保留原作者归属）</h4>
              <ul>${forkList}</ul>
            </div>
          </div>
        </details>
      </section>
    </main>` +
    footer("./");

  return shell({
    title: "dayai.vip · 实用工具与 AI 产品主页",
    description:
      "dayai.vip 旗下产品与开源项目导航：LanDesk 局域网远程桌面、房贷现金流计算器、WiFidoctor 测速与路由调优、一页纸简历、iOS GPS 定位工作台，以及团队抽签与 AI Skills。",
    body,
    prefix: "./",
    canonicalPath: "/",
  });
}

function buildDetail(p) {
  const prefix = "../../";
  const home = "../../";
  const repoUrl = p.repo ? `https://github.com/bxfzzti/${p.repo}` : null;
  const isPureSkill = p.tags.includes("skill") && !p.tags.includes("tool");
  const primaryCall = isPureSkill
    ? `<a class="button" href="#start">一键复制给 AI <span>↓</span></a>`
    : `<a class="button" href="${p.url}" target="_blank" rel="noopener noreferrer">${esc(p.ctaLabel)} <span>↗</span></a>`;

  const startCardBody = isPureSkill
    ? `<div class="start-card-header"><span>复制下面这段话，直接发给你的 AI</span><button class="copy" type="button" data-copy="install-prompt">一键复制</button></div><pre id="install-prompt">${esc(p.prompt)}</pre><p class="copy-hint">适用于 Antigravity、Claude Code、Codex、Cursor 等支持 Skill 的 AI 助手。</p><p class="copy-status" role="status" aria-live="polite"></p>`
    : `<span class="product-icon ${p.tone}">${p.symbol}</span><h3>现在就能直接用。</h3><p>访问 <strong>${esc(p.domain)}</strong> 即可开始使用，无需注册账号，不插入第三方广告。</p><a class="button" href="${p.url}" target="_blank" rel="noopener noreferrer">${esc(p.ctaLabel)} <span>↗</span></a>${
        p.prompt
          ? `<hr class="start-divider"><div class="start-card-header"><span>附带配套 AI Skill（可选）</span><button class="copy" type="button" data-copy="install-prompt">一键复制</button></div><pre id="install-prompt">${esc(p.prompt)}</pre><p class="copy-hint">粘贴发给 Antigravity、Claude Code、Codex 或 Cursor，即可联动深度分析。</p><p class="copy-status" role="status" aria-live="polite"></p>`
          : ""
      }`;

  const related = projects
    .filter((other) => other.id !== p.id)
    .slice(0, 4)
    .map(
      (other) =>
        `<a class="related-item" href="../${other.id}/"><span>${esc(other.domain)}</span><strong>${esc(other.name)}</strong><small>${esc(other.subtitle)}</small></a>`,
    )
    .join("");

  const body =
    header(home, prefix) +
    `<main class="detail">
      <section class="detail-hero section">
        <div class="detail-text">
          <a class="back" href="${home}#projects">← 返回 dayai.vip 主页</a>
          <p class="eyebrow"><span class="live-dot"></span> ${esc(p.status)} · ${esc(p.domain)}</p>
          <p class="product-name"><span class="product-icon ${p.tone}">${p.symbol}</span>${esc(p.name)}</p>
          <h1>${esc(p.headline).replace("\n", "<br>")}</h1>
          <p class="hero-desc">${esc(p.summary)}</p>
          <div class="hero-actions">${primaryCall}${repoUrl ? `<a class="quiet-link" href="${repoUrl}" target="_blank" rel="noopener noreferrer">查看开源仓库 ↗</a>` : ""}</div>
        </div>
        ${visual(p)}
      </section>
      <section id="features" class="section feature-section">
        <p class="eyebrow">核心特性</p>
        <h2>能帮你省下哪些麻烦？</h2>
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
          <h3>使用说明与边界</h3>
          <p>${esc(p.boundary)}</p>
        </div>
        <div>
          <h3>隐私与数据流向</h3>
          <p>${esc(p.privacy)}</p>
        </div>
      </section>
      <section class="section related-section">
        <h2>继续看看其他项目</h2>
        <div class="related-grid">${related}</div>
      </section>
    </main>` +
    footer(home);

  return shell({
    title: `${p.name} · ${p.subtitle} | dayai.vip`,
    description: p.summary,
    body,
    prefix,
    canonicalPath: `/projects/${p.id}/`,
  });
}

function buildNotFound() {
  const body =
    header("/", "/") +
    `<main class="not-found"><p class="eyebrow">404 · 页面不存在</p><h1>没找到这个页面。</h1><p>链接可能已经更新，或者地址输入有误。你可以直接回到 dayai.vip 首页浏览全部 8 个项目。</p><a class="button" href="/">返回 dayai.vip 首页 <span>→</span></a></main>` +
    footer("/");

  return shell({
    title: "页面未找到 · dayai.vip",
    description: "返回 dayai.vip 主页浏览全部实用工具与 AI 产品。",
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

async function collectFiles(rootDir) {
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
  await walk(rootDir);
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

console.log(`Built dayai.vip showcase + ${projects.length} project detail pages.`);
