const assert = require('node:assert/strict');
const fs = require('node:fs');
const read = p => fs.readFileSync(p,'utf8');
assert.equal(require('../skin.json').name,'bl0b');
assert.match(read('colors/custom.css'),/--sb-clouds-active-text: #FFFFFF/);
for (const file of ['main','games','actions']) {
  const css = read('styles/views/'+file+'.css');
  assert.match(css,/var\(--sb-lit-text\)/);
  assert.match(css,/var\(--sb-lit/);
}
const {iconFor} = require('node:vm').runInNewContext(read('entry/dock.js')+'\n;({iconFor})',{});
assert.equal(iconFor('Store Page'),iconFor('Strona w sklepie'));
assert.notEqual(iconFor('DLC'), iconFor('Store Page'));
assert.equal(iconFor('Guides'),iconFor('Poradniki'));
assert.ok(iconFor('Some future link'));
console.log('PASS bl0b controls and library links');
