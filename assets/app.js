const isEn = (document.documentElement.lang || "").toLowerCase().startsWith("en");

const MSG = isEn
  ? {
      copiedBtn: "Copied ✓",
      copiedToast: "✓ Copied! Paste directly into your AI assistant.",
      copyErrBox: "Could not copy automatically—please select and copy the text above.",
      copyErrCard: "Could not copy automatically—open Learn more to copy manually.",
      playAria: "Resume auto-play",
      pauseAria: "Pause auto-play",
    }
  : {
      copiedBtn: "已复制 ✓",
      copiedToast: "✓ 已复制，直接粘贴发给你的 AI 助手即可",
      copyErrBox: "无法自动复制，请手动选中上方文字复制",
      copyErrCard: "无法自动复制，请点「进一步了解」手动复制",
      playAria: "开始自动轮播",
      pauseAria: "暂停自动轮播",
    };

async function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(ta);
  if (!ok) throw new Error("copy failed");
}

let toastTimer = null;
function showToast(message) {
  const el = document.getElementById("copy-toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

for (const btn of document.querySelectorAll("[data-copy]")) {
  btn.addEventListener("click", async () => {
    const target = document.getElementById(btn.dataset.copy || "");
    if (!target) return;
    try {
      await copyText(target.textContent || "");
      const old = btn.textContent;
      btn.textContent = MSG.copiedBtn;
      showToast(MSG.copiedToast);
      setTimeout(() => {
        btn.textContent = old;
      }, 2200);
    } catch {
      showToast(MSG.copyErrBox);
    }
  });
}

for (const btn of document.querySelectorAll("[data-copy-text]")) {
  btn.addEventListener("click", async () => {
    const text = btn.dataset.copyText || "";
    if (!text) return;
    try {
      await copyText(text);
      const old = btn.textContent;
      btn.textContent = MSG.copiedBtn;
      showToast(MSG.copiedToast);
      setTimeout(() => {
        btn.textContent = old;
      }, 2200);
    } catch {
      showToast(MSG.copyErrCard);
    }
  });
}

/* ==================== Auto-Advancing Infinite Peeking Horizontal Carousel ==================== */
const shell = document.querySelector("[data-carousel]");
if (shell) {
  const viewport = shell.querySelector(".carousel-viewport");
  const track = shell.querySelector(".carousel-track");
  const realSlides = Array.from(shell.querySelectorAll(".c-slide"));
  const prevBtn = shell.querySelector(".c-prev");
  const nextBtn = shell.querySelector(".c-next");
  const tabs = Array.from(document.querySelectorAll("[data-go-slide]"));
  const toggleBtn = document.querySelector("[data-carousel-toggle]");

  let headClone = null;
  let tailClone = null;

  const makeClone = (src, targetIndex) => {
    const c = src.cloneNode(true);
    c.classList.remove("is-active");
    c.dataset.cloneTarget = String(targetIndex);
    c.setAttribute("aria-hidden", "true");
    for (const focusable of c.querySelectorAll("a, button")) {
      focusable.setAttribute("tabindex", "-1");
    }
    c.addEventListener("click", (e) => {
      e.preventDefault();
      if (targetIndex === 0) step(1);
      else step(-1);
    });
    return c;
  };

  if (track && realSlides.length > 1) {
    headClone = makeClone(realSlides[realSlides.length - 1], realSlides.length - 1);
    tailClone = makeClone(realSlides[0], 0);
    track.prepend(headClone);
    track.append(tailClone);
  }

  const DURATION = 4800;
  const SNAP_DELAY = 500;
  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = 0;
  let userPaused = prefersReducedMotion;
  let pointerHover = false;
  let focusInside = false;
  let timer = null;
  let snapTimer = null;

  function isAutoPaused() {
    return userPaused || pointerHover || focusInside;
  }

  function centerElement(el, instant = false) {
    if (!el || !viewport || !track) return;
    const vpWidth = viewport.clientWidth;
    const shift = Math.round(el.offsetLeft - (vpWidth - el.offsetWidth) / 2);
    if (instant) {
      track.style.transition = "none";
      track.style.transform = `translate3d(${-shift}px, 0, 0)`;
      void track.offsetWidth;
      track.style.transition = "";
    } else {
      track.style.transform = `translate3d(${-shift}px, 0, 0)`;
    }
  }

  function syncUI(visualEl = realSlides[current]) {
    const allCards = Array.from(track?.querySelectorAll(".c-slide") || []);
    allCards.forEach((el) => {
      el.classList.toggle("is-active", el === visualEl);
    });
    realSlides.forEach((el, i) => {
      el.setAttribute("aria-hidden", i === current ? "false" : "true");
    });

    tabs.forEach((tab, i) => {
      const isNow = i === current;
      tab.classList.toggle("is-active", isNow);
      tab.classList.remove("is-playing");
      tab.setAttribute("aria-pressed", String(isNow));
      if (isNow && !isAutoPaused()) {
        void tab.offsetWidth;
        tab.classList.add("is-playing");
      }
      if (isNow && window.innerWidth <= 720 && tab.scrollIntoView) {
        tab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });
  }

  function stopTimer() {
    clearTimeout(timer);
    timer = null;
    tabs.forEach((tab) => tab.classList.remove("is-playing"));
  }

  function scheduleNext() {
    stopTimer();
    if (isAutoPaused()) return;
    const activeTab = tabs[current];
    if (activeTab) {
      void activeTab.offsetWidth;
      activeTab.classList.add("is-playing");
    }
    timer = setTimeout(() => {
      step(1);
    }, DURATION);
  }

  function goTo(index, instant = false) {
    clearTimeout(snapTimer);
    current = (index + realSlides.length) % realSlides.length;
    centerElement(realSlides[current], instant);
    syncUI(realSlides[current]);
    scheduleNext();
  }

  function step(delta) {
    clearTimeout(snapTimer);
    const n = realSlides.length;
    if (n <= 1) return;

    if (delta === 1 && current === n - 1 && tailClone) {
      current = 0;
      centerElement(tailClone, false);
      syncUI(tailClone);
      snapTimer = setTimeout(() => {
        centerElement(realSlides[0], true);
        tailClone.classList.remove("is-active");
        realSlides[0].classList.add("is-active");
      }, SNAP_DELAY);
      scheduleNext();
      return;
    }

    if (delta === -1 && current === 0 && headClone) {
      current = n - 1;
      centerElement(headClone, false);
      syncUI(headClone);
      snapTimer = setTimeout(() => {
        centerElement(realSlides[n - 1], true);
        headClone.classList.remove("is-active");
        realSlides[n - 1].classList.add("is-active");
      }, SNAP_DELAY);
      scheduleNext();
      return;
    }

    goTo(current + delta, false);
  }

  function updateToggleUI() {
    if (!toggleBtn) return;
    toggleBtn.textContent = userPaused ? "▶" : "⏸";
    toggleBtn.setAttribute("aria-label", userPaused ? MSG.playAria : MSG.pauseAria);
  }

  prevBtn?.addEventListener("click", () => step(-1));
  nextBtn?.addEventListener("click", () => step(1));

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => goTo(Number(tab.dataset.goSlide || 0)));
  });

  realSlides.forEach((slide, i) => {
    slide.addEventListener("click", (e) => {
      if (i !== current) {
        e.preventDefault();
        goTo(i);
      }
    });
  });

  toggleBtn?.addEventListener("click", () => {
    userPaused = !userPaused;
    updateToggleUI();
    if (userPaused) stopTimer();
    else scheduleNext();
  });

  shell.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    }
  });

  let startX = 0;
  let startY = 0;
  let tracking = false;

  viewport?.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    tracking = true;
    stopTimer();
  }, { passive: true });

  viewport?.addEventListener("touchend", (e) => {
    if (!tracking) return;
    tracking = false;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      step(dx < 0 ? 1 : -1);
    } else {
      scheduleNext();
    }
  }, { passive: true });

  let wheelLock = 0;
  viewport?.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 28) return;
    e.preventDefault();
    const now = Date.now();
    if (now - wheelLock < 360) return;
    wheelLock = now;
    step(e.deltaX > 0 ? 1 : -1);
  }, { passive: false });

  shell.addEventListener("mouseenter", () => {
    pointerHover = true;
    stopTimer();
  });

  shell.addEventListener("mouseleave", () => {
    pointerHover = false;
    scheduleNext();
  });

  shell.addEventListener("focusin", () => {
    focusInside = true;
    stopTimer();
  });

  shell.addEventListener("focusout", (e) => {
    if (!shell.contains(e.relatedTarget)) {
      focusInside = false;
      scheduleNext();
    }
  });

  window.addEventListener("resize", () => centerElement(realSlides[current], true));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopTimer();
    else scheduleNext();
  });

  updateToggleUI();
  centerElement(realSlides[0], true);
  syncUI(realSlides[0]);
  scheduleNext();
}
