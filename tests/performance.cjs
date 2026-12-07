const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const read = file => fs.readFileSync("entry/" + file + ".js", "utf8");
const handlers = {};
let tick, writes = 0, receive;
const props=new Map();
const document = {
  addEventListener(name,fn){handlers[name]=fn;}, removeEventListener(){},
  documentElement:{style:{getPropertyValue:k=>props.get(k),setProperty(k,v){props.set(k,v);writes++;}}}
};
const window = {addEventListener(){},SteamClient:{BrowserView:{
  RegisterForMessageFromParent(fn){receive=fn;},PostMessageToParent(){}
}}};
assert.doesNotMatch(read("clouds"),/setInterval|querySelector|requestAnimationFrame/);
vm.runInNewContext(read("palette"),{document,window});
const payload=Array(11).fill("#F6BF58").join(",")+"|yes,no,yes,yes,yes,yes|no";
receive("SoftBluePalette",payload);
assert.equal(writes,18);
writes=0;
for(let i=0;i<100;i++) receive("SoftBluePalette",payload);
assert.equal(writes,0);
receive("SoftBluePalette",payload.replace("#F6BF58","#111111"));
assert.equal(writes,1);

// Desktop pollers must resume immediately and release all listeners on teardown.
const context={window,setInterval(fn){tick=fn;},clearInterval(){tick=null;}};
const poll=vm.runInNewContext(read("desktop")+"\n;whileVisible",context);
context.document=document;
let calls=0;
document.removeEventListener=name=>delete handlers[name];
const stop=poll(()=>calls++,800);
assert.equal(calls,1);
document.hidden=true;
handlers.visibilitychange();
assert.equal(tick,null);
document.hidden=false;
handlers.visibilitychange();
assert.equal(calls,2);
stop();
assert.equal(tick,null);
assert.ok(!handlers.visibilitychange);

// Mixed React fragments must retain both the stagger limit and loading shimmer.
let inspect, traversals=0, animated=0, pending=0;
class Element {
  isConnected=true;
  childElementCount=0;
  matches(){return false;}
  querySelectorAll(){traversals++;return this.items;}
  animate(){animated++;return {};}
}
class Image extends Element {
  matches(){return true;}
  classList={toggle(name,value){if(name==="sb-pending" && value) pending++;}};
}
vm.runInNewContext(read("motion"),{
  HTMLElement:Element, HTMLImageElement:Image, AbortController, window,
  document:{readyState:"complete",documentElement:{},body:{},addEventListener(){},querySelectorAll:()=>[]},
  getComputedStyle:()=>({getPropertyValue:k=>k==="--motion-reduce"?"no":"yes"}),
  matchMedia:()=>({matches:false,addEventListener(){}}),
  MutationObserver:class {constructor(fn){inspect=fn;} observe(){}}
});
const fragment=new Element();
fragment.items=[...Array.from({length:12},()=>new Element()),new Image()];
fragment.childElementCount=fragment.items.length;
const detached=Object.assign(new Element(),{isConnected:false,childElementCount:1,items:[new Image()]});
inspect([{addedNodes:[fragment,detached,...Array.from({length:100},()=>new Element())]}]);
assert.deepEqual([traversals,animated,pending],[1,10,1]);
console.log("PASS visibility, single traversal, stagger limit and image loading");

let canvases=0, clears=0;
context.CSS={supports:()=>true};
context.document={createElement(){
  canvases++;
  return {getContext:()=>({
    clearRect(){clears++;},fillRect(){},
    getImageData:()=>({data:[1,17,51,255]})
  })};
}};
const hex=vm.runInNewContext("paletteHex",context);
assert.equal(hex("#123456"),"#123456");
assert.equal(canvases,0);
for(let i=0;i<10;i++) assert.equal(hex("rgb(1,17,51)"),"#011133");
assert.deepEqual([canvases,clears],[1,10]);
console.log("PASS shared palette canvas with clean pixels");
