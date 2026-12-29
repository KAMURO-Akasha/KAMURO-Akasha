(() => {
  const KEY = "kamuro-reader-avatars";
  const root = document.documentElement;
  const button = document.querySelector("[data-avatar-toggle]");
  if (!button) return;
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (_) {}
  function apply(value, persist) {
    root.dataset.avatars = value;
    const enabled = value === "on";
    button.setAttribute("aria-pressed", String(enabled));
    button.textContent = enabled ? "顔アイコン：表示中" : "顔アイコン：非表示";
    button.setAttribute("aria-label", enabled ? "顔アイコンを非表示にする" : "顔アイコンを表示する");
    if (persist) { try { localStorage.setItem(KEY, value); } catch (_) {} }
  }
  apply(saved === "off" ? "off" : "on", false);
  button.addEventListener("click", () => apply(root.dataset.avatars === "on" ? "off" : "on", true));
})();