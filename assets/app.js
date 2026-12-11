function applyFilter(key) {
  let visibleCount = 0;
  for (const card of document.querySelectorAll("[data-tags]")) {
    const tags = (card.dataset.tags || "").split(/\s+/).filter(Boolean);
    const show = key === "all" || tags.includes(key);
    card.hidden = !show;
    if (show) visibleCount++;
  }
  for (const group of document.querySelectorAll("[data-group]")) {
    const anyVisible = Array.from(group.querySelectorAll("[data-tags]")).some((c) => !c.hidden);
    group.hidden = !anyVisible;
  }
  for (const btn of document.querySelectorAll("[data-filter]")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.filter === key));
  }
  const status = document.getElementById("filter-status");
  if (status) status.textContent = `当前显示 ${visibleCount} 个工具`;
}

for (const btn of document.querySelectorAll("[data-filter]")) {
  btn.addEventListener("click", () => applyFilter(btn.dataset.filter || "all"));
}

for (const pill of document.querySelectorAll(".quick-pill[href^='#card-']")) {
  pill.addEventListener("click", () => {
    const targetId = pill.getAttribute("href")?.slice(1);
    if (!targetId) return;
    const card = document.getElementById(targetId);
    if (!card) return;
    if (card.hidden) applyFilter("all");
    card.classList.remove("flash-highlight");
    requestAnimationFrame(() => {
      card.classList.add("flash-highlight");
      setTimeout(() => card.classList.remove("flash-highlight"), 1400);
    });
  });
}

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

for (const btn of document.querySelectorAll("[data-copy]")) {
  btn.addEventListener("click", async () => {
    const target = document.getElementById(btn.dataset.copy || "");
    const status = btn.closest(".start-card")?.querySelector(".copy-status");
    if (!target || !status) return;
    try {
      await copyText(target.textContent || "");
      const old = btn.textContent;
      btn.textContent = "已复制 ✓";
      status.textContent = "已复制！直接粘贴发给你的 AI 助手即可使用。";
      setTimeout(() => {
        btn.textContent = old;
      }, 2200);
    } catch {
      status.textContent = "当前浏览器无法自动复制，请选中上方文字手动复制。";
    }
  });
}

for (const btn of document.querySelectorAll("[data-copy-text]")) {
  btn.addEventListener("click", async () => {
    const text = btn.dataset.copyText || "";
    const status = btn.closest(".card-copy")?.querySelector(".inline-copy-status");
    if (!text || !status) return;
    try {
      await copyText(text);
      const old = btn.textContent;
      btn.textContent = "已复制 ✓";
      status.textContent = "已复制！直接粘贴发给你的 AI 助手即可使用。";
      setTimeout(() => {
        btn.textContent = old;
      }, 2200);
    } catch {
      status.textContent = "无法自动复制，请点右侧「详情」手动复制。";
    }
  });
}
