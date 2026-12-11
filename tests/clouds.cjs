const fs=require('fs'),assert=require('assert/strict');
const m=require('../skin.json'), opts=m.Conditions;
assert(!opts['Dark mode']);
assert.equal(opts['Use Windows accent'].default,'no');
assert.deepEqual(opts['Use Windows accent'].values.yes.TargetCss.affects,m.Patches.map(p=>p.MatchRegexString));
const read=p=>fs.readFileSync(p,'utf8');
assert.match(read('options/windows.css'),/--SystemAccentColor/);
assert.match(read('colors/presets.css'),/--sb-preset-dark-accent: #8858E1/);
assert.doesNotMatch(read(m.RootColors),/Light Blue|-light-/i);
assert.ok(read('styles/views/clouds.css').includes("var(--sb-accent)"));
assert.match(read('styles/views/clouds.css'),/prefers-reduced-motion: no-preference/);
assert.doesNotMatch(read('styles/views/shell.css'),/radial-gradient/);
console.log('PASS bl0b palette, motion and routing');

const vm = require("node:vm");
const source = read("entry/clouds.js").split("export {")[0].replace('import.meta.url', '"file:///entry/clouds.js"');
const {separateLight, waveRow, sampleRow} = vm.runInNewContext(source+"\n;({separateLight,waveRow,sampleRow})");
const flow = (y,t) => sampleRow(waveRow(y), Math.sin(2*t), Math.cos(2*t), Math.sin(3*t), Math.cos(3*t), {});
const css = read("styles/views/clouds.css");
assert.match(css, /position: fixed;\s*inset: 0;\s*margin: auto;/);
assert.doesNotMatch(css, /--vortex-offset/);
assert.ok(fs.statSync("assets/vortex.png").size > 0);
const pixels = new Uint8ClampedArray([32,41,53,255,202,78,70,255,255,219,182,255]);
separateLight(pixels);
assert.deepEqual([...pixels.slice(0,4)],[32,41,53,255]);
assert.ok(pixels[7] < 30 && pixels[11] > 100 && pixels[11] < 255);
assert.doesNotMatch(css,/perspective|rotate[XYZ]?\(/);
assert.doesNotMatch(read("styles/motion/startup.css").split("@keyframes sb-burst")[0], /rotate|radial-gradient\(ellipse/);
assert.match(read("entry/startup.js"),/createBubble/);
for(let i=0;i<64;i++) {
  const t = i*Math.PI/32;
  for(let y=0;y<=1;y+=.01) {
    const a=flow(y,t), b=flow(y,t+2*Math.PI);
    const d = y - .5;
    assert.ok(Math.abs(a.x - (.026*Math.sin(2*t+8*d)*Math.sin(6*d)+.012*Math.sin(3*t)*d)) < 1e-12);
    assert.ok(Math.abs(a.v - (y+.019*Math.sin(2*Math.PI*y)*Math.sin(2*t+4*d))) < 1e-12);
    assert.ok(Math.abs(a.width - (1+.052*Math.sin(2*t-7*d)+.026*Math.sin(3*t+11*d))) < 1e-12);
    assert.ok(a.v >= 0 && a.v <= 1 && flow(y+.001,t).v > a.v);
    assert.ok(Math.abs(a.x-b.x)<1e-8 && Math.abs(a.width-b.width)<1e-8);
    assert.ok(Math.abs(a.x)<.05 && Math.abs(a.width-1)<.1);
  }
}
assert.notEqual(flow(.2,1).width,flow(.7,1).width);
console.log("PASS liquid contour, periodicity, shared intro and texture");

// Steam fixed canvases can be visible even when IntersectionObserver says otherwise.
let tick, resize, moving = true, draws = 0;
const listeners = {};
const ctx = { clearRect(){}, scale(){}, fill(){}, drawImage(){ draws++; } };
const doc = {
  createElement:()=>({clientWidth:32, isConnected:true, setAttribute(){}, getContext:()=>ctx,
    addEventListener(name,fn){ listeners[name]=fn; }, remove(){}}),
  addEventListener(name,fn){ listeners[name]=fn; },
  removeEventListener(name){ delete listeners[name]; }
};
const make = vm.runInNewContext(source.replace("typeof document === 'undefined'", "true")+"\ncreateBubble", {
  document:doc, window:{addEventListener(){},removeEventListener(){}},
  performance, devicePixelRatio:1, Path2D:class {},
  getComputedStyle:()=>({color:'red',getPropertyValue:()=>moving?'yes':'no'}),
  ResizeObserver:class {constructor(fn){resize=fn;} observe(){} disconnect(){}},
  setTimeout(fn){tick=fn;},clearTimeout(){tick=null;}
});
const layer = make({width:960});
resize();
assert.ok(tick && draws >= 32);
doc.hidden=true;
listeners.visibilitychange();
assert.equal(tick,null);
doc.hidden=false;
listeners.visibilitychange();
assert.ok(tick);
layer.clientWidth=0;
resize();
assert.equal(tick,null);
layer.clientWidth=32;
moving=false;
draws=0;
resize();
assert.equal(draws,1);
assert.equal(tick,null);
const intro = make({width:960},true);
resize();
assert.ok(tick);
intro.isConnected=false;
tick();
assert.equal(tick,null);
console.log("PASS hidden library, static frame and independent startup");
