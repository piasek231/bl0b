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

// Two static alpha images share one outline. The rim is lit by the live CSS
// accent below the ink, so recolouring never rebuilds these images.
if (typeof document !== "undefined" && document.documentElement) {
  const shape = 'M38 292C45 138 179 36 340 48S551 159 553 250C555 321 644 335 588 384C534 431 612 448 512 515C421 575 367 627 239 561S27 462 38 292Z';
  const image = content => 'url("data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">' + content + '</svg>') + '")';
  const outline = '<path d="' + shape + '"/>';
  const ink = '<defs><filter id="soft" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="14"/></filter></defs>' +
    '<g transform="translate(-21 -12)" filter="url(#soft)">' + outline + '</g>';
  const style = document.createElement('style');
  style.textContent = 'body ._3BFcmjAaMyP6GTPwc0VyWi ._2Dd4T78PcCTUVgOtDGFY5j::before {' +
    '--blob-shape:' + image(outline) + ';--blob-ink:' + image(ink) + ';border-radius:0;box-shadow:none;mask:var(--blob-shape) center/contain no-repeat;}';
  document.head.append(style);
}
