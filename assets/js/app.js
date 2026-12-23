/* 景和トラベル 推廣官網 — 互動腳本（不需修改；文字請改 data/site-content.js） */
(function () {
  "use strict";
  var C = window.SITE_CONTENT;
  var doc = document;
  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  var state = { lang: C.defaultLang, filter: "all", modal: { open: false, channel: "line", ctx: null, dirty: false, inq: false }, ready: false, counted: false };
  /* 詢價單生成器的選項（預設值＝重置後的狀態）；v5：out＝摘要語言（空＝跟隨頁面語言）、note＝其他需求 */
  function bDefault() { return { date: "", days: "", pax: 2, lug: 0, car: "advisor", routes: [], extras: [], out: "", note: "" }; }
  var bs = bDefault();
  var lastFocus = null;

  /* ---------- 文字工具 ---------- */
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function tx(v) { if (v == null) return ""; if (typeof v === "string") return v; return v[state.lang] || v.zh || ""; }
  function plain(v) {
    return tx(v).replace(/\{(\w+)\}/g, function (m, k) { var tk = C.tokens[k]; return tk ? (tk[state.lang] || tk.zh) : m; });
  }
  function rich(v) {
    var s = esc(tx(v));
    s = s.replace(/\{(\w+)\}/g, function (m, k) {
      var tk = C.tokens[k]; if (!tk) return m;
      return '<span class="tag tag-' + k.toLowerCase() + '">' + esc(tk[state.lang] || tk.zh) + "</span>";
    });
    return s.replace(/\n/g, "<br>");
  }
  function get(path) { var o = C, p = path.split("."); for (var i = 0; i < p.length; i++) { if (o == null) return ""; o = o[p[i]]; } return o; }
  function rv(delay) { return 'class="reveal' + (state.ready ? " in" : "") + '"' + (delay ? ' style="--d:' + delay + 's"' : ""); }
  function rvc(extra, delay) { return 'class="' + extra + " reveal" + (state.ready ? " in" : "") + '"' + (delay ? ' style="--d:' + delay + 's"' : ""); }

  var SV = '<svg viewBox="0 0 32 32" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var ICONS = {
    shield: SV + '<path d="M16 3.5 26 7v8c0 6.2-4 10.6-10 13.5C10 25.600 6 21.200 6 15V7z"/><path d="m11.500 15.500 3.200 3.200 6-6.400"/></svg>',
    chat: SV + '<path d="M5 8.500A2.500 2.500 0 0 1 7.500 6h17A2.500 2.500 0 0 1 27 8.500v10a2.500 2.500 0 0 1-2.500 2.500H14l-5.500 4.500V21H7.500A2.500 2.500 0 0 1 5 18.500z"/><path d="M11 12h10M11 16h6"/></svg>',
    bell: SV + '<path d="M16 6v2.500M6 22a10 10 0 0 1 20 0z"/><path d="M4 25.500h24"/></svg>',
    dining: '<svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 14h22c-.5 7-5 11-11 11S5.5 21 5 14z"/><path d="M12 28h8M18 11l7-6M21 12l7-5"/></svg>',
    onsen: '<svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20c4 4 20 4 24 0M8 14c-2-3 2-4 0-7M16 14c-2-3 2-4 0-7M24 14c-2-3 2-4 0-7"/><path d="M6 24c3 3 17 3 20 0"/></svg>',
    ticket: '<svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h24v5a2.5 2.5 0 0 0 0 5v5H4v-5a2.5 2.5 0 0 0 0-5z"/><path d="M21 9v15" stroke-dasharray="1.5 2.5"/></svg>'
  };

  /* ---------- 靜態文字 ---------- */
  function applyStatic(root) {
    $$("[data-t]", root).forEach(function (el) { el.innerHTML = rich(get(el.getAttribute("data-t"))); });
    $$("[data-bind]", root).forEach(function (el) { el.textContent = get(el.getAttribute("data-bind")); });
    /* v1 四語：無障礙標籤 aria-label／輸入框提示 placeholder／滑鼠提示 title 也跟著語言換 */
    $$("[data-ta]", root).forEach(function (el) { el.setAttribute("aria-label", plain(get(el.getAttribute("data-ta")))); });
    $$("[data-tp]", root).forEach(function (el) { el.setAttribute("placeholder", plain(get(el.getAttribute("data-tp")))); });
    $$("[data-tt]", root).forEach(function (el) { el.setAttribute("title", plain(get(el.getAttribute("data-tt")))); });
  }

  /* ---------- 區塊渲染 ---------- */
  function renderNav() {
    var h = "";
    C.nav.forEach(function (n) { h += '<a href="#' + n.id + '" data-nav="' + n.id + '">' + esc(tx(n.label)) + "</a>"; });
    $("#navDesktop").innerHTML = h;
    $("#navDrawer").innerHTML = h;
  }
  /* v1 四語切換器：電腦版＝精簡字（繁／简／日／EN，滑鼠提示與讀屏朗讀完整名稱）；手機抽屜＝完整名稱 2×2 */
  function renderLang() {
    var h = "", d = "";
    C.languages.forEach(function (l) {
      var on = l.code === state.lang, a = ' type="button" data-lang="' + l.code + '" aria-pressed="' + on + '" lang="' + esc(l.htmlLang) + '" aria-label="' + esc(l.name) + '"';
      h += "<button" + a + ' title="' + esc(l.name) + '">' + esc(l.short) + "</button>";
      d += "<button" + a + "><b>" + esc(l.short) + "</b><span>" + esc(l.name) + "</span></button>";
    });
    $("#langDesktop").innerHTML = h; $("#langDrawer").innerHTML = d;
  }
  function phTag(ratio, cls) { return '<span class="ph-tag' + (cls ? " " + cls : "") + '" aria-hidden="true" data-ratio="' + esc(String(ratio || "")) + '">' + esc(tx(C.ui.phTag)) + "</span>"; }
  /* 圖片取景：{ src, pos, zoom } 或字串 */
  function view(v, pos, zoom) { if (typeof v === "string") return { src: v, pos: pos || "50% 50%", zoom: zoom || 1 }; return { src: v.src, pos: v.pos || "50% 50%", zoom: v.zoom || 1 }; }
  function viewStyle(w) { return "object-position:" + w.pos + ";transform-origin:" + w.pos + ";--z:" + w.zoom; }
  function photo(w, cls, alt, eager) {
    return '<img class="' + cls + '" src="' + esc(w.src) + '" alt="' + esc(alt || "") + '" width="1152" height="864" decoding="async"' + (eager ? "" : ' loading="lazy"') + ' style="' + viewStyle(w) + '">';
  }
  function two(n) { return (n < 9 ? "0" : "") + (n + 1); }
  function renderHero() {
    var im = $("#heroImg"); im.src = C.hero.image; im.alt = plain(C.hero.alt || "");
    var sm = $("#heroSrcM"); if (C.hero.imageMobile) sm.setAttribute("srcset", C.hero.imageMobile); else sm.removeAttribute("srcset");
    $("#heroPh").textContent = tx(C.ui.phTag);
    var vd = $("#heroVideo");
    if (C.hero.video) { vd.hidden = false; vd.src = C.hero.video; im.hidden = true; } else { vd.hidden = true; im.hidden = false; }
    var h = "";
    C.hero.notes.forEach(function (n) { h += '<li><i class="ti">' + ICONS[n.icon] + "</i><div><b>" + esc(tx(n.k)) + "</b><span>" + rich(n.v) + "</span></div></li>"; });
    $("#heroNotes").innerHTML = h;
  }
  function counterText(c) { var s = c.suffix; if (s && typeof s === "object" && Object.prototype.hasOwnProperty.call(s, state.lang)) return s[state.lang]; return tx(s || ""); }   /* 允許某語言刻意留空（例如英文不需要量詞） */
  function renderTrust() {
    var h = "";
    C.trust.items.forEach(function (it, i) {
      var final = it.stat.to;
      var val = state.counted ? final : 0;
      h += "<li " + rvc("trust-item bento-card fx t" + i, i * 0.08) + ">" +
        '<span class="no">' + it.no + "</span>" +
        '<div class="stat"><b class="count" data-to="' + final + '">' + val + "</b><em>" + esc(counterText(it.stat)) + "</em></div>" +
        '<span class="sample-tag">' + esc(tx(C.ui.sampleBadge)) + "</span>" +
        "<h3>" + rich(it.title) + "</h3><p>" + rich(it.desc) + '</p><p class="slot">' + rich(it.slot) + "</p></li>";
    });
    $("#trustGrid").innerHTML = h;
    var mf = $("#trustManifesto"); if (mf) mf.innerHTML = rich(C.trust.manifesto);
    var sg = $("#trustSign"); if (sg) sg.textContent = plain(C.trust.sign);
  }
  function renderFilters() {
    var h = '<i class="f-ind" aria-hidden="true"></i>';   // v5：滑動選中指示器
    C.fleet.categories.forEach(function (c) {
      h += '<button type="button" role="tab" class="chip" data-filter="' + c.id + '" aria-selected="' + (c.id === state.filter) + '">' + esc(tx(c.label)) + "</button>";
    });
    $("#fleetFilters").innerHTML = h;
  }
  /* v5：篩選指示器滑到選中的分類（animate=false 時直接定位，不做過渡） */
  function placeInd(animate) {
    var box = $("#fleetFilters"), ind = box && $(".f-ind", box), on = box && $('.chip[aria-selected="true"]', box);
    if (!ind || !on || !on.offsetWidth) return;
    if (!animate) ind.classList.add("snap");
    ind.style.width = on.offsetWidth + "px"; ind.style.transform = "translateX(" + on.offsetLeft + "px)";
    box.classList.add("has-ind"); ind.classList.add("on");
    if (!animate) { void ind.offsetWidth; ind.classList.remove("snap"); }
  }
  function renderFleet() {
    var h = "", U = C.ui;
    C.fleet.vehicles.forEach(function (v, idx) {
      var hide = state.filter !== "all" && v.cat !== state.filter;
      var specs = '<dl class="specs"><div><dt>' + esc(tx(U.seats)) + "</dt><dd>" + rich(v.seats) + "</dd></div><div><dt>" + esc(tx(U.luggage)) + "</dt><dd>" + rich(v.luggage) + "</dd></div><div><dt>" + esc(tx(U.scenes)) + "</dt><dd>" + rich(v.scenes) + "</dd></div></dl>";
      var acts = '<p class="price">' + rich(v.price) + "</p>" +
        '<div class="vactions"><button type="button" class="btn btn-white" data-book="' + v.id + '"><span>' + esc(tx(U.bookVehicle)) + '</span></button><button type="button" class="linkbtn" data-quick="' + v.id + '">' + esc(tx(U.quickInquiry)) + '</button><button type="button" class="linkbtn fill" data-fill-car="' + v.id + '">' + esc(tx(C.builder.ui.fill)) + " ↓</button></div>";
      if (!v.images || !v.images.length) {
        /* 籌備中車型：純 CSS 建築感版面（不放占位圖） */
        h += '<article ' + rvc("vcard v-art bento-card fx reserved", 0.04 + (idx % 2) * 0.08) + ' data-id="' + v.id + '" data-cat="' + v.cat + '"' + (hide ? " hidden" : "") + ">" +
          '<div class="vart" aria-hidden="true"><i class="vart-grid"></i><span class="vart-no">' + two(idx) + '</span><span class="vart-word">' + esc(tx(U.coachWord)) + '</span><i class="vart-rule"></i></div>' +
          '<span class="ribbon">' + esc(tx(U.statusReserved)) + "</span>" +
          '<div class="vbody"><p class="eyebrow">' + esc(tx(catLabel(v.cat))) + "</p><h3>" + rich(v.name) + '</h3><p class="tagline">' + rich(v.tagline) + '</p><p class="vnote">' + rich(U.coachNote) + "</p>" + specs + acts + "</div></article>";
        return;
      }
      var thumbs = "", i, w0 = view(v.images[0]);
      for (i = 0; i < v.images.length; i++) {
        thumbs += '<button type="button" class="thumb" data-vid="' + v.id + '" data-i="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="' + esc(tx(U.thumbs) + " " + (i + 1) + " " + tx(v.imageLabels[i])) + '">' + '<span class="thumb-f">' + photo(view(v.images[i]), "", "") + '</span><span class="thumb-k">' + esc(tx(v.imageLabels[i])) + "</span></button>";
      }
      h += '<article ' + rvc("vcard bento-card fx" + (idx % 2 ? " flip" : ""), 0.04) + ' data-id="' + v.id + '" data-cat="' + v.cat + '"' + (hide ? " hidden" : "") + ">" +
        '<div class="vmedia"><div class="vmain px">' + photo(w0, "vimg", plain(v.name) + " " + tx(v.imageLabels[0])) +
        '<i class="scrim" aria-hidden="true"></i><div class="vcap"><span class="vno" aria-hidden="true">' + two(idx) + '</span><p class="vcat">' + esc(tx(catLabel(v.cat))) + "</p><h3>" + rich(v.name) + '</h3><p class="tagline">' + rich(v.tagline) + "</p></div>" + phTag("4:3") + "</div>" +
        '<div class="thumbs" role="group" aria-label="' + esc(tx(U.views)) + '">' + thumbs + "</div></div>" +
        '<div class="vbody"><p class="eyebrow">' + esc(tx(U.views)) + " · " + esc(tx(v.imageLabels[0])) + "</p>" + specs + acts + "</div></article>";
    });
    $("#fleetList").innerHTML = h;
  }
  function catLabel(id) { for (var i = 0; i < C.fleet.categories.length; i++) if (C.fleet.categories[i].id === id) return C.fleet.categories[i].label; return ""; }
  function renderRoutes() {
    var h = "";
    C.routes.items.forEach(function (r, i) {
      var hl = ""; r.highlights.forEach(function (x) { hl += "<li>" + rich(x) + "</li>"; });
      h += "<article " + rvc("rcard bento-card fx r" + i + (r.tone ? " veil-" + r.tone : ""), 0.05 + (i % 3) * 0.06) + ' data-id="' + r.id + '"><div class="rimg px">' + photo(view(r.image, r.pos, r.zoom), "", plain(r.alt || r.title)) +
        '<i class="scrim" aria-hidden="true"></i><div class="rcap"><span class="rno" aria-hidden="true">' + two(i) + "</span><h3>" + rich(r.title) + "</h3></div>" + phTag("4:3") + "</div>" +
        '<div class="rbody"><p class="dur"><span>' + esc(tx(C.ui.duration)) + "</span> " + rich(r.duration) + "</p><p>" + rich(r.desc) + "</p>" +
        "<ul class=\"hl\">" + hl + '</ul><p class="price">' + rich(r.price) + '</p><div class="ractions"><button type="button" class="linkbtn" data-route="' + r.id + '">' + esc(tx(C.ui.askRoute)) + ' →</button><button type="button" class="linkbtn fill" data-fill-route="' + r.id + '">' + esc(tx(C.builder.ui.fill)) + " ↓</button></div></div></article>";
    });
    $("#routeGrid").innerHTML = h;
    var c = "";
    C.routes.concierge.items.forEach(function (it, i) {
      c += "<li " + rvc("cc bento-card fx c" + i, i * 0.08) + '><span class="ccno" aria-hidden="true">' + two(i) + "</span>" + ICONS[it.icon] + "<h4>" + rich(it.title) + "</h4><p>" + rich(it.desc) + "</p></li>";
    });
    $("#conciergeGrid").innerHTML = c;
  }
  function renderProcess() {
    var h = "";
    C.process.steps.forEach(function (s, i) { h += "<li " + rv(i * 0.08) + '><span class="sno" aria-hidden="true">' + s.no + "</span><h3>" + rich(s.title) + "</h3><p>" + rich(s.desc) + "</p></li>"; });
    $("#steps").innerHTML = h;
    var f = "<li " + rvc("bento-card intro fx", 0) + '><p class="eyebrow">' + rich(C.process.safety.eyebrow) + "</p><h3>" + rich(C.process.safety.title) + "</h3></li>";
    C.process.safety.items.forEach(function (s, i) { f += "<li " + rvc("bento-card fx s" + i, (i + 1) * 0.06) + '><span class="no">0' + (i + 1) + "</span><h4>" + rich(s.title) + "</h4><p>" + rich(s.desc) + '</p><p class="slot">' + rich(s.slot) + "</p></li>"; });
    $("#safetyList").innerHTML = f;
  }
  function renderStories() {
    var g = "";
    C.stories.gallery.forEach(function (it, i) {
      g += "<figure " + rvc("gitem px g" + i, (i % 3) * 0.08) + ' tabindex="0">' + photo(view(it.image, it.pos, it.zoom), "", plain(it.alt || it.caption)) + '<i class="scrim" aria-hidden="true"></i><figcaption><span class="gno" aria-hidden="true">' + two(i) + "</span>" + rich(it.caption) + "</figcaption>" + phTag("") + "</figure>";
    });
    $("#gallery").innerHTML = g;
    var r = "";
    C.stories.reviews.forEach(function (it, i) {
      r += "<blockquote " + rvc("review bento-card fx", i * 0.08) + '><span class="sample-tag">' + esc(tx(C.tokens.SAMPLE)) + "</span><p>" + rich(it.text) + "</p><footer><b>" + rich(it.who) + "</b><span>" + rich(it.trip) + "</span></footer></blockquote>";
    });
    $("#reviews").innerHTML = r;
  }
  function renderFaq() {
    var openIdx = [];
    $$(".acc-item.open").forEach(function (el) { openIdx.push(+el.getAttribute("data-i")); });
    if (!state.ready) openIdx = [0];
    var h = "";
    C.faq.items.forEach(function (it, i) {
      var o = openIdx.indexOf(i) >= 0;
      h += '<div class="acc-item' + (o ? " open" : "") + '" data-i="' + i + '"><h3><button type="button" class="acc-q" id="aq' + i + '" aria-expanded="' + o + '" aria-controls="aa' + i + '"><span>' + rich(it.q) + '</span><i aria-hidden="true"></i></button></h3>' +
        '<div class="acc-a" id="aa' + i + '" role="region" aria-labelledby="aq' + i + '"><div><p>' + rich(it.a) + "</p></div></div></div>";
    });
    $("#accordion").innerHTML = h;
  }
  /* v5 复核：只允许 https:// 与 mailto: 链接，避免 javascript: 等协议被写进 href */
  function safeUrl(u) { u = String(u || "").trim(); return /^(https:\/\/|mailto:)[^\s"'<>]+$/i.test(u) ? u : ""; }
  function linkOrText(ch, label) {
    var handle = rich(ch.handle);
    if (safeUrl(ch.url)) return '<a href="' + esc(safeUrl(ch.url)) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + "</a> " + handle;
    return "<span>" + esc(label) + "</span> " + handle;
  }
  function renderFooter() {
    var k = C.contact, h = "";
    ["line", "messenger", "whatsapp", "email"].forEach(function (id) { h += "<li>" + linkOrText(k[id], k[id].label) + "</li>"; });
    h += "<li>" + rich(k.hours) + "</li>";
    $("#footContact").innerHTML = h;
    var l = "";
    k.legal.forEach(function (x) { l += "<div><dt>" + rich(x.k) + "</dt><dd>" + rich(x.v) + "</dd></div>"; });
    $("#footLegal").innerHTML = l;
    $("#copyright").innerHTML = "© " + new Date().getFullYear() + " " + esc(tx(C.brand.name)) + " · " + esc(tx(C.ui.rights));
    /* v1：彈窗 QR 圖在未開啟時也帶好圖檔與四語替代文字（避免空 src 與未翻譯的 alt） */
    var qr = $("#modalQr"), qch = C.contact[state.modal.channel] || C.contact.line;
    if (qr) { if (qr.getAttribute("src") !== qch.qr) qr.setAttribute("src", qch.qr); qr.alt = plain(C.ui.qrAlt).replace("{ch}", qch.label); }
  }

  function renderAll() {
    document.documentElement.lang = (C.languages.filter(function (l) { return l.code === state.lang; })[0] || {}).htmlLang || "zh-Hant";
    document.title = plain(C.meta.title);
    var md = $('meta[name="description"]'); if (md) md.setAttribute("content", plain(C.meta.description));
    applyStatic(doc);
    renderNav(); renderLang(); renderHero(); renderTrust(); renderFilters(); renderFleet(); renderRoutes(); renderProcess(); renderStories(); renderFaq(); renderBuilder(); renderFooter(); renderQuote();
    if (state.modal.open) refreshModal(false);
    observeReveals(); observeNav();
    if (window.__pxReq) window.__pxReq();
    placeInd(false); requestAnimationFrame(function () { placeInd(false); });
  }

  /* ---------- 語言切換 ---------- */
  /* v1：網址參數／存檔 → 內部語言碼。zh-TW / zh-Hant / zh-HK / 舊的 zh ＝繁體(zh)；zh-CN / zh-Hans / zh-SG / cn ＝簡體(cn)；ja；en。認不得＝null */
  function langFrom(v) {
    v = String(v == null ? "" : v).trim().toLowerCase().replace(/_/g, "-");
    if (!v) return null;
    if (v === "zh" || v === "zh-tw" || v === "zh-hant" || v === "zh-hk" || v === "zh-mo" || v === "tw") return "zh";
    if (v === "cn" || v === "zh-cn" || v === "zh-hans" || v === "zh-sg") return "cn";
    if (v === "ja" || v === "ja-jp" || v === "jp") return "ja";
    if (v === "en" || v.indexOf("en-") === 0) return "en";
    return null;
  }
  function langMeta(code) { return C.languages.filter(function (l) { return l.code === code; })[0] || C.languages[0]; }
  function setLang(code) {
    if (!C.languages.some(function (l) { return l.code === code; })) return;
    state.lang = code;
    bs.out = "";   // v5：換頁面語言時，詢價摘要語言回到「跟隨頁面」
    try { localStorage.setItem("jh_lang", code); } catch (e) {}
    /* v1：網址上原本有 ?lang= 時同步改成新語言，避免重新整理又跳回舊語言（file:// 不支援時略過） */
    try { if (/[?&]lang=/.test(location.search) && history.replaceState) { var u = location.search.replace(/([?&]lang=)[^&#]*/, "$1" + encodeURIComponent(langMeta(code).param || code)); history.replaceState(null, "", u + location.hash); } } catch (e) {}
    renderAll();
    if (state.counted) $$(".count").forEach(function (el) { el.textContent = el.getAttribute("data-to"); });
    else runCountersIfVisible();
  }

  /* ---------- 滾動顯現 ---------- */
  var io = null, navIo = null;
  function observeReveals() {
    document.documentElement.classList.add("rv");
    if (!("IntersectionObserver" in window) || reduce) { $$(".reveal").forEach(function (e) { e.classList.add("in"); }); return; }
    if (!io) io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.06, rootMargin: "0px 0px -4% 0px" });
    $$(".reveal:not(.in)").forEach(function (e) { io.observe(e); });
  }
  function observeNav() {
    if (!("IntersectionObserver" in window)) return;
    if (navIo) navIo.disconnect();
    navIo = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) $$("[data-nav]").forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-nav") === e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    C.nav.forEach(function (n) { var s = doc.getElementById(n.id); if (s) navIo.observe(s); });
  }

  /* ---------- 數字遞增（只作用於標示「示例數字」的指標） ---------- */
  function runCounters() {
    if (state.counted) return; state.counted = true;
    $$(".count").forEach(function (el) {
      var to = +el.getAttribute("data-to");
      if (reduce || to === 0) { el.textContent = to; return; }
      var t0 = performance.now(), dur = 1500;
      (function step(now) {
        var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(to * e);
        if (p < 1) requestAnimationFrame(step); else el.textContent = to;
      })(t0);
    });
  }
  function runCountersIfVisible() {
    var g = $("#trustGrid"); if (!g) return;
    var r = g.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.92 && r.bottom > 0) runCounters();
  }
  function watchCounters() {
    if (!("IntersectionObserver" in window)) { runCounters(); return; }
    var o = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { runCounters(); o.disconnect(); } }); }, { threshold: 0.25 });
    o.observe($("#trustGrid"));
  }

  /* ---------- 行程快速詢價單生成器（只組合文字，不報價、不送出資料） ---------- */
  function bOpts(kind) { return C.builder[kind]; }
  function bFind(kind, id) { var a = bOpts(kind); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function bChips(attr, kind, isOn) {
    var h = "";
    bOpts(kind).forEach(function (o) {
      h += '<button type="button" class="bchip" ' + attr + '="' + o.id + '" aria-pressed="' + isOn(o.id) + '"><span>' + esc(tx(o.label)) + "</span></button>";
    });
    return h;
  }
  function bField(id, label, hint, inner) {
    return '<div class="b-field"><p class="b-label" id="bL-' + id + '">' + esc(tx(label)) + (hint ? "<small>" + esc(tx(hint)) + "</small>" : "") + "</p>" + inner + "</div>";
  }
  function bStepper(id, label, hintId) {
    var U = C.builder.ui;
    return '<div class="bstep" id="' + id + '" role="group" aria-labelledby="' + label + '">' +
      '<button type="button" data-b-step="-1" aria-label="' + esc(tx(U.minus)) + '">−</button><output id="' + id + 'Val"></output>' +
      '<button type="button" data-b-step="1" aria-label="' + esc(tx(U.plus)) + '">+</button></div><p class="bhint" id="' + hintId + '"></p>';
  }
  function renderBuilder() {
    var U = C.builder.ui, h = "";
    h += '<div class="b-field"><label class="b-label" for="bDate">' + esc(tx(U.date)) + "<small>" + esc(tx(U.dateHint)) + '</small></label><input type="date" id="bDate" class="b-input" value="' + esc(bs.date) + '"></div>';
    h += bField("days", U.days, null, '<div class="bchips bchips-days" role="group" aria-labelledby="bL-days">' + bChips("data-b-days", "days", function (id) { return bs.days === id; }) + "</div>");
    h += '<div class="b-row2">' + bField("pax", U.pax, null, bStepper("bPax", "bL-pax", "bPaxHint")) + bField("lug", U.lug, null, bStepper("bLug", "bL-lug", "bLugHint")) + "</div>";
    h += bField("car", U.car, null, '<div class="bchips" role="group" aria-labelledby="bL-car">' + bChips("data-b-car", "cars", function (id) { return bs.car === id; }) + '</div><p class="b-cap" id="bCap" role="status" aria-live="polite"></p>');
    h += bField("routes", U.routes, null, '<div class="bchips" role="group" aria-labelledby="bL-routes">' + bChips("data-b-route", "routes", function (id) { return bs.routes.indexOf(id) >= 0; }) + "</div>");
    h += bField("extras", U.extras, null, '<div class="bchips" role="group" aria-labelledby="bL-extras">' + bChips("data-b-extra", "extras", function (id) { return bs.extras.indexOf(id) >= 0; }) + "</div>");
    /* v5：其他需求（選填，最多 160 字，只寫進文案、不送出） */
    h += '<div class="b-field b-note"><label class="b-label" for="bNote">' + esc(tx(U.note)) + "<small>" + esc(tx(U.noteHint)) + '</small></label><textarea id="bNote" class="b-input b-area" rows="2" maxlength="160" placeholder="' + esc(tx(U.notePh)) + '">' + esc(bs.note) + "</textarea></div>";
    $("#bForm").innerHTML = h;
    /* v5：摘要語言切換（繁／日／EN，放在預覽信箋上方，不在表單內） */
    var bl = $("#bLang");
    if (bl) {
      var lh = '<span class="b-lang-k" id="bLangK">' + esc(tx(U.outLang)) + '</span><span class="b-lang-seg" title="' + esc(tx(U.outLangHint)) + '">';
      C.languages.forEach(function (l) { lh += '<button type="button" role="radio" data-b-out="' + l.code + '" aria-checked="false" lang="' + esc(l.htmlLang) + '" title="' + esc(l.name) + '">' + esc(l.short) + "</button>"; });
      bl.innerHTML = lh + "</span>";
    }
    updateBuilder();
  }
  /* v5：詢價文案用「摘要語言」組字（未指定＝頁面語言） */
  function outLang() { return bs.out || state.lang; }
  function tl(v) { if (v == null) return ""; if (typeof v === "string") return v; return v[outLang()] || v.zh || ""; }
  function bFmtDate(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v); if (!m) return "";
    var P = C.builder.preview;
    return tl(P.dateFmt).replace("{y}", m[1]).replace("{m}", String(+m[2])).replace("{d}", String(+m[3])).replace("{mon}", P.monthsEn[+m[2] - 1] || "");
  }
  function bPick(kind, ids) {
    var out = []; bOpts(kind).forEach(function (o) { if (ids.indexOf(o.id) >= 0) out.push(tl(o.text)); }); return out;
  }
  function builderText() {
    var P = C.builder.preview, sep = tl(P.sep), lsep = tl(P.listSep), bu = tl(P.bullet), tbd = tl(P.tbd);
    var d = bFmtDate(bs.date) || tbd;
    var dy = bs.days ? tl(bFind("days", bs.days).text) : tbd;
    var px = bs.pax >= 9 ? tl(P.pax9) : tl(P.paxFmt).replace("{n}", bs.pax);
    var lg = tl(P.lugFmt).replace("{n}", bs.lug);
    var car = bs.car ? tl(bFind("cars", bs.car).text) : tbd;
    var rt = bs.routes.length ? bPick("routes", bs.routes).join(lsep) : tl(P.routeNone);
    var ex = bs.extras.length ? bPick("extras", bs.extras).join(lsep) : tl(P.extraNone);
    var note = String(bs.note || "").replace(/\s+/g, " ").trim().slice(0, 160);
    function ln(k, v) { return bu + tl(P[k]) + sep + v; }
    var lines = [tl(P.greet), "", ln("lDate", d), ln("lDays", dy), ln("lPax", px), ln("lLug", lg), ln("lCar", car), ln("lRoutes", rt), ln("lExtras", ex)];
    if (note) lines.push(ln("lNote", note));
    return lines.concat(["", tl(P.closing)]).join("\n");
  }
  /* v5：參考容量提示（人數或行李超過該車型的參考值時才顯示；數字來自 fleet.vehicles[].capacity） */
  function capText() {
    var v = bs.car && vehicleById(bs.car); if (!v || !v.capacity) return "";
    if (!(bs.pax > v.capacity.pax || bs.lug > v.capacity.lug)) return "";
    return plain(C.builder.ui.capHint).replace("{car}", plain(v.name)).replace("{pax}", String(v.capacity.pax)).replace("{lug}", String(v.capacity.lug));
  }
  function updateBuilder() {
    var U = C.builder.ui;
    function setOn(attr, id, on) { var el = $("[" + attr + '="' + id + '"]'); if (el) el.setAttribute("aria-pressed", String(on)); }
    bOpts("days").forEach(function (o) { setOn("data-b-days", o.id, bs.days === o.id); });
    bOpts("cars").forEach(function (o) { setOn("data-b-car", o.id, bs.car === o.id); });
    bOpts("routes").forEach(function (o) { setOn("data-b-route", o.id, bs.routes.indexOf(o.id) >= 0); });
    bOpts("extras").forEach(function (o) { setOn("data-b-extra", o.id, bs.extras.indexOf(o.id) >= 0); });
    $$("[data-b-out]").forEach(function (b) { b.setAttribute("aria-checked", String(b.getAttribute("data-b-out") === outLang())); b.tabIndex = b.getAttribute("data-b-out") === outLang() ? 0 : -1; });
    var pv = $("#bPaxVal"), lv = $("#bLugVal"); if (!pv || !lv) return;
    pv.textContent = bs.pax >= 9 ? "9+" : String(bs.pax); lv.textContent = String(bs.lug);
    $('#bPax [data-b-step="-1"]').disabled = bs.pax <= 1; $('#bPax [data-b-step="1"]').disabled = bs.pax >= 9;
    $('#bLug [data-b-step="-1"]').disabled = bs.lug <= 0; $('#bLug [data-b-step="1"]').disabled = bs.lug >= 12;
    var ph = $("#bPaxHint"); ph.textContent = bs.pax >= 9 ? tx(U.paxHint) : ""; ph.classList.toggle("on", bs.pax >= 9);
    $("#bLugHint").textContent = tx(U.lugHint);
    var cp = $("#bCap"), ct = capText(); if (cp && cp.textContent !== ct) cp.textContent = ct;
    var dt = $("#bDate"); if (dt && dt.value !== bs.date) dt.value = bs.date;
    var nt = $("#bNote"); if (nt && nt.value !== bs.note) nt.value = bs.note;
    var text = builderText(), pre = $("#bPreview");
    pre.textContent = text; pre.setAttribute("lang", (C.languages.filter(function (l) { return l.code === outLang(); })[0] || {}).htmlLang || "zh-Hant");
    if (state.modal.open && state.modal.inq) $("#modalInquiry").textContent = text;
  }
  function bFlash(sel) { var el = $(sel); if (!el) return; el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
  function bToggle(list, id) { var i = list.indexOf(id); if (i >= 0) list.splice(i, 1); else list.push(id); }
  function bStep(which, dir) {
    if (which === "bPax") bs.pax = Math.max(1, Math.min(9, bs.pax + dir)); else bs.lug = Math.max(0, Math.min(12, bs.lug + dir));
    updateBuilder();
  }
  function bFill(kind, id, label) {
    if (kind === "car") bs.car = id; else if (bs.routes.indexOf(id) < 0) bs.routes.push(id);
    updateBuilder();
    var target = $("#builder .b-grid") || $("#builder");
    var off = window.innerWidth <= 860 ? 84 : 100;
    function go(smooth) {
      var y = target.getBoundingClientRect().top + window.pageYOffset - off;
      window.scrollTo({ top: Math.max(0, y), behavior: smooth && !reduce ? "smooth" : "auto" });
    }
    go(true);
    /* 懶載入圖片可能在滾動途中撐高頁面，導致沒滾到位：稍後校正位置 */
    [800, 1600].forEach(function (ms) { setTimeout(function () { if (Math.abs(target.getBoundingClientRect().top - off) > 24) go(true); }, ms); });
    bFlash(kind === "car" ? '[data-b-car="' + id + '"]' : '[data-b-route="' + id + '"]');
    toast(tx(C.builder.ui.filled) + plain(label));
  }
  var copyTimers = {};
  function bFeedback(btn, key) {
    var U = C.builder.ui, span = $("span", btn), seal = $("#bSeal"), pre = $("#bPreview");
    span.textContent = plain(U.copied); btn.classList.add("done");
    if (btn.id === "bCopy") {
      $("#bStatus").textContent = plain(U.copiedStatus);
      /* v5：信箋上蓋一枚「已複製」金色印章 + 文案掠過一道柔光（裝飾，aria-hidden；文字提示仍由 #bStatus 播報） */
      if (seal) {
        $("b", seal).textContent = plain(U.seal);
        seal.classList.remove("on"); void seal.offsetWidth; seal.classList.add("on");
      }
      if (pre) { pre.classList.remove("copied"); void pre.offsetWidth; pre.classList.add("copied"); }
    }
    clearTimeout(copyTimers[btn.id]);
    copyTimers[btn.id] = setTimeout(function () {
      btn.classList.remove("done"); span.innerHTML = rich(get("builder.ui.copy"));
      if (btn.id === "bCopy") { $("#bStatus").textContent = ""; if (seal) seal.classList.remove("on"); if (pre) pre.classList.remove("copied"); }
    }, 2000);
  }
  function legacyCopy(text) {
    var ta = doc.createElement("textarea"), prev = doc.activeElement, ok = false;
    ta.value = text; ta.setAttribute("readonly", ""); ta.setAttribute("aria-hidden", "true");
    ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0;font-size:16px";
    doc.body.appendChild(ta);
    try { ta.focus({ preventScroll: true }); ta.select(); ta.setSelectionRange(0, text.length); ok = doc.execCommand("copy"); } catch (e) { ok = false; }
    doc.body.removeChild(ta);
    if (prev && prev.focus) { try { prev.focus({ preventScroll: true }); } catch (e) {} }
    return ok;
  }
  function copyBuilder(btn) {
    var text = builderText(), U = C.builder.ui;
    function done(ok) { if (ok) bFeedback(btn); else { toast(plain(U.copyFail)); if (btn.id === "bCopy") $("#bStatus").textContent = plain(U.copyFail); } }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      var pr; try { pr = navigator.clipboard.writeText(text); } catch (e) { done(legacyCopy(text)); return; }
      pr.then(function () { done(true); }, function () { done(legacyCopy(text)); });
    } else done(legacyCopy(text));
  }
  function bReset() {
    bs = bDefault(); renderBuilder(); $("#bStatus").textContent = "";
    var seal = $("#bSeal"); if (seal) seal.classList.remove("on");
  }

  /* ---------- 車型/路線詢價彈窗 ---------- */
  function vehicleById(id) { return C.fleet.vehicles.filter(function (v) { return v.id === id; })[0]; }
  function routeById(id) { return C.routes.items.filter(function (v) { return v.id === id; })[0]; }
  function buildTemplate() {
    var ctx = state.modal.ctx ? plain(state.modal.ctx) : plain(C.ui.generalSubject);
    return plain(C.inquiry.template).replace("{ctx}", ctx);
  }
  function refreshModal(resetText) {
    var ch = state.modal.channel, k = C.contact[ch];
    $("#modalCtx").textContent = state.modal.ctx ? plain(state.modal.ctx) : plain(C.ui.generalSubject);
    $("#modalQr").src = k.qr; $("#modalQr").alt = plain(C.ui.qrAlt).replace("{ch}", k.label);
    var url = safeUrl(k.url), open = $("#modalOpen");
    $("#modalLinkText").textContent = url ? url : plain(C.tokens.TBD);
    $("#modalOpenLabel").textContent = plain(ch === "line" ? C.ui.openLine : C.ui.openMessenger);
    if (url) { open.setAttribute("href", url); open.setAttribute("target", "_blank"); open.dataset.live = "1"; }
    else { open.setAttribute("href", "#"); open.removeAttribute("target"); open.dataset.live = "0"; }
    $("#tabLine").setAttribute("aria-selected", String(ch === "line")); $("#tabMsg").setAttribute("aria-selected", String(ch === "messenger"));
    if (resetText || !state.modal.dirty) { $("#tplText").value = buildTemplate(); state.modal.dirty = false; }
    $("#modalInqBox").hidden = !state.modal.inq; $(".tpl-box:not(.inq-box)").hidden = !!state.modal.inq;
    if (state.modal.inq) $("#modalInquiry").textContent = builderText();
  }
  function openModal(channel, ctx, copyNow, inq) {
    var m = $("#modal");
    if (!state.modal.open) lastFocus = doc.activeElement;
    state.modal = { open: true, channel: channel || "line", ctx: ctx || null, dirty: false, inq: !!inq };
    refreshModal(true);
    m.classList.add("open"); m.setAttribute("aria-hidden", "false");
    doc.body.classList.add("lock");
    setTimeout(function () { var c = $(".modal-card", m); if (c) c.focus({ preventScroll: true }); }, 30);
    if (copyNow) copyTemplate();
  }
  function closeModal() {
    var m = $("#modal"); m.classList.remove("open"); m.setAttribute("aria-hidden", "true");
    state.modal.open = false; doc.body.classList.toggle("lock", Q.open || $("#drawer").classList.contains("open"));
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }
  var toastTimer = null;
  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }
  function copyTemplate() {
    var ta = $("#tplText"), text = ta.value, done = function (ok) { toast(plain(ok ? C.ui.copied : C.ui.copyFail)); };
    function fallback() { try { ta.focus(); ta.select(); done(doc.execCommand("copy")); } catch (e) { done(false); } }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback); else fallback();
  }

  /* ---------- v1 線上詢價彈窗（純前端：只在瀏覽器內組字，不發任何網路請求、不儲存資料） ----------
     · 表單 → 「標準詢價摘要」：開頭兩行跟網頁語言走，最後一段是派車網站 parseStandardRoute 可直接解析的【景和标准线路 v1】。
     · 標準線路欄位名一律簡體；「备注」之後的每一行都會被派車網站併入備註，所以標準線路放在全文最後。 */
  var Q = { open: false, view: "form", last: null, opener: null, copyT: 0 };
  var STD_E = "（未填）";
  var STD_LANG = { zh: "繁体中文", cn: "简体中文", ja: "日语", en: "英语" };
  function qEl(id) { return doc.getElementById(id); }
  function oneLine(v, max) { return String(v == null ? "" : v).replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max || 120); }
  function todayStr() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function qVehicles() { return C.fleet.vehicles.map(function (v) { return { id: v.id, name: v.name, std: v.std || "", reserved: !!v.reserved }; }); }
  function qVehicle(id) { return qVehicles().filter(function (v) { return v.id === id; })[0] || null; }
  function qCtype(id) { return C.quote.contactTypes.filter(function (c) { return c.id === id; })[0] || null; }
  /* 途經：可用 → -> 、 , ， ; ； 或換行分隔，回傳去空白後的陣列 */
  /* V2：不再把單個途經點截到 60 字、也不再只保留前 20 個（原本會靜默丟內容）；輸入框本身 maxlength=240 已限制總長 */
  function splitVia(v) { return String(v || "").split(/\s*(?:→|->|⇒|➡|、|,|，|;|；|\n)\s*/).map(function (x) { return oneLine(x, 240); }).filter(Boolean); }
  /* V2：人數只接受純數字（全形數字先轉半形）；原本 "1e1" 會通過檢查（Number=10）卻被 parseInt 寫成 1 人 */
  function qPaxNorm(p) { return String(p == null ? "" : p).normalize("NFKC").trim(); }
  function qPaxOk(p) { var t = qPaxNorm(p); return /^\d+$/.test(t) && +t >= 1 && +t <= 60; }
  function qValues() {
    var g = function (id) { var el = qEl(id); return el ? el.value : ""; };
    var pax = qPaxNorm(g("qPax"));
    return { date: g("qDate"), days: g("qDays"), start: g("qStart"), end: g("qEnd"), pax: pax === "" ? "" : pax, vehicle: g("qVehicle"),
      origin: oneLine(g("qOrigin"), 80), via: splitVia(g("qVia")), dest: oneLine(g("qDest"), 80), ctype: g("qCtype"), cid: oneLine(g("qCid"), 80),
      note: String(g("qNote") || "").replace(/\r/g, "").split("\n").map(function (x) { return x.trim(); }).filter(Boolean).join("\n").slice(0, 500) };
  }
  function qDays(v) { var Qd = C.quote; if (!v) return ""; if (v === "8+") return plain(Qd.dayMore); return v === "1" ? plain(Qd.dayFmt1) : plain(Qd.dayFmt).replace("{n}", v); }
  /* 【景和标准线路 v1】：欄位與順序和派車網站 formatStandardRoute 一致；缺項寫「（未填）」 */
  function stdRoute(v) {
    var veh = qVehicle(v.vehicle), ct = qCtype(v.ctype), notes = [];
    if (ct || v.cid) notes.push("联络方式：" + ((ct ? ct.std : "") + (v.cid ? " " + v.cid : "")).trim());
    if (v.days) notes.push("天数：" + (v.days === "8+" ? "8 天以上" : v.days + " 天"));
    if (v.vehicle === "advisor") notes.push("车型偏好：请专员推荐");
    else if (veh && veh.reserved) notes.push("车型偏好：" + veh.std + "（官网标示筹备中，请确认能否安排）");
    if (v.note) v.note.split("\n").forEach(function (l, i) { notes.push(i === 0 ? "客人备注：" + l : "· " + l); });   /* 續行加「· 」前綴，避免客人寫的「人数：5」被誤當成欄位 */
    notes.push("来源：官网在线询价（页面语言：" + STD_LANG[state.lang] + "）");
    var paxN = qPaxOk(v.pax) ? +qPaxNorm(v.pax) : 0;
    return ["【景和标准线路 v1】",
      "起点：" + (v.origin || STD_E),
      "途经：" + (v.via.length ? v.via.join(" → ") : "（无）"),
      "终点：" + (v.dest || STD_E),
      "日期：" + (/^\d{4}-\d{2}-\d{2}$/.test(v.date) ? v.date : STD_E),
      "开始：" + (/^\d{2}:\d{2}$/.test(v.start) ? v.start : STD_E),
      "结束：" + (/^\d{2}:\d{2}$/.test(v.end) ? v.end : STD_E),
      "人数：" + (paxN > 0 ? paxN + " 人" : STD_E),
      "车型：" + (veh && veh.std ? veh.std : STD_E),
      "里程：" + STD_E,
      "预计时间：" + STD_E,
      "高速：（无）",
      "高速合计：（未知）",
      "备注：" + notes.join("\n")].join("\n");
  }
  function quoteText(v) { return [plain(C.quote.textHead), plain(C.quote.textGreet), "", stdRoute(v)].join("\n"); }
  function qFmtDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ""); if (!m) return "";
    var d = new Date(+m[1], +m[2] - 1, +m[3]), W = C.quote.weekdays[state.lang] || C.quote.weekdays.zh;
    return plain(C.quote.dateFmt).replace("{y}", m[1]).replace("{m}", String(+m[2])).replace("{d}", String(+m[3])).replace("{w}", W[d.getDay()]).replace("{mon}", C.builder.preview.monthsEn[+m[2] - 1]);
  }
  function qSummaryRows(v) {
    var Qd = C.quote, none = plain(Qd.none), veh = qVehicle(v.vehicle), ct = qCtype(v.ctype);
    var time = v.start || v.end ? (v.start || "—") + " – " + (v.end || "—") : "";
    var vname = v.vehicle === "advisor" ? plain(Qd.vehicleAdvisor) : veh ? plain(veh.name) : "";
    var route = [v.origin || none].concat(v.via, [v.dest || none]).join(" → ");
    return [["sumDate", qFmtDate(v.date)], ["sumDays", qDays(v.days)], ["sumTime", time], ["sumPax", v.pax ? (qPaxOk(v.pax) ? +v.pax : v.pax) + " " + plain(Qd.paxUnit) : ""],
      ["sumVehicle", vname], ["sumRoute", route], ["sumContact", ct ? plain(ct.label) + "　" + v.cid : ""], ["sumNote", v.note]].map(function (r) { return { k: plain(Qd[r[0]]), v: r[1] || none, empty: !r[1], key: r[0] }; });
  }
  function validEmail(s) { return /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[A-Za-z]{2,}$/.test(String(s || "")); }
  function mailHref(v, text) {
    var k = C.contact.email || {}, to = String(k.address || "").trim();
    if (!validEmail(to)) { var u = String(k.url || "").replace(/^mailto:/i, "").split("?")[0]; to = validEmail(u) ? u : ""; }
    var subj = plain(C.quote.mailSubject).replace("{date}", v.date || plain(C.quote.none)).replace("{pax}", v.pax || "?");
    return { href: "mailto:" + to + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(text.replace(/\n/g, "\r\n")), to: to, subject: subj };
  }
  /* 選單與提示文字（換語言時重畫，但保留使用者已填/已選的值） */
  function renderQuote() {
    var Qd = C.quote; if (!qEl("qForm")) return;
    function opts(sel, list, keepEmpty) {
      var el = qEl(sel), val = el.value, h = keepEmpty ? '<option value="">' + esc(keepEmpty) + "</option>" : "";
      list.forEach(function (o) { h += '<option value="' + esc(o[0]) + '">' + esc(o[1]) + "</option>"; });
      el.innerHTML = h; if (val && list.some(function (o) { return o[0] === val; })) el.value = val; else if (!keepEmpty && list.length) el.value = list[0][0];
    }
    var days = []; for (var i = 1; i <= 7; i++) days.push([String(i), qDays(String(i))]); days.push(["8+", plain(Qd.dayMore)]);
    opts("qDays", days, plain(Qd.daysNone));
    var vs = qVehicles().map(function (v) { return [v.id, plain(v.name) + (v.reserved ? "（" + plain(Qd.vehicleReserved) + "）" : "")]; });
    if (state.lang === "en") vs = qVehicles().map(function (v) { return [v.id, plain(v.name) + (v.reserved ? " (" + plain(Qd.vehicleReserved) + ")" : "")]; });
    opts("qVehicle", vs.concat([["advisor", plain(Qd.vehicleAdvisor)]]), "");
    if (!qEl("qVehicle").dataset.init) { qEl("qVehicle").value = "advisor"; qEl("qVehicle").dataset.init = "1"; }
    opts("qCtype", Qd.contactTypes.map(function (c) { return [c.id, plain(c.label)]; }), "");
    qContactPh();
    qEl("qDate").min = todayStr();
    $$(".q-field.bad", qEl("qForm")).forEach(function (f) { qSetErr(f.getAttribute("data-f"), qErrKey[f.getAttribute("data-f")]); });
    if (qEl("qAlert") && !qEl("qAlert").hidden) qEl("qAlert").textContent = plain(Qd.errSummary).replace("{n}", String($$(".q-field.bad", qEl("qForm")).length));
    if (qEl("qStatus")) { qEl("qStatus").textContent = ""; qEl("qStatus").className = "q-status"; }   /* V2：換語言時清掉上一次的複製提示，避免殘留舊語言 */
    if (qEl("qCopy")) qEl("qCopy").classList.remove("done");
    if (Q.view === "sum") qShowSummary(false);
  }
  function qContactPh() { var ct = qEl("qCtype").value || "line", ph = C.quote.contactPh[ct]; qEl("qCid").setAttribute("placeholder", plain(ph)); qEl("qCid").setAttribute("type", ct === "email" ? "email" : ct === "phone" || ct === "whatsapp" ? "tel" : "text"); }
  var qErrKey = {};
  function qSetErr(f, key) {
    var field = $('.q-field[data-f="' + f + '"]', qEl("qForm")); if (!field) return;
    var input = $(".q-in", field), err = $(".q-err", field);
    if (key) { qErrKey[f] = key; field.classList.add("bad"); input.setAttribute("aria-invalid", "true"); if (err) err.textContent = plain(C.quote[key]); }
    else { delete qErrKey[f]; field.classList.remove("bad"); input.removeAttribute("aria-invalid"); if (err) err.textContent = ""; }
  }
  function qValidate() {
    var v = qValues(), bad = [];
    function chk(f, key) { qSetErr(f, key); if (key) bad.push(f); }
    chk("date", !v.date ? "errRequired" : v.date < todayStr() ? "errDatePast" : null);
    chk("pax", v.pax === "" ? "errRequired" : !qPaxOk(v.pax) ? "errPax" : null);
    chk("origin", v.origin ? null : "errRequired");
    chk("dest", v.dest ? null : "errRequired");
    chk("ctype", v.ctype ? null : "errRequired");
    chk("cid", !v.cid ? "errRequired" : v.ctype === "email" && !validEmail(v.cid) ? "errEmail" : null);
    var al = qEl("qAlert");
    if (bad.length) { al.textContent = plain(C.quote.errSummary).replace("{n}", String(bad.length)); al.hidden = false; al.classList.remove("shake"); void al.offsetWidth; al.classList.add("shake"); }
    else { al.hidden = true; al.textContent = ""; }
    return bad;
  }
  function qShowSummary(focus) {
    var v = qValues(), text = quoteText(v), rows = qSummaryRows(v), h = "";
    rows.forEach(function (r) { h += '<div class="q-row' + (r.key === "sumRoute" || r.key === "sumNote" ? " wide" : "") + (r.empty ? " empty" : "") + '"><dt>' + esc(r.k) + "</dt><dd>" + esc(r.v).replace(/\n/g, "<br>") + "</dd></div>"; });
    qEl("qSumList").innerHTML = h;
    qEl("qText").textContent = text; qEl("qText").setAttribute("lang", langMeta(state.lang).htmlLang);
    var m = mailHref(v, text); qEl("qMail").setAttribute("href", m.href); qEl("qMailNote").hidden = !!m.to;
    Q.last = text;
    qEl("qFormView").hidden = true; qEl("qSumView").hidden = false; Q.view = "sum";
    if (focus) { qEl("qSumView").scrollTop = 0; $(".qmodal-card").scrollTop = 0; try { qEl("qSumTitle").focus({ preventScroll: true }); } catch (e) {} }
  }
  function qShowForm(focusId) {
    qEl("qSumView").hidden = true; qEl("qFormView").hidden = false; Q.view = "form"; qEl("qStatus").textContent = "";
    var c = $(".qmodal-card"); if (c) c.scrollTop = 0;
    if (focusId) setTimeout(function () { var el = qEl(focusId); if (el) try { el.focus({ preventScroll: false }); } catch (e) {} }, 30);
  }
  function openQuote(src) {
    var m = qEl("quoteModal"); if (!m) return;
    if (state.modal.open) closeModal();
    if (!Q.open) Q.opener = doc.activeElement;
    Q.open = true; m.classList.add("open"); m.setAttribute("aria-hidden", "false"); doc.body.classList.add("lock");
    m.setAttribute("data-src", src || "");
    if (Q.view === "sum") qShowSummary(false);
    setTimeout(function () { try { (Q.view === "sum" ? qEl("qSumTitle") : qEl("qDate")).focus({ preventScroll: true }); } catch (e) {} }, 60);
  }
  function closeQuote() {
    var m = qEl("quoteModal"); if (!m || !Q.open) return;
    Q.open = false; m.classList.remove("open"); m.setAttribute("aria-hidden", "true");
    doc.body.classList.toggle("lock", state.modal.open || $("#drawer").classList.contains("open"));
    var o = Q.opener; Q.opener = null;
    if (o && o.focus && doc.contains(o) && o.getClientRects().length && getComputedStyle(o).visibility !== "hidden") { try { o.focus({ preventScroll: true }); } catch (e) {} }
  }
  function qCopy() {
    var text = Q.last || quoteText(qValues()), btn = qEl("qCopy"), st = qEl("qStatus");
    function ok() {
      st.textContent = plain(C.quote.copied); st.className = "q-status ok"; btn.classList.add("done");
      clearTimeout(Q.copyT); Q.copyT = setTimeout(function () { btn.classList.remove("done"); }, 2400);
    }
    function fail() {   /* 降級：自動選取全文，請使用者手動複製 */
      st.textContent = plain(C.quote.copyFail); st.className = "q-status warn";
      try { var r = doc.createRange(); r.selectNodeContents(qEl("qText")); var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r); qEl("qText").focus({ preventScroll: true }); } catch (e) {}
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      var pr; try { pr = navigator.clipboard.writeText(text); } catch (e) { if (legacyCopy(text)) ok(); else fail(); return; }
      pr.then(ok, function () { if (legacyCopy(text)) ok(); else fail(); });
    } else if (legacyCopy(text)) ok(); else fail();
  }
  doc.addEventListener("submit", function (e) {
    if (!e.target || e.target.id !== "qForm") return;
    e.preventDefault();
    var bad = qValidate();
    if (bad.length) { var map = { date: "qDate", pax: "qPax", origin: "qOrigin", dest: "qDest", ctype: "qCtype", cid: "qCid" }, f = qEl(map[bad[0]]); if (f) try { f.focus(); } catch (x) {} return; }
    qShowSummary(true);
  });
  function qLive(e) {
    var t = e.target; if (!t || !t.closest || !t.closest("#qForm")) return;
    if (t.id === "qCtype") qContactPh();
    var f = t.closest(".q-field"); if (f && f.classList.contains("bad")) {
      var name = f.getAttribute("data-f"), v = qValues(), okNow = { date: v.date && v.date >= todayStr(), pax: qPaxOk(v.pax), origin: !!v.origin, dest: !!v.dest, ctype: !!v.ctype, cid: !!v.cid && (v.ctype !== "email" || validEmail(v.cid)) }[name];
      if (okNow) { qSetErr(name, null); var left = $$(".q-field.bad", qEl("qForm")).length, al = qEl("qAlert"); if (!left) { al.hidden = true; al.textContent = ""; } else al.textContent = plain(C.quote.errSummary).replace("{n}", String(left)); }
    }
  }
  doc.addEventListener("input", qLive); doc.addEventListener("change", qLive);

  /* ---------- 抽屜 ---------- */
  function setDrawer(open) {
    var d = $("#drawer"); d.classList.toggle("open", open); d.setAttribute("aria-hidden", String(!open));
    $("#burger").setAttribute("aria-expanded", String(open)); $("#burger").classList.toggle("on", open);
    var mk = $("#drawerMask"); mk.hidden = false; mk.classList.toggle("show", open);
    if (!open) setTimeout(function () { if (!d.classList.contains("open")) mk.hidden = true; }, 350);
    doc.body.classList.toggle("lock", open || state.modal.open || Q.open);
  }

  /* ---------- 事件（全部用事件代理） ---------- */
  doc.addEventListener("click", function (e) {
    /* v5 复核：遮罩是 div，原来会被下一行提前 return，导致点遮罩关不掉 */
    if (e.target && e.target.id === "drawerMask") { setDrawer(false); return; }
    if (e.target && e.target.classList && e.target.classList.contains("modal-mask")) { closeModal(); return; }
    if (e.target && e.target.classList && e.target.classList.contains("qmodal-mask")) { closeQuote(); return; }
    var el = e.target.closest ? e.target.closest("button, a") : null; if (!el) return;
    var d = el.dataset;
    if (d.lang) { setLang(d.lang); return; }
    /* v1 線上詢價 */
    if (d.openQuote !== undefined) { if ($("#drawer").classList.contains("open")) setDrawer(false); openQuote(d.openQuote); return; }
    if (d.closeQuote !== undefined) { closeQuote(); return; }
    if (el.id === "qCopy") { qCopy(); return; }
    if (el.id === "qEdit") { qShowForm("qDate"); return; }
    if (el.id === "qMail") { if (!/^mailto:/.test(el.getAttribute("href") || "")) { e.preventDefault(); return; } qEl("qStatus").textContent = ""; return; }   /* mailto: 由瀏覽器交給郵件程式；網頁本身不送出任何資料 */
    if (d.bDays !== undefined) { bs.days = bs.days === d.bDays ? "" : d.bDays; updateBuilder(); return; }
    if (d.bCar !== undefined) { bs.car = d.bCar; updateBuilder(); return; }
    if (d.bRoute !== undefined) { bToggle(bs.routes, d.bRoute); updateBuilder(); return; }
    if (d.bExtra !== undefined) { bToggle(bs.extras, d.bExtra); updateBuilder(); return; }
    if (d.bOut !== undefined) { bs.out = d.bOut === state.lang ? "" : d.bOut; updateBuilder(); bFlash("#bPreview"); return; }
    if (d.bStep !== undefined) { var bw = el.closest("#bPax, #bLug"); if (bw) bStep(bw.id, +d.bStep); return; }
    if (d.fillCar) { var fv = vehicleById(d.fillCar); bFill("car", fv.id === "bus-mid" || fv.id === "bus-large" ? "bus" : fv.id, fv.name); return; }
    if (d.fillRoute) { var fr = routeById(d.fillRoute); bFill("route", fr.id, fr.title); return; }
    if (el.id === "bCopy" || el.id === "modalInqCopy") { copyBuilder(el); return; }
    if (el.id === "bReset") { bReset(); return; }
    if (el.id === "bOpen") { openModal("line", C.builder.ui.modalCtx, false, true); return; }
    if (el.id === "burger") { setDrawer(!$("#drawer").classList.contains("open")); return; }
    if (el.id === "drawerClose" || el.classList.contains("drawer-mask")) { setDrawer(false); return; }
    if (el.closest && el.closest("#navDrawer") && el.tagName === "A") { setDrawer(false); }
    if (d.openModal) { if ($("#drawer").classList.contains("open")) setDrawer(false); openModal(d.openModal, null); return; }
    if (d.closeModal !== undefined) { closeModal(); return; }
    if (d.book) { var v = vehicleById(d.book); openModal("line", v.name); return; }
    if (d.quick) { var q = vehicleById(d.quick); openModal("line", q.name, true); return; }
    if (d.route) { var r = routeById(d.route); openModal("line", r.title); return; }
    if (d.tab) { state.modal.channel = d.tab; refreshModal(false); return; }
    if (el.id === "tplCopy") { copyTemplate(); return; }
    if (el.id === "modalOpen") { if (el.dataset.live !== "1") { e.preventDefault(); toast(plain(C.ui.linkPending)); } return; }
    if (d.filter) { state.filter = d.filter; $$(".chip").forEach(function (c) { c.setAttribute("aria-selected", String(c.dataset.filter === state.filter)); });
      placeInd(true);
      $$(".vcard").forEach(function (c) { var show = state.filter === "all" || c.dataset.cat === state.filter; c.hidden = !show; if (show) { c.classList.add("in"); c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); } }); return; }
    if (d.vid !== undefined && d.i !== undefined && el.classList.contains("thumb")) {
      var card = el.closest(".vcard"), vh = vehicleById(d.vid), img = $(".vimg", card), idx = +d.i;
      $$(".thumb", card).forEach(function (t) { t.setAttribute("aria-pressed", String(t === el)); });
      var w = view(vh.images[idx]), eb = $(".vbody .eyebrow", card);
      if (eb) eb.textContent = tx(C.ui.views) + " · " + tx(vh.imageLabels[idx]);
      img.setAttribute("data-view", String(idx));
      var apply = function () { if (img.getAttribute("src") !== w.src) img.src = w.src; img.style.objectPosition = w.pos; img.style.transformOrigin = w.pos; img.style.setProperty("--z", String(w.zoom)); img.alt = plain(vh.name) + " " + plain(vh.imageLabels[idx]); img.classList.remove("swap"); };
      if (reduce) { apply(); return; }
      /* v5：交叉淡化＋鏡頭推移 —— 舊視角留一張殘影慢慢淡出，新視角從舊倍率平滑縮放到位（同一張實拍＝像攝影機換景） */
      var ghost = img.cloneNode(false); ghost.className = "vimg-ghost"; ghost.alt = ""; ghost.setAttribute("aria-hidden", "true"); ghost.removeAttribute("data-view");
      img.parentNode.insertBefore(ghost, img.nextSibling);
      apply();
      requestAnimationFrame(function () { requestAnimationFrame(function () { ghost.classList.add("out"); }); });
      setTimeout(function () { if (ghost.parentNode) ghost.parentNode.removeChild(ghost); }, 950); return;
    }
    if (el.classList.contains("acc-q")) {
      var item = el.closest(".acc-item"), open = !item.classList.contains("open");
      item.classList.toggle("open", open); el.setAttribute("aria-expanded", String(open)); return;
    }
  });
  doc.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (Q.open) closeQuote(); else if (state.modal.open) closeModal(); else if ($("#drawer").classList.contains("open")) setDrawer(false); }
    if (e.key === "Tab" && Q.open) {   /* v1：詢價彈窗內循環 Tab，不跑到背後頁面 */
      var qf = $$("#quoteModal button, #quoteModal a[href], #quoteModal input, #quoteModal select, #quoteModal textarea, #quoteModal pre[tabindex], #quoteModal h3[tabindex]").filter(function (x) { return x.offsetParent !== null && !x.disabled; });
      if (qf.length) { var q1 = qf[0], q2 = qf[qf.length - 1];
        if (e.shiftKey && (doc.activeElement === q1 || doc.activeElement === $(".qmodal-card"))) { e.preventDefault(); q2.focus(); }
        else if (!e.shiftKey && doc.activeElement === q2) { e.preventDefault(); q1.focus(); }
        else if (!qEl("quoteModal").contains(doc.activeElement)) { e.preventDefault(); q1.focus(); } }
      return;
    }
    if (e.key === "Tab" && state.modal.open) {
      var f = $$("#modal button, #modal a[href], #modal textarea, #modal pre[tabindex]").filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return; var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (doc.activeElement === first || doc.activeElement === $(".modal-card"))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  doc.addEventListener("input", function (e) { if (e.target.id === "tplText") state.modal.dirty = true; });
  doc.addEventListener("input", function (e) { if (e.target.id === "bNote") { bs.note = e.target.value.slice(0, 160); updateBuilder(); } });
  /* v5：摘要語言 radiogroup 支援方向鍵 */
  doc.addEventListener("keydown", function (e) {
    var b = e.target; if (!b || !b.getAttribute || b.getAttribute("data-b-out") == null) return;
    var k = e.key, list = $$("[data-b-out]"), i = list.indexOf(b);
    if (k !== "ArrowRight" && k !== "ArrowLeft" && k !== "ArrowDown" && k !== "ArrowUp") return;
    e.preventDefault(); var n = list[(i + (k === "ArrowRight" || k === "ArrowDown" ? 1 : list.length - 1)) % list.length];
    n.focus(); n.click();
  });
  doc.addEventListener("input", function (e) { if (e.target.id === "bDate") { bs.date = e.target.value; updateBuilder(); } });
  doc.addEventListener("change", function (e) { if (e.target.id === "bDate") { bs.date = e.target.value; updateBuilder(); } });

  /* 聚光燈邊框 + 微 3D 傾角 */
  doc.addEventListener("pointermove", function (e) {
    var card = e.target.closest ? e.target.closest(".fx") : null; if (!card) return;
    var r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    card.style.setProperty("--mx", (px * 100).toFixed(1) + "%"); card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
    if (finePointer && !reduce && !card.classList.contains("vcard") && !card.classList.contains("b-card")) {
      card.style.setProperty("--rx", ((0.5 - py) * 5).toFixed(2) + "deg"); card.style.setProperty("--ry", ((px - 0.5) * 7).toFixed(2) + "deg");
    }
  }, { passive: true });
  doc.addEventListener("pointerout", function (e) {
    var card = e.target.closest ? e.target.closest(".fx") : null;
    if (card && !card.contains(e.relatedTarget)) { card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); }
  });

  /* ---------- v5 毛玻璃懸浮導航：捲動後轉為通透磨砂玻璃；滑到淺色和紙區自動換淺色玻璃（層次清楚）；底部金色細線＝捲動進度 ---------- */
  var hdr = $("#siteHeader"), navProg = $("#navProgress"), navSecs = null, navTick = false;
  var navAdaptive = !(C.effects && C.effects.nav && C.effects.nav.adaptive === false);
  function navFrame() {
    navTick = false;
    var y = window.scrollY || window.pageYOffset || 0, max = doc.documentElement.scrollHeight - window.innerHeight;
    hdr.classList.toggle("scrolled", y > 24);
    if (navProg) navProg.style.transform = "scaleX(" + (max > 0 ? Math.min(1, Math.max(0, y / max)) : 0).toFixed(4) + ")";
    if (navAdaptive) {
      var pr = hdr.firstElementChild.getBoundingClientRect(), probe = pr.top + pr.height / 2, light = false;
      if (!navSecs) navSecs = $$("main > section, footer.site-footer");
      for (var i = 0; i < navSecs.length; i++) { var r = navSecs[i].getBoundingClientRect(); if (r.top <= probe && r.bottom > probe) { light = navSecs[i].classList.contains("tone-light"); break; } }
      hdr.classList.toggle("on-light", light);
    }
  }
  function onScroll() { if (!navTick) { navTick = true; requestAnimationFrame(navFrame); } }
  window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", onScroll); navFrame();
  /* v5：首屏信任條還在畫面內時，右下浮動「諮詢」鈕先淡出（首屏已有 LINE 詢價按鈕；也避免平板寬度壓到信任條文字），滑過首屏後再出現 */
  (function () {
    var strip = $(".hero-trust"); if (!strip || !("IntersectionObserver" in window)) return;
    new IntersectionObserver(function (es) { es.forEach(function (e) { doc.body.classList.toggle("hero-cta-zone", e.isIntersecting); }); }, { threshold: 0 }).observe(strip);
  })();

  /* ---------- v5 金箔光塵（Canvas 2D）----------
     · 一份共用的「視窗座標」粒子場，透過多個畫布窗口顯示：首屏 #dust（在首屏照片之上、文字之下）＋深色章節 .sec-dust（sticky、視窗大小，在章節底色之上、內容之下）。
       所以光塵永遠在文字與卡片後面：不擋字、不擋點擊（pointer-events:none）；淺色和紙區沒有畫布＝一顆光點都不會出現。
     · 三層：細光塵（香檳金微粒，忽明忽暗）＋金箔片（慢慢翻轉，轉到正面時微微一閃）＋柔光暈（很淡的大光斑）。
     · 滑鼠：依景深做微幅視差、游標附近略亮（不吸附，避免光點聚在按鈕旁）；捲動：依景深視差漂移（近快遠慢）。
     · 手機：粒子減量、最多 30fps、畫布解析度上限 1.5x；看不到任何深色區時整個停掉；prefers-reduced-motion：只畫一張靜止畫面。 */
  function initDust() {
    var FX = (C.effects && C.effects.particles) || {};
    var hero = $("#dust");
    var info = window.__dust = { count: 0, reduced: reduce, frames: 0, canvas: !!hero, zones: [], flakes: 0, halos: 0, fpsCap: 0, dpr: 1, visible: [], enabled: FX.enabled !== false };
    if (!hero || !hero.getContext || FX.enabled === false) return;
    var mobileLike = (window.matchMedia && window.matchMedia("(max-width:860px)").matches) || !finePointer;
    var ZK = { fleet: .78, process: .86, builder: .6, contact: 1 };          // 各深色章節亮度（內容越密越淡）
    var ZF = { fleet: .6, process: .8, builder: .4, contact: 1 };            // 各深色章節金箔片比例（表單密集處更少）
    var zones = [{ sec: $("#top"), cv: hero, hero: true, k: 1, fk: 1 }];
    (FX.zones || []).forEach(function (id) {
      var sec = doc.getElementById(id);
      if (!sec || sec.id === "top" || sec.classList.contains("tone-light") || $(".sec-dust", sec)) return;   // 淺色區一律不畫
      var box = doc.createElement("div"); box.className = "sec-dust"; box.setAttribute("aria-hidden", "true");
      var cv = doc.createElement("canvas"); box.appendChild(cv); sec.insertBefore(box, sec.firstChild);
      zones.push({ sec: sec, cv: cv, hero: false, k: ZK[id] || .8, fk: ZF[id] || .7 });
    });
    zones.forEach(function (z) { z.ctx = z.cv.getContext("2d"); z.vis = z.hero; z.w = 0; z.h = 0; z.dirty = false; });
    info.zones = zones.map(function (z) { return z.sec.id; });
    var W = 0, H = 0, dpr = 1, frames = 0, P = [], FL = [], HL = [];
    var mouse = { x: -9999, y: -9999, on: false, tx: 0, ty: 0, cx: 0, cy: 0 };
    var PAL = ["217,196,160", "226,198,140", "240,226,196", "246,238,220"];   // 香檳金、金箔、淡金、象牙
    function sprite(rgb, size, stops) {
      var c = doc.createElement("canvas"); c.width = c.height = size; var g = c.getContext("2d"), r = size / 2, gr = g.createRadialGradient(r, r, 0, r, r, r);
      stops.forEach(function (s) { gr.addColorStop(s[0], "rgba(" + rgb + "," + s[1] + ")"); });
      g.fillStyle = gr; g.fillRect(0, 0, size, size); return c;
    }
    var DOT = PAL.map(function (c) { return sprite(c, 32, [[0, 1], [.14, .9], [.34, .26], [.62, .06], [1, 0]]); });
    var HALO = sprite("226,204,160", 128, [[0, .5], [.32, .2], [.66, .06], [1, 0]]);
    function size() {
      W = window.innerWidth; H = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, mobileLike ? 1.5 : 2); info.dpr = dpr;
      zones.forEach(function (z) {
        var cw = z.hero ? Math.max(1, z.sec.clientWidth) : doc.documentElement.clientWidth || W;
        var ch = z.hero ? Math.max(1, z.sec.offsetHeight) : H;
        if (cw === z.w && ch === z.h && z.cv.width === Math.round(cw * dpr)) return;
        z.w = cw; z.h = ch; z.cv.width = Math.round(cw * dpr); z.cv.height = Math.round(ch * dpr);
        z.cv.style.width = cw + "px"; z.cv.style.height = ch + "px"; z.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      });
    }
    function counts() {
      var d = FX.dust || {}, f = FX.flakes || {}, h = FX.halos || {};
      var n = W <= 600 ? (d.mobile != null ? d.mobile : 44) : (W <= 1000 ? (d.tablet != null ? d.tablet : 90) : (d.desktop != null ? d.desktop : 150));
      var nf = W <= 860 ? (f.mobile != null ? f.mobile : 5) : (f.desktop != null ? f.desktop : 12);
      var nh = W <= 860 ? (h.mobile != null ? h.mobile : 3) : (h.desktop != null ? h.desktop : 7);
      if (reduce) { n = Math.round(n * .35); nf = Math.round(nf * .4); nh = Math.round(nh * .5); }
      return { n: n, nf: nf, nh: nh };
    }
    function pick() { var r = Math.random(); return DOT[r < .46 ? 0 : r < .74 ? 1 : r < .9 ? 2 : 3]; }
    function mkDust() {
      var z = Math.pow(Math.random(), 1.8) * .9 + .1;                      // 景深 0.1–1：多數在遠處，少數近而亮
      return { x: Math.random() * W, y: Math.random() * H, z: z, r: .5 + z * 1.3, a: .2 + z * .64, vx: (Math.random() - .5) * .06 * z, vy: -(.012 + Math.random() * .06) * z,
        ph: Math.random() * 6.283, sp: .25 + Math.random() * .9, s: pick(), par: .06 + z * .34 };
    }
    function mkFlake() {
      var z = .55 + Math.random() * .45, k = Math.random() < .5 ? 4 : 5, pts = [];
      for (var i = 0; i < k; i++) { var an = i / k * 6.283 + (Math.random() - .5) * .9, rr = .6 + Math.random() * .55; pts.push([Math.cos(an) * rr, Math.sin(an) * rr]); }
      return { x: Math.random() * W, y: Math.random() * H, z: z, size: 1.5 + z * 2.5, rot: Math.random() * 6.283, vr: (Math.random() - .5) * .006, flip: Math.random() * 6.283, vf: .005 + Math.random() * .011,
        vx: (Math.random() - .5) * .07, vy: .035 + Math.random() * .09, sway: Math.random() * 6.283, pts: pts, warm: Math.random() < .6, a: .38 + z * .3, par: .18 + z * .3 };
    }
    function mkHalo() {
      var z = .2 + Math.random() * .8;
      return { x: Math.random() * W, y: Math.random() * H, z: z, r: 60 + Math.random() * 110, a: .045 + Math.random() * .05, vx: (Math.random() - .5) * .05, vy: (Math.random() - .5) * .04, ph: Math.random() * 6.283, par: .1 + z * .2 };
    }
    function fill(list, n, mk) { while (list.length < n) list.push(mk()); list.length = n; }
    function seed() { var c = counts(); fill(P, c.n, mkDust); fill(FL, c.nf, mkFlake); fill(HL, c.nh, mkHalo); info.count = P.length; info.flakes = FL.length; info.halos = HL.length; hero.dataset.count = String(P.length); }
    function wrap(p, m) { var sx = W + m * 2, sy = H + m * 2; p.x = ((p.x + m) % sx + sx) % sx - m; p.y = ((p.y + m) % sy + sy) % sy - m; }
    function step(k, t, dy) {
      var i, p;
      for (i = 0; i < P.length; i++) { p = P[i]; p.x += (p.vx + Math.sin(t * .00017 * p.sp + p.ph) * .045 * p.z) * k; p.y += p.vy * k - dy * p.par; wrap(p, 12); }
      for (i = 0; i < FL.length; i++) { p = FL[i]; p.rot += p.vr * k; p.flip += p.vf * k; p.x += (p.vx + Math.sin(t * .0004 + p.sway) * .11) * k; p.y += p.vy * k - dy * p.par; wrap(p, 20); }
      for (i = 0; i < HL.length; i++) { p = HL[i]; p.x += p.vx * k; p.y += p.vy * k - dy * p.par; wrap(p, p.r); }
    }
    function sm(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
    /* 章節上下邊緣 90px 內淡出（深淺交界不會一刀切） */
    function edge(y, sr, isHero) { var F = 90, a = isHero ? 1 : sm((y - sr.top) / F); return Math.min(a, sm((sr.bottom - y) / F)); }
    /* 首屏構圖：電腦版文字在左 → 左側光塵較淡、右側照片區較亮；手機版照片在上方 */
    function heroW(x, y, sr) { if (mobileLike) return y - sr.top < 300 ? 1 : .55; return .34 + .66 * sm((x - W * .2) / (W * .42)); }
    function near(x, y) { if (!mouse.on) return 1; var dx = x - mouse.x, dy = y - mouse.y, d2 = dx * dx + dy * dy; return d2 < 25600 ? 1 + (1 - d2 / 25600) * .55 : 1; }
    /* 金箔片：顏色隨翻轉角度在「暗金 → 亮金」之間變化（金屬反光感），轉到正面時才最亮 */
    function flake(ctx, p, x, y, a) {
      var c = Math.cos(p.flip), ac = Math.abs(c), sx = Math.max(.14, ac), lit = ac * ac;
      var r = Math.round((p.warm ? 150 : 170) + lit * 96), g = Math.round((p.warm ? 110 : 128) + lit * 104), b = Math.round((p.warm ? 56 : 78) + lit * 100);
      ctx.save(); ctx.translate(x, y); ctx.rotate(p.rot); ctx.scale(p.size * sx, p.size);
      ctx.beginPath(); ctx.moveTo(p.pts[0][0], p.pts[0][1]); for (var i = 1; i < p.pts.length; i++) ctx.lineTo(p.pts[i][0], p.pts[i][1]); ctx.closePath();
      ctx.globalAlpha = Math.min(1, a * (.3 + .7 * ac)); ctx.fillStyle = "rgb(" + r + "," + g + "," + b + ")"; ctx.fill(); ctx.restore();
      var g = c > 0 ? Math.pow(c, 60) : 0;                                   // 只在翻到正面那一瞬間微微一閃
      if (g > .3 && !reduce) { var L = 2.5 + p.size * 1.5 * g; ctx.globalAlpha = Math.min(.42, a * g * .6); ctx.strokeStyle = "rgb(255,244,218)"; ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(x - L, y); ctx.lineTo(x + L, y); ctx.moveTo(x, y - L); ctx.lineTo(x, y + L); ctx.stroke(); }
    }
    function draw(z, t) {
      var ctx = z.ctx, sr = z.sec.getBoundingClientRect(), top = reduce ? 0 : z.cv.getBoundingClientRect().top;
      ctx.clearRect(0, 0, z.w, z.h);
      var y0 = reduce ? -1e9 : Math.max(0, sr.top) - 4, y1 = reduce ? 1e9 : Math.min(H, sr.bottom) + 4;
      if (y1 <= y0) return;
      var gA = Math.max(.2, Math.min(1.4, FX.intensity == null ? 1 : +FX.intensity)) * z.k, mx = -mouse.cx, my = -mouse.cy, i, p, x, y, a;
      ctx.globalCompositeOperation = "lighter";
      for (i = 0; i < HL.length; i++) {
        p = HL[i]; x = p.x + mx * 10 * p.z; y = p.y + my * 8 * p.z; if (y + p.r < y0 || y - p.r > y1) continue;
        a = p.a * gA * (reduce ? .8 : (.78 + .22 * Math.sin(t * .0003 + p.ph)) * edge(y, sr, z.hero)) * (z.hero ? heroW(x, y, sr) : 1);
        if (a < .004) continue; ctx.globalAlpha = a; ctx.drawImage(HALO, x - p.r, y - top - p.r, p.r * 2, p.r * 2);
      }
      for (i = 0; i < P.length; i++) {
        p = P[i]; x = p.x + mx * 14 * p.z; y = p.y + my * 10 * p.z; if (y < y0 || y > y1) continue;
        a = p.a * (reduce ? .85 : .55 + .45 * Math.sin(t * .0011 * p.sp + p.ph)) * gA * (reduce ? 1 : edge(y, sr, z.hero) * near(x, y)) * (z.hero ? heroW(x, y, sr) : 1);
        if (a < .01) continue; var s = p.r * (p.z > .7 ? 5 : 4.2); ctx.globalAlpha = Math.min(1, a); ctx.drawImage(p.s, x - s / 2, y - top - s / 2, s, s);
      }
      var nfl = Math.round(FL.length * z.fk);
      for (i = 0; i < nfl; i++) {
        p = FL[i]; x = p.x + mx * 16 * p.z; y = p.y + my * 12 * p.z; if (y < y0 || y > y1) continue;
        a = p.a * gA * (reduce ? 1 : edge(y, sr, z.hero)) * (z.hero ? heroW(x, y, sr) : 1); if (a < .02) continue;
        flake(ctx, p, x, y - top, a);
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    }
    function renderAllZones(t) {
      var vis = [];
      for (var i = 0; i < zones.length; i++) { var z = zones[i]; if (reduce || z.vis) { draw(z, t); vis.push(z.sec.id); z.dirty = true; } else if (z.dirty) { z.ctx.clearRect(0, 0, z.w, z.h); z.dirty = false; } }
      info.visible = vis; info.frames = ++frames;
    }
    var running = false, rafId = 0, lastT = 0, lastY = window.scrollY || 0, cap = mobileLike ? Math.max(12, FX.mobileFps || 30) : 0, minDt = cap ? 1000 / cap - 2 : 0;
    info.fpsCap = reduce ? 0 : (cap || 60);
    function loop(t) {
      if (!running) { rafId = 0; return; }
      rafId = requestAnimationFrame(loop);
      if (minDt && lastT && t - lastT < minDt) return;
      var k = lastT ? Math.min(4, (t - lastT) / 16.67) : 1; lastT = t;
      var y = window.scrollY || 0, dy = y - lastY; lastY = y;
      mouse.cx += (mouse.tx - mouse.cx) * .05; mouse.cy += (mouse.ty - mouse.cy) * .05;
      step(k, t, dy); renderAllZones(t);
    }
    function start() { if (running || rafId || reduce || doc.hidden) return; running = true; lastT = 0; lastY = window.scrollY || 0; rafId = requestAnimationFrame(loop); }
    function stop() { running = false; if (rafId) { cancelAnimationFrame(rafId); rafId = 0; } }
    size(); seed();
    if (reduce) renderAllZones(0);                                           // 減少動態效果：只畫一張靜止畫面
    else start();
    var rT = 0;
    window.addEventListener("resize", function () {
      clearTimeout(rT);
      rT = setTimeout(function () {
        var oW = W || 1, oH = H || 1; size();
        [P, FL, HL].forEach(function (l) { l.forEach(function (p) { p.x *= W / oW; p.y *= H / oH; }); });
        seed(); if (reduce) renderAllZones(0);
      }, 140);
    });
    if (window.ResizeObserver) new ResizeObserver(function () { var h = zones[0].sec.offsetHeight; if (h !== zones[0].h) { size(); if (reduce) renderAllZones(0); } }).observe(zones[0].sec);
    if (!reduce && finePointer) {
      window.addEventListener("pointermove", function (e) { if (e.pointerType === "touch") return; mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = true; mouse.tx = (e.clientX / (W || 1) - .5) * 2; mouse.ty = (e.clientY / (H || 1) - .5) * 2; }, { passive: true });
      doc.addEventListener("mouseout", function (e) { if (!e.relatedTarget) { mouse.on = false; mouse.tx = mouse.ty = 0; } });
    }
    if ("IntersectionObserver" in window) {
      var zio = new IntersectionObserver(function (es) {
        es.forEach(function (e) { for (var i = 0; i < zones.length; i++) if (zones[i].sec === e.target) zones[i].vis = e.isIntersecting; });
        if (reduce) return;
        if (zones.some(function (q) { return q.vis; })) start(); else { stop(); renderAllZones(lastT); }
      }, { rootMargin: "80px 0px 80px 0px" });
      zones.forEach(function (z) { zio.observe(z.sec); });
    } else zones.forEach(function (z) { z.vis = true; });
    doc.addEventListener("visibilitychange", function () { if (reduce) return; if (doc.hidden) stop(); else if (zones.some(function (q) { return q.vis; })) start(); });
  }

  /* ---------- v5 和紙纖維紋理：本機用 canvas 畫一塊 240px 可無縫平鋪的極淡纖維，存成 data:png 給淺色區當底紋（不載入任何外部檔） ---------- */
  function initWashi() {
    try {
      var S = 240, c = doc.createElement("canvas"); c.width = c.height = S; var g = c.getContext("2d"); if (!g || !c.toDataURL) return;
      var seed = 20261220; function rnd() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
      function each(x, y, fn) { for (var ox = -S; ox <= S; ox += S) for (var oy = -S; oy <= S; oy += S) fn(x + ox, y + oy); }
      g.lineCap = "round";
      for (var i = 0; i < 170; i++) {
        var x = rnd() * S, y = rnd() * S, an = rnd() * Math.PI, len = 8 + rnd() * 24, bend = (rnd() - .5) * 10;
        var dx = Math.cos(an) * len, dy = Math.sin(an) * len, a = .024 + rnd() * .042;
        g.strokeStyle = "rgba(118,90,50," + a.toFixed(3) + ")"; g.lineWidth = .35 + rnd() * .6;
        each(x, y, function (px, py) { g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + dx / 2 - dy / len * bend, py + dy / 2 + dx / len * bend, px + dx, py + dy); g.stroke(); });
      }
      for (var j = 0; j < 700; j++) {
        var sx = rnd() * S, sy = rnd() * S, light = rnd() < .45;
        g.fillStyle = light ? "rgba(255,255,255,.22)" : "rgba(118,90,50," + (.025 + rnd() * .04).toFixed(3) + ")";
        g.fillRect(sx, sy, light ? 1.2 : .9, light ? 1.2 : .9);
      }
      doc.documentElement.style.setProperty("--washi", 'url("' + c.toDataURL("image/png") + '")');
    } catch (e) {}
  }

  /* ---------- v5 首屏照片隨滑鼠微動（只用 translate；觸控與減少動態效果時關閉） ---------- */
  function initHeroDepth() {
    var media = $(".hero-media"); if (!media || reduce || !finePointer) return;
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    function loop() {
      raf = 0; cx += (tx - cx) * .07; cy += (ty - cy) * .07;
      media.style.translate = (-cx * 14).toFixed(2) + "px " + (-cy * 9).toFixed(2) + "px";
      if (Math.abs(tx - cx) > .0008 || Math.abs(ty - cy) > .0008) raf = requestAnimationFrame(loop);
    }
    window.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch" || window.scrollY > window.innerHeight) return;
      tx = e.clientX / window.innerWidth - .5; ty = e.clientY / window.innerHeight - .5; if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
  }

  /* ---------- 輕微視差（只動 translate；reduced-motion 時完全關閉） ---------- */
  function initParallax() {
    if (reduce) { doc.documentElement.classList.add("no-px"); return; }
    doc.documentElement.classList.add("has-px");
    var ticking = false;
    function frame() {
      ticking = false;
      var vh = window.innerHeight;
      $$(".px").forEach(function (box) {
        var r = box.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200 || !r.height) return;
        var img = box.querySelector("img"); if (!img) return;
        var p = ((r.top + r.height / 2) - vh / 2) / (vh / 2 + r.height / 2);   // -1 … 1
        img.style.translate = "0 " + (Math.max(-1, Math.min(1, p)) * -14).toFixed(1) + "px";
      });
    }
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
    window.addEventListener("scroll", req, { passive: true }); window.addEventListener("resize", req);
    window.__pxReq = req; req();
  }

  /* ---------- 啟動 ---------- */
  /* v1 四語：?lang=zh-TW|zh-CN|ja|en（相容舊的 zh／cn）＞ localStorage 存檔（舊存檔 "zh"＝繁體）＞ 預設繁體 */
  var qm = location.search.match(/[?&]lang=([^&#]*)/), qs = null, saved = null;
  if (qm) { try { qs = langFrom(decodeURIComponent(qm[1])); } catch (e) { qs = null; } }
  try { saved = langFrom(localStorage.getItem("jh_lang")); } catch (e) {}
  state.lang = qs || saved || C.defaultLang;
  if (qs) { try { localStorage.setItem("jh_lang", qs); } catch (e) {} }
  initWashi();
  renderAll();
  state.ready = true;
  watchCounters();
  initDust();
  initParallax();
  initHeroDepth();
  /* v5：字體載入、視窗改變後重新對齊篩選指示器 */
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { placeInd(false); });
  var indT = 0; window.addEventListener("resize", function () { clearTimeout(indT); indT = setTimeout(function () { placeInd(false); }, 120); });
  // 首屏元素載入後立即顯現
  requestAnimationFrame(function () { $$(".hero .reveal").forEach(function (el) { el.classList.add("in"); }); });
  window.__site = { setLang: setLang, state: state, builder: function () { return bs; }, langFrom: langFrom, quote: function () { return { values: qValues(), text: quoteText(qValues()), std: stdRoute(qValues()), mail: $("#qMail").getAttribute("href") }; }, openQuote: openQuote };
})();
