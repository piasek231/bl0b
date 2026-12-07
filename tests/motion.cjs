const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const manifest = require('../skin.json');
const options = ["Enable animations","Animated icons","Spring effects","Page transitions","Loading shimmer","Glow effects","3D card tilt","Reduced motion"];
for (const [i, name] of options.entries()) {
  const option = manifest.Conditions[name];
  assert.equal(option?.tab, 'Motion', name);
  assert.equal(option.default, i < 6 ? 'yes' : 'no');
  const patch = option.values[i < 6 ? 'no' : 'yes'].TargetCss;
  assert.ok(patch.affects.includes(manifest.Patches[0].MatchRegexString));
  assert.match(fs.readFileSync(patch.src,'utf8'), /--motion-\w+: (yes|no)/);
}
for (const entry of ['main','popup','friends','web']) {
  assert.match(fs.readFileSync('entry/'+entry+'.css','utf8'), /motion\//);
}
const styles = fs.readdirSync('styles/motion').map(f => fs.readFileSync('styles/motion/'+f,'utf8')).join('\n');
assert.match(styles,/prefers-reduced-motion/);
assert.doesNotMatch(styles,/transition:\s*all|!important/);
for (const [,name] of styles.matchAll(/animation:\s*(sb-[\w-]+)/g)) assert.ok(styles.includes('@keyframes '+name),name);
const {downloadState} = vm.runInNewContext(fs.readFileSync('entry/desktop.js','utf8')+'\n;({downloadState})',{});
assert.equal(downloadState('36%', '', {paused:true}).state,'paused');
assert.equal(downloadState(null, 'Downloads Paused - 1 Item Queued').state,'paused');
assert.equal(downloadState(null, '', {}, {update_error:'disk'}).state,'error');
assert.equal(downloadState('30%', '', {}, {active:true,update_error:'old'}).state,'active');
console.log('PASS options, animation names and download feedback');
