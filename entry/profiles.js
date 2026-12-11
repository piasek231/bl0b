// Profiles are edited in Millennium's desktop theme editor. Drive its controls so
// its color picker, persistent configuration and live RootColors CSS stay in sync.
const storageKey = "bl0b.color-profiles.v1";
const names = ["Background", "Navigation", "Panels", "Raised surfaces", "Primary text", "Secondary text",
  "Borders", "Accent", "Text on accent", "Selection", "Text on selection", "Active text"];
const flags = ["Use custom colors", "Separate selection color", "Use Windows accent"];
const sidebar = '.MillenniumDesktopSidebar_Editor[data-theme-name="bl0b"]';
const section = sidebar + ", .MillenniumSettings:not(:has(.MillenniumDesktopSidebar_Editor))";
const pages = ".PageListItem, ._1-vlriAtKYDViAEunue4VO, ._2mL2HfT5AkDXRi1YBnRWKa, ._3glxw5rYlV6DTRgH3dHWPD";
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const pl = /polish|^pl\b/i.test(new URLSearchParams(location.search).get("LANGUAGE") || document.documentElement.lang);
const msg = (en, polish) => pl ? polish : en;

function profiles() {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "[null,null,null,null,null]");
  if (!Array.isArray(saved) || saved.length !== 5 || saved.some(p => p !== null && (
    typeof p?.name !== "string" || !p.name.trim() ||
    !names.every(n => /^#[0-9a-f]{6}$/i.test(p.colors?.[n])) ||
    !flags.every(n => typeof p.flags?.[n] === "boolean")))) {
    throw Error(msg("Could not read the saved profiles.", "Nie można odczytać zapisanych profili."));
  }
  return saved;
}
function swatches(editor) {
  const result = {};
  for (const input of editor.querySelectorAll("input.MillenniumColorPicker")) {
    let field = input.parentElement;
    while (field && field !== editor && field.querySelectorAll("input.MillenniumColorPicker").length === 1) {
      const label = names.find(n => [...field.querySelectorAll("*")].some(el =>
        !el.childElementCount && el.textContent.trim() === "bl0b - " + n));
      if (label) { result[label] = input; break; }
      field = field.parentElement;
    }
  }
  return names.every(n => result[n]) ? result : null;
}
async function until(read) {
  for (let i = 0; i < 80; i++) {
    const value = read();
    if (value) return value;
    await wait(50);
  }
  throw Error(msg("Millennium did not confirm the change. Reopen Colors and retry.",
    "Millennium nie potwierdził zmiany. Otwórz ponownie Kolory i spróbuj jeszcze raz."));
}
function toggle(editor, name) {
  const row = editor.querySelector('[data-condition="' + name + '"]');
  return row?.querySelector('[aria-checked],input[type="checkbox"]');
}
const checked = el => el.matches("input") ? el.checked : el.getAttribute("aria-checked") === "true";
function tabNavigator(editor) {
  if (editor.matches(sidebar)) {
    const header = editor.querySelector(".MillenniumDesktopSidebar_EditorHeader");
    const trigger = header.querySelector('.DialogDropDown,[role="combobox"],[aria-haspopup]') || header.firstElementChild;
    const colorsLabel = trigger.textContent.trim();
    return async label => {
      trigger.click();
      const option = await until(() => {
        const manager = window.g_PopupManager || window.opener?.g_PopupManager;
        const docs = [document, ...Array.from(manager?.GetPopups?.() || [], p => p.window?.document)];
        for (const doc of docs) {
          const item = [...(doc?.querySelectorAll('[role="option"],.DialogDropDownMenu_Item,.contextMenuItem') || [])]
            .find(el => el.getClientRects().length && el.textContent.trim() === (label || colorsLabel));
          if (item) return item;
        }
      });
      option.click();
    };
  }
  const tabs = [...editor.querySelectorAll(pages)];
  const general = tabs.find(el => el.textContent.trim() === "General");
  if (!general || tabs.at(-1) === general) throw Error("Cannot locate Millennium tabs.");
  return async label => (label ? general : tabs.at(-1)).click();
}
async function palette(editor, desired) {
  const inputs = swatches(editor);
  const navigate = tabNavigator(editor);
  if (!inputs) throw Error(msg(
    "Open Colors in the bl0b desktop theme editor.", "Otwórz Kolory w oknie konfiguracji motywu bl0b."));
  const colors = Object.fromEntries(names.map(n => [n, inputs[n].value]));
  if (desired) {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    for (const n of names) {
      if (colors[n] === desired.colors[n]) continue;
      setter.call(inputs[n], desired.colors[n]);
      inputs[n].dispatchEvent(new Event("input", {bubbles:true}));
      inputs[n].dispatchEvent(new Event("change", {bubbles:true}));
    }
  }
  await wait(500); // Millennium debounces each color write for 300 ms.
  await navigate("General");
  const settings = {};
  try {
    for (const n of flags) {
      const el = await until(() => toggle(editor, n));
      settings[n] = checked(el);
      if (desired && settings[n] !== desired.flags[n]) {
        el.click();
        await until(() => checked(toggle(editor, n) || el) === desired.flags[n]);
      }
    }
  } finally { await navigate(); }
  const fresh = await until(() => swatches(editor));
  if (desired && names.some(n => fresh[n].value.toLowerCase() !== desired.colors[n].toLowerCase())) {
    throw Error(msg("The saved colors differ from the profile. Try loading it again.",
      "Zapisane kolory różnią się od profilu. Wczytaj go ponownie."));
  }
  return {colors, flags:settings};
}

let busy = false, slot = 0, notice = null;
function mount(editor, inputs) {
  function element(tag, parent, className, label) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (label) node.textContent = label;
    parent?.append(node);
    return node;
  }
  const box = element("section", null, "bl0b-profiles");
  const heading = element("header", box);
  element("strong", heading, "", msg("Color profiles", "Profile kolorystyczne"));
  const count = element("small", heading);
  const slotLabel = element("label", box);
  element("span", slotLabel, "", msg("Profile slot", "Miejsce na profil"));
  const slots = element("select", slotLabel);
  const nameLabel = element("label", box);
  element("span", nameLabel, "", msg("Profile name", "Nazwa profilu"));
  const name = element("input", nameLabel);
  name.maxLength = 40;
  name.placeholder = msg("e.g. Graphite", "np. Grafit");
  const prompt = element("div", box, "bl0b-profile-prompt");
  const actions = element("div", box, "bl0b-profile-actions");
  const secondary = element("div", box, "bl0b-profile-secondary");
  const status = element("div", box, "bl0b-profile-status");
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  let saved, mode;
  const labels = {
    save: msg("Save profile", "Zapisz profil"), load: msg("Load profile", "Wczytaj profil"),
    rename: msg("Rename", "Zmień nazwę"), overwrite: msg("Overwrite", "Nadpisz"),
    remove: msg("Delete", "Usuń"), cancel: msg("Cancel", "Anuluj"),
    applyName: msg("Save name", "Zapisz nazwę")
  };
  function feedback(kind, text) {
    status.dataset.kind = kind;
    status.textContent = text;
    status.hidden = !text;
  }
  function button(parent, label, fn, primary = false) {
    const btn = element("button", parent, primary ? "bl0b-profile-primary" : "", label);
    btn.type = "button";
    btn.onclick = fn;
    return btn;
  }
  function render(nextMode = "") {
    mode = nextMode;
    const profile = saved[slot];
    count.textContent = msg(saved.filter(Boolean).length + " of 5", saved.filter(Boolean).length + " z 5");
    slots.replaceChildren(...saved.map((p,i) => new Option((i+1) + " · " + (p?.name || msg("Empty slot","Wolne miejsce")), i)));
    slots.value = String(slot);
    nameLabel.hidden = !!profile && mode !== "rename";
    name.removeAttribute("aria-invalid");
    name.value = profile?.name || "";
    prompt.hidden = !["remove","overwrite"].includes(mode);
    if (!prompt.hidden) prompt.textContent = mode === "remove"
      ? msg('Delete “' + profile.name + '”? This frees up the slot.', 'Usunąć „' + profile.name + '”? Miejsce znów będzie wolne.')
      : msg('Replace the palette in “' + profile.name + '” with your current colors?', 'Zastąpić paletę w „' + profile.name + '” bieżącymi kolorami?');
    actions.replaceChildren();
    secondary.replaceChildren();
    secondary.hidden = !!mode || !profile;
    const action = mode || (profile ? "load" : "save");
    const submit = button(actions, action === "rename" ? labels.applyName : labels[action], () => run(action), true);
    if (mode) button(actions, labels.cancel, () => { render(); slots.focus(); });
    if (!secondary.hidden) for (const key of ["rename","overwrite","remove"]) {
      button(secondary, labels[key], () => {
        notice = null;
        render(key);
        if (key === "rename") { name.focus(); name.select(); }
        else actions.lastElementChild.focus();
      });
    }
    name.oninput = () => { name.removeAttribute("aria-invalid"); feedback("", ""); };
    name.onkeydown = event => {
      if (event.key === "Enter" && !event.isComposing) { event.preventDefault(); submit.click(); }
    };
    feedback(notice?.kind || "", notice?.text || "");
  }
  async function run(key) {
    if (busy) return;
    const index = slot;
    const title = name.value.trim();
    if ((key === "save" || key === "rename") && !title) {
      name.setAttribute("aria-invalid","true");
      feedback("error", msg("Enter a name for this profile.", "Podaj nazwę profilu."));
      name.focus();
      return;
    }
    busy = true;
    const previous = saved[index];
    const label = msg("“", "„") + (key === "rename" || key === "save" ? title : previous?.name) + "”";
    try {
      for (const el of box.querySelectorAll("input,button,select")) el.disabled = true;
      box.setAttribute("aria-busy","true");
      if (key === "load") {
        feedback("progress", msg("Applying palette…", "Wczytywanie palety…"));
        await palette(editor, previous);
      } else {
        let next = null;
        if (key === "rename") next = {...previous, name:title};
        if (key === "save" || key === "overwrite") {
          feedback("progress", msg("Saving palette…", "Zapisywanie palety…"));
          next = {name:previous?.name || title, ...await palette(editor)};
        }
        const current = profiles();
        if (JSON.stringify(current[index]) !== JSON.stringify(previous)) throw Error(msg("Slot has changed.", "Profil został zmieniony."));
        current[index] = next;
        localStorage.setItem(storageKey, JSON.stringify(current));
      }
      const result = {
        save: msg("Saved", "Zapisano profil"), load: msg("Loaded", "Wczytano profil"),
        rename: msg("Renamed to", "Zmieniono nazwę na"), overwrite: msg("Updated", "Zaktualizowano profil"),
        remove: msg("Deleted", "Usunięto profil")
      };
      notice = {kind:"success", text:result[key] + " " + label + "."};
    } catch (e) { notice = {kind:"error", text:e.message}; }
    finally { busy = false; box.remove(); refresh(); editor.querySelector(".bl0b-profiles select")?.focus({preventScroll:true}); }
  }
  slots.onchange = () => {slot = Number(slots.value); notice = null; render();};
  try { saved = profiles(); render(); } catch(e) { box.replaceChildren(status); feedback("error", e.message); }
  const parent = inputs.Background.closest(".DialogBody") || editor.querySelector(".MillenniumDesktopSidebar_EditorContent");
  if (parent) parent.prepend(box);
}
function refresh() {
  if (busy) return;
  for (const editor of document.querySelectorAll(section)) {
    if (editor.querySelector(".bl0b-profiles") || !editor.querySelector("input.MillenniumColorPicker")) continue;
    const inputs = swatches(editor);
    if (inputs) mount(editor, inputs);
  }
}
let queued = false;
const observer = new MutationObserver(records => {
  if (queued || busy || !records.some(r => [...r.addedNodes].some(n => n.nodeType === 1 &&
    (n.matches("input.MillenniumColorPicker") || n.querySelector("input.MillenniumColorPicker"))))) return;
  queued = true;
  queueMicrotask(() => { queued = false; refresh(); });
});
observer.observe(document.documentElement, {subtree:true,childList:true});
refresh();
window.addEventListener("pagehide", () => observer.disconnect(), {once:true});
