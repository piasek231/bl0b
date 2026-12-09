const fs=require('fs'),assert=require('assert/strict');
const m=require('../skin.json'), opts=m.Conditions;
assert(!opts['Dark mode']);
assert.equal(opts['Use Windows accent'].default,'no');
assert.deepEqual(opts['Use Windows accent'].values.yes.TargetCss.affects,m.Patches.map(p=>p.MatchRegexString));
const read=p=>fs.readFileSync(p,'utf8');
assert.match(read('options/windows.css'),/--SystemAccentColor/);
assert.match(read('colors/presets.css'),/--sb-preset-dark-accent: #F6BF58/);
assert.doesNotMatch(read(m.RootColors),/Light Blue|-light-/i);
assert.ok(read('styles/views/clouds.css').includes("var(--sb-accent)"));
assert.match(read('styles/views/clouds.css'),/prefers-reduced-motion: no-preference/);
assert.doesNotMatch(read('styles/views/shell.css'),/radial-gradient/);
console.log('PASS Bubble Gold palette, motion and routing');

const vm = require("node:vm");
let style;
const source = read("entry/clouds.js").replace('import.meta.url', '"file:///entry/clouds.js"');
const {sampledEase:easing, separateLight} = vm.runInNewContext(source+"\n;({sampledEase,separateLight})", {
  CSS:{supports:()=>true},
  document:{head:{append(node){style=node;}},createElement:()=>({})}
});
const css = read("styles/views/clouds.css");
assert.match(css, /position: fixed;\s*inset: 0;\s*margin: auto;/);
assert.doesNotMatch(css, /--vortex-offset/);
assert.ok(fs.statSync("assets/vortex.png").size > 0);
const pixels = new Uint8ClampedArray([32,41,53,255,202,78,70,255,255,219,182,255]);
separateLight(pixels);
assert.deepEqual([...pixels.slice(0,4)],[32,41,53,255]);
assert.ok(pixels[7] < 30 && pixels[11] > 100 && pixels[11] < 255);
assert.match(css,/var\(--vortex-light/);
assert.match(css,/perspective\(min\([^)]+\)\) rotateX\(.+rotateY\(/);
assert.doesNotMatch(read("entry/clouds.js"),/setInterval|requestAnimationFrame|<animate/);
assert.match(read("entry/clouds.js"),/--blob-shape/);
assert.match(css,/sb-bubble-morph 16s/);
assert.match(css,/linear-gradient\(to top,\s*color-mix\(in srgb, var\(--sb-accent\)/);
assert.match(css,/linear-gradient\(to bottom,\s*color-mix\(in srgb, var\(--sb-accent\)/);
assert.match(css,/radial-gradient[^;]*var\(--sb-accent\)/);
assert.ok(!css.includes("sb-clay") && !css.includes("sb-bead"));
for (const seconds of [4]) {
  const curve=easing(seconds,30);
  assert.ok(style.textContent.includes(curve));
  const stops=curve.slice(7,-1).split(",").map(s=>s.split(" ").map(parseFloat));
  assert.equal(stops.length,seconds*30+1);
  assert.deepEqual(stops[0].slice(0,2),[0,0]);
  assert.equal(stops.at(-1)[2],100);
  assert.equal(stops.at(-1)[0],1);
  assert.equal(stops[seconds*15][0],.5);
  for(let i=1;i<stops.length;i++){
    assert.equal(stops[i-1][2],stops[i][1]);
    assert.ok(stops[i][0]>=stops[i-1][0]);
    assert.ok(Math.abs(stops[i][0]+stops[stops.length-1-i][0]-1)<.00002);
  }
}
console.log("PASS Bubble Gold timing, symmetry and continuity of step boundaries");

assert.doesNotMatch(css.split("@keyframes sb-bubble-morph")[1].split("@media")[0],/border-radius|box-shadow/);
assert.doesNotMatch(css,/::before\s*\{[^}]*--sb-bubble-ease:/);
