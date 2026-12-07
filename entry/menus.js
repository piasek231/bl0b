// Steam desktop 1794536281, CreatePopup and EWindowCreationFlags.
// A CSS radius alone reveals the opaque corners of native popup windows.
(() => {
  const installed = Symbol.for("soft-blue.menu-corners");
  // The shared Steam UI opens these windows on behalf of the desktop.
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
    return Reflect.apply(open, this, args);
  }
  Object.defineProperty(openWithMenuCorners, installed, { value: true });
  host.open = openWithMenuCorners;
  window.addEventListener("pagehide", () => {
    if (host.open === openWithMenuCorners) host.open = open;
  }, { once: true });
})();

if (typeof document !== "undefined") import("./desktop.js");
