(() => {
  const installed = Symbol.for("soft-blue.menu-corners");
  let host = window;
  try {
    if (window.opener?.webpackChunksteamui && window.opener.SteamClient) host = window.opener;
  } catch { return; }
  const open = host.open;
  if (typeof open !== "function" || open[installed]) return;
  const noCorners = 262144;
  const roundCorners = 524288;
  const composited = 256;
  const popupHint = 65536;
  const standalone = 1048576;
  function openWithMenuCorners(...args) {
    const [url, name] = args;
    if (typeof name === "string" && name.startsWith("contextmenu_") &&
        typeof url === "string" && url.startsWith("about:blank?createflags=")) {
      args[0] = url.replace(/^about:blank\?createflags=(\d+)(?=&|$)/, (original, raw) => {
        const flags = Number(raw);
        if (flags > 0x7fffffff || !(flags & noCorners) || !(flags & (popupHint | standalone))) return original;
        return "about:blank?createflags=" + ((flags & ~noCorners) | roundCorners | composited);
      });
    }
    const popup = Reflect.apply(open, this, args);
    if (popup && typeof url === "string" && url.startsWith("about:blank?createflags=") &&
        /^friendslist(?:_uid\d+)?$/.test(name)) {
      queueMicrotask(() => {
        if (popup.closed) return;
        const doc = popup.document;
        if (!doc.head || !doc.documentElement.classList.contains("friendsui-container")) return;
        const color = getComputedStyle(document.documentElement).getPropertyValue("--sb-background").trim();
        const guard = doc.createElement("style");
        guard.textContent = "html.friendsui-container{background-color:" +
          (CSS.supports("color", color) ? color : "#07090c") +
          "}html.friendsui-container #popup_target{opacity:var(--bl0b-friends-ready,0)}";
        doc.head.append(guard);
        popup.setTimeout(() => guard.remove(), 1500);
      });
    }
    return popup;
  }
  Object.defineProperty(openWithMenuCorners, installed, { value: true });
  host.open = openWithMenuCorners;
  window.addEventListener("pagehide", () => {
    if (host.open === openWithMenuCorners) host.open = open;
  }, { once: true });
})();

if (typeof document !== "undefined") import("./desktop.js");
