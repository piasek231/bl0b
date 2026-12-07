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
