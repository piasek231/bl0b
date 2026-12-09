const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const manifest = require("../skin.json");

// Inline masks are scoped to known settings routes. A second popup match
// must not inject another copy or replace a new, unknown Steam category.
const nodes = [];
const document = {
  getElementById: id => nodes.find(node => node.id === id),
  createElement: tag => ({tag}),
  head: {append: node => nodes.push(node)}
};
for (const name of [".ModalDialogPopup", ".FullModalOverlay"]) {
  const patch = manifest.Patches.find(p => p.MatchRegexString === name);
  vm.runInNewContext(fs.readFileSync(patch.TargetJs, "utf8"), {document});
}
assert.equal(nodes.length, 1);
const rules = nodes[0].textContent;
const routes = [...rules.matchAll(/\[id\*="\/settings\/(\w+)"\]/g)].map(m => m[1]);
assert.equal(new Set(routes).size, 19);
assert.equal((rules.match(/mask:url/g) || []).length, 19);
assert.doesNotMatch(rules, /nth-child|nth-of-type/);

// Solid fills remain appropriate for status indicators, not text controls.
for (const dir of ["styles/components", "styles/views"]) {
  for (const file of fs.readdirSync(dir).filter(f => f.endsWith(".css"))) {
    const css = fs.readFileSync(dir + "/" + file, "utf8");
    for (const [, selector, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      if (selector.trim() === "::selection") continue;
      assert.doesNotMatch(body, /color:\s*var\(--sb-on-(accent|selection)\)/, file + selector);
      if (/\bcolor:\s*var\(--sb-lit-text\)/.test(body)) {
        assert.doesNotMatch(body, /background(?:-color)?:\s*var\(--sb-(accent|selection)\);/, file + selector);
      }
    }
  }
}
console.log("PASS popup route icons, deduplication and active control colors");
