const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const manifest = require("../skin.json");
const opt = manifest.Conditions["Startup animation"];
assert.equal(opt?.default, "yes");
assert.equal(opt.tab, "Motion");
assert.deepEqual(opt.values.no.TargetCss.affects,[manifest.Patches[0].MatchRegexString]);
assert.match(fs.readFileSync(opt.values.no.TargetCss.src,"utf8"),/--motion-startup: no/);
const source = fs.readFileSync("entry/startup.js","utf8");
const seen = new Map();
const run = (disabled, reduced=false) => {
  let layer, cleanup;
  const host = {appendChild(node){ layer=node; }};
  vm.runInNewContext(source.slice(source.indexOf("\n")),{
    ready:{then:fn=>fn({})},createBubble:()=>({}),
    document:{documentElement:{},body:host,querySelector:()=>host,
      createElement:()=>({prepend(){},setAttribute(){},addEventListener(){},remove(){layer=null;}})},
    matchMedia:()=>({matches:reduced}),
    getComputedStyle:()=>({getPropertyValue:key=>key===disabled?"no":key==="--motion-reduce"?"no":"yes"}),
    sessionStorage:{getItem:k=>seen.get(k),setItem:(k,v)=>seen.set(k,v)},
    setTimeout(fn){cleanup=fn;},clearTimeout(){},requestAnimationFrame(fn){fn();}
  });
  const shown=Boolean(layer);
  cleanup?.();
  assert.ok(!layer);
  return shown;
};
assert.equal(run("--motion-startup"),false);
assert.equal(run("--motion-enabled"),false);
assert.equal(run("",true),false);
assert.equal(run("--motion-clouds"),true);
assert.equal(run(""),false);
console.log("PASS startup opt-out, reduced motion, once per session and cleanup");
