const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const src = fs.readFileSync('entry/desktop.js','utf8');
const {downloadState} = vm.runInNewContext(src + '\n;({downloadState})', {});
for (const [percent, queue, state, fill] of [
  [null,'Manage Downloads','idle',0], ['0%','','active',0], ['48%','','active',48],
  ['100%','','active',100], [null,'Downloads - 2 of 2 Items Complete','complete',100],
  [null,'Downloads - 0 of 2 Items Complete','idle',0], [null,'Downloads Paused - 1 Item Queued','paused',0],
  [null,'Pobieranie - 12 z 12','complete',100], [null,'0 / 0','idle',0]
]) {
  const result = downloadState(percent,queue);
  assert.equal(result.state,state);
  assert.equal(result.fill,fill);
}
console.log('PASS download states');

const css = fs.readFileSync('styles/views/toolbar.css','utf8');
// Steam derives the size of its native resize target from the grip's
// left/top coordinates. display:none would return (0,0) on restore.
assert.doesNotMatch(css,/\.sb-hidden-bar\s*\{[^}]*display:\s*none/);
assert.match(css,/\.sb-hidden-bar\s*\{[^}]*pointer-events:\s*none/);
assert.match(css,/\.sb-hidden-bar > :not\(\.window_resize_grip\)/);
console.log('PASS footer preserves the native resize grip');
