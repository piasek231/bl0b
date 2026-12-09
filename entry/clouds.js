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

// Extract the warm reflection as coverage. CSS supplies the colour beneath
// this translucent graphite layer, so palette changes never touch the pixels.
function separateLight(pixels) {
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i], g = pixels[i+1], b = pixels[i+2];
    if (r <= g || r <= b) continue;
    const light = Math.min(1, (r-b)/132, (r-g)/100, r/202, (255-b)/185);
    const alpha = 1 - light;
    pixels[i+3] = 255 * alpha;
    if (alpha < .004) continue;
    const shade = Math.max(0, (g - light * 78) / alpha);
    pixels[i] = pixels[i+1] = pixels[i+2] = shade;
  }
}

async function vortexTexture(style) {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = new URL('../assets/vortex.png', import.meta.url).href;
  await img.decode();
  const canvas = document.createElement('canvas');
  const size = canvas.width = canvas.height = 960;
  const ctx = canvas.getContext('2d', {willReadFrequently:true});
  if (!ctx) return;
  ctx.drawImage(img, 0, 0, size, size);
  const buffer = ctx.getImageData(0,0,size,size);
  separateLight(buffer.data);
  ctx.putImageData(buffer,0,0);
  canvas.toBlob(blob => {
    if (!blob || !style.isConnected) return;
    if (!style.sheet) return;
    const url = URL.createObjectURL(blob);
    style.sheet.cssRules[0].style.setProperty('--vortex-light', 'url("' + url + '")');
    window.addEventListener('pagehide', () => URL.revokeObjectURL(url), {once:true});
  }, 'image/png');
}

if (typeof document !== "undefined" && document.documentElement) {
  // Contour in the original artwork's coordinate space. The transparent
  // outside follows the user's library gradient, including inside the waist.
  const contour = 'M126 672 C126 514 216 407 340 311 C450 227 493 111 701 88 ' +
    'C872 69 1023 184 1059 309 C1103 458 947 514 941 681 ' +
    'C938 773 1053 803 1045 957 C1037 1109 783 1200 563 1176 ' +
    'C392 1157 126 904 126 672Z';
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1254 1254"><path d="' + contour + '"/></svg>';
  const style = document.createElement('style');
  style.textContent = 'body ._3BFcmjAaMyP6GTPwc0VyWi ._2Dd4T78PcCTUVgOtDGFY5j::before {' +
    '--blob-shape:url("data:image/svg+xml,' + encodeURIComponent(svg) + '");' +
    'mask:var(--blob-shape) center/contain no-repeat;border-radius:0;box-shadow:none;}';
  document.head.append(style);
  vortexTexture(style).catch(error => console.warn('bl0b: using gradient fallback', error));
}
