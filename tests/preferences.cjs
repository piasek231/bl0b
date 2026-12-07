const assert = require('node:assert/strict');
const fs = require('node:fs');
const m = require('../skin.json');
const read = file => fs.readFileSync(file, 'utf8');
for (const [name, tab, routes, flag] of [
  ['Disable background animations','Motion',['entry/main.css'],'--motion-clouds: no'],
  ['Style user profiles','General',['entry/main.css','entry/web.css'],'--clouds-profile: yes']
]) {
  const option = m.Conditions[name];
  assert.equal(option?.default,'no',name);
  assert.equal(option.tab,tab);
  const css = option.values.yes.TargetCss;
  assert.deepEqual(css.affects,m.Patches.filter(p=>routes.includes(p.TargetCss)).map(p=>p.MatchRegexString));
  assert.ok(read(css.src).includes(flag));
}
assert.ok(read('styles/views/profile.css').includes('@container style(--clouds-profile: yes)'));
assert.equal(read('styles/views/clouds.css').split('style(--motion-clouds: yes)').length,2);
for (const p of new Set(m.Patches.map(p=>p.TargetCss))) assert.ok(read(p).includes('components/scrollbars.css'));
const scroll = read('styles/components/scrollbars.css');
assert.ok(scroll.includes('var(--sb-accent)') && scroll.includes('var(--sb-pill)'));
console.log('PASS profile and background switches, scrollbar coverage');
