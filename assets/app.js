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
      btn.textContent = "已复制 ✓";
      showToast("✓ 已复制，直接粘贴发给你的 AI 助手即可");
      setTimeout(() => {
        btn.textContent = old;
      }, 2200);
    } catch {
      showToast("无法自动复制，请手动选中上方文字复制");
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
      btn.textContent = "已复制 ✓";
      showToast("✓ 已复制，直接粘贴发给你的 AI 助手即可");
      setTimeout(() => {
        btn.textContent = old;
      }, 2200);
    } catch {
      showToast("无法自动复制，请点「进一步了解」手动复制");
    }
  });
}

/* ==================== Peeking Symmetrical Horizontal Carousel ==================== */
const shell = document.querySelector("[data-carousel]");
if (shell) {
  const viewport = shell.querySelector(".carousel-viewport");
  const track = shell.querySelector(".carousel-track");
  const realSlides = Array.from(shell.querySelectorAll(".c-slide"));
  const prevBtn = shell.querySelector(".c-prev");
  const nextBtn = shell.querySelector(".c-next");
  const tabs = Array.from(document.querySelectorAll("[data-go-slide]"));
  const toggleBtn = document.querySelector("[data-carousel-toggle]");

  // Add edge peeking clones so BOTH left & right adjacent slides peek symmetrically at slide 0 and slide N-1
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
      go(targetIndex);
    });
    return c;
  };

  if (track && realSlides.length > 1) {
    const firstClone = makeClone(realSlides[0], 0);
    const lastClone = makeClone(realSlides[realSlides.length - 1], realSlides.length - 1);
    track.prepend(lastClone);
    track.append(firstClone);
  }

  const DURATION = 5500;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = 0;
  let userPaused = reducedMotion;
  let hoverPaused = false;
  let timer = null;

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

  function syncUI() {
    realSlides.forEach((el, i) => {
      el.classList.toggle("is-active", i === current);
      el.setAttribute("aria-hidden", i === current ? "false" : "true");
    });

    tabs.forEach((tab, i) => {
      const isNow = i === current;
      tab.classList.toggle("is-active", isNow);
      tab.classList.remove("is-playing");
      tab.setAttribute("aria-pressed", String(isNow));
      if (isNow && !userPaused && !hoverPaused) {
        void tab.offsetWidth;
        tab.classList.add("is-playing");
      }
      if (isNow && window.innerWidth <= 720 && tab.scrollIntoView) {
        tab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });
  }

  function centerSlide(index, instant = false) {
    current = (index + realSlides.length) % realSlides.length;
    centerElement(realSlides[current], instant);
    syncUI();
  }

  function stopTimer() {
    clearTimeout(timer);
    timer = null;
    tabs.forEach((tab) => tab.classList.remove("is-playing"));
  }

  function scheduleNext() {
    stopTimer();
    if (userPaused || hoverPaused) return;
    const activeTab = tabs[current];
    if (activeTab) {
      void activeTab.offsetWidth;
      activeTab.classList.add("is-playing");
    }
    timer = setTimeout(() => {
      centerSlide(current + 1);
      scheduleNext();
    }, DURATION);
  }

  function updateToggleUI() {
    if (!toggleBtn) return;
    toggleBtn.textContent = userPaused ? "▶" : "⏸";
    toggleBtn.setAttribute("aria-label", userPaused ? "开始自动轮播" : "暂停自动轮播");
  }

  function go(index) {
    centerSlide(index);
    scheduleNext();
  }

  prevBtn?.addEventListener("click", () => go(current - 1));
  nextBtn?.addEventListener("click", () => go(current + 1));

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => go(Number(tab.dataset.goSlide || 0)));
  });

  realSlides.forEach((slide, i) => {
    slide.addEventListener("click", (e) => {
      if (i !== current) {
        e.preventDefault();
        go(i);
      }
    });
  });

  toggleBtn?.addEventListener("click", () => {
    userPaused = !userPaused;
    updateToggleUI();
    if (userPaused) stopTimer();
    else scheduleNext();
  });

  shell.addEventListener("mouseenter", () => {
    hoverPaused = true;
    stopTimer();
  });

  shell.addEventListener("mouseleave", () => {
    hoverPaused = false;
    scheduleNext();
  });

  shell.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(current - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(current + 1);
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
      go(dx < 0 ? current + 1 : current - 1);
    } else {
      scheduleNext();
    }
  }, { passive: true });

  let wheelLock = 0;
  viewport?.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 28) return;
    e.preventDefault();
    const now = Date.now();
    if (now - wheelLock < 480) return;
    wheelLock = now;
    go(e.deltaX > 0 ? current + 1 : current - 1);
  }, { passive: false });

  window.addEventListener("resize", () => centerSlide(current, true));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopTimer();
    else scheduleNext();
  });

  updateToggleUI();
  centerSlide(0, true);
  scheduleNext();
}
