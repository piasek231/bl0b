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

const actions = read('styles/views/actions.css');
assert.doesNotMatch(read('styles/views/games.css'),/text-decoration:\s*underline/);
assert.match(actions,/\._2q-gZ3XJzlvSGHSF-GvSmi\s*\{[^}]*border: 0;[^}]*box-shadow: none;/);
assert.match(actions,/\._1FnJ6dPuknQFQ2RTpKTI16[^{}]*\{[^}]*background: var\(--sb-lit-primary\)/);
assert.match(read('styles/views/main.css'),/border-radius: var\(--sb-pill\)/);
const toolbar = read('styles/views/toolbar.css');
assert.match(toolbar,/\.sb-tool, \._5wILZhsLODVwGfcJ0hKmJ, \.RtSv39ZoBOySnb8XQ5hJf\):is\(:hover, :focus-visible\)::after/);
assert.doesNotMatch(read('styles/motion/desktop.css'),/\.sb-tool,.*\):(?:hover|active),/);
console.log('PASS unified play surface, status labels and toolbar feedback');

const tips = require('node:vm').runInNewContext(read('entry/desktop.js')+'\n;toolbarTips', {
  URLSearchParams, location:{search:'?LANGUAGE=english'}
});
const listeners = new Map();
const dispose = tips({
  addEventListener:(type,fn)=>listeners.set(type,fn),
  removeEventListener:type=>listeners.delete(type), contains:()=>true
});
for (const news of [true,false]) {
  const icon = {closest:()=>icon,matches:()=>news,hasAttribute:()=>false,setAttribute:(k,v)=>icon[k]=v};
  let stopped = 0;
  listeners.get('mouseover')({type:'mouseover',target:icon,stopPropagation(){stopped++;}});
  assert.equal(stopped,1);
  assert.equal(icon['aria-label'],news?'View News':'Notifications');
}
assert.ok(!listeners.has('click'));
dispose();
assert.equal(listeners.size,0);
console.log('PASS native toolbar labels and event cleanup');

const sheet = require('node:vm').runInNewContext(read('entry/dock.js')+'\n;libraryIcons()', {});
for (const name of ['SVGIcon_ReadyToPlay','SVGIcon_SortBy','AdvancedSearchButton',
  'PlaytimeIcon','AchievementSVG','SVGIcon_Settings','InfoIcon','FavoriteButton','SVGIcon_Patch']) {
  assert.ok(sheet.includes(name),name);
}
assert.ok(sheet.includes(encodeURIComponent('stroke-width="1.8"')));
assert.ok(sheet.includes('._3fLo166MlaNqP8r8tTyRz) .MenuButton svg.InfoIcon'));
assert.match(toolbar,/:not\(\[hidden\]\):is\(:hover, :focus-visible\)\s*\{[^}]*background: transparent/);
assert.match(toolbar,/BellSwing[^}]+animation: none/);
console.log('PASS library line icons and bell hover');
