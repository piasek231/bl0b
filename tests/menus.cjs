const { strict: assert } = require('node:assert');
const vm = require('node:vm');
const fs = require('node:fs');
const manifest = require('../skin.json');
const scripts = manifest.Patches.filter(rule => rule.TargetJs && rule.TargetCss === "entry/main.css");
assert.equal(scripts.length, 1);
assert.equal(scripts[0].TargetCss, 'entry/main.css');
const src = fs.readFileSync(require.resolve('../' + scripts[0].TargetJs), 'utf8');

const window = { addEventListener() {}, open(...args) { assert.equal(this, window); return args; } };
vm.runInNewContext(src, { window });
const first = window.open;
vm.runInNewContext(src, { window });
assert.equal(window.open, first);
for (const hint of [65536, 1048576]) {
  const flags = hint | 262144 | 4194304 | 8 | 16384 | 2;
  const url = 'about:blank?createflags=' + flags + '&minwidth=1';
  const menu = ['contextmenu_test_uid1', 'width=120'];
  assert.deepEqual(window.open(url, ...menu), [url.replace(String(flags), String(flags - 262144 + 524288 + 256)), ...menu]);
  for (const args of [[url, 'Other'], ['https://example.org/', ...menu], ['about:blank?createflags=8', ...menu], [], [null]]) {
    assert.deepEqual(window.open(...args), args);
  }
}
const original = function (...args) { return args; };
const host = { open: original, SteamClient: {}, webpackChunksteamui: [] };
let dispose;
const desktop = { opener: host, addEventListener(type, fn) { if (type === 'pagehide') dispose = fn; } };
vm.runInNewContext(src, { window: desktop });
assert.notEqual(host.open, original);
dispose();
assert.equal(host.open, original);
console.log('PASS native menu flags and unchanged unrelated windows');

// Model Steam's popup document after CreatePopup returns and before first paint.
let pending, timeout, guard;
const friendsDoc = {
  documentElement: {classList: {contains: name => name === 'friendsui-container'}},
  head: {append(style) { guard = style; }},
  createElement() { return {remove() { guard = null; }}; }
};
const friendsPopup = {
  document: friendsDoc,
  setTimeout(fn, delay) { assert.equal(delay, 1500); timeout = fn; }
};
const opener = {open: () => friendsPopup, addEventListener() {}};
// In Steam the desktop entry imports its companion module after installing the hook.
const context = {window: opener, queueMicrotask: fn => { pending = fn; },
  CSS: {supports: () => true}, getComputedStyle: () => ({getPropertyValue: () => '#123456'})};
vm.runInNewContext(src, context);
context.document = {documentElement: {}};
const popupUrl = 'about:blank?createflags=8';
opener.open(popupUrl, 'friendschat_uid7');
assert.equal(pending, undefined);
assert.equal(opener.open(popupUrl, 'friendslist_uid42'), friendsPopup);
pending();
assert.match(guard.textContent, /background-color:#123456/);
assert.match(guard.textContent, /opacity:var\(--bl0b-friends-ready,0\)/);
assert.match(fs.readFileSync('entry/friends.css', 'utf8'), /--bl0b-friends-ready:\s*1/);
timeout();
assert.equal(guard, null);
console.log('PASS first paint and failure fallback for the Friends List');

const css = file => fs.readFileSync(file, 'utf8');
for (const view of ['main','friends','popup','game','web']) {
  assert.ok(css('entry/'+view+'.css').includes('components/dropdowns.css'), view);
}
const lists = css('styles/components/dropdowns.css');
assert.match(lists, /\.DialogMenuPosition:is\(\._1ZpBQtDqcKBbfIIv01Vs1R, \._2Sj4-UDM-dHSxtxwQ_Pwwz\)[^{]*\{[^}]*border-image: [^;]*fill 0;/);
for (const part of ['_30wJO3MC4x-I1OWpy1TAeE','_2oAiZidGyUxL-hfupFDQ2m','bEY2j4LBFVv4rCwEfxS64',
  '[aria-selected="true"]','[aria-disabled="true"]',':focus-visible','--sb-lit-row']) assert.ok(lists.includes(part), part);
assert.match(css('styles/views/games.css'), /\._1PgAonvorr0o_NMxNKiDFU\s*\{[^}]*column-gap: 6px/);
assert.match(css('styles/views/store.css'), /#home_maincap_v7 [^{]*\.arrow\s*\{[^}]*background: transparent;[^}]*box-shadow: none;/);
console.log('PASS dropdown coverage, filter spacing and featured arrows');
