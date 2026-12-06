/* Selector de paletas (herramienta de la demo, Franco Brito).
   Cambia los tokens de color de :root para ver la web en 20 tonos crema / aesthetic.
   Para la web final: borrar este archivo, su <script> y el bloque .pal de styles.css. */
(function () {
  "use strict";
  var K = ["bg", "bg-2", "paper", "ink", "ink-2", "muted", "blush", "blush-2", "rose", "cocoa", "sage", "lilac", "peach"];
  var P = [
    ["Coral Reef",       "fdf7f4 f8e6df fffbf9 3b2621 5f413a 93736b f7b9a6 fcdcd1 c76250 6e2e22 e5e8d8 f0e3ec fbe0d3"],
    ["Crème Rosé",       "fbf7f2 f4ece3 fffdfa 3a2a23 5b463c 8a766b efc4be f7e1dd a5615a 6b3a2a e4e6d6 ece3ef f8e3d6"],
    ["Vanilla Latte",    "faf6ef f1e8da fffcf6 3b2f25 5d4c3d 8b7a68 e6cfae f3e6d2 9a6b3f 5e3e22 e7e6d3 efe7e3 f6e7d4"],
    ["Champagne",        "fbf8f1 f2ebdc fffdf8 33302a 57524a 8a8273 e9d9b4 f5edda a0834a 5d4a25 e6e7d8 ece8f0 f7ecd9"],
    ["Oat Milk",         "f6f2ea ebe3d5 fbf8f2 302a22 524a3e 857c6e d6c6a8 e9dfcc 857050 4a3c26 e2e2d0 e8e3e6 efe4d2"],
    ["Mocha Mousse",     "f8f3ee ede3d9 fdfaf7 35261f 5a463b 8c786c d8bba6 ecdccf 8f5e48 563325 e3e2d3 ebe2e6 f1e0d1"],
    ["Linen & Ink",      "f7f5f1 ece8e0 fcfbf8 222222 444240 7b7872 d8d0c3 ebe6dc 6f675b 2b2925 e5e5dc e9e6ea f1ebe2"],
    ["Mauve Nude",       "faf6f5 f0e5e3 fffcfb 3a2b2d 5d4849 8f7b7c ddbcbc eedcdb 9b6366 5c3437 e4e5d7 ebe1ea f5e4dc"],
    ["Rose Quartz Gold", "fcf7f5 f5e8e3 fffcfb 3c2a27 5f4642 927773 eec3bc f8e2de b0785a 6a3f2b e5e7d8 eee3ee f9e4d8"],
    ["Cherry Blossom",   "fdf8f8 f6e8ea fffcfc 3b2629 5e4246 917478 f2bfc8 f9e1e6 b05a6b 6e2f3c e6e8da efe3ef fae6e1"],
    ["Blush Plum",       "fbf6f6 f2e6e8 fffcfc 2a1a22 4c3540 816a74 e9bccb f5dde5 8c3f5e 4a1f33 e4e5d8 ede0ec f6e3df"],
    ["Peach Milk",       "fdf7f3 f7e9df fffcfa 3d2a22 604539 92766a f5c9b3 fbe4d8 b46a4f 6e3b28 e6e6d6 efe4ee fbe3d4"],
    ["Terracotta Sun",   "faf4ee f1e3d6 fffaf5 3a271e 5e4334 927566 e8b99b f4dccb b0603d 6b3420 e6e3d1 eee2e4 f7dfcc"],
    ["Butter Yellow",    "fdfaf0 f6eed6 fffef8 37321f 5a533b 8c8468 f3dea0 f9eecc a88a2e 5e4c16 e6e9d2 eee9ef f8ead6"],
    ["Pistachio",        "f8f9f1 ecf0dc fdfdf8 2f3424 4f5642 808873 d2deb0 e8efd2 77894a 425023 e1ead0 ece8ef f5ecd8"],
    ["Sage Spa",         "f8f8f2 eceee3 fdfdf9 2f362c 4d5548 7e8676 c9d4bb e4ead9 6f8060 3d4a33 dfe6d3 ebe8ef f2ecdf"],
    ["Aqua Mist",        "f5f9f8 e3efec fbfefd 233533 41544f 74867f b9dbd3 dbeee9 4f8a80 24524b e0eadc e6e6f0 f3ebe2"],
    ["Porcelain Blue",   "f7f8f9 e9eef2 fdfeff 26303a 46525e 7a8590 c5d5e3 e2ebf3 5f7d97 2f4a61 e2e8df e8e6f1 f1ebe6"],
    ["Lavender Haze",    "faf8fb efeaf3 fefdff 342c3b 544a5c 857b8d d9c8e6 ede3f4 8a6a9e 4f3a5e e5e8dc ece3f2 f6e6e3"],
    ["Lilac & Sage",     "f9f8fa eeebf1 fefdff 2f2c33 4f4b55 817c86 cfc4dc e7e0ee 7a8f6a 40364d dbe5d1 e7e0f0 f4e9e3"]
  ];
  var KEY = "lb-pal", root = document.documentElement;
  var hex = function (p) { return p[1].split(" ").map(function (h) { return "#" + h; }); };
  var rgb = function (h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }).join(", "); };
  var meta = document.querySelector('meta[name="theme-color"]');

  function apply(i) {
    var c = hex(P[i]);
    K.forEach(function (k, j) { root.style.setProperty("--" + k, c[j]); });
    root.style.setProperty("--line", "rgba(" + rgb(c[3]) + ", .13)");
    root.style.setProperty("--shadow", "0 24px 60px -28px rgba(" + rgb(c[9]) + ", .35)");
    if (meta) meta.setAttribute("content", c[0]);
    try { localStorage.setItem(KEY, String(i)); } catch (e) {}
    cur = i;
    if (name) name.textContent = P[i][0];
    if (grid) Array.prototype.forEach.call(grid.children, function (b, j) { b.setAttribute("aria-pressed", String(j === i)); });
  }

  var cur = 0, name = null, grid = null;
  try { var s = parseInt(localStorage.getItem(KEY), 10); if (s > 0 && s < P.length) apply(s); } catch (e) {}

  var en = function () { return root.lang === "en"; };
  var btn = document.createElement("button");
  btn.type = "button"; btn.className = "pal__btn"; btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "palPanel");
  btn.innerHTML = '<span class="pal__dot" aria-hidden="true"></span><span class="pal__lbl">Palette</span>';

  var panel = document.createElement("div");
  panel.className = "pal"; panel.id = "palPanel"; panel.hidden = true; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Palette");
  panel.innerHTML = '<div class="pal__head"><div><p class="pal__eyebrow">Demo · 20 Paletten</p><p class="pal__name"></p></div>' +
    '<button type="button" class="pal__x" aria-label="Close">×</button></div><div class="pal__grid"></div>' +
    '<button type="button" class="pal__reset">Original</button>';
  name = panel.querySelector(".pal__name"); grid = panel.querySelector(".pal__grid");

  P.forEach(function (p, i) {
    var c = hex(p), b = document.createElement("button");
    b.type = "button"; b.className = "pal__sw"; b.title = p[0]; b.setAttribute("aria-label", p[0]);
    var chip = document.createElement("span"); chip.className = "pal__chip";
    chip.style.background = "linear-gradient(135deg, " + c[0] + " 0 34%, " + c[6] + " 34% 67%, " + c[8] + " 67%)";
    var ink = document.createElement("i"); ink.style.background = c[3]; chip.appendChild(ink);
    var lbl = document.createElement("small"); lbl.textContent = p[0];
    b.appendChild(chip); b.appendChild(lbl);
    b.addEventListener("click", function () { apply(i); });
    grid.appendChild(b);
  });
  apply(cur);

  function setOpen(o) {
    panel.hidden = !o; btn.setAttribute("aria-expanded", String(o));
    panel.querySelector(".pal__x").setAttribute("aria-label", en() ? "Close" : "Schliessen");
    panel.querySelector(".pal__reset").textContent = en() ? "Original palette" : "Original-Palette";
  }
  btn.addEventListener("click", function () { setOpen(panel.hidden); });
  panel.querySelector(".pal__x").addEventListener("click", function () { setOpen(false); btn.focus(); });
  panel.querySelector(".pal__reset").addEventListener("click", function () { apply(0); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) { setOpen(false); btn.focus(); } });
  document.addEventListener("click", function (e) { if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) setOpen(false); });

  document.body.appendChild(panel); document.body.appendChild(btn);
})();
