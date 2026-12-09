// Preserve native links, keyboard focus, translated names and Steam's routing.
const icons = [
  [/store page|strona w sklepie|shopseite|page du magasin|tienda|negozio|loja/i, "M2 4h3l3 12h11l3-9H6M10 20h.1M18 20h.1"],
  [/dlc|zawartość do pobrania/i, "M4 4h6a3 3 0 1 1 6 0h4v6a3 3 0 1 0 0 6v4h-6a3 3 0 1 0-6 0H4Z"],
  [/community|społeczno|communaut|comunidad|comunidade/i, "M15 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0M5 20v-2c0-6 14-6 14 0v2M5 6a3 3 0 0 0 0 6M19 6a3 3 0 0 1 0 6M2 18v-2l2-1M22 18v-2l-2-1"],
  [/discu|dyskus|disku|forum/i, "M3 20l1-5a9 8 0 1 1 5 4Z"],
  [/guid|poradnik|anleitung|guía/i, "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"],
  [/support|pomoc|wsparcie|soporte|assistance/i, "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2l-2 2v1M12 17h.1"],
  [/market|rynek|markt/i, "M4 8h16l1 13H3ZM9 9V6a3 3 0 1 1 6 0v3"],
  [/workshop|warsztat/i, "M14 4a6 6 0 0 0-3 7l-8 8 2 2 8-8a6 6 0 0 0 7-7l-4 4-3-3Z"],
  [/point|punkt/i, "M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z"]
];
function iconFor(label) {
  return icons.find(([pattern]) => pattern.test(label))?.[1] ||
    "M10 5H4v15h15v-6M13 3h8v8M21 3 10 14";
}
function mask(path) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path stroke="white" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="'+path+'"/></svg>';
  return 'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';
}
// Paint the native SVG boxes in place. Steam retains focus, hit areas and state.
function libraryIcons() {
  const list = '._3x1HklzyDs4TEjACrRO2tB';
  // Steam mounts the sticky action bar outside the scrolling game page.
  const game = ':is(._2l416KfEtI4CL0mCUEmOBw, ._3fLo166MlaNqP8r8tTyRz)';
  const clock = 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2';
  const gear = 'M10 2h4l.7 2.6 2 .9 2.5-1.1 2 3.5-2 2.1v4l2 2.1-2 3.5-2.5-1.1-2 .9L14 22h-4l-.7-2.6-2-.9-2.5 1.1-2-3.5 2-2.1v-4l-2-2.1 2-3.5 2.5 1.1 2-.9ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0';
  const shapes = [
    [list, 'svg.SVGIcon_SortBy', clock, 18],
    [list, 'svg.SVGIcon_ReadyToPlay', 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M10 8l6 4-6 4Z', 18],
    [list, '.AdvancedSearchButton svg', 'M3 7h5m4 0h9M3 17h9m4 0h5M8 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0', 20],
    [list, '.MenuHeader svg.SVGIcon_DownArrowContextMenu', 'M5 9l7 7 7-7', 14],
    [game, '.PlaytimeIcon svg', clock, 22],
    [game, '.AchievementSVG svg', 'M6 3h12v5a6 6 0 0 1-12 0ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7M12 14v6m-5 1h10', 23],
    [game, '.MenuButton svg.SVGIcon_Settings', gear, 19],
    ['._1bq4x9pa4-9RLY-dXWUZTp', ':is(.lzk4zNVWG2zPV5Mk_o5GL, ._25orrwWG_3Sxt7Cez3seLV) svg', gear, 18],
    ['._2gSXCB6PbOlMxslr8hm6dm', '._1eFe5VbyACJE4RVGpOWKMC svg', gear, 17],
    [game, '.MenuButton svg.InfoIcon', 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.4', 19],
    [game, '.FavoriteButton svg', 'M12 21 3.8 13C-2 6 7 0 12 6 17 0 26 6 20.2 13Z', 19],
    [game, '.PlayButton svg.SVGIcon_Play', 'M6 3l14 9-14 9Z', 19],
    [game, '.PlayButton svg.SVGIcon_Download', 'M12 2v13m-5-5 5 5 5-5M3 15v6h18v-6', 19],
    [game, 'svg.SVGIcon_Patch', iconFor('Workshop'), 34],
    [game, '.CommentIcon svg', iconFor('Discussions'), 19],
    [game, '.LikeIcon svg', 'M3 10h4v11H3Zm4 1 5-9q4 0 2 7h6q2 0 1 4l-2 7H7', 19]
  ];
  const search = list + ' ._12vo5L1hsNGdao6_ssuirS';
  return shapes.map(([root, target, path, size]) => {
    const sel = 'body ' + root + ' ' + target;
    return sel + '{background:currentColor;mask:' + mask(path) + ' center/min(100%,' + size + 'px) auto no-repeat}' +
      sel + ' > *{visibility:hidden}';
  }).join('') + search + ' input.DialogTextInputBase{background-image:none}' +
    search + '::before{content:"";position:absolute;left:8px;top:50%;transform:translateY(-50%);width:17px;height:17px;pointer-events:none;z-index:3;background:currentColor;mask:' +
    mask('M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6') + ' center/contain no-repeat}';
}
function decorate(link) {
  const label = link.textContent.trim();
  if (!label || link.dataset.blobIcon === label) return;
  link.style.setProperty("--link-mask", mask(iconFor(label)));
  link.dataset.blobIcon = label;
}
if (typeof document !== "undefined") {
  const selector = ".LinksSection .Link";
  const watched = new WeakSet();
  function attach(link) {
    const section = link.closest(".LinksSection");
    if (!section || watched.has(section)) return;
    watched.add(section);
    const refresh = () => section.querySelectorAll(".Link").forEach(decorate);
    refresh();
    new MutationObserver(refresh).observe(section,{subtree:true,childList:true,characterData:true});
  }
  document.addEventListener("animationstart", e => {
    if (e.animationName === "blob-link-ready") attach(e.target);
  });
  document.querySelectorAll(selector).forEach(attach);
  const css = document.createElement("style");
  const glyph = (selector,path) => selector + '::before{content:"";width:20px;height:20px;background:currentColor;mask:'+mask(path)+' center/contain no-repeat;grid-area:1/1;pointer-events:none}'+selector+' ._34bQcTHo5QKzuujoEyU1tm{opacity:0;grid-area:1/1}';
  css.textContent = glyph('._3cykd-VfN_xBxf3Qxriccm ._5wILZhsLODVwGfcJ0hKmJ','M3 9h5l11-5v16L8 15H3ZM8 9v6l2 6H7l-2-6M22 10v4') +
    glyph('._3cykd-VfN_xBxf3Qxriccm .RtSv39ZoBOySnb8XQ5hJf','M4 17q2-2 2-8a6 6 0 1 1 12 0q0 6 2 8ZM10 20q2 3 4 0');
  css.textContent += libraryIcons();
  document.head.append(css);
}
