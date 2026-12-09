// Receive only resolved colors and motion switches, never markup or configuration.
(() => {
  const view = window.SteamClient?.BrowserView;
  if (!view?.RegisterForMessageFromParent) return;
  const roles = "background chrome panel surface text muted border accent on-accent selection on-selection".split(" ");
  const channel = "SoftBluePalette";
  const keys = ["enabled","reduce","pages","shimmer","spring","glow"];
  let last, root;
  const apply = (name, value) => {
    if (root.style.getPropertyValue(name) !== value) root.style.setProperty(name, value);
  };
  view.RegisterForMessageFromParent((name, payload) => {
    if (name !== channel || typeof payload !== "string") return;
    if (last === payload && root === document.documentElement) return;
    const [palette, motion, profile, activeText] = payload.split("|");
    const colors = palette.split(",");
    const flags = motion?.split(",");
    if (colors.length !== roles.length || !colors.every(c => /^#[0-9a-f]{6}$/i.test(c))) return;
    root = document.documentElement;
    if (profile === "yes" || profile === "no") {
      apply("--clouds-profile", profile);
    }
    if (flags?.length === keys.length && flags.every(v => v === "yes" || v === "no")) {
      keys.forEach((key,i) => apply("--motion-" + key, flags[i]));
    }
    if (/^#[0-9a-f]{6}$/i.test(activeText)) apply("--sb-lit-text", activeText);
    roles.forEach((role,i) => apply("--sb-" + role, colors[i]));
    last = payload;
  });
  const request = () => view.PostMessageToParent(channel, "ready");
  window.addEventListener("pageshow", request);
  request();
})();
