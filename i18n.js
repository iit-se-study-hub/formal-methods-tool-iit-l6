/* Temporary patch, made without the local folder: adds "the right-hand side wins" to the override lesson.
   Remove once data-lessons.js and data-si.js carry the line (the checks below stop it being added twice). */
(function () {
  var les = LESSONS.find(function (l) { return l.id === "override"; });
  var p = les && les.pts[1];
  if (p && p.t.indexOf("right-hand side wins") < 0) p.t += " The rule is that the **right-hand side wins**.";
  var k = "LESSONS.11.pts.1.t";
  if (typeof SI !== "undefined" && SI[k] && SI[k].indexOf("දකුණු පැත්ත දිනනවා") < 0) SI[k] += " නීතිය මේකයි: **දකුණු පැත්ත දිනනවා**.";
})();
/* Temporary loader, made without the local folder: loads fullscreen.js and pwa.js (add <script src="fullscreen.js"></script> and <script src="pwa.js"></script> after app.js in index.html instead, then delete this). */
(function () { ["fullscreen.js", "pwa.js"].forEach(function (f) { var s = document.createElement("script"); s.src = f; document.body.appendChild(s); }); })();
/* Language switch (Eng | සිං). The English text in the data files stays the source of truth.
   SI (data-si.js) maps a data path such as "LESSONS.3.pts.2.t" to its Sinhala text; SI_UI maps an English
   interface string to Sinhala. Keywords, «code» and [[words]] stay in English in both. */
const I18N = (() => {
  let lang = "en";
  try { lang = localStorage.getItem("fmr:lang") === '"si"' ? "si" : "en"; } catch (e) {}
  const ROOTS = { DECKS, FLAGS, LESSONS, DRILL, WORDS, MACHINES, CW };
  const orig = {};

  /* Walk to the object that holds the last key of a path. Keys may contain dots ("WORDS.atelier b.d" is fine,
     but a WORDS key like "e.g." would not be), so WORDS paths are split as root.key.field. */
  function locate(path) {
    const parts = path.split(".");
    let o = ROOTS[parts[0]], keys = parts.slice(1);
    if (parts[0] === "WORDS") keys = [parts.slice(1, -1).join("."), parts[parts.length - 1]];
    if (parts[0] === "FLAGS") keys = [parts.slice(1).join(".")];
    for (let i = 0; i < keys.length - 1; i++) { if (o == null) return null; o = o[keys[i]]; }
    return o == null ? null : [o, keys[keys.length - 1]];
  }

  function applyData(l) {
    if (typeof SI === "undefined") return;
    for (const p in SI) {
      const at = locate(p); if (!at) continue;
      const [o, k] = at;
      if (!(p in orig)) { if (typeof o[k] !== "string") continue; orig[p] = o[k]; }
      o[k] = l === "si" && SI[p] ? SI[p] : orig[p];
    }
  }

  /* Interface strings: tr("point {0} of {1}", 2, 7). Unknown strings fall back to English. */
  function tr(s, ...args) {
    let t = lang === "si" && typeof SI_UI !== "undefined" && SI_UI[s] ? SI_UI[s] : s;
    return args.length ? t.replace(/\{(\d)\}/g, (m, i) => args[+i]) : t;
  }

  /* Static markup in index.html: remember each text node and attribute once, then swap by exact English text. */
  const staticNodes = [], staticAttrs = [];
  function scanStatic() {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => n.nodeValue.trim() && !n.parentElement.closest("script, style, code, kbd, #strip, [data-dyn]") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
    });
    for (let n; (n = w.nextNode());) staticNodes.push([n, n.nodeValue]);
    document.querySelectorAll("[title], [aria-label], [placeholder]").forEach((el) => {
      if (el.closest("[data-dyn]")) return;
      ["title", "aria-label", "placeholder"].forEach((a) => { if (el.hasAttribute(a)) staticAttrs.push([el, a, el.getAttribute(a)]); });
    });
  }
  function applyStatic() {
    const one = (s) => { const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/); return m[1] + tr(m[2]) + m[3]; };
    staticNodes.forEach(([n, en]) => { n.nodeValue = one(en); });
    staticAttrs.forEach(([el, a, en]) => el.setAttribute(a, tr(en)));
  }

  function set(l) {
    lang = l === "si" ? "si" : "en";
    try { localStorage.setItem("fmr:lang", JSON.stringify(lang)); } catch (e) {}
    document.documentElement.lang = lang === "si" ? "si" : "en";
    applyData(lang); applyStatic();
  }

  scanStatic();
  document.documentElement.lang = lang === "si" ? "si" : "en";
  if (lang === "si") { applyData("si"); applyStatic(); }
  /* The English text at a data path, whichever language is showing. */
  const en = (path, now) => (path in orig ? orig[path] : now);
  return { tr, set, en, get lang() { return lang; } };
})();
const tr = I18N.tr;
