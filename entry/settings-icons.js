// Steam rebuilds the tab list. Match stable route fragments, never translated labels or positions.
(() => {
  if (document.getElementById("bl0b-settings-icons")) return;
  const paths = {
    account: "M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0",
    friends: "M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21a7 6 0 0 1 14 0M16 4a4 4 0 0 1 0 8M18 15q4 1 4 6",
    family: "M2 11 12 3l10 8M5 10v11h14V10M10 21v-7h4v7",
    security: "M12 2 3 6v5q1 7 9 11 8-4 9-11V6ZM8 12l3 3 5-6",
    notifications: "M4 17q2-3 2-7a6 6 0 0 1 12 0q0 4 2 7ZM10 21h4M12 4V2",
    interface: "M3 4h18v16H3ZM3 9h18M9 9v11",
    store: "M3 8h18l-2 13H5ZM8 10V7a4 4 0 0 1 8 0v3",
    library: "M3 4v16h4V4ZM11 4v16M15 5l4-1 3 15-4 1Z",
    downloads: "M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5",
    storage: "M3 13 6 4h12l3 9v7H3ZM3 13h18M7 16.5h1m4 0h1",
    cloud: "M7 19a5 5 0 1 1 0-10 7 7 0 0 1 13 2 4 4 0 0 1-2 8Z",
    ingame: "M3 4h18v13H3ZM9 21h6m-3 0v-4M10 8l5 3-5 3Z",
    accessibility: "M14 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M3 8l9 2 9-2M12 10v4l-5 8m5-8 5 8",
    controller: "M8 6h8q4 0 5 6l1 5q0 5-6-1H8q-6 6-6 1l1-5q1-6 5-6ZM6 11h4m-2-2v4m7-1h.1m2-2h.1",
    gamerecord: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
    voice: "M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0ZM5 11a7 7 0 0 0 14 0M12 18v4m-3 0h6",
    remoteplay: "M3 8V4h18v15h-7M3 12a8 8 0 0 1 8 8M3 16a4 4 0 0 1 4 4M3 20h.1",
    broadcast: "M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14M8 8a6 6 0 0 0 0 8M16 8a6 6 0 0 1 0 8M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
    music: "M9 18V6l12-3v12M9 10l12-3M9 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 15a3 3 0 1 1-6 0 3 3 0 1 1 6 0"
  };
  const style = document.createElement("style");
  style.id = "bl0b-settings-icons";
  style.textContent = Object.entries(paths).map(([route, path]) => {
    const icon = 'body ._2sssIwe0duyIrFvat2oXzH [id*="/settings/' + route + '"] ._1rD8X96FdnksZLvRRlEiCR';
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path stroke="white" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="'+path+'"/></svg>';
    return icon + '{background:currentColor;mask:url("data:image/svg+xml,' + encodeURIComponent(svg) +
      '") center/contain no-repeat}' + icon + '>*{visibility:hidden}';
  }).join("");
  (document.head || document.documentElement).append(style);
})();
if (document.defaultView) import("./profiles.js");
