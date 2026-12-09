import {ready, createBubble} from "./clouds.js";
// The main document may load before its first React render and condition CSS.
(() => {
  const key = "clouds.startup.v1";
  let attempts = 0;
  let texture;
  function start() {
    const style = getComputedStyle(document.documentElement);
    const flag = name => style.getPropertyValue("--motion-" + name).trim();
    if (!document.body || !document.querySelector("._3Z7VQ1IMk4E3HsHvrkLNgo") || !flag("startup")) {
      if (++attempts < 120) requestAnimationFrame(start);
      return;
    }
    if (flag("startup") !== "yes" || flag("enabled") !== "yes" || flag("reduce") === "yes" ||
        matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch { /* Restricted storage still allows a single run per module. */ }
    const intro = document.createElement("div");
    intro.className = "sb-startup";
    intro.setAttribute("aria-hidden", "true");
    intro.innerHTML =
      Array.from({length: 9}, (_,i) => '<i style="--angle:' + (i * 40 + 8) +
        'deg;--flight:' + (19 + (i * 7) % 13) + 'vmin"></i>').join("");
    intro.prepend(createBubble(texture, true));
    const timeout = setTimeout(() => intro.remove(), 1900);
    intro.addEventListener("animationend", event => {
      if (event.animationName !== "sb-reveal") return;
      clearTimeout(timeout);
      intro.remove();
    });
    document.body.appendChild(intro);
  }
  ready.then(value => {
    if (!value) return;
    texture = value;
    requestAnimationFrame(start);
  });
})();
