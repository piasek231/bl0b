// Desktop-only interactions. Steam retains its layout, hit targets and scroll positions.
const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const flag = key => getComputedStyle(root).getPropertyValue("--motion-" + key).trim() === "yes";
const running = new Set();
const game = "._2-O4ZG0KrnSrzISHBKctFQ";
const tab = "._7AlhCx3XGzBeIrQaCneUD";
const label = "._19axKcqYRuaJ8vdYKYmtTQ";
const card = ".WYgDg9NyCcMIVuMyZ_NBC, ._3IWn-2rn7x98o5fDd0rAxb";
const play = "._1FnJ6dPuknQFQ2RTpKTI16:not(._1Pb6PMh_3L5p5NzuUz0Pp9)";
const hero = "._2gZXhRmKUk68pA28-5ZmGQ .HNbe3eZf6H7dtJ042x1vM";
const group = "._2sYIghGVXJr6tsQVvcryy8";
let events = new AbortController();
const listen = (type, fn) => document.addEventListener(type, fn, {capture:true, passive:true, signal:events.signal});

function animate(node, frames, duration, delay = 0) {
  const effect = node.animate(frames, {duration, delay, easing:"cubic-bezier(.2,.72,.28,1)", fill:"backwards"});
  running.add(effect);
  effect.onfinish = effect.oncancel = () => running.delete(effect);
  return effect;
}

// Transient painted layers never clone interactive controls or receive input.
function layer(box, css, frames, duration) {
  const el = document.createElement("div");
  el.setAttribute("aria-hidden","true");
  Object.assign(el.style, {position:"fixed", pointerEvents:"none", zIndex:"30",
    left:box.left+"px", top:box.top+"px", width:box.width+"px", height:box.height+"px"}, css);
  document.body.append(el);
  animate(el, frames, duration).finished.then(() => el.remove(), () => el.remove());
}

function navigation(event) {
  if (event.button !== 0) return;
  const target = event.target.closest(game + ", " + tab);
  if (!target) return;
  const isTab = target.matches(tab);
  const from = document.querySelector(isTab ? tab+"._1gqEjB5QsKT_NftD1dEsdZ "+label :
    game+"._1UBpAXP408Ez_L_mXhW5Q9, ._1UBpAXP408Ez_L_mXhW5Q9 "+game);
  const to = isTab ? target.querySelector(label) : target;
  if (!from || !to || from === to) return;
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  if (a.width && b.width && Math.abs(a.top-b.top) < innerHeight * .7) {
    layer(b, {background:"var(--sb-selection)", borderRadius:"999px"}, [
      {opacity:.55, transform:"translate("+(a.left-b.left)+"px,"+(a.top-b.top)+"px) scaleX("+a.width/b.width+")", transformOrigin:"left"},
      {opacity:.32, offset:.72}, {opacity:0,transform:"none", transformOrigin:"left"}
    ], 230);
  }
  if (isTab) return;
  const image = document.querySelector(hero);
  if (!image?.currentSrc || !image.naturalWidth) return;
  const rect = image.getBoundingClientRect();
  if (rect.top < 0 || rect.height > innerHeight * .65) return;
  const style = getComputedStyle(image);
  layer(rect, {backgroundImage:"url(" + JSON.stringify(image.currentSrc) + ")", backgroundSize:"cover",
    backgroundPosition:style.objectPosition, borderRadius:"var(--sb-panel-radius)"},
    [{opacity:1},{opacity:0}],390);
}

function shine(node, rect) {
  if (rect.width < 20) return;
  layer(rect, {borderRadius:node.matches(play) ? "999px" : "var(--sb-card)",
    background:"linear-gradient(110deg,transparent 38%,rgba(255,255,255,.18) 50%,transparent 62%) 0 0 / 250% 100%"},
    [{backgroundPosition:"110% 0"},{backgroundPosition:"-10% 0"}],420);
}

function trackTilt(node, box) {
  let frame, effect;
  function move(e) {
    if (frame || !box.width || !box.height) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const angle = (p, size) => Math.max(-3.5, Math.min(3.5, 7*(p/size-.5)));
      const rotation = "perspective(900px) rotateX("+angle(box.bottom-e.clientY,box.height)+"deg) rotateY("+angle(e.clientX-box.left,box.width)+"deg)";
      if (!effect) effect = node.animate([{transform:rotation},{transform:rotation}], {duration:1,fill:"both",composite:"add"});
      else effect.effect.setKeyframes([{transform:rotation},{transform:rotation}]);
    });
  }
  function leave() {
    cancelAnimationFrame(frame);
    node.removeEventListener("pointermove",move);
    node.removeEventListener("pointerleave",leave);
    events.signal.removeEventListener("abort",leave);
    if (!effect) return;
    const rotation = effect.effect.getKeyframes()[0].transform;
    effect.cancel();
    if (!events.signal.aborted) node.animate([{transform:rotation},{transform:"none"}], {duration:220,easing:"ease-out",composite:"add"});
  }
  node.addEventListener("pointermove",move,{passive:true});
  node.addEventListener("pointerleave",leave,{once:true});
  events.signal.addEventListener("abort",leave,{once:true});
}

let retry;
function start(attempt = 0) {
  if (events.signal.aborted) events = new AbortController();
  if (attempt < 40 && !getComputedStyle(root).getPropertyValue("--motion-enabled").trim()) {
    retry = setTimeout(() => start(attempt + 1), 75);
    return;
  }
  if (reduced.matches || flag("reduce") || !flag("enabled")) return;
  const pages = flag("pages"), glow = flag("glow"), tilt = flag("tilt"), shimmer = flag("shimmer");
  if (pages) listen("click", navigation);
  if (glow || tilt) listen("pointerover", e => {
    const node = e.target.closest(card + ", " + play);
    if (!node || node.contains(e.relatedTarget) || e.buttons) return;
    const rotate = tilt && node.matches(card);
    if (!glow && !rotate) return;
    const rect = node.getBoundingClientRect();
    if (glow) shine(node, rect);
    if (rotate) trackTilt(node, rect);
  });
  let revealUntil = 0;
  if (pages) listen("click", e => {
    if (e.target.closest(group)) revealUntil = performance.now()+200;
  });
  const art = ".WYgDg9NyCcMIVuMyZ_NBC img, "+hero;
  function pending(img) {
    if (shimmer && img.matches(art)) img.classList.toggle("sb-pending", !img.complete);
  }
  function ready(e) {
    if (!(e.target instanceof HTMLImageElement) || !e.target.classList.contains("sb-pending")) return;
    e.target.classList.remove("sb-pending");
    if (pages && !document.hidden && e.type === "load") animate(e.target,[{opacity:0},{opacity:1}],250);
  }
  if (shimmer) {
    listen("load",ready);
    listen("error",ready);
    document.querySelectorAll(art).forEach(pending);
  }
  if (!pages && !shimmer) return;
  const seen = new WeakSet();
  const watch = new MutationObserver(changes => {
    const show = pages && !document.hidden;
    if (!show && !shimmer) return;
    let index = 0;
    const reveal = show && revealUntil && performance.now() < revealUntil;
    const selector = card + (reveal ? ", "+game : "");
    const targets = shimmer ? selector + ", " + art : selector;
    function enter(item) {
      if (seen.has(item)) return;
      seen.add(item);
      animate(item, [{opacity:.3,translate:"0 6px"},{opacity:1,translate:"0 0"}], 270, Math.min(index*28,112));
      index++;
    }
    function inspect(el) {
      if (!(el instanceof HTMLElement) || !el.isConnected) return;
      if (el instanceof HTMLImageElement) return pending(el);
      const direct = show && index < 10 && el.matches(selector);
      if (direct) enter(el);
      if (!el.childElementCount) return;
      // One traversal for both loading art and newly mounted cards.
      const findCards = show && !direct && index < 10;
      if (!findCards && !shimmer) return;
      for (const item of el.querySelectorAll(findCards ? targets : art)) {
        if (item instanceof HTMLImageElement) pending(item);
        else if (index < 10) enter(item);
        if (!shimmer && index >= 10) break;
      }
    }
    for (const change of changes) {
      if (change.type === "attributes") {
        if (change.target instanceof HTMLImageElement && change.target.isConnected) pending(change.target);
      }
      else change.addedNodes.forEach(inspect);
    }
  });
  watch.observe(document.body, {childList:true, subtree:true, attributes:shimmer, ...(shimmer ? {attributeFilter:["src"]} : {})});
  events.signal.addEventListener("abort", () => watch.disconnect(), {once:true});
}
function stop() {
  clearTimeout(retry);
  events.abort();
  running.forEach(effect => effect.cancel());
  document.querySelectorAll(".sb-pending").forEach(img => img.classList.remove("sb-pending"));
}
window.addEventListener("pagehide",stop,{once:true});
function initialize() {
  reduced.addEventListener("change", () => { stop(); start(); });
  start();
}
if (document.readyState === "complete") initialize();
else window.addEventListener("load",initialize,{once:true});
