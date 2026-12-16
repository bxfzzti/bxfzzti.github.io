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
    ribbonText: "不用注册，无弹窗打扰。8 款顺手工具点开即用，核心数据留在你本地。",
    ribbonLink: "隐私政策 ›",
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
    privacyLabel: "隐私政策",
    aboutLabel: "关于与联系",
    githubHome: "GitHub 开源主页 ↗",
    footerLeft: "顺手好用的工具，打开即用。",
    footerRight: "免注册 · 无弹窗 · 隐私优先",
    footnotesAria: "使用与隐私说明",
    footnotes: (forkLinks) => [
      "无需注册账号，全站坚持无弹窗打扰；房贷现金流、一页纸简历、WiFidoctor 与团队抽签点开浏览器即可直接使用。为持续覆盖免费边缘服务与域名成本，部分页面在合规前提下可能展示少量克制的静态赞助或 Google AdSense 广告（详见隐私政策）。",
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
    ribbonText: "No sign-up. No popups. 8 practical tools ready to use—core data stays local.",
    ribbonLink: "Privacy Policy ›",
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
    privacyLabel: "Privacy Policy",
    aboutLabel: "About & Contact",
    githubHome: "GitHub Open Source ↗",
    footerLeft: "Practical tools, ready to use.",
    footerRight: "No sign-up · No popups · Privacy-first",
    footnotesAria: "Usage and privacy notes",
    footnotes: (forkLinks) => [
      "No account sign-up and no intrusive popups. Mortgage Cashflow, One-Page Resume, WiFidoctor, and Team Lottery work straight in your browser. To keep free hosting sustainable, selected pages may display limited, non-intrusive static placements or Google AdSense ads (see Privacy Policy).",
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
  const privacyHref = isHome ? "privacy/" : `${home}privacy/`;
  const aboutHref = isHome ? "about/" : `${home}about/`;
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
          <ul>${colDetail}<li><a href="${aboutHref}">${esc(t.aboutLabel)}</a></li><li><a href="${privacyHref}">${esc(t.privacyLabel)}</a></li><li><a href="${siteMeta.githubProfile}" target="_blank" rel="noopener noreferrer">${esc(t.githubHome)}</a></li></ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>${esc(siteMeta.brand)} · ${esc(t.footerLeft)}</span>
        <span class="footer-legal-links"><a href="${aboutHref}">${esc(t.aboutLabel)}</a><a href="${privacyHref}">${esc(t.privacyLabel)}</a><span>${esc(t.footerRight)}</span></span>
      </div>
    </div>
  </footer>`;
}

function shell({ t, title, description, body, assetPrefix = "./", canonicalPath = "/", altZhPath = "/", altEnPath = "/en/", themeColor = "#ffffff" }) {
  const canonicalUrl = `${siteMeta.canonicalOrigin}${canonicalPath}`;
  const zhUrl = `${siteMeta.canonicalOrigin}${altZhPath}`;
  const enUrl = `${siteMeta.canonicalOrigin}${altEnPath}`;
  const ogImageUrl = `${siteMeta.canonicalOrigin}/assets/og.jpg`;
  const pubId = String(siteMeta.adsensePubId || "").trim();
  const adsenseMeta = /^pub-\d{16}$/.test(pubId)
    ? `<meta name="google-adsense-account" content="ca-${pubId}">`
    : "";
  return `<!doctype html><html lang="${t.langAttr}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="${themeColor}"><title>${esc(title)}</title><meta name="description" content="${esc(description)}">${adsenseMeta}<link rel="canonical" href="${esc(canonicalUrl)}"><link rel="alternate" hreflang="zh-CN" href="${esc(zhUrl)}"><link rel="alternate" hreflang="en" href="${esc(enUrl)}"><link rel="alternate" hreflang="x-default" href="${esc(zhUrl)}"><meta property="og:type" content="website"><meta property="og:site_name" content="${esc(siteMeta.brand)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${esc(canonicalUrl)}"><meta property="og:image" content="${esc(ogImageUrl)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="${t.ogLocale}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${esc(ogImageUrl)}"><link rel="icon" href="${assetPrefix}assets/icon.svg" type="image/svg+xml"><link rel="stylesheet" href="${assetPrefix}assets/styles.css?v=${CSS_VER}"></head><body>${body}<div id="copy-toast" class="copy-toast" role="status" aria-live="polite"></div><script src="${assetPrefix}assets/app.js?v=${JS_VER}" defer></script></body></html>`;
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
    `<div class="ribbon">${esc(t.ribbonText)}<a href="privacy/">${esc(t.ribbonLink)}</a></div>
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

function buildPrivacyPage(localeKey) {
  const t = LOCALES[localeKey];
  const isEn = localeKey === "en";
  const home = "../";
  const assetPrefix = isEn ? "../../" : "../";
  const switchHref = isEn ? "../../privacy/" : "../en/privacy/";
  const aboutHref = "../about/";

  const content = isEn
    ? `<main class="doc-page">
      <section class="doc-hero">
        <div class="doc-hero-inner">
          <p class="detail-kicker">Privacy Policy</p>
          <h1>Privacy &amp; Data Policy</h1>
          <p class="doc-lead">This Privacy Policy explains how dayai.vip and its subdomains (including speedtest.dayai.vip, home.dayai.vip, resume.dayai.vip, desk.dayai.vip, gps.dayai.vip, and draw.dayai.vip) handle data, analytics, cookies, and advertising.</p>
          <p class="doc-updated">Last updated: December 16, 2026</p>
        </div>
      </section>
      <div class="doc-body">
        <div class="doc-body-inner">
          <section class="doc-section">
            <h2>1. Local-First Principle &amp; Zero Account Registration</h2>
            <p>All tools under dayai.vip are designed to work without account registration or login. Core user inputs—such as mortgage figures, resume drafts, lottery rosters, LAN remote screen streams, and local Wi-Fi diagnostics—are processed locally on your device or local network and are never stored in a user database.</p>
          </section>
          <section class="doc-section">
            <h2>2. Minimal Edge Telemetry &amp; Analytics</h2>
            <ul>
              <li><strong>Cookieless Web Analytics:</strong> We use Cloudflare Web Analytics to measure aggregate page views, referrers, country/region distribution, and device categories without setting tracking cookies or cross-site identifiers.</li>
              <li><strong>Real-Time Masked Metadata (WiFidoctor Speedtest):</strong> When you visit <a href="https://speedtest.dayai.vip" target="_blank" rel="noopener noreferrer">speedtest.dayai.vip</a>, the stateless Cloudflare Worker endpoint <code>/api/meta</code> reads Cloudflare edge headers solely to return a masked IP address (e.g., <code>x.x.x.xxx</code>) and ISP/ASN label for client-side diagnostics. No IP addresses or speedtest results are written to persistent storage.</li>
              <li><strong>Standard Edge Logs:</strong> Standard HTTP request status codes and route paths may appear transiently in edge operational logs for abuse prevention and uptime monitoring.</li>
            </ul>
          </section>
          <section class="doc-section">
            <h2>3. Third-Party Advertising &amp; Cookies (Google AdSense)</h2>
            <p>To keep free browser tools sustainable without intrusive popups or paywalls, dayai.vip and its subdomains may display limited, clearly separated static advertisements served by <strong>Google AdSense</strong> and its certified ad technology partners.</p>
            <ul>
              <li>Third-party vendors, including Google, may use cookies or device identifiers to serve ads based on a user's prior visits to this website or other websites on the internet.</li>
              <li>Google's use of advertising cookies enables it and its partners to serve relevant ads and measure ad performance and fraud prevention.</li>
              <li><strong>How to opt out:</strong> Visitors may opt out of personalized advertising at any time via <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>, learn more at <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Google Privacy &amp; Terms (Advertising)</a>, or manage cookies directly in their browser settings.</li>
            </ul>
          </section>
          <section class="doc-section">
            <h2>4. External Links &amp; Open-Source Transparency</h2>
            <p>Our tools include outbound links to third-party public test nodes (such as public CDNs or university speedtest sites) and open-source repositories on <a href="${siteMeta.githubProfile}" target="_blank" rel="noopener noreferrer">GitHub</a>. Those external services operate under their own privacy policies.</p>
          </section>
          <section class="doc-section">
            <h2>5. Contact &amp; Policy Updates</h2>
            <p>We may update this Privacy Policy whenever our infrastructure or monetization configuration changes, with the revision date reflected at the top of this page. For privacy inquiries, data concerns, or security reports, please visit our <a href="${aboutHref}">About &amp; Contact</a> page or open an issue at <a href="https://github.com/bxfzzti/WiFidoctor/issues" target="_blank" rel="noopener noreferrer">GitHub Issues</a>.</p>
          </section>
        </div>
      </div>
    </main>`
    : `<main class="doc-page">
      <section class="doc-hero">
        <div class="doc-hero-inner">
          <p class="detail-kicker">隐私政策 · Privacy Policy</p>
          <h1>隐私与数据使用说明</h1>
          <p class="doc-lead">本政策说明 dayai.vip 主站及旗下工具子域名（包括 speedtest.dayai.vip、home.dayai.vip、resume.dayai.vip、desk.dayai.vip、gps.dayai.vip、draw.dayai.vip）在本地计算、匿名访问统计、Cookie 与第三方广告方面的边界与做法。</p>
          <p class="doc-updated">最后更新日期：2026 年 12 月 16 日</p>
        </div>
      </section>
      <div class="doc-body">
        <div class="doc-body-inner">
          <section class="doc-section">
            <h2>1. 本地优先与零账号原则</h2>
            <p>dayai.vip 旗下工具均无需注册或登录账号即可使用。你的房贷现金流参数、一页纸简历内容、团队抽签名单、LanDesk 局域网远程画面以及本机网络诊断输出，均优先在你的浏览器或局域网本地处理，服务端不建立用户资料库，也不上传保存你的私密输入。</p>
          </section>
          <section class="doc-section">
            <h2>2. 最小化边缘统计与匿名运行数据</h2>
            <ul>
              <li><strong>无 Cookie 聚合统计：</strong>本站使用 Cloudflare Web Analytics 了解页面访问量、来源、地区分布与设备类型，仅作站点运维与体验优化，不写入跨站追踪 Cookie。</li>
              <li><strong>WiFidoctor 测速出口识别：</strong>访问 <a href="https://speedtest.dayai.vip" target="_blank" rel="noopener noreferrer">speedtest.dayai.vip</a> 时，无状态 Cloudflare Worker 接口 <code>/api/meta</code> 仅实时读取边缘头并返回脱敏 IP（如 <code>x.x.x.xxx</code>）与运营商归属，供浏览器端判断是否走代理，服务端无数据库、不落盘保存任何完整 IP 或测速记录。</li>
              <li><strong>基础运行日志：</strong>边缘节点仅记录最简路由状态码用于防刷与故障排查。</li>
            </ul>
          </section>
          <section class="doc-section">
            <h2>3. 第三方广告与 Cookie 说明（Google AdSense）</h2>
            <p>为持续覆盖域名与 Cloudflare 边缘托管成本、保持核心工具长期免费开放，dayai.vip 及部分工具子域名可能接入 <strong>Google AdSense</strong>，仅在克制的固定位置展示静态广告（不投放弹窗或强制遮挡广告）。</p>
            <ul>
              <li>包括 Google 在内的第三方广告供应商可能使用 Cookie 或设备标识符，根据你此前对本站或其他网站的访问记录来展示与衡量广告效果。</li>
              <li>Google 使用广告 Cookie 以便其及合作伙伴为你提供更相关的广告并防范无效流量。</li>
              <li><strong>关闭与管理方式：</strong>你可以随时前往 <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google 广告设置</a> 关闭个性化广告，或在 <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Google 隐私与条款（广告技术说明）</a> 了解详情，亦可在浏览器设置中限制或清除第三方 Cookie。</li>
            </ul>
          </section>
          <section class="doc-section">
            <h2>4. 开源透明与外部链接</h2>
            <p>本站主力工具源码公开托管于 <a href="${siteMeta.githubProfile}" target="_blank" rel="noopener noreferrer">GitHub</a>。当你通过测速或说明页访问外部公共节点或第三方站点时，其数据处理适用对应外部站点的隐私政策。</p>
          </section>
          <section class="doc-section">
            <h2>5. 政策更新与联系渠道</h2>
            <p>若站点功能或广告配置发生实质性变更，我们将同步更新本页面顶部的修订日期。如对隐私、数据边界或安全存在任何疑问，请访问 <a href="${aboutHref}">关于与联系</a> 页面，或直接在 <a href="https://github.com/bxfzzti/WiFidoctor/issues" target="_blank" rel="noopener noreferrer">GitHub Issues</a> 留言反馈。</p>
          </section>
        </div>
      </div>
    </main>`;

  return shell({
    t,
    title: isEn ? "Privacy Policy · dayai.vip" : "隐私政策 · dayai.vip",
    description: isEn
      ? "Privacy policy, local-first data principles, Cloudflare Web Analytics, and Google AdSense cookie disclosures for dayai.vip."
      : "dayai.vip 及旗下免费工具站点的隐私政策、本地优先原则、匿名统计与 Google AdSense 广告 Cookie 说明。",
    body:
      globalNav({ t, home, assetPrefix, switchHref, darkBar: false, isHome: false }) +
      content +
      appleFooter({ t, home, isHome: false }),
    assetPrefix,
    canonicalPath: isEn ? "/en/privacy/" : "/privacy/",
    altZhPath: "/privacy/",
    altEnPath: "/en/privacy/",
    themeColor: "#f5f5f7",
  });
}

function buildAboutPage(localeKey) {
  const t = LOCALES[localeKey];
  const isEn = localeKey === "en";
  const home = "../";
  const assetPrefix = isEn ? "../../" : "../";
  const switchHref = isEn ? "../../about/" : "../en/about/";
  const privacyHref = "../privacy/";

  const toolCards = t.projects
    .map((p) => {
      const targetUrl = p.category === "ai" ? `../projects/${p.id}/` : p.url;
      const attrs = p.category === "ai" ? "" : ' target="_blank" rel="noopener noreferrer"';
      return `<div class="doc-card"><strong><a href="${targetUrl}"${attrs}>${esc(p.name)}</a></strong><span>${esc(p.heroSub)}</span></div>`;
    })
    .join("");

  const content = isEn
    ? `<main class="doc-page">
      <section class="doc-hero">
        <div class="doc-hero-inner">
          <p class="detail-kicker">About &amp; Contact</p>
          <h1>About dayai.vip</h1>
          <p class="doc-lead">An independent collection of lightweight, open-source web utilities, local desktop tools, and AI workflow skills crafted by developer bxfzzti.</p>
        </div>
      </section>
      <div class="doc-body">
        <div class="doc-body-inner">
          <section class="doc-section">
            <h2>1. Why dayai.vip Exists</h2>
            <p>Many everyday tasks—checking whether slow home Wi-Fi is caused by a 100 Mbps cable or Bufferbloat, projecting a 30-year mortgage prepayment plan, tightening a one-page resume, or running a fair team lottery—should not require signing up for bloated SaaS subscriptions or handing over personal files.</p>
            <p>Every tool on dayai.vip is built around three principles: <strong>instant browser or local-network usability</strong>, <strong>local-first privacy</strong>, and <strong>auditable open-source code</strong>.</p>
          </section>
          <section class="doc-section">
            <h2>2. Tools Across the dayai.vip Matrix</h2>
            <div class="doc-card-grid">${toolCards}</div>
          </section>
          <section class="doc-section">
            <h2>3. How We Keep Tools Free</h2>
            <p>Hosting, global edge routing, and domain renewals are sustained with minimal overhead on Cloudflare Workers. Rather than locking core utilities behind registrations or intrusive popups, we may use limited, non-intrusive static placements (such as Google AdSense) and transparent optional edge credits where applicable. See our <a href="${privacyHref}">Privacy Policy</a> for full details.</p>
          </section>
          <section class="doc-section">
            <h2>4. Contact, Feedback &amp; Security Reports</h2>
            <p>We welcome bug reports, feature suggestions, router compatibility feedback, and partnership or privacy inquiries through our public GitHub channels:</p>
            <ul>
              <li>Developer Profile &amp; Repositories: <a href="${siteMeta.githubProfile}" target="_blank" rel="noopener noreferrer">github.com/bxfzzti</a></li>
              <li>WiFidoctor Issues &amp; General Feedback: <a href="https://github.com/bxfzzti/WiFidoctor/issues" target="_blank" rel="noopener noreferrer">github.com/bxfzzti/WiFidoctor/issues</a></li>
              <li>LanDesk Issues: <a href="https://github.com/bxfzzti/LanDesk/issues" target="_blank" rel="noopener noreferrer">github.com/bxfzzti/LanDesk/issues</a></li>
            </ul>
          </section>
        </div>
      </div>
    </main>`
    : `<main class="doc-page">
      <section class="doc-hero">
        <div class="doc-hero-inner">
          <p class="detail-kicker">关于与联系 · About &amp; Contact</p>
          <h1>关于 dayai.vip</h1>
          <p class="doc-lead">由独立开发者 bxfzzti 维护的一组轻量、开源、即开即用的家庭网络、桌面与效率工具集合。</p>
        </div>
      </section>
      <div class="doc-body">
        <div class="doc-body-inner">
          <section class="doc-section">
            <h2>1. 为什么做 dayai.vip</h2>
            <p>很多高频小问题——比如家里 Wi-Fi 慢到底该换网线还是调路由器信道、提前还房贷怎么算才划算、怎么把经历压成一页纸简历、团队聚会怎么公平抽签——本不该被迫注册账号、看满屏弹窗，或把私密数据交到云端。</p>
            <p>因此 dayai.vip 的每款工具都围绕三个原则打磨：<strong>免注册打开即用</strong>、<strong>数据留在本地</strong>、<strong>核心代码开源可审阅</strong>。</p>
          </section>
          <section class="doc-section">
            <h2>2. 旗下 8 款实用工具</h2>
            <div class="doc-card-grid">${toolCards}</div>
          </section>
          <section class="doc-section">
            <h2>3. 可持续维护说明</h2>
            <p>全站基于轻量无状态 Cloudflare Workers 构建，以极低基础设施成本服务全球访问。为了在不设登录门槛、不打扰核心体验的前提下长期免费运营，本站会在合规与透明前提下使用少量克制的静态展示位（如 Google AdSense）覆盖域名与托管开销，详情见 <a href="${privacyHref}">隐私政策</a>。</p>
          </section>
          <section class="doc-section">
            <h2>4. 联系、反馈与安全报告</h2>
            <p>欢迎通过以下公开仓库渠道提交 Bug 反馈、功能建议、隐私咨询或安全报告：</p>
            <ul>
              <li>开发者开源主页：<a href="${siteMeta.githubProfile}" target="_blank" rel="noopener noreferrer">github.com/bxfzzti</a></li>
              <li>WiFidoctor 测速与通用反馈：<a href="https://github.com/bxfzzti/WiFidoctor/issues" target="_blank" rel="noopener noreferrer">github.com/bxfzzti/WiFidoctor/issues</a></li>
              <li>LanDesk 远程桌面反馈：<a href="https://github.com/bxfzzti/LanDesk/issues" target="_blank" rel="noopener noreferrer">github.com/bxfzzti/LanDesk/issues</a></li>
            </ul>
          </section>
        </div>
      </div>
    </main>`;

  return shell({
    t,
    title: isEn ? "About & Contact · dayai.vip" : "关于与联系 · dayai.vip",
    description: isEn
      ? "About dayai.vip and independent developer bxfzzti: open-source local-first web utilities, tool directory, and official contact channels."
      : "关于 dayai.vip 与独立开发者 bxfzzti：开源、免注册、本地优先的 8 款实用工具介绍及官方联系与反馈渠道。",
    body:
      globalNav({ t, home, assetPrefix, switchHref, darkBar: false, isHome: false }) +
      content +
      appleFooter({ t, home, isHome: false }),
    assetPrefix,
    canonicalPath: isEn ? "/en/about/" : "/about/",
    altZhPath: "/about/",
    altEnPath: "/en/about/",
    themeColor: "#f5f5f7",
  });
}

function buildAdsTxt() {
  const pubId = String(siteMeta.adsensePubId || "").trim();
  if (/^pub-\d{16}$/.test(pubId)) {
    return `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`;
  }
  return `# ads.txt for dayai.vip\n# Set siteMeta.adsensePubId (e.g. "pub-1234567890123456") in projects.mjs once assigned by Google AdSense:\n# google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0\n`;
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
    `${siteMeta.canonicalOrigin}/about/`,
    `${siteMeta.canonicalOrigin}/en/about/`,
    `${siteMeta.canonicalOrigin}/privacy/`,
    `${siteMeta.canonicalOrigin}/en/privacy/`,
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
await mkdir(join(dist, "privacy"), { recursive: true });
await writeFile(join(dist, "privacy", "index.html"), buildPrivacyPage("zh"));
await mkdir(join(dist, "en", "privacy"), { recursive: true });
await writeFile(join(dist, "en", "privacy", "index.html"), buildPrivacyPage("en"));
await mkdir(join(dist, "about"), { recursive: true });
await writeFile(join(dist, "about", "index.html"), buildAboutPage("zh"));
await mkdir(join(dist, "en", "about"), { recursive: true });
await writeFile(join(dist, "en", "about", "index.html"), buildAboutPage("en"));
await writeFile(join(dist, "ads.txt"), buildAdsTxt());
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
