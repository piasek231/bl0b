function downloadState(percent, queue, overview, item) {
  if (item?.update_error && !item.active && !item.completed) return {state:"error", fill:0};
  if (item?.paused || (overview?.paused && (overview.update_appid || percent != null)) || /paused|wstrzyman/i.test(queue)) {
    return {state:"paused", fill:parseInt(percent,10) || 0};
  }
  const value = parseInt(percent, 10);
  if (Number.isFinite(value)) return {state: "active", fill: Math.min(100, Math.max(0, value))};
  const counts = queue.match(/\d+/g) || [];
  return counts.length === 2 && +counts[0] > 0 && counts[0] === counts[1]
    ? {state: "complete", fill: 100} : {state: "idle", fill: 0};
}

// Keep the web bridge hex-only even when Millennium supplies rgb() or
// the foreground is a CSS relative color. Resolve only changed values.
let paletteContext;
function paletteHex(value) {
  if (/^#[0-9a-f]{6}$/i.test(value)) return value;
  if (!value || !globalThis.CSS?.supports("color", value)) return "";
  if (!paletteContext) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    paletteContext = canvas.getContext("2d", {willReadFrequently:true});
  }
  const ctx = paletteContext;
  if (!ctx) return "";
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = "#000000";
  ctx.fillStyle = value;
  ctx.fillRect(0, 0, 1, 1);
  const [r,g,b] = ctx.getImageData(0,0,1,1).data;
  return "#" + [r,g,b].map(c => c.toString(16).padStart(2,"0")).join("");
}

// Recheck Steam-owned objects after a React remount, but never poll a hidden window.
function whileVisible(fn, delay) {
  let timer;
  function resume() {
    clearInterval(timer);
    if (document.hidden) return;
    timer = setInterval(fn, delay);
    fn();
  }
  document.addEventListener("visibilitychange", resume);
  resume();
  return () => {
    clearInterval(timer);
    document.removeEventListener("visibilitychange", resume);
  };
}

function syncPages() {
  const roles = "background chrome panel surface text muted border accent on-accent selection on-selection".split(" ");
  const channel = "SoftBluePalette";
  let current;
  let dispose;
  let refresh;
  function connect() {
    const manager = window.opener?.MainWindowBrowserManager || window.MainWindowBrowserManager;
    const browser = manager?.m_browser;
    if (!browser) return;
    if (browser === current) return refresh(manager.DisplayURL, true);
    dispose?.();
    current = browser;
    let last, payload;
    const send = (url, onlyChanges = false) => {
      if (current !== browser || !/^https:\/\/(?:steamcommunity\.com|store\.steampowered\.com)\//.test(url)) return;
      const style = getComputedStyle(document.documentElement);
      const raw = roles.map(role => style.getPropertyValue("--sb-" + role).trim());
      const profile = style.getPropertyValue("--clouds-profile").trim();
      const flags = ["enabled","reduce","pages","shimmer","spring","glow"].map(key =>
        style.getPropertyValue("--motion-" + key).trim());
      const activeText = style.getPropertyValue("--sb-lit-text").trim();
      const signature = [...raw, ...flags, profile, activeText].join("|");
      if (signature === last) {
        if (onlyChanges !== true) browser.PostMessage(channel, payload);
        return;
      }
      const colors = raw.map(paletteHex);
      if (colors.every(c => /^#[0-9a-f]{6}$/i.test(c))) {
        const motion = flags.every(v => v === "yes" || v === "no") ? flags.join(",") : "";
        const preference = ["yes","no"].includes(profile) ? profile : "";
        payload = [colors.join(","), motion, preference, paletteHex(activeText) || "#ffffff"].join("|");
        browser.PostMessage(channel, payload);
        last = signature;
      }
    };
    refresh = send;
    const ready = (name, msg, url) => {
      if (name === channel && msg === "ready") send(url);
    };
    browser.on("message", ready);
    browser.on("finished-request", send);
    dispose = () => {
      browser.off?.("message", ready);
      browser.off?.("finished-request", send);
    };
    send(manager.DisplayURL);
  }
  const stop = whileVisible(connect, 1000);
  window.addEventListener("pagehide", () => {
    stop();
    current = null;
    dispose?.();
  }, {once:true});
}

// Steam delegates tooltip entry to mouseover/out on the React root.
// Only suppress entry into these two controls. Leave clicks and menu events intact.
function toolbarTips(header) {
  const polish = new URLSearchParams(location.search).get("LANGUAGE") === "polish";
  const native = "._5wILZhsLODVwGfcJ0hKmJ, .RtSv39ZoBOySnb8XQ5hJf";
  const label = event => {
    const target = event.type.endsWith("out") ? event.relatedTarget : event.target;
    const icon = target?.closest?.(native);
    if (!icon || !header.contains(icon)) return;
    if (!icon.hasAttribute("aria-label")) {
      const news = icon.matches("._5wILZhsLODVwGfcJ0hKmJ");
      icon.setAttribute("aria-label", news ? (polish ? "Aktualności" : "View News")
        : (polish ? "Powiadomienia" : "Notifications"));
    }
    if (event.type !== "focusin") event.stopPropagation();
  };
  const events = ["mouseover", "mouseout", "pointerover", "pointerout", "focusin"];
  events.forEach(type => header.addEventListener(type, label));
  return () => events.forEach(type => header.removeEventListener(type, label));
}

function addGameMenu(button) {
  const polish = new URLSearchParams(location.search).get("LANGUAGE") === "polish";
  const menu = document.createElement("div");
  menu.id = "sb-add-game-menu";
  menu.popover = "auto";
  menu.setAttribute("role", "menu");
  menu.setAttribute("aria-label", button.getAttribute("aria-label"));
  for (const [route, en, pl] of [
    ["open/addnonsteamgame", "Add a Non-Steam Game…", "Dodaj grę spoza Steam…"],
    ["open/activateproduct", "Activate a Product…", "Aktywuj produkt…"],
    ["url/StoreFrontPage", "Browse the Store", "Przeglądaj sklep"]
  ]) {
    const item = document.createElement("a");
    item.href = "steam://" + route;
    item.setAttribute("role", "menuitem");
    item.textContent = polish ? pl : en;
    item.onclick = event => {
      menu.hidePopover();
      const api = window.SteamClient?.URL;
      if (api?.ExecuteSteamURL) {
        event.preventDefault();
        api.ExecuteSteamURL(item.href);
      }
    };
    menu.append(item);
  }
  document.body.append(menu);
  button.setAttribute("popovertarget", menu.id);
  button.setAttribute("aria-haspopup", "menu");
  button.onclick = () => {
    const rect = button.getBoundingClientRect();
    menu.style.top = rect.bottom + 5 + "px";
    menu.style.right = Math.max(4, Math.min(document.documentElement.clientWidth - rect.right,
      document.documentElement.clientWidth - 420)) + "px";
  };
  menu.addEventListener("toggle", () => {
    if (menu.matches(":popover-open")) menu.firstElementChild.focus();
  });
  menu.onkeydown = event => {
    const items = Array.from(menu.children);
    const index = items.indexOf(document.activeElement);
    const forward = (index + 1) % items.length, back = (index + items.length - 1) % items.length;
    const next = {ArrowDown: forward, ArrowRight: forward, ArrowUp: back, ArrowLeft: back,
      Home: 0, End: items.length - 1}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    items[next].focus();
  };
  return () => menu.remove();
}

function toolbar() {
  const icons = {
    add: "M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M6 10h8M10 6v8",
    download: "M10 1v12m-5-5 5 5 5-5M2 14v4h16v-4",
    friends: "M10 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0M1 17v-2c0-5 12-5 12 0v2M13 3a3 3 0 0 1 0 6M15 12q4 0 4 4v1"
  };
  let bar, bell, watch, removeTips, removeAddMenu, clearCheck, buttons = [];
  function mount() {
    if (bar?.isConnected && bell?.isConnected && buttons.length &&
        buttons.every(b => b.parentElement === bell.parentElement)) return;
    const next = document.querySelector("._3vCzSrrXZzZjVJFZNg9SGu");
    const header = document.querySelector("._3cykd-VfN_xBxf3Qxriccm");
    let anchor = header?.querySelector("._3mGEzzp18imtSzGPkduedi");
    while (anchor && anchor.parentElement !== header) anchor = anchor.parentElement;
    clearTimeout(clearCheck);
    watch?.disconnect();
    removeTips?.();
    removeAddMenu?.();
    bar?.classList.remove("sb-hidden-bar");
    buttons.forEach(b => b.remove());
    buttons = [];
    bar = next;
    bell = anchor;
    if (!bar || !bell || !bar.querySelector(".ip-YZhijAMZcuRoXBGiye")) return;
    removeTips = toolbarTips(header);
    function make(key, selector, fallback) {
      const source = () => bar.querySelector(selector);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "sb-tool";
      button.dataset.tool = key;
      button.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path fill-rule="evenodd" d="' + icons[key] + '"/></svg>';
      button.setAttribute("aria-label", source()?.textContent.trim() || fallback);
      button.onclick = () => {
        const box = button.getBoundingClientRect();
        source()?.dispatchEvent(new MouseEvent("click", {bubbles:true, cancelable:true, view:window,
          clientX:box.left + box.width/2, clientY:box.bottom}));
      };
      buttons.push(button);
      return button;
    }
    const add = make("add", "._2foCkpRXhqq0UGVE50BWqj", "Add a Game");
    const download = make("download", ".ip-YZhijAMZcuRoXBGiye", "Manage Downloads");
    const friends = make("friends", "._1TdaAqMFadi0UTqilrkelR", "Friends & Chat");
    download.append(download.firstChild.cloneNode(true));
    bell.before(add, download);
    removeAddMenu = addGameMenu(add);
    bell.after(friends);
    let lastApp, lastFill, lastLabel;
    const update = () => {
      const hideAdd = !bar.querySelector("._2foCkpRXhqq0UGVE50BWqj");
      const hideFriends = !bar.querySelector("._1TdaAqMFadi0UTqilrkelR");
      if (add.hidden !== hideAdd) add.hidden = hideAdd;
      if (friends.hidden !== hideFriends) friends.hidden = hideFriends;
      const text = bar.querySelector(".ip-YZhijAMZcuRoXBGiye")?.textContent.trim();
      const percent = bar.querySelector("._1-TLiuTZBQNz2fvBGj6aq-")?.textContent;
      const store = window.opener?.downloadsStore || window.downloadsStore;
      const overview = store?.LocalDownloadOverview;
      if (overview?.update_appid) lastApp = overview.update_appid;
      const item = lastApp && store?.GetDownloadItem?.(lastApp);
      const {state,fill} = downloadState(percent, text || "", overview, item);
      if (download.dataset.state !== state) {
        clearTimeout(clearCheck);
        delete download.dataset.fresh;
        if (state === "complete" && download.dataset.state === "active") {
          download.dataset.fresh = "yes";
          clearCheck = setTimeout(() => delete download.dataset.fresh, 1150);
        }
        download.dataset.state = state;
      }
      if (fill !== lastFill) {
        download.style.setProperty("--progress", fill + "%");
        lastFill = fill;
      }
      const label = text || "Manage Downloads";
      if (label !== lastLabel) {
        download.setAttribute("aria-label", label);
        lastLabel = label;
      }
    };
    watch = new MutationObserver(update);
    watch.observe(bar, {childList:true, subtree:true, characterData:true});
    update();
    bar.classList.add("sb-hidden-bar");
  }
  const stop = whileVisible(mount, 800);
  window.addEventListener("pagehide", () => {
    stop();
    clearTimeout(clearCheck);
    watch?.disconnect();
    removeTips?.();
    removeAddMenu?.();
    buttons.forEach(b => b.remove());
    bar?.classList.remove("sb-hidden-bar");
  }, {once:true});
}

if (typeof document !== "undefined") {
  import("./startup.js");
  import("./clouds.js");
  import("./profiles.js");
  import("./dock.js");
  toolbar();
  syncPages();
  import("./motion.js");
}
