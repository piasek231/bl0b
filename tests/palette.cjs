const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const manifest = require("../skin.json");
const web = manifest.Patches.find(p => p.TargetCss === "entry/web.css");
const events = {}, props = new Map();
let receive, color = "#171D23", sent = 0, tick, cleanup;
const url = "https://steamcommunity.com/id/example/home/";
const browser = {
  on: (name, fn) => events[name] = fn,
  off: name => delete events[name],
  PostMessage(name, value) { sent++; receive(name, value); }
};
const desktop = {
  window: {MainWindowBrowserManager: {m_browser: browser}, addEventListener(_, fn) { cleanup = fn; }},
  getComputedStyle: () => ({getPropertyValue: () => color}),
  setInterval(fn) { tick = fn; }, clearInterval() {}
};
const sync = vm.runInNewContext(fs.readFileSync("entry/desktop.js", "utf8") + "\n;syncPages", desktop);
desktop.document = {documentElement:{},addEventListener(){},removeEventListener(){}};
sync();
vm.runInNewContext(fs.readFileSync(web.TargetJs, "utf8"), {
  document: {documentElement: {style: {getPropertyValue:k=>props.get(k),setProperty: (k,v) => props.set(k,v)}}},
  window: {addEventListener() {}, SteamClient: {BrowserView: {
    RegisterForMessageFromParent(fn) { receive = fn; },
    PostMessageToParent(name, value) { events.message(name, value, url); }
  }}}
});
assert.equal(props.size,12);
assert.equal(props.get("--sb-background"),color);
desktop.getComputedStyle = () => ({getPropertyValue: key =>
  key.startsWith("--motion-") ? (key === "--motion-reduce" ? "no" : "yes") : color});
color = "#F1F7FC";
events["finished-request"]("https://store.steampowered.com/replay/1/2025");
assert.equal(props.get("--sb-panel"),color);
events["finished-request"]("https://steamcommunity.com.example.com/");
events.message("other", "ready", url);
assert.equal(sent,2);
assert.equal(props.size,18);
assert.equal(props.get("--motion-reduce"),"no");
assert.equal(props.get("--motion-pages"),"yes");
receive("SoftBluePalette", Array(11).fill("invalid").join(","));
assert.equal(props.get("--sb-panel"),color);
desktop.window.MainWindowBrowserManager.DisplayURL = url;
tick();
assert.equal(sent,2);
color = "#B08AFF";
tick();
tick();
assert.equal(sent,3);
assert.equal(props.get("--sb-accent"),color);
for (const value of ["yes","no"]) {
  const base = desktop.getComputedStyle();
  desktop.getComputedStyle = () => ({getPropertyValue: key =>
    key === "--clouds-profile" ? value : base.getPropertyValue(key)});
  tick();
  assert.equal(props.get("--clouds-profile"),value);
}
assert.equal(sent,5);
const previous = desktop.getComputedStyle();
desktop.getComputedStyle = () => ({getPropertyValue: key =>
  key === "--sb-lit-text" ? "#FAEEDD" : previous.getPropertyValue(key)});
tick();
assert.equal(props.get("--sb-lit-text"), "#FAEEDD");
assert.equal(sent,6);
cleanup();
assert.deepEqual(events,{});
console.log("PASS palette delivery, filtering and cleanup");

