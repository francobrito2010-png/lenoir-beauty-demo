/* =====================================================================
   LENOIR BEAUTY — lógica de la web (vanilla, sin dependencias)
   Diseño y desarrollo: Franco Antonio (demo)
   ===================================================================== */
(function () {
  "use strict";
  var D = window.LB, T = window.I18N;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var EXT = ' target="_blank" rel="noopener"';
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Idioma ---------- */
  var lang = (function () {
    try { var s = localStorage.getItem("lb-lang"); if (s === "de" || s === "en" || s === "es") return s; } catch (e) {}
    var n = (navigator.languages && navigator.languages[0]) || navigator.language || "de";
    return /^de/i.test(n) ? "de" : (/^en/i.test(n) ? "en" : "de");
  })();
  var t = function (k) { return (T[lang] && T[lang][k] != null) ? T[lang][k] : (T.de[k] || ""); };
  var chf = function (n) { return "CHF " + n; };

  function applyLang() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-html]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-i18n-html")); });
    $$("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    $$("[data-i18n-alt]").forEach(function (el) { el.alt = t(el.getAttribute("data-i18n-alt")); });
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    $$(".js-book").forEach(function (a) { a.href = D.booking[lang]; });
    $("#burger").setAttribute("aria-label", $("#drawer").hidden ? t("menuOpen") : t("menuClose"));
    renderRatings(); renderSignature(); renderTabs(); renderPanel(); renderGallery(); renderLove(); renderAbos(); renderHours();
  }
  $$(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-lang");
      try { localStorage.setItem("lb-lang", lang); } catch (e) {}
      applyLang();
    });
  });

  /* ---------- Valoraciones ---------- */
  function renderRatings() {
    $("#ratings").innerHTML = D.ratings.map(function (r) {
      var score = lang === "en" ? r.score.replace(",", ".") : r.score;
      var count = lang === "en" ? r.count.replace("’", ",") : lang === "es" ? r.count.replace("’", ".") : r.count;
      return '<li><a href="' + esc(r.url) + '"' + EXT + '><strong>' + score + '<small>★</small></strong><span>' + esc(r.src) + ' · ' + count + ' ' + t("reviews") + '</span></a></li>';
    }).join("");
  }

  /* ---------- Signature ---------- */
  function renderSignature() {
    $("#sigGrid").innerHTML = D.signature.map(function (s, i) {
      return '<article class="scard">' +
        '<div class="scard__img"><img src="img/' + s.img + '.webp" alt="' + esc(s[lang]) + '" loading="lazy" width="600" height="800"><span class="scard__num">0' + (i + 1) + '</span></div>' +
        '<h3>' + esc(s[lang]) + '</h3><p>' + esc(s["t_" + lang]) + '</p>' +
        '<div class="scard__meta"><span>' + s.min + ' ' + t("min") + ' · <b>' + chf(s.chf) + '</b></span><a href="' + D.booking[lang] + '"' + EXT + '>' + t("bookThis") + '</a></div>' +
        '</article>';
    }).join("");
  }

  /* ---------- Servicios (pestañas) ---------- */
  var cat = 0;
  function renderTabs() {
    $("#svcTabs").innerHTML = D.services.map(function (s, i) {
      return '<button type="button" class="svc__tab" role="tab" id="tab-' + s.id + '" aria-controls="svcPanel" aria-selected="' + (i === cat) + '" tabindex="' + (i === cat ? 0 : -1) + '" data-i="' + i + '"><img src="img/' + s.img + '.webp" alt="" width="28" height="28" loading="lazy">' + esc(s[lang]) + '</button>';
    }).join("");
  }
  function renderPanel() {
    var s = D.services[cat];
    var all = []; s.items.forEach(function (it) { it.v.forEach(function (v) { all.push(v[1]); }); });
    var min = Math.min.apply(null, all);
    $("#svcPanel").setAttribute("aria-labelledby", "tab-" + s.id);
    var looks = D.looks.filter(function (l) { return l.cat === s.id; });
    var side = looks.length ? '<div class="svc__looks"><p class="svc__hint">' + t("looksHint") + '</p><div class="svc__rail" id="svcRail">' + looks.map(function (l) {
      var k = D.looks.indexOf(l);
      return '<button type="button" class="slook" data-k="' + k + '" aria-haspopup="dialog"><img src="img/' + l.img + '.webp" alt="' + esc(altOf(l)) + '" loading="lazy" width="600" height="750" draggable="false">' +
        (l.best ? '<span class="slook__best">Bestseller</span>' : l.client ? '<span class="slook__best slook__best--soft">' + t("byClient") + '</span>' : '') +
        '<span class="slook__cap"><b>' + esc(l[lang] || l.en) + '</b><small>' + t("from") + ' ' + chf(l.from) + '</small></span><span class="slook__plus" aria-hidden="true">+</span></button>';
    }).join("") + '</div></div>' : '';
    $("#svcPanel").innerHTML = (side ||
      '<div class="svc__visual"><figure><img src="img/' + s.img + '.webp" alt="' + esc(s["alt_" + lang]) + '" loading="lazy" width="600" height="750"></figure>' +
      '<div class="svc__cap"><p>' + esc(s["lead_" + lang]) + '</p><span>' + s.items.length + ' ' + t("treatments") + ' · ' + t("from") + ' ' + chf(min) + '</span></div></div>') +
      '<ul class="svc__list">' + s.items.map(function (it) {
        return '<li class="svc__item"><h3>' + esc(it[lang]) + '</h3>' + it.v.map(function (v) {
          var name = lang === "de" ? v[2] : (lang === "es" && v[4]) || v[3];
          return '<a class="svc__var" href="' + D.booking[lang] + '"' + EXT + ' aria-label="' + esc(t("bookThis") + ': ' + it[lang] + (name ? ' – ' + name : '') + ', ' + chf(v[1])) + '">' +
            '<span class="vinfo">' + (name ? '<span class="vname">' + esc(name) + '</span>' : '') + '<span class="vdur">' + v[0] + ' ' + t("min") + '</span></span>' +
            '<span class="vprice">' + (it.from ? '<small>' + t("from") + '</small> ' : '') + chf(v[1]) + '</span>' +
            '<span class="vgo" aria-hidden="true">→</span></a>';
        }).join("") + '</li>';
      }).join("") + '</ul>';
  }
  /* ---------- Ficha de un look ---------- */
  var sheetFocus = null;
  function openSheet(k) {
    var l = D.looks[k], s = D.services.filter(function (x) { return x.id === l.cat; })[0];
    var it = s && s.items.filter(function (x) { return x.de === l.item; })[0];
    $("#sheetImg").src = "img/" + l.img + ".webp"; $("#sheetImg").alt = altOf(l);
    var rows = it ? it.v.map(function (v) {
      var name = lang === "de" ? v[2] : (lang === "es" && v[4]) || v[3];
      return '<a class="svc__var" href="' + D.booking[lang] + '"' + EXT + '><span class="vinfo">' + (name ? '<span class="vname">' + esc(name) + '</span>' : '') + '<span class="vdur">' + v[0] + ' ' + t("min") + '</span></span>' +
        '<span class="vprice">' + (it.from ? '<small>' + t("from") + '</small> ' : '') + chf(v[1]) + '</span><span class="vgo" aria-hidden="true">→</span></a>';
    }).join("") : '';
    $("#sheetBody").innerHTML = '<p class="sheet__eyebrow">' + esc(s ? s[lang] : "") + (l.best ? ' · Bestseller' : '') + '</p>' +
      '<h3 id="sheetTitle">' + esc(l[lang] || l.en) + '</h3>' +
      '<p class="sheet__svc"><span>' + t("sheetTreat") + '</span> ' + esc(it ? it[lang] : l["svc_" + lang]) + '</p>' +
      (s ? '<p class="sheet__lead">' + esc(s["lead_" + lang]) + '</p>' : '') +
      (rows ? '<div class="sheet__rows">' + rows + '</div>' : '') +
      '<a class="btn btn--ink sheet__book" href="' + D.booking[lang] + '"' + EXT + '>' + t("book") + '</a>' +
      '<p class="sheet__note">' + t("sheetNote") + '</p>';
    sheetFocus = document.activeElement;
    clearTimeout(sheetT); $("#sheet").classList.remove("is-closing");
    $("#sheet").hidden = false; document.body.classList.add("no-scroll"); $("#sheetCard").scrollTop = 0; $("#sheetX").focus();
    try { history.pushState({ sheet: 1 }, ""); } catch (e) {}
  }
  var sheetT;
  function closeSheet(fromBack) {
    if ($("#sheet").hidden || $("#sheet").classList.contains("is-closing")) return;
    var sh = $("#sheet");
    if (reduced) sh.hidden = true;
    else { sh.classList.add("is-closing"); clearTimeout(sheetT); sheetT = setTimeout(function () { sh.hidden = true; sh.classList.remove("is-closing"); }, 250); }
    document.body.classList.remove("no-scroll"); if (sheetFocus) sheetFocus.focus({ preventScroll: true });
    if (fromBack !== true && history.state && history.state.sheet) history.back();
  }
  window.addEventListener("popstate", function () { closeSheet(true); });
  $("#sheetX").addEventListener("click", function () { closeSheet(); });
  $("#sheet").addEventListener("click", function (e) { if (e.target === $("#sheet")) closeSheet(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSheet(); });
  $("#svcPanel").addEventListener("click", function (e) {
    var b = e.target.closest(".slook"); if (b) openSheet(+b.getAttribute("data-k"));
  });

  function selectCat(i, focus) {
    cat = (i + D.services.length) % D.services.length;
    renderTabs(); renderPanel();
    var tab = $('#svcTabs [data-i="' + cat + '"]');
    if (focus) tab.focus();
    var bar = $("#svcTabs");
    bar.scrollTo({ left: tab.offsetLeft - bar.clientWidth / 2 + tab.clientWidth / 2, behavior: reduced ? "auto" : "smooth" });
  }
  $("#svcTabs").addEventListener("click", function (e) {
    var b = e.target.closest(".svc__tab"); if (!b) return; selectCat(+b.getAttribute("data-i"), false);
    var p = $("#svcPanel"); if (p.getBoundingClientRect().top < 0) p.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  });
  $("#svcTabs").addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); selectCat(cat + 1, true); }
    if (e.key === "ArrowLeft") { e.preventDefault(); selectCat(cat - 1, true); }
  });

  /* ---------- Galería + lightbox ---------- */
  var gi = 0, lastFocus = null, dragMoved = false, lbList = [];
  var galItems = function () { return D.gallery.map(function (g) { return { img: g[0], cap: lang === "de" ? g[1] : (lang === "es" && g[3]) || g[2] }; }); };
  function renderGallery() {
    $("#gallery").innerHTML = D.gallery.map(function (g, i) {
      var cap = lang === "de" ? g[1] : (lang === "es" && g[3]) || g[2];
      return '<figure><button type="button" data-i="' + i + '"><img src="img/' + g[0] + '.webp" alt="' + esc(cap) + '" loading="lazy" width="700" height="933" draggable="false"></button><figcaption>' + esc(cap) + '</figcaption></figure>';
    }).join("");
  }
  function showLb(i) {
    gi = (i + lbList.length) % lbList.length;
    var g = lbList[gi];
    $("#lbImg").src = "img/" + g.img + ".webp"; $("#lbImg").alt = g.cap; $("#lbCap").textContent = g.cap;
    $("#lbPrev").hidden = $("#lbNext").hidden = lbList.length < 2;
  }
  function openLb(i, list) {
    lbList = list || galItems(); lastFocus = document.activeElement; showLb(i); $("#lb").hidden = false; document.body.classList.add("no-scroll"); $("#lbClose").focus();
    try { history.pushState({ lb: 1 }, ""); } catch (e) {} }
  function closeLb(fromBack) {
    if ($("#lb").hidden) return;
    $("#lb").hidden = true; document.body.classList.remove("no-scroll"); if (lastFocus) lastFocus.focus({ preventScroll: true });
    if (fromBack !== true && history.state && history.state.lb) history.back();
  }
  window.addEventListener("popstate", function () { closeLb(true); });
  $("#gallery").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-i]"); if (!b || dragMoved) return;
    openLb(+b.getAttribute("data-i"), galItems());
  });
  $("#lbClose").addEventListener("click", function () { closeLb(); });
  $("#lbPrev").addEventListener("click", function () { showLb(gi - 1); });
  $("#lbNext").addEventListener("click", function () { showLb(gi + 1); });
  $("#lb").addEventListener("click", function (e) { if (!e.target.closest("img, .lb__nav, .lb__close")) closeLb(); });
  var tx = null;
  $("#lb").addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  $("#lb").addEventListener("touchend", function (e) {
    if (tx == null) return; var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) showLb(gi + (dx < 0 ? 1 : -1));
  });
  (function () { // arrastrar la galería con el ratón
    var rail = $("#gallery"), down = false, sx = 0, sl = 0;
    rail.addEventListener("mousedown", function (e) { down = true; dragMoved = false; sx = e.pageX; sl = rail.scrollLeft; });
    window.addEventListener("mouseup", function () { if (down) { down = false; rail.classList.remove("is-drag"); setTimeout(function () { dragMoved = false; }, 0); } });
    rail.addEventListener("mousemove", function (e) {
      if (!down) return; var dx = e.pageX - sx;
      if (Math.abs(dx) > 5) { dragMoved = true; rail.classList.add("is-drag"); }
      rail.scrollLeft = sl - dx;
    });
    rail.addEventListener("keydown", function (e) {
      if (e.target !== rail) return;
      if (e.key === "ArrowRight") rail.scrollBy({ left: 320, behavior: "smooth" });
      if (e.key === "ArrowLeft") rail.scrollBy({ left: -320, behavior: "smooth" });
    });
  })();

  /* ---------- Lookbook: catálogo por servicio (ref. Chillhouse) ---------- */
  var col = "all";
  var catName = function (id) { var s = D.services.filter(function (x) { return x.id === id; })[0]; return s ? s[lang] : ""; };
  var altOf = function (l) { return l["alt_" + lang] || l[lang]; };
  /* ---------- Kundinnen-Liebe (ref. Chillhouse) ---------- */
  function renderLove() {
    $("#loveScore").innerHTML = D.ratings.map(function (r) {
      var score = lang === "en" ? r.score.replace(",", ".") : r.score;
      var count = lang === "en" ? r.count.replace("’", ",") : lang === "es" ? r.count.replace("’", ".") : r.count;
      return '<a href="' + esc(r.url) + '"' + EXT + '><b>' + score + '</b><span class="stars" aria-hidden="true">★★★★★</span>' + esc(r.src) + ' · ' + count + '</a>';
    }).join("");
    var out = [], photos = D.lovePhotos;
    D.reviews.forEach(function (r, i) {
      out.push('<figure class="lcard"><div class="lcard__q"><span class="mark" aria-hidden="true">“</span><blockquote>' + esc(r.text) + '</blockquote>' +
        '<figcaption><span><b>' + esc(r.who) + '</b> · ' + esc(r.src) + (r.svc || r.by ? '<small>' + esc([r.svc, r.by ? t("revBy") + " " + r.by : ""].filter(Boolean).join(" · ")) + '</small>' : '') + '</span><span class="stars" aria-hidden="true">★★★★★</span></figcaption></div></figure>');
      if (photos[i]) out.push('<figure class="lcard lcard--photo"><img src="img/' + photos[i][0] + '.webp" alt="' + esc(lang === "de" ? photos[i][1] : (lang === "es" && photos[i][3]) || photos[i][2]) + '" loading="lazy" width="600" height="800" draggable="false"></figure>');
    });
    $("#loveWall").innerHTML = out.join("");
  }

  /* ---------- Abos ---------- */
  function renderAbos() {
    $("#abos").innerHTML = D.abos.map(function (a) {
      var pct = Math.round((1 - a.chf / a.was) * 100);
      return '<article class="abo"><span class="abo__pct">−' + pct + '%</span><h3>' + esc(a[lang]) + '</h3><p>' + esc(a["d_" + lang]) + '</p>' +
        '<div class="abo__row"><div class="price"><b>' + chf(a.chf) + '</b><s>' + chf(a.was) + '</s></div>' +
        '<a class="btn btn--ink btn--sm" href="' + D.subscriptions + '"' + EXT + '>' + t("aboBtn") + '</a></div>' +
        '<span class="save">' + t("save") + ' ' + chf(a.was - a.chf) + '</span></article>';
    }).join("");
    var amt = $("#gcAmt").getAttribute("data-v") || "100";
    $("#gcAmounts").innerHTML = D.giftAmounts.map(function (v) {
      return '<button type="button" class="gc__chip" data-v="' + v + '" aria-pressed="' + (String(v) === amt) + '">CHF ' + v + '</button>';
    }).join("") + '<button type="button" class="gc__chip" data-v="custom" aria-pressed="' + (amt === "custom") + '">' + t("gcCustom") + '</button>';
    $("#gcAmt").textContent = amt === "custom" ? t("gcCustom") : "CHF " + amt;
  }
  $("#gcAmounts").addEventListener("click", function (e) {
    var b = e.target.closest(".gc__chip"); if (!b) return;
    $("#gcAmt").setAttribute("data-v", b.getAttribute("data-v")); renderAbos();
  });

  /* ---------- App: listón y enlaces según el teléfono ---------- */
  (function () {
    var ua = navigator.userAgent || "", android = /Android/i.test(ua);
    if (android) $$(".js-applink").forEach(function (a) { a.href = D.appAndroid; });
  })();

  /* ---------- Horario y "abierto ahora" (hora de Zúrich) ---------- */
  function zurichNow() {
    try {
      var p = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Zurich", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
      return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(o.weekday), min: (+o.hour % 24) * 60 + (+o.minute) };
    } catch (e) { var d = new Date(); return { day: d.getDay(), min: d.getHours() * 60 + d.getMinutes() }; }
  }
  var toMin = function (s) { var a = s.split(":"); return +a[0] * 60 + +a[1]; };
  var dayH = function (d) { return D.hours.filter(function (x) { return x[0] === d; })[0]; };
  function renderHours() {
    var now = zurichNow(), days = t("days");
    $("#hours").innerHTML = '<tbody>' + D.hours.map(function (h) {
      var today = h[0] === now.day;
      return '<tr' + (today ? ' class="is-today"' : '') + '><td>' + days[h[0]] + (today ? ' · ' + t("today") : '') + '</td><td>' + (h[1] ? h[1] + ' – ' + h[2] : t("closed")) + '</td></tr>';
    }).join("") + '</tbody>';
    var th = dayH(now.day), open = !!(th && th[1] && now.min >= toMin(th[1]) && now.min < toMin(th[2])), txt;
    if (open) txt = t("openNow") + " " + th[2];
    else {
      var next = null;
      for (var k = 0; k < 8 && !next; k++) {
        var d = (now.day + k) % 7, h = dayH(d);
        if (h && h[1] && (k > 0 || now.min < toMin(h[1]))) next = { k: k, d: d, h: h[1] };
      }
      txt = t("closedNow") + (next ? " · " + t("opensAt") + " " + (next.k === 0 ? t("today") : days[next.d]) + " " + next.h : "");
    }
    // mismo estado en el hero, en Kontakt y en el pie
    [$("#openStatus")].concat($$(".js-status")).forEach(function (el) {
      el.classList.toggle("is-open", open); el.textContent = txt;
    });
  }

  /* ---------- Carruseles con puntitos (edición teléfono) ---------- */
  function dots(rail, box) {
    if (!rail || !box) return;
    var items = rail.children;
    var draw = function () {
      var w = rail.scrollWidth - rail.clientWidth;
      if (w < 4) { box.innerHTML = ""; return; }
      var i = 0, best = Infinity, mid = rail.scrollLeft + rail.clientWidth / 2;
      for (var k = 0; k < items.length; k++) {
        var c = items[k].offsetLeft - rail.offsetLeft + items[k].offsetWidth / 2, dd = Math.abs(c - mid);
        if (dd < best) { best = dd; i = k; }
      }
      if (rail.scrollLeft < 4) i = 0;
      if (rail.scrollLeft > w - 4) i = items.length - 1;
      if (box.children.length !== items.length) {
        box.innerHTML = Array.prototype.map.call(items, function (_, k) { return '<button type="button" tabindex="-1" data-k="' + k + '"></button>'; }).join("");
      }
      Array.prototype.forEach.call(box.children, function (b, k) { b.setAttribute("aria-current", String(k === i)); });
    };
    var raf = 0;
    rail.addEventListener("scroll", function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }, { passive: true });
    window.addEventListener("resize", draw);
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var it = items[+b.getAttribute("data-k")];
      rail.scrollTo({ left: it.offsetLeft - rail.offsetLeft - (rail.clientWidth - it.offsetWidth) / 2, behavior: reduced ? "auto" : "smooth" });
    });
    draw();
    return draw;
  }
  setInterval(renderHours, 60000);

  /* ---------- Mapa con consentimiento ---------- */
  var MAPKEY = "lb-maps-ok";
  function loadMap() {
    if ($("#map iframe")) return;
    var f = document.createElement("iframe");
    f.src = D.mapsEmbed; f.title = "Google Maps – Lenoir Beauty, Rennweg 22"; f.loading = "lazy";
    f.referrerPolicy = "no-referrer-when-downgrade";
    $("#map").appendChild(f);
    $(".visit__consent").hidden = true;
  }
  $("#loadMap").addEventListener("click", function () { try { localStorage.setItem(MAPKEY, "1"); } catch (e) {} loadMap(); });
  $("#cookieSettings").addEventListener("click", function () {
    try { localStorage.removeItem(MAPKEY); } catch (e) {}
    var f = $("#map iframe"); if (f) f.parentNode.removeChild(f);
    $(".visit__consent").hidden = false;
    $("#kontakt").scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  });
  try { if (localStorage.getItem(MAPKEY) === "1") loadMap(); } catch (e) {}

  /* ---------- Menú móvil ---------- */
  var burger = $("#burger"), drawer = $("#drawer");
  function setDrawer(open) {
    if (open) drawer.style.top = Math.max(0, $("#hdr").getBoundingClientRect().bottom) + "px";
    drawer.hidden = !open; burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? t("menuClose") : t("menuOpen"));
    document.body.classList.toggle("no-scroll", open);
  }
  burger.addEventListener("click", function () { setDrawer(drawer.hidden); });
  drawer.addEventListener("click", function (e) { if (e.target.closest("a") || e.target === drawer) setDrawer(false); });
  document.addEventListener("keydown", function (e) {
    if (!$("#lb").hidden) {
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") showLb(gi - 1);
      if (e.key === "ArrowRight") showLb(gi + 1);
      if (e.key === "Tab") { // foco atrapado dentro del lightbox
        var f = [$("#lbClose"), $("#lbPrev"), $("#lbNext")], i = f.indexOf(document.activeElement);
        e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
      }
      return;
    }
    if (e.key === "Escape" && !drawer.hidden) { setDrawer(false); burger.focus(); }
  });
  var mq = window.matchMedia("(min-width: 1081px)");
  var onMq = function () { if (mq.matches && !drawer.hidden) setDrawer(false); };
  if (mq.addEventListener) mq.addEventListener("change", onMq); else mq.addListener(onMq);

  /* ---------- Cabecera, sección activa, aparición y parallax ---------- */
  var hdr = $("#hdr");
  var onScroll = function () { hdr.classList.toggle("is-scrolled", window.scrollY > 10); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  if ("IntersectionObserver" in window && !reduced) {
    $$(".sec-head, .sig__grid, .svc__panel, .founder__img, .founder__text, .care__imgs, .care__text, .gift__grid, .visit__info, .rev__stage").forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("is-in"); io.unobserve(x.target); } });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach(function (el) { io.observe(el); });
    // tarjetas que entran una detrás de otra
    var io2 = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        var el = x.target; el.classList.add("is-in"); io2.unobserve(el);
        setTimeout(function () { el.classList.remove("stagger", "is-in"); Array.prototype.forEach.call(el.children, function (c) { c.style.removeProperty("--i"); }); }, 1600);
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -30px 0px" });
    $$(".love__wall, .studio__rail, .shop__grid, .shop__abolist, .club__steps, .trust__list, .visit__links").forEach(function (el) {
      el.classList.add("stagger");
      Array.prototype.forEach.call(el.children, function (c, i) { c.style.setProperty("--i", Math.min(i, 6)); });
      io2.observe(el);
    });
    // las fotos aparecen con un fundido en vez de saltar
    $$('img[loading="lazy"]').forEach(function (im) {
      if (im.complete && im.naturalWidth) return;
      im.classList.add("lz");
      var ok = function () { im.classList.add("ok"); };
      im.addEventListener("load", ok, { once: true }); im.addEventListener("error", ok, { once: true });
    });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }
  if ("IntersectionObserver" in window) {
    var navLinks = $$(".hdr__nav a");
    var spy = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (x.isIntersecting) navLinks.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + x.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["top", "behandlungen", "studio", "eleonora", "bewertungen", "kontakt"].forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  var bg = $(".manifesto__bg"), man = $(".manifesto");
  if (bg && !reduced) {
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var r = man.getBoundingClientRect(), vh = window.innerHeight;
        if (r.bottom > 0 && r.top < vh) bg.style.transform = "translate3d(0," + ((r.top + r.height / 2 - vh / 2) * -0.12).toFixed(1) + "px,0)";
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- Anticopia ligera (muestra) ---------- */
  document.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  document.addEventListener("dragstart", function (e) { if (e.target.closest && e.target.closest("img, a")) e.preventDefault(); });
  ["copy", "cut"].forEach(function (ev) {
    document.addEventListener(ev, function (e) {
      if (e.target.closest && e.target.closest("input, textarea")) return;
      e.preventDefault(); if (e.clipboardData) e.clipboardData.setData("text/plain", t("copyMsg"));
    });
  });
  try { console.log("%c© Lenoir Beauty · Design & Code: Franco Antonio", "font:600 14px serif;color:#b5655a", "\nAlle Rechte vorbehalten. Kopieren, Scraping und KI-Training sind untersagt."); } catch (e) {}

  /* ---------- Arranque ---------- */
  document.addEventListener("keydown", function (e) {
    var k = (e.key || "").toLowerCase();
    if ((e.ctrlKey || e.metaKey) && (k === "u" || k === "s" || k === "p")) e.preventDefault();
    if (e.key === "F12" || ((e.ctrlKey || e.metaKey) && e.shiftKey && (k === "i" || k === "j" || k === "c"))) e.preventDefault();
  });

  $("#year").textContent = new Date().getFullYear();
  applyLang();
  var dSig = dots($("#sigGrid"), $("#sigDots")), dGal = dots($("#gallery"), $("#galDots")), dLove = dots($("#loveWall"), $("#loveDots"));
  $$(".lang button").forEach(function (b) { b.addEventListener("click", function () { if (dSig) dSig(); if (dGal) dGal(); if (dLove) dLove(); if (window.__dLooks) window.__dLooks(); }); });
})();
