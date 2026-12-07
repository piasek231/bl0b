// Keep the original ease-in-out trajectory, with a single CSS timing curve
// per duration. Only the slow background advances at 30 Hz. No JS frame loop.
function sampledEase(seconds, hz) {
  const n = seconds * hz;
  const stops = [];
  for (let i = 0; i <= n; i++) {
    // Invert the x coordinate of CSS ease-in-out (.42,0,.58,1).
    let lo = 0, hi = 1;
    for (let j = 0; j < 18; j++) {
      const t = (lo + hi) / 2;
      if (t * (1.26 + t * (-.78 + .52 * t)) < i / n) lo = t;
      else hi = t;
    }
    const y = hi * hi * (3 - 2 * hi);
    const from = Math.max(0, i - .5) * 100 / n;
    const to = Math.min(n, i + .5) * 100 / n;
    stops.push(`${+y.toFixed(6)} ${+from.toFixed(5)}% ${+to.toFixed(5)}%`);
  }
  return "linear(" + stops.join(",") + ")";
}

// Each quarter of the 16-second loop has its own easing segment.
if (globalThis.CSS?.supports("animation-timing-function", "linear(0, 1)")) {
  const timing = document.createElement("style");
  timing.textContent = "body ._3BFcmjAaMyP6GTPwc0VyWi ._2Dd4T78PcCTUVgOtDGFY5j::before { --sb-bubble-ease: " + sampledEase(4, 30) + "; }";
  document.head.append(timing);
}
