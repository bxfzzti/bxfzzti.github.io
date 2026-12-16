import { mkdir, writeFile, copyFile, rm, readdir, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { resolve, join, relative, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { siteMeta, projects, forks } from "./projects.mjs";
import { projectsEn } from "./projects-en.mjs";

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

const LOCALES = {
  zh: {
    langAttr: "zh-CN",
    ogLocale: "zh_CN",
    projects,
    basePath: "/",
    switchLabel: "EN",
    switchTitle: "Switch to English",
    navLabel: "全部产品",
    notesLabel: "使用说明",
    ribbonText: "不用注册，没有广告。8 款顺手工具点开即用，数据留在你本地。",
    ribbonLink: "查看隐私说明 ›",
    galleryHeading: `这里一共有 8 款顺手工具，<span>左右滑着看。</span>`,
    galleryHint: "每 4.8 秒自动轮播 · 悬停或聚焦暂停 · 也可左右切换或点下方直达",
    carouselAria: "全部 8 款工具动态展示",
    prevAria: "上一款产品",
    nextAria: "下一款产品",
    tabsAria: "选择预览产品",
    pauseAria: "暂停自动轮播",
    pauseTitle: "暂停 / 播放自动轮播",
    catalogTitle: "全部产品一览",
    catalogDesc: "每款独立解决一个具体问题，点按钮直接上手，或进详情页看 3 步说明。",
    learnMore: "进一步了解",
    viewSource: "查看开源代码",
    viewSteps: "查看上手步骤",
    subHighlights: "亮点",
    subStart: "上手步骤",
    subPrivacy: "隐私与边界",
    whyKicker: "为什么好用",
    whyTitle: "用它能省下哪些麻烦。",
    startKicker: "上手方式",
    startTitle: "3 步就能用起来。",
    startReadyTitle: "现在就能开始用。",
    startReadyDesc: "不需要注册登录，也没有广告弹窗，直接打开即可体验。",
    copyAiHeader: "复制这段话，发给你的 AI 助手",
    copyAiBtn: "一键复制",
    copyAiHint: "支持 Antigravity、Claude Code、Codex、Cursor 等可读取链接的 AI 助手。",
    companionHeader: "也可以发给你的 AI 助手配合用",
    companionBtn: "复制给 AI",
    boundaryTitle: "用之前先说清楚",
    privacyTitle: "你的数据会不会被上传？",
    relatedTitle: "继续看看其他工具",
    relatedMore: "进一步了解 ›",
    homeTitle: "dayai.vip · 顺手好用的工具，打开即用",
    homeDesc:
      "不用注册、没有广告的 8 款顺手工具：LanDesk 局域网远程控 Mac、房贷现金流、一页纸简历、WiFidoctor 测速调路由、iOS GPS 定位调试、团队抽签，以及内容创作流与搜索路由 AI 指令。",
    footerCols: ["网页直接用", "电脑连设备", "发给 AI 用", "了解更多"],
    detailSuffix: " 详情",
    githubHome: "GitHub 开源主页 ↗",
    footerLeft: "顺手好用的工具，打开即用。",
    footerRight: "无广告 · 免注册 · 隐私留在本地",
    footnotesAria: "使用与隐私说明",
    footnotes: (forkLinks) => [
      "无需注册账号，全站无广告与跨站追踪脚本（仅使用 Cloudflare 无 Cookie 匿名访问计数）；房贷现金流、一页纸简历、WiFidoctor 与团队抽签点开浏览器即可直接使用。",
      "隐私优先：你的房贷金额、抽签名单、局域网远程画面与 iPhone USB 定位通信均留在你自己的设备或局域网本地，不会上传云端保存。",
      "费用透明：除 iOS GPS 定位工作台提供每周 1 次免费体验（5 分钟）、超出按次 ¥0.99 用于覆盖边缘服务成本外，其余工具全部免费。",
      `代码透明：主力产品开源托管于 <a href="${siteMeta.githubProfile}" target="_blank" rel="noopener noreferrer">GitHub</a>，随时可自行审阅或部署；延伸开源学习 Fork 保留原作者归属：${forkLinks}。`,
    ],
    forkJoin: (f) =>
      `<a href="${f.repo}" target="_blank" rel="noopener noreferrer">${esc(f.name)}</a>（上游：<a href="${f.upstreamUrl}" target="_blank" rel="noopener noreferrer">${esc(f.upstreamName)}</a>）`,
    notFoundH1: "你要找的页面不存在。",
    notFoundDesc: "链接可能已经更新，回到首页看看哪款工具正合手。",
    notFoundBtn: "回到 dayai.vip 首页",
    notFoundTitle: "页面未找到 · dayai.vip",
  },
  en: {
    langAttr: "en",
    ogLocale: "en_US",
    projects: projectsEn,
    basePath: "/en/",
    switchLabel: "中文",
    switchTitle: "切换到中文",
    navLabel: "All products",
    notesLabel: "Notes",
    ribbonText: "No sign-up. No ads. 8 practical tools ready to use—your data stays local.",
    ribbonLink: "Privacy notes ›",
    galleryHeading: `8 practical tools, <span>ready to swipe.</span>`,
    galleryHint: "Auto-switches every 4.8s · Pauses on hover · Swipe or pick any tool below",
    carouselAria: "Interactive showcase of all 8 tools",
    prevAria: "Previous tool",
    nextAria: "Next tool",
    tabsAria: "Choose a tool to preview",
    pauseAria: "Pause auto-play",
    pauseTitle: "Pause / Play showcase",
    catalogTitle: "All tools at a glance",
    catalogDesc: "Each built for one real job. Open directly, or explore the 3-step guide.",
    learnMore: "Learn more",
    viewSource: "View Source",
    viewSteps: "3-Step Guide",
    subHighlights: "Highlights",
    subStart: "Quick Start",
    subPrivacy: "Privacy",
    whyKicker: "Why it helps",
    whyTitle: "Built to save real time.",
    startKicker: "Getting started",
    startTitle: "Up and running in 3 steps.",
    startReadyTitle: "Ready whenever you are.",
    startReadyDesc: "No account sign-up and no ad popups—open directly and start right away.",
    copyAiHeader: "Copy and send to your AI assistant",
    copyAiBtn: "Copy Prompt",
    copyAiHint: "Works with Antigravity, Claude Code, Codex, Cursor, and other Skill-ready assistants.",
    companionHeader: "Optional companion AI Skill",
    companionBtn: "Copy for AI",
    boundaryTitle: "Good to know",
    privacyTitle: "Does your data stay private?",
    relatedTitle: "Explore more tools",
    relatedMore: "Learn more ›",
    homeTitle: "dayai.vip · Practical tools, ready to use",
    homeDesc:
      "8 ad-free, no-signup tools: LanDesk Mac LAN remote desktop, Mortgage Cashflow calculator, One-Page Resume studio, WiFidoctor speedtest & router tuner, iOS GPS studio, Team Lottery, plus AI writing & research Skills.",
    footerCols: ["Web Tools", "Desktop & Device", "For Your AI", "More"],
    detailSuffix: " Guide",
    githubHome: "GitHub Open Source ↗",
    footerLeft: "Practical tools, ready to use.",
    footerRight: "No ads · No sign-up · Local-first privacy",
    footnotesAria: "Usage and privacy notes",
    footnotes: (forkLinks) => [
      "No account sign-up, no third-party ads, and no cross-site trackers (only privacy-first, cookieless Cloudflare Web Analytics counts). Mortgage Cashflow, One-Page Resume, WiFidoctor, and Team Lottery work straight in your browser.",
      "Privacy-first: your mortgage figures, team rosters, LAN screen streams, and iPhone USB location commands stay on your own device or local network.",
      "Transparent pricing: every tool is free except iOS GPS Studio, which offers 1 free 5-minute session every week and ¥0.99 per extra session to cover edge infrastructure.",
      `Open and auditable: flagship open-source projects live on <a href="${siteMeta.githubProfile}" target="_blank" rel="noopener noreferrer">GitHub</a>; learning forks preserve upstream attribution: ${forkLinks}.`,
    ],
    forkJoin: (f) =>
      `<a href="${f.repo}" target="_blank" rel="noopener noreferrer">${esc(f.nameEn || f.name)}</a> (upstream: <a href="${f.upstreamUrl}" target="_blank" rel="noopener noreferrer">${esc(f.upstreamName)}</a>)`,
    notFoundH1: "This page couldn't be found.",
    notFoundDesc: "The link may have moved. Head back home to browse all 8 tools.",
    notFoundBtn: "Back to dayai.vip",
    notFoundTitle: "Page Not Found · dayai.vip",
  },
};

function globalNav({ t, home, assetPrefix, switchHref, darkBar = false, isHome = false }) {
  const navItems = t.projects
    .map((p) => {
      const href = isHome ? `#${p.id}` : `${home}projects/${p.id}/`;
      return `<a href="${href}">${esc(p.navLabel)}</a>`;
    })
    .join("");
  return `<header class="apple-nav${darkBar ? " is-dark" : ""}">
    <div class="apple-nav-inner">
      <a class="apple-brand" href="${home}" aria-label="${esc(siteMeta.brand)}">
        <img src="${assetPrefix}assets/icon.svg" alt="" width="20" height="20">
        <span>${esc(siteMeta.brand)}</span>
      </a>
      <nav class="apple-nav-links" aria-label="${esc(t.navLabel)}">${navItems}</nav>
      <div class="apple-nav-actions">
        <a class="apple-nav-extra" href="${home}#notes">${esc(t.notesLabel)}</a>
        <a class="lang-switch" href="${switchHref}" title="${esc(t.switchTitle)}">${esc(t.switchLabel)}</a>
      </div>
    </div>
  </header>`;
}

function appleFooter({ t, home, isHome = false }) {
  const detailLink = (id) => (isHome ? `projects/${id}/` : `${home}projects/${id}/`);
  const colWeb = t.projects
    .filter((p) => p.category === "web")
    .map((p) => `<li><a href="${p.url}" target="_blank" rel="noopener noreferrer">${esc(p.name)}</a></li>`)
    .join("");
  const colDesktop = t.projects
    .filter((p) => p.category === "desktop")
    .map((p) => `<li><a href="${p.url}" target="_blank" rel="noopener noreferrer">${esc(p.name)}</a></li>`)
    .join("");
  const colAI = t.projects
    .filter((p) => p.category === "ai")
    .map((p) => `<li><a href="${detailLink(p.id)}">${esc(p.name)}</a></li>`)
    .join("");
  const colDetail = t.projects
    .slice(0, 4)
    .map((p) => `<li><a href="${detailLink(p.id)}">${esc(p.name)}${esc(t.detailSuffix)}</a></li>`)
    .join("");
  const forkLinks = forks.map(t.forkJoin).join(" · ");
  const notesHtml = t.footnotes(forkLinks).map((line) => `<li>${line}</li>`).join("");

  return `<footer class="apple-footer" id="notes">
    <div class="apple-footer-inner">
      <section class="footnotes" aria-label="${esc(t.footnotesAria)}">
        <ol>${notesHtml}</ol>
      </section>
      <div class="footer-cols">
        <div>
          <h3>${esc(t.footerCols[0])}</h3>
          <ul>${colWeb}</ul>
        </div>
        <div>
          <h3>${esc(t.footerCols[1])}</h3>
          <ul>${colDesktop}</ul>
        </div>
        <div>
          <h3>${esc(t.footerCols[2])}</h3>
          <ul>${colAI}</ul>
        </div>
        <div>
          <h3>${esc(t.footerCols[3])}</h3>
          <ul>${colDetail}<li><a href="${siteMeta.githubProfile}" target="_blank" rel="noopener noreferrer">${esc(t.githubHome)}</a></li></ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>${esc(siteMeta.brand)} · ${esc(t.footerLeft)}</span>
        <span>${esc(t.footerRight)}</span>
      </div>
    </div>
  </footer>`;
}

function shell({ t, title, description, body, assetPrefix = "./", canonicalPath = "/", altZhPath = "/", altEnPath = "/en/", themeColor = "#ffffff" }) {
  const canonicalUrl = `${siteMeta.canonicalOrigin}${canonicalPath}`;
  const zhUrl = `${siteMeta.canonicalOrigin}${altZhPath}`;
  const enUrl = `${siteMeta.canonicalOrigin}${altEnPath}`;
  const ogImageUrl = `${siteMeta.canonicalOrigin}/assets/og.jpg`;
  return `<!doctype html><html lang="${t.langAttr}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="${themeColor}"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${esc(canonicalUrl)}"><link rel="alternate" hreflang="zh-CN" href="${esc(zhUrl)}"><link rel="alternate" hreflang="en" href="${esc(enUrl)}"><link rel="alternate" hreflang="x-default" href="${esc(zhUrl)}"><meta property="og:type" content="website"><meta property="og:site_name" content="${esc(siteMeta.brand)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${esc(canonicalUrl)}"><meta property="og:image" content="${esc(ogImageUrl)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="${t.ogLocale}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${esc(ogImageUrl)}"><link rel="icon" href="${assetPrefix}assets/icon.svg" type="image/svg+xml"><link rel="stylesheet" href="${assetPrefix}assets/styles.css?v=${CSS_VER}"></head><body>${body}<div id="copy-toast" class="copy-toast" role="status" aria-live="polite"></div><script src="${assetPrefix}assets/app.js?v=${JS_VER}" defer></script></body></html>`;
}

function actionPair(t, p, isDetail = false, alignLeft = false) {
  const isAI = p.category === "ai";
  const primaryBtn = isAI
    ? `<button class="ap-btn ap-btn-solid" type="button" data-copy-text="${esc(p.prompt)}">${esc(p.ctaLabel)}</button>`
    : `<a class="ap-btn ap-btn-solid" href="${p.url}" target="_blank" rel="noopener noreferrer">${esc(p.ctaLabel)}</a>`;
  const secondaryBtn = isDetail
    ? p.repo
      ? `<a class="ap-btn ap-btn-outline" href="https://github.com/bxfzzti/${p.repo}" target="_blank" rel="noopener noreferrer">${esc(t.viewSource)}</a>`
      : `<a class="ap-btn ap-btn-outline" href="#start">${esc(t.viewSteps)}</a>`
    : `<a class="ap-btn ap-btn-outline" href="projects/${p.id}/">${esc(t.learnMore)}</a>`;
  return `<div class="ap-cta-row${alignLeft ? " is-left" : ""}">${primaryBtn}${secondaryBtn}</div>`;
}

function buildCarouselSlide(t, p, idx) {
  return `<article class="c-slide theme-${p.theme} ${p.stageClass}${idx === 0 ? " is-active" : ""}" data-slide-index="${idx}" aria-label="${esc(p.name)}">
    <div class="c-slide-copy">
      <p class="c-kicker">${esc(p.kicker)}</p>
      <h2 class="c-title">${esc(p.name)}</h2>
      <p class="c-sub">${esc(p.heroSub)}</p>
      <p class="c-note">${esc(p.heroNote)}</p>
      ${actionPair(t, p, false, true)}
    </div>
    <div class="c-slide-art">${p.artwork.trim()}</div>
  </article>`;
}

function buildTileUnit(t, p) {
  return `<article class="promo-tile theme-${p.theme} ${p.stageClass}" id="${p.id}">
    <div class="tile-copy">
      <p class="tile-kicker">${esc(p.kicker)}</p>
      <h2 class="tile-title">${esc(p.name)}</h2>
      <p class="tile-sub">${esc(p.heroSub)}</p>
      <p class="tile-intro">${esc(p.cardIntro)}</p>
      ${actionPair(t, p)}
    </div>
    <div class="tile-stage">${p.artwork.trim()}</div>
  </article>`;
}

function buildIndex(localeKey) {
  const t = LOCALES[localeKey];
  const isEn = localeKey === "en";
  const assetPrefix = isEn ? "../" : "./";
  const switchHref = isEn ? "../" : "en/";

  const slides = t.projects.map((p, i) => buildCarouselSlide(t, p, i)).join("");
  const tabs = t.projects
    .map(
      (p, i) =>
        `<button type="button" class="c-tab${i === 0 ? " is-active" : ""}" data-go-slide="${i}" aria-pressed="${i === 0 ? "true" : "false"}"><span>${esc(p.navLabel)}</span><i class="c-progress" aria-hidden="true"></i></button>`,
    )
    .join("");

  const body =
    globalNav({ t, home: "./", assetPrefix, switchHref, darkBar: false, isHome: true }) +
    `<div class="ribbon">${esc(t.ribbonText)}<a href="#notes">${esc(t.ribbonLink)}</a></div>
    <main class="storefront">
      <section class="gallery-hero" id="showcase" aria-label="${esc(t.carouselAria)}">
        <div class="gallery-head">
          <h1>${t.galleryHeading}</h1>
          <p class="gallery-hint">${esc(t.galleryHint)}</p>
        </div>
        <div class="carousel-shell" data-carousel tabindex="0" aria-roledescription="carousel" aria-label="${esc(t.carouselAria)}">
          <div class="carousel-viewport">
            <div class="carousel-track">${slides}</div>
          </div>
          <button class="c-arrow c-prev" type="button" aria-label="${esc(t.prevAria)}">‹</button>
          <button class="c-arrow c-next" type="button" aria-label="${esc(t.nextAria)}">›</button>
        </div>
        <div class="carousel-controls">
          <div class="c-tabs" role="group" aria-label="${esc(t.tabsAria)}">${tabs}</div>
          <button class="c-toggle" type="button" data-carousel-toggle aria-label="${esc(t.pauseAria)}" title="${esc(t.pauseTitle)}">⏸</button>
        </div>
      </section>
      <section class="catalog-section" id="catalog" aria-label="${esc(t.catalogTitle)}">
        <div class="catalog-head">
          <h2>${esc(t.catalogTitle)}</h2>
          <p>${esc(t.catalogDesc)}</p>
        </div>
        <div class="promo-grid">
          ${t.projects.map((p) => buildTileUnit(t, p)).join("")}
        </div>
      </section>
    </main>` +
    appleFooter({ t, home: "./", isHome: true });

  return shell({
    t,
    title: t.homeTitle,
    description: t.homeDesc,
    body,
    assetPrefix,
    canonicalPath: isEn ? "/en/" : "/",
    altZhPath: "/",
    altEnPath: "/en/",
    themeColor: "#ffffff",
  });
}

function buildDetail(localeKey, p) {
  const t = LOCALES[localeKey];
  const isEn = localeKey === "en";
  const home = "../../";
  const assetPrefix = isEn ? "../../../" : "../../";
  const switchHref = isEn ? `../../../projects/${p.id}/` : `../../en/projects/${p.id}/`;
  const isAI = p.category === "ai";

  const subNavCta = isAI
    ? `<button class="subnav-cta" type="button" data-copy-text="${esc(p.prompt)}">${esc(p.ctaLabel)}</button>`
    : `<a class="subnav-cta" href="${p.url}" target="_blank" rel="noopener noreferrer">${esc(p.ctaLabel)}</a>`;

  const specStrip = (p.specs || [])
    .map(([big, label]) => `<div><strong>${esc(big)}</strong><span>${esc(label)}</span></div>`)
    .join("");

  const startRight = isAI
    ? `<div class="start-card-top"><span>${esc(t.copyAiHeader)}</span><button class="ap-btn ap-btn-solid ap-btn-sm" type="button" data-copy="install-prompt">${esc(t.copyAiBtn)}</button></div><pre id="install-prompt">${esc(p.prompt)}</pre><p class="start-hint">${esc(t.copyAiHint)}</p>`
    : `<h3>${esc(t.startReadyTitle)}</h3><p>${esc(t.startReadyDesc)}</p><a class="ap-btn ap-btn-solid" href="${p.url}" target="_blank" rel="noopener noreferrer">${esc(p.ctaLabel)} ↗</a>${
        p.prompt
          ? `<hr class="start-hr"><div class="start-card-top"><span>${esc(t.companionHeader)}</span><button class="ap-btn ap-btn-outline ap-btn-sm" type="button" data-copy="install-prompt">${esc(t.companionBtn)}</button></div>${p.promptNote ? `<p class="start-note">${esc(p.promptNote)}</p>` : ""}<pre id="install-prompt">${esc(p.prompt)}</pre>`
          : ""
      }`;

  const related = t.projects
    .filter((o) => o.id !== p.id)
    .slice(0, 4)
    .map(
      (o) =>
        `<a class="rel-tile theme-${o.theme}" href="../${o.id}/"><strong>${esc(o.name)}</strong><span>${esc(o.heroSub)}</span><em>${esc(t.relatedMore)}</em></a>`,
    )
    .join("");

  const body =
    globalNav({ t, home, assetPrefix, switchHref, darkBar: p.theme === "dark", isHome: false }) +
    `<div class="product-subnav theme-${p.theme}">
      <div class="product-subnav-inner">
        <a class="subnav-name" href="#top">${esc(p.name)}</a>
        <div class="subnav-right">
          <a href="#highlights">${esc(t.subHighlights)}</a>
          <a href="#start">${esc(t.subStart)}</a>
          <a href="#privacy">${esc(t.subPrivacy)}</a>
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
          ${actionPair(t, p, true)}
        </div>
        <div class="unit-stage">${p.artwork.trim()}</div>
      </section>
      <section class="spec-band theme-${p.theme}">
        <div class="spec-grid">${specStrip}</div>
      </section>
      <section id="highlights" class="detail-section bg-white">
        <div class="detail-container">
          <p class="sec-kicker">${esc(t.whyKicker)}</p>
          <h2 class="sec-title">${esc(t.whyTitle)}</h2>
          <div class="bento-three">
            ${p.features
              .map(
                ([h, desc], idx) =>
                  `<article class="bento-card"><span>0${idx + 1}</span><h3>${esc(h)}</h3><p>${esc(desc)}</p></article>`,
              )
              .join("")}
          </div>
        </div>
      </section>
      <section id="start" class="detail-section bg-gray">
        <div class="detail-container start-two">
          <div>
            <p class="sec-kicker">${esc(t.startKicker)}</p>
            <h2 class="sec-title">${esc(t.startTitle)}</h2>
            <ol class="step-list">${p.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
          </div>
          <div class="start-panel">${startRight}</div>
        </div>
      </section>
      <section id="privacy" class="detail-section bg-white">
        <div class="detail-container privacy-two">
          <div>
            <h3>${esc(t.boundaryTitle)}</h3>
            <p>${esc(p.boundary)}</p>
          </div>
          <div>
            <h3>${esc(t.privacyTitle)}</h3>
            <p>${esc(p.privacy)}</p>
          </div>
        </div>
      </section>
      <section class="detail-section bg-gray">
        <div class="detail-container">
          <h2 class="rel-title">${esc(t.relatedTitle)}</h2>
          <div class="rel-grid">${related}</div>
        </div>
      </section>
    </main>` +
    appleFooter({ t, home, isHome: false });

  return shell({
    t,
    title: `${p.name} · ${p.heroSub} | dayai.vip`,
    description: p.summary,
    body,
    assetPrefix,
    canonicalPath: isEn ? `/en/projects/${p.id}/` : `/projects/${p.id}/`,
    altZhPath: `/projects/${p.id}/`,
    altEnPath: `/en/projects/${p.id}/`,
    themeColor: p.theme === "dark" ? "#000000" : "#f5f5f7",
  });
}

function buildNotFound() {
  const t = LOCALES.zh;
  const body =
    globalNav({ t, home: "/", assetPrefix: "/", switchHref: "/en/", darkBar: false, isHome: false }) +
    `<main class="not-found"><p class="detail-kicker">404</p><h1>${esc(t.notFoundH1)}</h1><p>${esc(t.notFoundDesc)}</p><div class="ap-cta-row"><a class="ap-btn ap-btn-solid" href="/">${esc(t.notFoundBtn)}</a><a class="ap-btn ap-btn-outline" href="/en/">English Home</a></div></main>` +
    appleFooter({ t, home: "/", isHome: false });

  return shell({
    t,
    title: t.notFoundTitle,
    description: t.homeDesc,
    body,
    assetPrefix: "/",
    canonicalPath: "/",
    altZhPath: "/",
    altEnPath: "/en/",
    themeColor: "#f5f5f7",
  });
}

function buildSitemap() {
  const urls = [
    `${siteMeta.canonicalOrigin}/`,
    `${siteMeta.canonicalOrigin}/en/`,
    ...projects.map((p) => `${siteMeta.canonicalOrigin}/projects/${p.id}/`),
    ...projectsEn.map((p) => `${siteMeta.canonicalOrigin}/en/projects/${p.id}/`),
  ];
  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n") +
    `\n</urlset>\n`
  );
}

async function copyStaticAssets(targetDir) {
  await mkdir(join(targetDir, "assets"), { recursive: true });
  for (const name of ["styles.css", "app.js", "icon.svg", "og.jpg"]) {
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
await writeFile(join(dist, "index.html"), buildIndex("zh"));
await mkdir(join(dist, "en"), { recursive: true });
await writeFile(join(dist, "en", "index.html"), buildIndex("en"));
await writeFile(join(dist, "404.html"), buildNotFound());
await writeFile(join(dist, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${siteMeta.canonicalOrigin}/sitemap.xml\n`);
await writeFile(join(dist, "sitemap.xml"), buildSitemap());
await writeFile(join(dist, ".nojekyll"), "");

for (const p of projects) {
  const dir = join(dist, "projects", p.id);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "index.html"), buildDetail("zh", p));
}

for (const p of projectsEn) {
  const dir = join(dist, "en", "projects", p.id);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "index.html"), buildDetail("en", p));
}

const bundleFlagIdx = process.argv.indexOf("--worker-bundle");
if (bundleFlagIdx !== -1 && process.argv[bundleFlagIdx + 1]) {
  const bundlePath = resolve(process.argv[bundleFlagIdx + 1]);
  const allFiles = await collectFiles(dist);
  const routes = {};
  const binaryRoutes = {};
  for (const full of allFiles) {
    const rel = relative(dist, full).replaceAll("\\", "/");
    if (rel === ".nojekyll") continue;
    const routeKey = rel === "index.html"
      ? "/"
      : rel.endsWith("/index.html")
        ? `/${rel.slice(0, -"index.html".length)}`
        : `/${rel}`;
    if (/\.(?:jpg|jpeg|png|webp|ico)$/i.test(rel)) {
      const buf = await readFile(full);
      binaryRoutes[routeKey] = buf.toString("base64");
    } else {
      routes[routeKey] = await readFile(full, "utf8");
    }
  }
  await mkdir(dirname(bundlePath), { recursive: true });
  const ts =
    `// Auto-generated by ../build.mjs — do not edit directly.\n` +
    `export const SITE_FILES: Record<string, string> = ${JSON.stringify(routes, null, 2)};\n` +
    `export const SITE_BINARY_FILES: Record<string, string> = ${JSON.stringify(binaryRoutes, null, 2)};\n`;
  await writeFile(bundlePath, ts);
  console.log(
    `Generated Cloudflare Worker bundle (${Object.keys(routes).length} text + ${Object.keys(binaryRoutes).length} binary routes) -> ${bundlePath}`,
  );
}

console.log(`Built bilingual (zh-CN + en) dayai.vip: 2 homepages + ${projects.length * 2} product pages.`);
