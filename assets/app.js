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
