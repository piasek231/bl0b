// Extract the warm reflection as coverage. CSS supplies the colour beneath
// this translucent graphite layer, so palette changes never touch the pixels.
function separateLight(pixels) {
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i], g = pixels[i+1], b = pixels[i+2];
    if (!pixels[i+3] || r <= g || r <= b) continue;
    const light = Math.min(1, (r-b)/132, (r-g)/100, r/202, (255-b)/185);
    const alpha = 1 - light;
    pixels[i+3] *= alpha;
    if (alpha < .004) continue;
    const shade = Math.max(0, (g - light * 78) / alpha);
    pixels[i] = pixels[i+1] = pixels[i+2] = shade;
  }
}

const contour = 'M126 672 C126 514 216 407 340 311 C450 227 493 111 701 88 ' +
  'C872 69 1023 184 1059 309 C1103 458 947 514 941 681 ' +
  'C938 773 1053 803 1045 957 C1037 1109 783 1200 563 1176 ' +
  'C392 1157 126 904 126 672Z';

// Two independent waves squeeze the waist and redistribute volume along the rim.
// The centre stays anchored and the highlights travel with their source rows.
function flow(y, t) {
  const d = y - .5;
  return {
    x: .026 * Math.sin(2*t + 8*d) * Math.sin(6*d) + .012 * Math.sin(3*t) * d,
    // Sample a continuous vertical wave with pinned edges and centre.
    v: y + .019 * Math.sin(2*Math.PI*y) * Math.sin(2*t + 4*d),
    width: 1 + .052 * Math.sin(2*t - 7*d) + .026 * Math.sin(3*t + 11*d)
  };
}

async function prepare() {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = new URL('../assets/vortex.png', import.meta.url).href;
  await img.decode();
  const texture = document.createElement('canvas');
  const size = texture.width = texture.height = 960;
  const ctx = texture.getContext('2d', {willReadFrequently:true});
  const scale = size / 1254;
  ctx.scale(scale, scale);
  ctx.clip(new Path2D(contour));
  ctx.drawImage(img, 0, 0);
  const buffer = ctx.getImageData(0,0,size,size);
  separateLight(buffer.data);
  ctx.putImageData(buffer,0,0);
  return texture;
}

let base, lastColor;
function tinted(texture, color) {
  if (base && color === lastColor) return base;
  base ??= document.createElement('canvas');
  base.width = base.height = texture.width;
  const ctx = base.getContext('2d');
  ctx.scale(base.width/1254,base.height/1254);
  ctx.fillStyle = color;
  ctx.fill(new Path2D(contour));
  ctx.drawImage(texture,0,0,1254,1254);
  lastColor = color;
  return base;
}

function createBubble(texture, intro = false) {
  const canvas = document.createElement('canvas');
  canvas.className = intro ? 'sb-bubble' : 'sb-liquid';
  canvas.setAttribute('aria-hidden','true');
  const ctx = canvas.getContext('2d');
  let moving = intro, timer, elapsed = 0, previous, nextCheck = 0, source;
  function paint() {
    clearTimeout(timer);
    if (!canvas.isConnected) return stop();
    if (document.hidden) { previous = undefined; return; }
    const now = performance.now();
    if (previous !== undefined) elapsed += Math.min(100, now-previous);
    previous = now;
    if (now >= nextCheck || !moving || !source) {
      const size = Math.min(960, Math.ceil(canvas.clientWidth * devicePixelRatio));
      if (!size) { previous = undefined; return; }
      if (canvas.width !== size || canvas.height !== size) canvas.width = canvas.height = size;
      const style = getComputedStyle(canvas);
      moving = intro || style.getPropertyValue('--sb-flow').trim() === 'yes';
      source = tinted(texture, style.color);
      nextCheck = now + 250;
    }
    const n = canvas.width;
    ctx.clearRect(0,0,n,n);
    if (!moving) {
      ctx.drawImage(source,0,0,n,n);
      return;
    }
    const t = elapsed * 2*Math.PI / (intro ? 4800 : 16000);
    // Integer destination rows meet exactly. No readback or pixel loop per frame.
    let top = 0;
    for (let row=0; row<n; row++) {
      const {x,width,v} = flow((row+1)/n,t);
      const bottom = v * source.height;
      ctx.drawImage(source,0,top,source.width,bottom-top,
        n*(.5-width/2+x),row,n*width,1);
      top = bottom;
    }
    timer = setTimeout(paint, Math.max(8, Math.ceil(1000/30 - (performance.now()-now))));
  }
  // Steam reports fixed layers as non-intersecting. A hidden view instead has zero size.
  const refresh = () => { nextCheck = 0; paint(); };
  const resize = new ResizeObserver(refresh);
  resize.observe(canvas);
  canvas.addEventListener('transitionend',refresh);
  canvas.addEventListener('animationstart',refresh);
  function stop() {
    resize.disconnect();
    clearTimeout(timer);
    document.removeEventListener('visibilitychange',refresh);
    window.removeEventListener('pagehide',stop);
    canvas.remove();
  }
  document.addEventListener('visibilitychange',refresh);
  window.addEventListener('pagehide',stop);
  return canvas;
}

const ready = typeof document === 'undefined' ? null : prepare().then(texture => {
  const hosts = document.getElementsByClassName('_2Dd4T78PcCTUVgOtDGFY5j');
  function mount(host) {
    if (!host.getElementsByClassName('sb-liquid').length) {
      host.prepend(createBubble(texture));
    }
  }
  document.addEventListener('animationstart', event => {
    if (event.animationName === 'sb-mount-blob') mount(event.target);
  }, true);
  for (const host of hosts) mount(host);
  return texture;
}).catch(error => console.warn('bl0b: texture unavailable', error));

export {ready, createBubble};
