/* FM Rehearsal: lesson console, slide viewer, drill, machines, playground widgets, word list. */
(() => {
const $ = (id) => document.getElementById(id);
const store = {
  get(k, d) { try { const v = localStorage.getItem("fmr:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("fmr:" + k, JSON.stringify(v)); } catch (e) {} }
};
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* Markup: «code», [[label|key]], **bold**, line breaks. Escape first so B symbols like <| stay literal. */
function md(s) {
  let h = esc(s);
  h = h.replace(/«([^»]*)»/g, (m, c) => "<code>" + c + "</code>");
  h = h.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, label, key) => {
    const k = (key || label).toLowerCase();
    return WORDS[k] ? `<span class="term" tabindex="0" data-k="${esc(k)}">${label}</span>` : label;
  });
  h = h.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  /* *word* = italic emphasis, outside code only, and never a lone * like "B * C" (it must hug the words). */
  h = h.split(/(<code>[\s\S]*?<\/code>)/).map((seg) => seg.startsWith("<code>") ? seg : seg.replace(/(^|[^*\w])\*(?=\S)([^*]*?\S)\*(?![*\w])/g, "$1<i>$2</i>")).join("");
  return h.replace(/\n/g, "<br>");
}

/* Blocks read better as short lines: a new line at each sentence and each ";", and long lines broken at
   commas. Never splits inside «code», **bold**, [[words]] or brackets, so each line stays valid markup. */
const LINE_MAX = 50;
/* Sinhala vowel signs, virama and joiners take no width of their own, so they don't count towards LINE_MAX. */
const visLen = (s) => s.replace(/«|»|\*\*|\[\[|\]\]|\|[^\]]*\]\]/g, "").replace(/[ඁ-ඃ්-ෟෲෳ‌‍]/g, "").length;
function cuts(s, test) {
  const out = []; let depth = 0, code = false, bold = false, start = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === "«") code = true; else if (c === "»") code = false;
    else if (!code && s.startsWith("**", i)) { bold = !bold; i++; continue; }
    else if (!code && "([{".includes(c)) depth++; else if (!code && ")]}".includes(c)) depth = Math.max(0, depth - 1);
    if (code || bold || depth) continue;
    const n = test(s, i);
    if (n) { out.push(s.slice(start, i + n).trim()); start = i + n; }
  }
  out.push(s.slice(start).trim());
  return out.filter(Boolean);
}
const ABBR = /(e\.g|i\.e|etc|vs|approx)$/i;
/* Possible break points inside a long clause (each returns how many characters end the piece):
   after ", " or ": ", after a code chunk, before a long code chunk, before "(" and before joining words. */
const JOIN = / (and|or|but|so|which|because|then|while|unless|checks|runs|gives|keeps|means) /y;
function breakAt(t, i) {
  if ((t[i] === "," || t[i] === ":") && t[i + 1] === " ") return 2;
  if (t[i] === "»" && t[i + 1] === " ") return 2;
  if (t[i] === " " && t[i + 1] === "(") return 1;
  if (t[i] === " " && t[i + 1] === "«") { const e = t.indexOf("»", i); if (e - i > 24) return 1; }
  JOIN.lastIndex = i; if (JOIN.test(t)) return 1;
  return 0;
}
/* tight (used for drill questions, which are laid out by hand): a single newline starts a new line with
   no gap, a blank line starts a new group, and a line that begins with spaces is indented. */
function splitLines(s, tight) {
  const lines = [];
  String(s).split("\n").forEach((para, pi) => {
    if (tight) {
      if (!para.trim()) { lines._next = true; return; }
      const ind =/^[ \t]+\S/.test(para), gap = pi === 0 || lines._next === true;
      lines._next = false; splitLines(para.trim()).forEach((l, k) => lines.push({ t: l.t, s: k ? l.s : gap, li: ind ? "lic" : l.li }));
      lines._next = false; return;
    }
    // sentences and semicolons
    const sentences = cuts(para, (t, i) => (".?!".includes(t[i]) && t[i + 1] === " " && /[A-Z«*"(0-9඀-෿\[]/.test(t[i + 2] || "") && !ABBR.test(t.slice(Math.max(0, i - 5), i))) ? 2 : 0);
    sentences.forEach((sen, si) => {
      /* A " · " list puts each item on its own line (shown with a bullet), and the text before the
         first ": " becomes an intro line, e.g. "The main parts: «SETS» — new types · «VARIABLES» — the state". */
      let items = cuts(sen, (t, i) => t.startsWith(" · ", i) ? 3 : 0).map((x) => x.replace(/\s*·$/, ""));
      const list = items.length > 1;
      let intro = null;
      if (list) { const head = cuts(items[0], (t, i) => (t[i] === ":" && t[i + 1] === " ") ? 2 : 0); if (head.length > 1) { intro = head[0]; items[0] = head.slice(1).join(" "); } }
      const push = (t, li) => { lines.push({ t, s: lines._next, li }); lines._next = false; };
      const fill = (text, li) => {
        let first = true;
        const max = li ? LINE_MAX + 10 : LINE_MAX; // a list item may run a little longer rather than wrap
        cuts(text, (t, i) => (t[i] === ";" && t[i + 1] === " ") ? 2 : 0).forEach((cl) => {
          // long clause: break at natural points, keeping each line under LINE_MAX where possible.
          // A line is never just a code chunk, so a name like «SETS» stays with its meaning.
          let cur = "";
          cuts(cl, breakAt).forEach((part) => {
            if (cur && !/^«[^»]*»$/.test(cur) && visLen(cur + " " + part) > max) { push(cur, li && (first ? "li" : "lic")); first = false; cur = part; }
            else cur = cur ? cur + " " + part : part;
          });
          if (cur) { push(cur, li && (first ? "li" : "lic")); first = false; }
        });
      };
      if (intro) fill(intro, false);
      items.forEach((it) => fill(it, list));
      lines._next = true; // next line starts a new sentence
    });
    lines._next = pi >= 0; // explicit newline in the source also starts a new group
  });
  return lines;
}
function mdl(s, tight) {
  return splitLines(s, tight).map((l, i) => `<span class="ln${l.s && i ? " sb" : ""}${l.li ? " " + l.li : ""}">${md(l.t)}</span>`).join("");
}

/* ── Slide references ── */
const refs = (s) => (s || "").split(/\s+/).filter(Boolean);
const parseRef = (r) => { const i = r.lastIndexOf("-"); return { deck: r.slice(0, i), page: +r.slice(i + 1) }; };
const refId = (deck, page) => deck + "-" + String(page).padStart(2, "0");
const isLecture = (deck) => /^L\d$/.test(deck);
function refLabel(r) {
  const { deck, page } = parseRef(r);
  if (isLecture(deck)) return tr("{0} · slide {1}", deck, page);
  if (deck === "AMN") return tr("AMN sheet p.{0}", page);
  if (deck === "N3" || deck === "N4") return tr("L{0} notes p.{1}", deck[1], page);
  if (deck === "CW") return tr("CW brief p.{0}", page);
  return deck + " p." + page;
}
const eyeSvg = '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="13" rx="2"/><path d="M8 21h8"/></svg>';
const srcBtn = (r, text) => `<button class="src" data-ref="${r}" title="${tr("Open this page to check it")}">${eyeSvg}${esc(text || refLabel(r))}</button>`;
const srcBtns = (s) => refs(s).map((r) => srcBtn(r)).join("");

/* ── Slide viewer ── */
const lb = { deck: null, page: 1 };
function openSlide(r) {
  const { deck, page } = parseRef(r);
  lb.deck = deck; lb.page = page; showSlide();
  $("lb").hidden = false; $("lb-close").focus();
}
function showSlide() {
  const d = DECKS[lb.deck], id = refId(lb.deck, lb.page);
  $("lb-img").src = "slides/" + id + ".webp";
  $("lb-img").alt = d.name + ", " + tr("page") + " " + lb.page;
  $("lb-title").textContent = d.name;
  $("lb-sub").textContent = tr(isLecture(lb.deck) ? "Slide {0} of {1} · original PDF" : "Page {0} of {1} · original PDF", lb.page, d.n);
  $("lb-prev").disabled = lb.page <= 1; $("lb-next").disabled = lb.page >= d.n;
  const f = FLAGS[id];
  $("lb-flag").hidden = !f;
  if (f) $("lb-flag").innerHTML = "<b>" + tr("Slide check: this page has a mistake") + "</b>" + md(f);
  $("lb-imgwrap").classList.remove("zoom");
}
function closeSlide() { $("lb").hidden = true; }
$("lb-prev").onclick = () => { if (lb.page > 1) { lb.page--; showSlide(); } };
$("lb-next").onclick = () => { if (lb.page < DECKS[lb.deck].n) { lb.page++; showSlide(); } };
$("lb-close").onclick = closeSlide;
$("lb-zoom").onclick = () => $("lb-imgwrap").classList.toggle("zoom");
$("lb-img").onclick = () => $("lb-imgwrap").classList.toggle("zoom");
$("lb").addEventListener("click", (e) => { if (e.target === $("lb")) closeSlide(); });
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-ref]");
  if (b) { e.stopPropagation(); e.preventDefault(); openSlide(b.dataset.ref); }
}, true);

/* ── Tooltips for dotted words ── */
const tip = $("tip");
function showTip(el) {
  const w = WORDS[el.dataset.k]; if (!w) return;
  tip.innerHTML = `<b>${esc(el.dataset.k)}</b>${md(w.d)}${w.asc ? `<span class="sy">${esc(w.sym ? w.sym + "   " : "")}${esc(w.asc)}</span>` : (w.sym ? `<span class="sy">${esc(w.sym)}</span>` : "")}`;
  tip.hidden = false;
  const r = el.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
  let x = Math.min(Math.max(16, r.left), innerWidth - tw - 16);
  let y = r.bottom + 8; if (y + th > innerHeight - 8) y = r.top - th - 8;
  tip.style.left = x + "px"; tip.style.top = y + "px";
  document.querySelectorAll(".term.on").forEach((t) => t.classList.remove("on"));
  el.classList.add("on");
}
function hideTip() { tip.hidden = true; document.querySelectorAll(".term.on").forEach((t) => t.classList.remove("on")); }
document.addEventListener("mouseover", (e) => { const t = e.target.closest(".term"); if (t) showTip(t); });
document.addEventListener("mouseout", (e) => { if (e.target.closest(".term")) hideTip(); });
document.addEventListener("focusin", (e) => { const t = e.target.closest(".term"); if (t) showTip(t); });
document.addEventListener("focusout", (e) => { if (e.target.closest(".term")) hideTip(); });
document.addEventListener("click", (e) => {
  const t = e.target.closest(".term");
  if (t) { e.stopPropagation(); t.classList.contains("on") && !tip.hidden ? hideTip() : showTip(t); }
  else hideTip();
});
addEventListener("scroll", hideTip, { passive: true });

/* ── Read aloud: each block with [data-say] gets a speaker button that reads only that block ── */
const canSpeak = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
if (!canSpeak) document.body.classList.add("no-tts");
const spkSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="w1" d="M16 9.5a3.5 3.5 0 0 1 0 5"/><path class="w2" d="M18.5 7a7 7 0 0 1 0 10"/></svg>';
const ttsBtn = (label = "Read this aloud") => { label = tr(label); return `<button class="tts" type="button" aria-label="${label}" title="${label}">${spkSvg}</button>`; };
/* B's ASCII notation read as words. Longest symbols first so "<<|" isn't read as "<" + "<|". */
const SAY_CODE = {
  "/<<:": " is not a strict subset of ", "/<:": " is not a subset of ", "<<:": " is a strict subset of ", "<:": " is a subset of ",
  "<<|": ", domain anti-restriction, ", "|>>": ", range anti-restriction, ", "<|": ", domain restriction, ", "|>": ", range restriction, ",
  ">->>": " bijection to ", ">+->": " partial injection to ", "+->>": " partial surjection to ", "-->>": " total surjection to ",
  ">->": " total injection to ", "+->": " partial function to ", "-->": " total function to ", "<->": " relation to ",
  "|->": " maps to ", "<--": " is the output of ", "<=>": " if and only if ", "=>": " implies ", "==": " is defined as ",
  "/=": " is not equal to ", "<=": " is at most ", ">=": " is at least ", ":=": " becomes ", "||": ", in parallel with, ",
  "<+": " overridden by ", "/|\\": " take first ", "\\|/": " drop first ", "\\/": " union ", "/\\": " intersect ", "/:": " is not in ",
  "**": " to the power of ", "..": " to ", "->": " in front of ", "<-": " append ", "[]": " empty sequence ", "{}": " empty set ",
  ":": " in ", "&": " and ", "~": " inverse", "^": " concatenated with ", "!": " for all ", "#": " there exists ", "|": " such that ",
  "<": " less than ", ">": " greater than ", "=": " equals ", "*": " times ", "{": " the set ", "}": " ", "[": " sequence ", "]": " ",
  "(": " ", ")": " ", "_": " ", ";": " then ", "-": " minus ", "/": " divided by "
};
const SAY_TEXT = {
  "∪": " union ", "∩": " intersection ", "⊆": " subset of ", "⊂": " strict subset of ", "∈": " in ", "∉": " not in ", "∅": " empty set ",
  "∀": " for all ", "∃": " there exists ", "⇒": " implies ", "⇔": " if and only if ", "¬": " not ", "∧": " and ", "∨": " or ",
  "↦": " maps to ", "×": " times ", "ℕ₁": " NAT 1 ", "ℕ": " naturals ", "ℤ": " integers ", "ℙ": " power set ", "≠": " not equal to ",
  "≤": " at most ", "≥": " at least ", "◁": " domain restriction ", "▷": " range restriction ", "⩤": " domain anti-restriction ",
  "⩥": " range anti-restriction ", "⊕": " override ", "⌢": " concatenation ", "↑": " prefix ", "↓": " suffix ", "→": " to ", "←": " from ",
  "↔": " relation ", "⇸": " partial function ", "↣": " injection ", "↠": " surjection ", "⤖": " bijection ", "∼": " equivalent to ",
  "·": ", ", "…": " up to ", "e.g.": "for example", "i.e.": "that is", "ⁿ": " to the n", "²": " squared", "³": " cubed", "⁴": " to the 4"
};
const reFor = (m) => new RegExp(Object.keys(m).sort((a, b) => b.length - a.length).map((k) => k.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")).join("|"), "g");
/* Outside code formatting only the multi-character B symbols are safe to translate; a lone ":" or "-" is normal punctuation there. */
const SAY_PROSE = Object.fromEntries(Object.entries(SAY_CODE).filter(([k]) => k.length > 1));
const RE_CODE = reFor(SAY_CODE), RE_TEXT = reFor(SAY_TEXT), RE_PROSE = reFor(SAY_PROSE);
const sayCode = (s) => s.replace(RE_CODE, (m) => SAY_CODE[m]);
function textOf(el) {
  const c = el.cloneNode(true);
  if (c.tagName === "DETAILS" && !el.open) c.querySelectorAll(".qa-a").forEach((n) => n.remove());
  c.querySelectorAll("button, .src, .srcwrap, .srcrow, .qa-src, .chip, .memo-tag, .extra, .own, .tag, .nosay, [hidden], .bugtag, .ptimg, .cwimg").forEach((n) => n.remove());
  c.querySelectorAll("code, pre, .sy").forEach((n) => {
    const t = n.textContent.trim();
    /* A chip that is only a symbol is named, e.g. ">->>" → "bijection", not "bijection to". */
    n.textContent = " " + (SAY_CODE[t] ? SAY_CODE[t].replace(/,/g, "").replace(/\s(to|of|by|with)\s*$/, "") : sayCode(n.textContent)) + " ";
  });
  /* A pause marker between blocks, turned into ". " only after symbols are translated, so "A." + pause never reads as "..". */
  c.querySelectorAll("li, p, div, dt, dd, summary, h2, h3, b.hn, br, small, .ln").forEach((n) => n.append(" §§ "));
  return c.textContent.replace(RE_TEXT, (m) => SAY_TEXT[m]).replace(RE_PROSE, (m) => SAY_PROSE[m])
    .replace(/[.?!:;,]?\s*§§(\s*§§)*\s*/g, (m) => (/^[?!]/.test(m) ? m[0] : ".") + " ").replace(/\s+/g, " ").replace(/\s+([.,?!])/g, "$1").trim();
}
let voices = [], speakingBtn = null;
const tts = { voice: store.get("ttsVoice", ""), voiceSi: store.get("ttsVoiceSi", ""), rate: store.get("ttsRate", 1) };
function loadVoices() {
  if (!canSpeak) return;
  /* Sinhala mode lists Sinhala voices first (Edge on Windows has natural si-LK voices). */
  const pref = I18N.lang === "si" ? "si" : "en";
  voices = speechSynthesis.getVoices().slice().sort((a, b) => (b.lang.startsWith("si") - a.lang.startsWith("si")) * (pref === "si" ? 1 : 0) || (b.lang.startsWith("en") - a.lang.startsWith("en")) || a.name.localeCompare(b.name));
  const sel = $("voice-sel"); if (!sel) return;
  const saved = voices.find((v) => v.voiceURI === (pref === "si" ? tts.voiceSi : tts.voice));
  const pick = saved || (pref === "si" && (voices.find((v) => /natural|online/i.test(v.name) && v.lang.startsWith("si")) || voices.find((v) => v.lang.startsWith("si"))))
    || voices.find((v) => /natural|online/i.test(v.name) && v.lang.startsWith("en")) || voices.find((v) => v.lang === "en-GB") || voices.find((v) => v.lang.startsWith("en")) || voices[0];
  sel.innerHTML = voices.length ? voices.map((v) => `<option value="${esc(v.voiceURI)}"${pick && v.voiceURI === pick.voiceURI ? " selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("") : `<option value="">${tr("Your browser's default voice")}</option>`;
  $("voice-si-note").hidden = !(pref === "si" && !voices.some((v) => v.lang.startsWith("si")));
}
function stopSpeaking() {
  if (canSpeak) speechSynthesis.cancel();
  if (speakingBtn) { speakingBtn.classList.remove("on"); speakingBtn.setAttribute("aria-label", tr("Read this aloud")); speakingBtn.closest("[data-say]")?.classList.remove("saying"); }
  speakingBtn = null;
}
function speak(text, btn) {
  stopSpeaking(); if (!canSpeak || !text) return;
  /* Short chunks: some voices stop after ~15 s on one long utterance. */
  const parts = text.match(/[^.!?]+[.!?]*\s*/g) || [text], chunks = [];
  parts.forEach((p) => { const last = chunks[chunks.length - 1]; if (last && (last + p).length < 220) chunks[chunks.length - 1] = last + p; else chunks.push(p); });
  const v = voices.find((x) => x.voiceURI === ($("voice-sel") ? $("voice-sel").value : tts.voice));
  speakingBtn = btn || null;
  if (btn) { btn.classList.add("on"); btn.setAttribute("aria-label", tr("Stop reading")); btn.closest("[data-say]")?.classList.add("saying"); }
  chunks.forEach((ch, i) => {
    const u = new SpeechSynthesisUtterance(ch.trim()); if (v) { u.voice = v; u.lang = v.lang; } u.rate = tts.rate;
    if (i === chunks.length - 1) u.onend = () => { if (speakingBtn === btn) stopSpeaking(); };
    u.onerror = () => { if (speakingBtn === btn) stopSpeaking(); };
    speechSynthesis.speak(u);
  });
}
document.addEventListener("click", (e) => {
  const b = e.target.closest(".tts"); if (!b) return;
  e.preventDefault(); e.stopPropagation();
  if (b === speakingBtn) { stopSpeaking(); return; }
  const box = b.closest("[data-say]"); if (box) speak(textOf(box), b);
}, true);
if (canSpeak) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; addEventListener("pagehide", () => speechSynthesis.cancel()); }
/* Voice settings popover in the header */
const paintRate = () => { $("voice-rate").value = tts.rate; $("voice-rate-v").textContent = Number(tts.rate).toFixed(1) + "×"; };
paintRate();
$("voice-btn").onclick = () => { const p = $("voice-pop"); p.hidden = !p.hidden; $("voice-btn").setAttribute("aria-expanded", String(!p.hidden)); if (!p.hidden) loadVoices(); };
$("voice-sel").onchange = (e) => { if (I18N.lang === "si") { tts.voiceSi = e.target.value; store.set("ttsVoiceSi", tts.voiceSi); } else { tts.voice = e.target.value; store.set("ttsVoice", tts.voice); } };
$("voice-rate").oninput = (e) => { tts.rate = +e.target.value; store.set("ttsRate", tts.rate); paintRate(); };
$("voice-test").onclick = () => speak(tr("Domain restriction keeps the pairs whose left value is in the set. For example, A domain restriction R."), null);
$("voice-stop").onclick = stopSpeaking;
document.addEventListener("click", (e) => { if (!$("voice-pop").hidden && !e.target.closest("#voice-pop, #voice-btn")) { $("voice-pop").hidden = true; $("voice-btn").setAttribute("aria-expanded", "false"); } });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { stopSpeaking(); $("voice-pop").hidden = true; } });

/* ── Diagrams (drawn from data so they match the slides exactly) ── */
function drawCols(cols, links, opts = {}) {
  const colW = 104, gap = 96, rowH = 30, top = 26, n = Math.max(...cols.map((c) => c.items.length));
  const W = cols.length * colW + (cols.length - 1) * gap + 8, H = top + n * rowH + 10;
  const pos = cols.map((c, ci) => { const m = {}; c.items.forEach((it, i) => m[it] = { x: 4 + ci * (colW + gap), y: top + i * rowH }); return m; });
  const used = cols.map(() => new Set());
  links.forEach(([ci, a, b]) => { used[ci].add(a); used[ci + 1].add(b); });
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" style="max-width:100%;height:auto" role="img" aria-label="${esc(opts.label || "relation diagram")}"><defs><marker id="ah${opts.uid || ""}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="mk" d="M0 0L10 5L0 10z"/></marker></defs>`;
  cols.forEach((c, ci) => {
    const x = 4 + ci * (colW + gap);
    s += `<text class="tm" x="${x + colW / 2}" y="14" text-anchor="middle">${esc(c.title || "")}</text>`;
    c.items.forEach((it, i) => {
      const y = top + i * rowH, off = opts.showUnused && !used[ci].has(it);
      s += `<rect class="bx" x="${x}" y="${y}" width="${colW}" height="${rowH - 6}" rx="5"/><text class="tx${off ? " unused" : ""}" x="${x + colW / 2}" y="${y + 16}" text-anchor="middle">${esc(it)}</text>`;
    });
  });
  links.forEach(([ci, a, b], i) => {
    const p = pos[ci][a], q = pos[ci + 1][b]; if (!p || !q) return;
    const cls = opts.hl && opts.hl(ci, a, b) ? "ln hl" : (opts.dim && opts.dim(ci, a, b) ? "ln dim" : "ln");
    s += `<line class="${cls}" x1="${p.x + colW}" y1="${p.y + 12}" x2="${q.x - 2}" y2="${q.y + 12}" marker-end="url(#ah${opts.uid || ""})"/>`;
  });
  return s + "</svg>";
}
/* Restriction explorer (topic "restrict"): pick an operator, tap names to change the set, see which pairs survive. */
const RS_OPS = [
  { k: "<|", side: "L", keep: true, name: "Domain restriction" },
  { k: "<<|", side: "L", keep: false, name: "Domain subtraction" },
  { k: "|>", side: "R", keep: true, name: "Range restriction" },
  { k: "|>>", side: "R", keep: false, name: "Range subtraction" },
  { k: "[ ]", side: "L", img: true, name: "Relational image" }];
let rsOp = 0, rsA = ["Crocodile", "Bat"], rsB = ["Wings"];
function restrictSim(D) {
  return `<div class="rsim" id="rsim"><div class="dcap">${tr("Try it: pick an operator, then tap names on the dashed side to change the set")}</div>
  <div class="rs-ops">${RS_OPS.map((o, i) => `<button type="button" class="btn sm" data-op="${i}"><code>${esc(o.k)}</code><span>${tr(o.name)}</span></button>`).join("")}</div>
  <div class="rs-expr" id="rs-expr"></div><p class="rs-say" id="rs-say"></p><div id="rs-svg"></div><div class="rs-res" id="rs-res"></div></div>`;
}
function wireRestrictSim(D) {
  const box = $("rsim"); if (!box) return;
  const paint = () => {
    const o = RS_OPS[rsOp], L = o.side === "L", set = L ? rsA : rsB, sStr = "{" + set.join(", ") + "}";
    box.querySelectorAll("[data-op]").forEach((b) => b.classList.toggle("on", +b.dataset.op === rsOp));
    $("rs-expr").innerHTML = `<code>${esc(o.img ? "features[" + sStr + "]" : L ? sStr + "  " + o.k + "  features" : "features  " + o.k + "  " + sStr)}</code>`;
    $("rs-say").textContent = o.img ? tr("Follow the arrows out of the set and collect only the right-hand values. The answer is a set of values, not pairs.")
      : tr(o.keep ? "Keep" : "Remove") + " " + tr(L ? "the pairs whose LEFT value (the input, domain side) is in the set." : "the pairs whose RIGHT value (the output, range side) is in the set.")
        + (o.keep ? "" : " " + tr("Everything else stays."));
    const hit = ([a, b]) => L ? rsA.includes(a) : rsB.includes(b);
    const kept = D.P.filter((p) => o.img || o.keep ? hit(p) : !hit(p));
    const colW = 112, gap = 150, rowH = 40, top = 30, n = Math.max(D.L.length, D.R.length), W = 2 * colW + gap + 8, H = top + n * rowH + 6;
    const xL = 4, xR = 4 + colW + gap, yOf = (arr, v) => top + arr.indexOf(v) * rowH;
    const reached = new Set(kept.map((p) => p[1]));
    let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" style="max-width:100%;height:auto" role="img" aria-label="${esc(tr("Restriction explorer"))}"><defs><marker id="ahrs" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="mk" d="M0 0L10 5L0 10z"/></marker></defs>`;
    s += `<text class="tm" x="${xL}" y="14">${tr("dom side · input")}</text><text class="tm" x="${xR + colW}" y="14" text-anchor="end">${tr("ran side · output")}</text>`;
    D.P.forEach((p) => { const k = kept.includes(p), y1 = yOf(D.L, p[0]) + 15, y2 = yOf(D.R, p[1]) + 15;
      s += `<line class="ln ${k ? "hl" : "rs-off"}" x1="${xL + colW}" y1="${y1}" x2="${xR - 3}" y2="${y2}"${k ? ` marker-end="url(#ahrs)"` : ""}/>`; });
    const node = (x, y, v, side) => { const inSet = (side === "L" ? rsA : rsB).includes(v), tested = side === o.side, out = o.img && side === "R" && reached.has(v);
      return `<g class="rs-n${tested ? " tap" : ""}" data-side="${side}" data-v="${esc(v)}"${tested ? ` role="button" tabindex="0" aria-pressed="${inSet}"` : ""}><rect class="bx${out ? " rs-got" : ""}" x="${x}" y="${y}" width="${colW}" height="30" rx="6"/>${tested && inSet ? `<rect class="rs-set" x="${x - 3}" y="${y - 3}" width="${colW + 6}" height="36" rx="8"/>` : ""}<text class="tx" x="${x + colW / 2}" y="${y + 19}" text-anchor="middle">${esc(v)}</text></g>`; };
    D.L.forEach((v) => s += node(xL, yOf(D.L, v), v, "L"));
    D.R.forEach((v) => s += node(xR, yOf(D.R, v), v, "R"));
    $("rs-svg").innerHTML = s + "</svg>";
    const items = o.img ? D.R.filter((v) => reached.has(v)) : kept.map(([a, b]) => a + "|->" + b);
    $("rs-res").innerHTML = "= <code>{" + items.map((t) => `<span class="nw">${esc(t)}</span>`).join(", ") + "}</code>";
  };
  box.querySelectorAll("[data-op]").forEach((b) => b.onclick = () => { rsOp = +b.dataset.op; paint(); });
  const toggle = (g) => { const arr = g.dataset.side === "L" ? rsA : rsB, v = g.dataset.v, i = arr.indexOf(v);
    if (i >= 0) arr.splice(i, 1); else { arr.push(v); const ord = g.dataset.side === "L" ? D.L : D.R; arr.sort((a, b) => ord.indexOf(a) - ord.indexOf(b)); } paint(); };
  $("rs-svg").addEventListener("click", (e) => { const g = e.target.closest(".rs-n.tap"); if (g) toggle(g); });
  $("rs-svg").addEventListener("keydown", (e) => { const g = e.target.closest(".rs-n.tap"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toggle(g); } });
  paint();
}
const relSvg = (L, Rr, P, o = {}) => drawCols([{ title: o.lt || "source", items: L }, { title: o.rt || "target", items: Rr }], P.map(([a, b]) => [0, a, b]), { showUnused: true, ...o });
function vennSvg() {
  return `<svg viewBox="0 0 340 190" width="340" style="max-width:100%;height:auto" role="img" aria-label="Venn diagram of A and B">
  <circle class="cA" cx="130" cy="98" r="78"/><circle class="cB" cx="215" cy="98" r="62"/>
  <text class="tm" x="70" y="26">A = {1,2,3,4,5}</text><text class="tm" x="210" y="26">B = {1,4,9}</text>
  <text class="tx" x="88" y="104" text-anchor="middle">2 3 5</text><text class="tx" x="176" y="104" text-anchor="middle">1 4</text><text class="tx" x="245" y="104" text-anchor="middle">9</text>
  <text class="tm" x="88" y="124" text-anchor="middle">A − B</text><text class="tm" x="176" y="124" text-anchor="middle">A ∩ B</text><text class="tm" x="245" y="124" text-anchor="middle">B − A</text></svg>`;
}
function composeSvg() {
  const R = [["a","1"],["a","2"],["b","2"],["c","3"],["d","4"],["e","5"]], Q = [["1","red"],["2","red"],["2","blue"],["3","green"],["5","purple"]];
  return drawCols([{ title: "Letter", items: ["a","b","c","d","e"] }, { title: "N  (R →)", items: ["1","2","3","4","5"] }, { title: "Colour  (Q →)", items: ["red","blue","green","purple","black"] }],
    R.map(([a, b]) => [0, a, b]).concat(Q.map(([a, b]) => [1, a, b])), { uid: "c", label: "composition R;Q", hl: (ci, a, b) => (ci === 0 && a === "e") || (ci === 1 && a === "5") });
}

/* ── Lessons ── */
const LAYER = { idea: "Everyday idea", pic: "Picture it", sym: "The symbols", mch: "In a machine", chk: "Check yourself", flag: "Slide check" };
const SHORT = { why: "Why", machine: "Machines", sets: "Sets", setops: "Set ops", setdefs: "Build sets", kinds: "Set kinds", variables: "Variables", states: "States", operations: "Operations",
  relations: "Relations", restrict: "Restrict", override: "Override", algebra: "Algebra", functions: "Functions", jectives: "-jectives", funcalg: "Fn algebra", equiv: "Equiv/order",
  proplogic: "Prop logic", sat: "SAT", quant: "Quantifiers", seqs: "Sequences", seqops: "front/tail", seqmore: "^ split",
  structure: "Why split", includes: "INCLUDES", opcalls: "Op calls", safes: "Safes", sees: "SEES/USES", registrar: "Registrar" };
let ti = Math.min(store.get("topic", 0), LESSONS.length - 1), pi = 0, level = store.get("level", "l");
const visited = new Set(store.get("visited", []));
/* Used by the phone topic map (topicnav.js): unmark one topic, or clear every visited mark. The open topic always stays marked. */
window.REHEARSAL_VISITED = {
  unmark(i) { const L = LESSONS[i]; if (!L || i === ti) return; visited.delete(L.id); store.set("visited", [...visited]); paintStrip(); },
  reset() { LESSONS.forEach((L, i) => { if (i !== ti) visited.delete(L.id); }); store.set("visited", [...visited]); paintStrip(); }
};
let mode = store.get("mode", "learn");

/* The Simple / Lecture / Exam switch is gone: every point shows (p.lv tags are kept in the data but ignored). */
function points(L) { return L.pts; }

function buildStrip() {
  let prevLec = null;
  $("strip").innerHTML = LESSONS.map((L, i) => {
    const start = L.lec !== prevLec && i > 0; prevLec = L.lec;
    return `<button class="seg${start ? " lecstart" : ""}" data-i="${i}" title="${esc(L.lec + " · " + L.title)}"><i></i><span>${L.lec} ${esc(SHORT[L.id] || L.title)}</span></button>`;
  }).join("");
  $("strip").querySelectorAll(".seg").forEach((b) => b.onclick = () => { if (mode !== "learn" && mode !== "recall") setMode("learn"); go(+b.dataset.i); });
}
function paintStrip() {
  $("strip").querySelectorAll(".seg").forEach((b, i) => { b.classList.toggle("cur", i === ti); b.classList.toggle("done", visited.has(LESSONS[i].id) && i !== ti); });
  const cur = $("strip").querySelector(".seg.cur"); if (cur) cur.scrollIntoView({ block: "nearest", inline: "nearest" });
}

function renderTopic() {
  const L = LESSONS[ti];
  visited.add(L.id); store.set("visited", [...visited]); store.set("topic", ti);
  $("lp").open = lessonPad.load("lpad:" + L.id) || $("lp").open;
  $("s-eyebrow").textContent = DECKS[L.lec].name + " · " + tr("topic {0} of {1}", ti + 1, LESSONS.length);
  $("s-title").textContent = L.title;
  $("s-fig").innerHTML = L.img ? `<figure class="fig" style="margin:0"><img src="img/${L.img}.webp" alt="" loading="lazy"><figcaption data-say>${md(L.cap)} ${ttsBtn()}<small class="nosay">${tr("AI illustration (analogy only, not from the slides)")}</small></figcaption></figure>` : "";
  let dg = "";
  if (L.diagram === "venn") dg = `<div class="dcap">${tr("Drawn from L1 slide 24's example")}</div>` + vennSvg();
  else if (L.diagram === "compose") dg = `<div class="dcap">${tr("Redrawn from L3 slide 21. Green shows the path e → 5 → purple")}</div>` + composeSvg();
  else if (L.diagram) dg = `<div class="dcap">${esc(L.diagram.cap)}. ${tr("Grey names have no arrows")}</div>` + relSvg(L.diagram.L, L.diagram.R, L.diagram.P, { uid: "d" });
  if (L.sim === "restrict" && L.diagram && L.diagram.P) dg += restrictSim(L.diagram);
  $("s-diagram").innerHTML = dg ? `<div class="diagram">${dg}</div>` : "";
  if (L.sim === "restrict" && L.diagram && L.diagram.P) wireRestrictSim(L.diagram);
  $("s-key").innerHTML = md(L.key);
  $("s-anchors").innerHTML = L.anchors.map((a) => `<span>${esc(a)}</span>`).join("");
  $("s-play").innerHTML = (L.play ? `<button class="btn" id="to-play">${tr("Try it in the Playground →")}</button>` : "") + cheatBtn(cheatKey(L.cheat, L.id));
  if (L.play) $("to-play").onclick = () => { pgTab = PLAY_FOR[L.play] || 0; pgPreset = L.play; setMode("play"); };
  $("s-thumbs").innerHTML = refs(L.slides).map((r) => `<button class="thumb${FLAGS[r] ? " flagged" : ""}" data-ref="${r}" title="${tr(FLAGS[r] ? "This slide has a mistake: open to see the note" : "Open slide")}"><img src="slides/${r}.webp" alt="" loading="lazy"><span>${refLabel(r)}</span></button>`).join("");
  const qs = DRILL.filter((q) => q.topic === L.id);
  $("s-qa").innerHTML = qs.length ? qs.map((q) => `<details class="qa" data-say><summary><span>${mdl(q.q, true)}</span>${ttsBtn("Read the question (and the answer when open)")}</summary><div class="qa-a">${mdl(q.a)}${(q.tbl ? ptTable(q.tbl.map((r, i) => i ? r : r.map((c) => tr(c)))) : "") }${ptFigure(q.fig, tr("Question"))}<div class="qa-src">${srcBtn(q.src, tr("Question: ") + refLabel(q.src))}${q.see && q.see !== q.src ? srcBtn(q.see, tr("Theory: ") + refLabel(q.see)) : ""}</div>${q.own ? `<span class="own">${tr("Answer worked out here, not printed on the sheet")}</span>` : ""}</div></details>`).join("") : `<p class="note">${tr('No tutorial questions for this topic yet. Use the "Check yourself" points.')}</p>`;
  renderSteps(); paintStrip();
}
/* Cheat sheets: a button that opens a tall reference poster in the picture viewer (q.cheat / L.cheat). */
const CHEATS = {
  sets: { img: "img/cheat/sets.webp", h: 2400, lec: "Lecture 1", lessons: ["sets", "setops", "setdefs"], title: "Sets cheat sheet", cap: "What a set is, union, intersection and difference, subsets, power sets, pairs, set comprehension and counting with card." },
  machine: { img: "img/cheat/machine.webp", h: 1960, lec: "Lectures 1–2", lessons: ["machine", "kinds", "variables", "states", "operations"], title: "B machine cheat sheet", cap: "The clauses in order and their separators, kinds of sets, valid states, and how to write an operation." },
  write: { img: "img/cheat/writing.webp", h: 3195, lec: "Lectures 1–2", lessons: ["machine"], title: "Writing a machine from scratch", cap: "Clause order, separators and symbols with memory tricks, turning requirements into B, a 7-step recipe with a whole worked machine, and the usual mistakes." },
  relations: { img: "img/cheat/relations.webp", h: 2025, lec: "Lecture 3", lessons: ["relations", "restrict", "override", "algebra", "funcalg"], title: "Relations cheat sheet", cap: "Pairs, dom and ran, the four restrictions and image, override, inverse, composition, identity, and update lines." },
  functions: { img: "img/cheat/functions.webp", h: 2890, lec: "Lecture 4", lessons: ["functions", "jectives"], title: "Functions cheat sheet", cap: "Function, total or partial, injective, surjective, bijective, and the B arrows, each with two examples, plus a worked exam example (inedible) that checks function, total, injective and surjective in order." },
  equiv: { img: "img/cheat/equivalence.webp", h: 2624, lec: "Lecture 4", lessons: ["equiv"], title: "Equivalence relations cheat sheet", cap: "The three tests (reflexive, symmetric, transitive) with pass and fail pictures, a grid check, how an equivalence splits a set into groups, and a worked equivalence vs partial order example." },
  logic: { img: "img/cheat/logic.webp", h: 1620, lec: "Lecture 5", lessons: ["proplogic"], title: "Propositional logic cheat sheet", cap: "The operators, the truth table, => in plain words, useful rewrites, and satisfiable, valid and unsatisfiable." },
  sat: { img: "img/cheat/sat.webp", h: 1720, lec: "Lecture 5", lessons: ["sat"], title: "SAT & DPLL cheat sheet", cap: "Reading CNF, the DPLL loop (unit, pure, split), how to simplify after each value, and a split-and-backtrack example." },
  quant: { img: "img/cheat/quantifiers.webp", h: 1720, lec: "Lecture 5", lessons: ["quant"], title: "Quantifiers cheat sheet", cap: "The for-all and there-exists templates, which connective goes with which, common patterns, order, and negation." },
  seq: { img: "img/cheat/sequences.webp", h: 2985, lec: "Lecture 7", lessons: ["seqs", "seqops", "seqmore"], title: "Sequences cheat sheet", cap: "Reading by position, front, tail, take and drop, adding and joining, inserting and removing, a stack, rev, conc, dom, ran, replacing, filtering and how each operator is built." },
  struct: { img: "img/cheat/structuring.webp", h: 3010, lec: "Lecture 8", lessons: ["structure", "includes", "opcalls", "safes", "sees", "registrar"], title: "Structuring cheat sheet", cap: "Control or read-only links, which operations INCLUDES, PROMOTES and EXTENDS show, what SEES and USES allow, calling included operations, and the Safes and Registrar examples." } };
const CHEAT_ORDER = Object.keys(CHEATS);
/* Which sheet goes with a lesson or drill topic (an explicit q.cheat / L.cheat wins). */
const TOPIC_CHEAT = {}; CHEAT_ORDER.forEach((k) => CHEATS[k].lessons.forEach((id) => { if (!TOPIC_CHEAT[id]) TOPIC_CHEAT[id] = k; })); /* first sheet listed wins */
const cheatKey = (k, topic) => k || TOPIC_CHEAT[topic];
function cheatBtn(k, inline) {
  const c = CHEATS[k]; if (!c) return "";
  if (inline) return `<div class="cheat-row"><button type="button" class="btn sm cheat-btn" data-cheat="${k}" aria-controls="qa-cheat" aria-expanded="false">${tr("Show cheat sheet")}</button></div>`;
  return `<div class="cheat-row"><button type="button" class="btn sm cheat-btn" data-img="${c.img}" data-img-title="${esc(tr(c.title))}" data-img-cap="${esc(tr(c.cap))}" data-img-note="${esc(tr("drawn in code"))}">${tr("Show cheat sheet")}</button></div>`;
}
/* Drill: the cheat sheet opens inline above "Your working", so the question, answers and sketch pad stay usable. Open/closed is remembered. */
let cheatOpen = store.get("cheatOpen", false);
function syncCheat(k) {
  const box = $("qa-cheat"), c = CHEATS[k], btn = document.querySelector("#qa-q [data-cheat]");
  if (!box) return;
  const open = !!c && cheatOpen;
  if (open && box.dataset.k !== k) {
    box.dataset.k = k;
    box.innerHTML = `<div class="cheat-head"><b>${tr(c.title)}</b><button type="button" class="btn sm" data-cheat-close>${tr("Hide")}</button></div><div class="cheat-scroll"><button type="button" class="cheat-img" data-img="${c.img}" data-img-title="${esc(tr(c.title))}" data-img-cap="${esc(tr(c.cap))}" data-img-note="${esc(tr("drawn in code"))}"><img src="${c.img}" alt="${esc(tr(c.cap))}" width="1280" height="${c.h}"></button></div><small>${tr("Scroll inside the sheet, or tap it to zoom.")}</small>`;
  }
  box.hidden = !open;
  if (btn) { btn.setAttribute("aria-expanded", open); btn.textContent = tr(open ? "Hide cheat sheet" : "Show cheat sheet"); }
}
document.addEventListener("click", (e) => {
  const t = e.target.closest && e.target.closest("[data-cheat], [data-cheat-close]"); if (!t) return;
  cheatOpen = t.hasAttribute("data-cheat") ? !cheatOpen : false; store.set("cheatOpen", cheatOpen);
  if (cheatOpen && padOff) { padOff = false; store.set("padOff", false); paintPadOff(); }   /* the sheet opens in the working column */
  const q = DSET[dq.at]; syncCheat(q && cheatKey(q.cheat, q.topic));
  const sc = $("qa-cheat").querySelector(".cheat-scroll"); if (cheatOpen && sc) sc.scrollTop = 0;
  if (cheatOpen && innerWidth < 900) $("qa-cheat").scrollIntoView({ block: "start", behavior: "smooth" });
});
/* A point's table: tbl = [[header cells], [row], ...]; the first row and first column are headers. Cells starting ✓/✗ are coloured. */
/* cls adds a table style; rows gives each body row a tag (k-set, k-fn, k-num) for its colour. */
function ptTable(t, cls, rows) {
  if (!t) return "";
  const cell = (c, tag) => `<${tag}${/^✓/.test(c) ? ' class="ok"' : /^✗/.test(c) ? ' class="no"' : ""}>${md(c)}</${tag}>`;
  return `<div class="ptbl-wrap"><table class="ptbl${cls ? " " + cls : ""}"><thead><tr>${t[0].map((c) => cell(c, "th")).join("")}</tr></thead><tbody>${t.slice(1).map((r, i) => `<tr${rows && rows[i] ? ` class="k-${rows[i]}"` : ""}>${r.map((c, j) => cell(c, j ? "td" : "th")).join("")}</tr>`).join("")}</tbody></table></div>`;
}
function renderSteps() {
  const L = LESSONS[ti], P = points(L);
  pi = Math.max(0, Math.min(pi, P.length - 1));
  const recall = mode === "recall";
  $("recall-note").hidden = !recall;
  $("s-budget").textContent = tr("point {0} of {1}", pi + 1, P.length);
  $("s-steps").innerHTML = P.map((p, i) => {
    const cls = ["step", p.k, p.memo ? "memo" : "", i === pi ? "cur" : i < pi ? "past" : "future", recall && i >= pi ? "hidden" : ""].join(" ");
    const body = p.k === "chk" ? `<div>${mdl(p.q)}</div><div class="ans" hidden>${mdl(p.a)}</div><button class="btn sm reveal" style="margin-top:8px">${tr("Show answer")}</button>` : mdl(p.t);
    return `<article class="${cls}" data-i="${i}" data-say><div class="sh"><span class="chip layer">${tr(LAYER[p.k])}</span>${p.memo ? `<span class="memo-tag" title="${tr("Learn this one by heart: it answers most exam questions on this topic")}">★ ${tr("Memorize")}</span>` : ""}${p.extra ? `<span class="extra" title="${tr("My own explanation or trick. Not printed on the slide, but the linked slide backs the idea.")}">${tr("extra")}</span>` : ""}<span class="srcwrap">${srcBtns(p.src)}</span>${ttsBtn()}</div><div class="body">${body}${p.code ? `<pre class="ict-code">${esc(p.code)}</pre>` : ""}${ptTable(p.tbl, p.tblCls, p.tblRows)}${ptFigure(p.fig, L.title)}</div></article>`;
  }).join("");
  $("s-steps").querySelectorAll(".step").forEach((el) => el.addEventListener("click", (e) => {
    if (e.target.closest(".reveal")) { const a = el.querySelector(".ans"); a.hidden = !a.hidden; e.target.textContent = tr(a.hidden ? "Show answer" : "Hide answer"); return; }
    if (e.target.closest("button, .term")) return;
    pi = +el.dataset.i; if (mode === "recall") pi = Math.min(pi + 1, P.length - 1); renderSteps();
  }));
  const cur = $("s-steps").querySelector(".step.cur");
  if (cur) { const r = cur.getBoundingClientRect(); if (r.bottom > innerHeight - 20 || r.top < 120) cur.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
}
/* Diagram under a hard point: whole picture shown, click to enlarge (opens in the slide viewer). */
function ptFigure(f, title) {
  if (!f) return "";
  return `<figure class="ptimg"><button type="button" style="background:${esc(f.bg || "#FFFFFF")}" data-img="${esc(f.img)}" data-img-title="${esc(title)}" data-img-cap="${esc(f.cap)}" aria-label="${tr("Enlarge diagram: ")}${esc(f.alt)}"><img src="${esc(f.img)}" alt="${esc(f.alt)}" width="1280" height="714" loading="lazy"></button><figcaption>${esc(f.cap)} <span>· ${tr(f.note || "AI diagram, labels checked against the slide")}</span></figcaption></figure>`;
}
function go(i) { ti = (i + LESSONS.length) % LESSONS.length; pi = 0; renderTopic(); scrollTo({ top: 0 }); }
/* Used by the lesson search (search.js): open a lesson at one of its points (index in L.pts, -1 = top). */
window.REHEARSAL_SEARCH = {
  short: SHORT, hint: "relations, override, injective",
  /* ICT Prep questions are searchable too: question text, options, full answer and model B text. */
  extra: () => typeof ICT === "undefined" ? [] : ICT.map((q, i) => {
    const Bd = ICT_BADGES[q.b] || {}, grp = ICT_GROUPS[q.g] || "";
    return {
      label: "ICT Prep · " + (Bd.label || "") + " · Q" + q.n + " · " + tr("Question") + " " + (i + 1),
      title: grp || tr("Question") + " " + (i + 1),
      fields: [{ text: q.q, w: 3 }, { text: (q.o || []).join(" · "), w: 2 }, { text: q.a, w: 2 }, { text: q.code, w: 2 }, { text: grp, w: 4 }],
      open() {
        setMode("ict");
        if (!dList().includes(i)) { dFilter = "all"; dq.filter = "all"; dTopic = ""; dq.topic = ""; dBadge = ""; dq.badge = ""; paintTopicFilter(); }
        dGo(i);
        const c = $("qa-card"); if (c) { c.scrollIntoView({ block: "start" }); c.classList.remove("found"); void c.offsetWidth; c.classList.add("found"); }
      }
    };
  }),
  label: (L) => (DECKS[L.lec] && DECKS[L.lec].name) || L.lec,
  open(id, j) {
    const i = LESSONS.findIndex((x) => x.id === id); if (i < 0) return -1;
    if (mode !== "learn" && mode !== "recall") setMode("learn");
    go(i);
    const L = LESSONS[ti], p = j >= 0 ? L.pts[j] : null;
    if (!p) return -1;
    pi = points(L).indexOf(p); renderSteps();
    return pi;
  }
};
function nextPoint() {
  const P = points(LESSONS[ti]);
  if (mode === "recall") {
    const hidden = $("s-steps").querySelector(".step.cur.hidden");
    if (hidden) { hidden.classList.remove("hidden"); return; }
  }
  if (pi < P.length - 1) { pi++; renderSteps(); } else if (ti < LESSONS.length - 1) go(ti + 1);
}
function prevPoint() { if (pi > 0) { pi--; renderSteps(); } else if (ti > 0) { ti--; pi = 99; renderTopic(); } }
$("next").onclick = nextPoint; $("pprev").onclick = prevPoint;
$("prev").onclick = () => go(ti - 1); $("nslide").onclick = () => go(ti + 1);
document.querySelectorAll(".seg3 button").forEach((b) => b.onclick = () => { level = b.dataset.lv; store.set("level", level); paintLevel(); pi = 0; renderSteps(); });
function paintLevel() { document.querySelectorAll(".seg3 button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lv === level))); }

/* Dock, as in PP Rehearsal: right → left → bottom */
const DOCKS = ["right", "left", "bottom"], EDGE = { right: "M15 4v16", left: "M9 4v16", bottom: "M3 15h18" };
let dock = store.get("dock", "right");
function paintDock() {
  $("nav").dataset.dock = dock; document.body.dataset.dock = dock;
  const nx = DOCKS[(DOCKS.indexOf(dock) + 1) % 3];
  $("dock-edge").setAttribute("d", EDGE[dock]);
  $("dock").querySelector(".lb").textContent = tr("Dock " + nx);
  $("dock").title = tr("Move these controls to the " + nx); $("dock").setAttribute("aria-label", tr("Move these controls to the " + nx));
}
$("dock").onclick = () => { dock = DOCKS[(DOCKS.indexOf(dock) + 1) % 3]; store.set("dock", dock); paintDock(); };

/* ── Timer ── */
let elapsed = store.get("elapsed", 0), running = false, t0 = 0, tick = null;
const fmt = (s) => { s = Math.floor(s); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0"); };
function paintClock() { const now = elapsed + (running ? (Date.now() - t0) / 1000 : 0); $("total").textContent = fmt(now); }
function toggleTimer() {
  if (running) { elapsed += (Date.now() - t0) / 1000; running = false; clearInterval(tick); store.set("elapsed", elapsed); }
  else { t0 = Date.now(); running = true; tick = setInterval(paintClock, 500); }
  paintGo(); paintClock();
}
const paintGo = () => { $("go").textContent = tr(running ? "Pause" : (elapsed ? "Resume" : "Start timer")); };
$("go").onclick = toggleTimer;
$("reset").onclick = () => { running = false; clearInterval(tick); elapsed = 0; store.set("elapsed", 0); paintGo(); paintClock(); };

/* ── Modes ── */
function setMode(m) {
  mode = m; store.set("mode", m); document.body.dataset.mode = (m === "recall" ? "learn" : m === "ict" ? "drill" : m);
  document.querySelectorAll(".modes button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === m)));
  $("v-learn").hidden = !(m === "learn" || m === "recall");
  $("v-cheat").hidden = m !== "cheat"; $("v-drill").hidden = m !== "drill" && m !== "ict"; $("v-mach").hidden = m !== "mach"; $("v-play").hidden = m !== "play"; $("v-words").hidden = m !== "words"; $("v-cw").hidden = m !== "cw"; $("v-code").hidden = m !== "code"; $("v-anim").hidden = m !== "anim"; $("v-prompt").hidden = m !== "prompt"; $("v-viva").hidden = m !== "viva"; $("v-lab").hidden = m !== "lab";
  if (m === "lab") { const f = $("lab-frame"); if (!f.getAttribute("src")) f.setAttribute("src", f.dataset.src); }
  $("strip").hidden = !(m === "learn" || m === "recall");
  if (m === "learn" || m === "recall") { pi = 0; renderSteps(); }
  if (m === "cheat") renderCheats();
  if (m === "drill" || m === "ict") { useSet(m === "ict"); renderDrill(); }
  if (m === "mach") renderMachine();
  if (m === "play") renderPlay();
  if (m === "words") renderWords();
  if (m === "cw") renderCW();
  if (m === "viva" && window.renderViva) window.renderViva();   /* viva.js loads after this file and renders itself on start-up */
  if (m === "anim" && window.renderAnimGuide) window.renderAnimGuide($("anim-body"));
  if (m === "code" && window.renderCode) window.renderCode();
  if (m === "prompt" && window.renderPrompt) window.renderPrompt();   /* prompt.js loads after this file and renders itself on start-up */   /* code.js loads after this file and renders itself on start-up */
}
document.querySelectorAll(".modes button").forEach((b) => b.onclick = () => setMode(b.dataset.mode));


/* ── Cheat sheets tab: a gallery of every sheet, then one sheet full width with Prev / Next / Zoom / Open the lesson. ── */
let cheatAt = store.get("cheatAt", ""), cheatDir = "";
function renderCheats() {
  const g = $("ch-grid"), v = $("ch-view"), c = CHEATS[cheatAt];
  g.hidden = !!c; v.hidden = !c;
  const open = (k, dir) => { cheatAt = k; cheatDir = dir || ""; store.set("cheatAt", k); renderCheats(); scrollTo({ top: 0 }); };
  if (!c) {
    g.innerHTML = CHEAT_ORDER.map((k) => { const s = CHEATS[k];
      return `<button type="button" class="ch-card" data-open="${k}"><span class="ch-thumb"><img src="${s.img}" alt="" loading="lazy"></span><span class="ch-lec">${tr(s.lec)}</span><b>${tr(s.title)}</b><span class="ch-covers">${s.lessons.map((id) => esc((LESSONS.find((l) => l.id === id) || {}).title || id)).join(" · ")}</span></button>`; }).join("");
    g.querySelectorAll("[data-open]").forEach((b) => b.onclick = () => open(b.dataset.open));
    return;
  }
  const i = CHEAT_ORDER.indexOf(cheatAt), prev = CHEAT_ORDER[i - 1], next = CHEAT_ORDER[i + 1];
  const zoom = `data-img="${c.img}" data-img-title="${esc(tr(c.title))}" data-img-cap="${esc(tr(c.cap))}" data-img-note="${esc(tr("drawn in code"))}"`;
  v.innerHTML = `<div class="ch-bar"><button type="button" class="btn" id="ch-back">← ${tr("All cheat sheets")}</button><span class="ch-nav"><button type="button" class="btn sm" id="ch-prev"${prev ? "" : " disabled"}>‹ ${tr("Previous")}</button><button type="button" class="btn sm" id="ch-next"${next ? "" : " disabled"}>${tr("Next")} ›</button><button type="button" class="btn sm" ${zoom}>${tr("Zoom")}</button><button type="button" class="btn sm" id="ch-lesson">${tr("Open the lesson")}</button></span></div>
    <p class="ch-head"><span class="ch-lec">${tr(c.lec)} · ${i + 1} / ${CHEAT_ORDER.length}</span><b>${tr(c.title)}</b><span class="note">${esc(tr(c.cap))}</span></p>
    <button type="button" class="cheat-img ch-big${cheatDir ? " in-" + cheatDir : ""}" ${zoom}><img src="${c.img}" alt="${esc(tr(c.cap))}" width="1280" height="${c.h}"></button>` +
    /* floating arrows beside the sheet, so you can flip sheets while reading without scrolling back up */
    (prev ? `<button type="button" class="ch-side prev" id="ch-sprev" aria-label="${esc(tr("Previous") + ": " + tr(CHEATS[prev].title))}" title="${esc(tr(CHEATS[prev].title))}"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>` : "") +
    (next ? `<button type="button" class="ch-side next" id="ch-snext" aria-label="${esc(tr("Next") + ": " + tr(CHEATS[next].title))}" title="${esc(tr(CHEATS[next].title))}"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>` : "");
  cheatDir = "";
  $("ch-back").onclick = () => open("");
  if (prev) $("ch-prev").onclick = $("ch-sprev").onclick = () => open(prev, "prev");
  if (next) $("ch-next").onclick = $("ch-snext").onclick = () => open(next, "next");
  $("ch-lesson").onclick = () => { const k = LESSONS.findIndex((l) => l.id === c.lessons[0]); setMode("learn"); go(k); };
}
/* ── Practice drill ── */
/* qkey uses the English question so marks survive a language switch. */
/* Line breaks are layout only, so they're collapsed: marks and pads saved before the layout change still match. */
const qkey = (q) => q.g ? "ICT|" + q.b + q.n + "|" + q.q.replace(/\s+/g, " ").trim().slice(0, 40) : q.src + "|" + I18N.en("DRILL." + DRILL.indexOf(q) + ".q", q.q).replace(/\s+/g, " ").trim().slice(0, 40);
const marks = store.get("marks", {});
/* Question 10's old key had a double space that the collapsed key no longer has: carry its mark and pad over. */
(() => { const o = "Q2-01|True or false: (a) min(M) < max(N)  (b) ", n = "Q2-01|True or false: (a) min(M) < max(N) (b) ⋂";
  if (o in marks && !(n in marks)) { marks[n] = marks[o]; delete marks[o]; store.set("marks", marks); }
  const p = store.get("pad:" + o, null); if (p && !store.get("pad:" + n, null)) { store.set("pad:" + n, p); try { localStorage.removeItem("fmr:pad:" + o); } catch (e) {} } })();
/* Multiple choice. Four options per question come from DMCQ (data-drill-mcq.js); the first is right.
   Everything is saved on this device after each answer and move (key "drillMcq"):
     perm: on-screen option order per question   ans: option picked per question (0 = right)
     at:   the question showing (index into DSET), or -1 for the results page   topic, filter: the view.
   The number bar shows the questions in the current view by their number (1–50), coloured by result. */
/* A long B operation body (IF / PRE / SELECT … THEN … END) is laid out one clause per line, indented like the
   slides, instead of wrapping mid-statement. Short code stays inline. */
function bBlock(c) {
  if (c.length < 60 || !/\b(IF|PRE|SELECT)\b[\s\S]*\bTHEN\b/.test(c)) return null;
  const lines = [], ind = (d) => "  ".repeat(Math.max(0, d));
  let cur = "", d = 0;
  const push = () => { if (cur.trim()) lines.push(ind(d) + cur.trim()); cur = ""; };
  for (const t of c.split(/\b(IF|PRE|SELECT|THEN|ELSIF|ELSE|END)\b/)) {
    if (t === "IF" || t === "PRE" || t === "SELECT") { push(); cur = t + " "; }
    else if (t === "THEN") { cur += "THEN"; push(); d++; }
    else if (t === "ELSIF") { push(); d--; cur = "ELSIF "; }
    else if (t === "ELSE") { push(); d--; cur = "ELSE"; push(); d++; }
    else if (t === "END") { push(); d--; cur = "END"; push(); }
    else cur += t.trim() ? (cur && !cur.endsWith(" ") ? " " : "") + t.trim() + " " : "";
  }
  push();
  return d === 0 ? lines.join("\n") : null;
}
const fmtOpt = (s) => esc(s).replace(/«([^»]*)»/g, (m, c) => { const b = bBlock(c); return b ? `<code class="bblk">${b}</code>` : "<code>" + c + "</code>"; });
/* An option that answers several parts gets each part labelled with its expression (DRILL_LABELS in data-drill-mcq.js). */
function optHTML(qi, o) {
  const L = DLAB[qi];
  const parts = L ? o.split(L.sep || " · ") : [];
  if (!L || parts.length !== L.parts.length) return fmtOpt(o);
  return parts.map((p, k) => `<span class="olab"><span class="olk">${esc(L.parts[k])}</span> ${/^(T|F|True|False)$/.test(p.trim()) ? "→" : "="} ${fmtOpt(p.trim())}</span>`).join("");
}
const permFor = () => { const a = [0, 1, 2, 3]; for (let i = 3; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* Two question sets share this engine: the practice drill (DRILL) and ICT Prep (ICT, data-ict.js, saved under "ictMcq").
   DSET / DMCQ / DLAB point at the set showing; ICT items carry their own options (o) and part labels (lab). */
const HAS_ICT = typeof ICT !== "undefined";
let DSET = DRILL, DMCQ = DRILL_MCQ, DLAB = typeof DRILL_LABELS !== "undefined" ? DRILL_LABELS : {}, dKey = "drillMcq";
const isIct = () => DSET !== DRILL;
function loadDq() {
  let o = store.get(dKey, null);
  if (!o || typeof o !== "object" || !o.ans || !o.perm) o = { perm: {}, ans: {}, at: 0, topic: "", filter: "all" };
  if (!(Number.isInteger(o.at) && o.at >= -1 && o.at < DSET.length)) o.at = 0;
  return o;
}
let dq = loadDq();
const saveDq = () => store.set(dKey, dq);
let dFilter = dq.filter === "again" ? "again" : "all", dTopic = dq.topic || "", dBadge = dq.badge || "";
function useSet(ict) {
  ict = ict && HAS_ICT;
  if (ict === isIct()) return;
  if (ict) { DSET = ICT; DMCQ = ICT.map((q) => q.o); DLAB = ICT.map((q) => q.lab ? { parts: q.lab } : null); dKey = "ictMcq"; }
  else { DSET = DRILL; DMCQ = DRILL_MCQ; DLAB = typeof DRILL_LABELS !== "undefined" ? DRILL_LABELS : {}; dKey = "drillMcq"; }
  dq = loadDq(); dFilter = dq.filter === "again" ? "again" : "all"; dTopic = dq.topic || ""; dBadge = dq.badge || ""; paintTopicFilter();
}
function paintTopicFilter() {
  const fb = $("f-badge");
  if (isIct()) {
    $("f-topic").innerHTML = `<option value="">${tr("Every question type")}</option>` + Object.keys(ICT_GROUPS).filter((g) => ICT.some((q) => q.g === g)).map((g) => `<option value="${g}"${g === dTopic ? " selected" : ""}>${esc(ICT_GROUPS[g])}</option>`).join("");
    if (fb) { fb.hidden = false; fb.innerHTML = `<option value="">${tr("Every badge")}</option>` + Object.keys(ICT_BADGES).filter((b) => ICT.some((q) => q.b === b)).map((b) => `<option value="${b}"${b === dBadge ? " selected" : ""}>${esc(ICT_BADGES[b].label)} (${ICT.filter((q) => q.b === b).length})</option>`).join(""); }
    return;
  }
  if (fb) fb.hidden = true;
  $("f-topic").innerHTML = `<option value="">${tr("Every topic")}</option>` + LESSONS.filter((L) => DSET.some((q) => q.topic === L.id)).map((L) => `<option value="${L.id}"${L.id === dTopic ? " selected" : ""}>${L.lec} · ${esc(L.title)}</option>`).join(""); }
paintTopicFilter();
/* The questions in view, as DSET indexes. "Got wrong" shows the answered-wrong ones. */
function dList() { return DSET.map((q, i) => i).filter((i) => (!dTopic || (isIct() ? DSET[i].g : DSET[i].topic) === dTopic) && (!dBadge || DSET[i].b === dBadge) && (dFilter === "all" || (dq.ans[i] != null && dq.ans[i] !== 0))); }
const dRight = () => DSET.filter((q, i) => dq.ans[i] === 0).length;
const dDone = () => DSET.filter((q, i) => dq.ans[i] != null).length;
function dGo(at) { dq.at = at; saveDq(); renderDrill(); }
/* A drill question: definitions and expressions (indented lines, or lines like "A = {…}", "x : T", "!(x)…") go in a
   code block with even spacing; the wording around them stays as normal text. */
/* Wording with part labels on one line ("Evaluate: (a) X (b) Y …") becomes a lead line plus one row per part:
   the label as a small tag, then the part. A part that is an expression (no plain English) is shown in the code font. */
const PART_RE = /(^|\s)(\((?:[a-h]|i{1,3}|iv|v)\))\s/g;
/* "1. X 2. Y" and "a) X b) Y" too, but only when the labels count up from 1 or a, so a sentence ending "… of 3." stays prose. */
const PART_RE2 = /(^|\s)([1-9]\.|[a-h]\))\s/g;
function splitParts(line) {
  const bits = line.split(PART_RE);
  if (bits.length >= 4) return bits;
  const b2 = line.split(PART_RE2), labs = [];
  for (let i = 2; i < b2.length; i += 3) labs.push(b2[i]);
  const ok = labs.length >= 2 && labs.every((l, k) => l === (k + 1) + "." || l === String.fromCharCode(97 + k) + ")");
  return ok ? b2 : bits;
}
const MATH_WORDS = new Set(["card", "dom", "ran", "pow", "iseq", "seq", "first", "last", "front", "tail", "rev", "conc", "size", "max", "min", "union", "inter", "prj1", "prj2", "skip", "begin", "end", "pre", "then", "else", "var", "not", "and", "bool", "true", "false"]);
const isExpr = (t) => /[\\/{}|<>\[\]=:+*^-]|\w\(/.test(t) && (t.match(/\b[a-z]{3,}\b/g) || []).filter((w) => !MATH_WORDS.has(w)).length < 2;
function proseParts(text, sb) {
  const out = [];
  for (const line of text.split("\n")) {
    const bits = splitParts(line);   /* [lead, space, label, text, space, label, text, …] */
    const gapCls = !out.length && sb ? " sb" : "";
    if (bits.length < 4) {
      const last = out[out.length - 1];
      if (last && last.startsWith('<span class="qtext') && !last.includes("q-lead")) out[out.length - 1] = last.replace(/<\/span>$/, "\n" + mdl(line, true) + "</span>");
      else out.push(`<span class="qtext${gapCls}">${mdl(line, true)}</span>`);
      continue;
    }
    const lead = bits[0].trim();
    if (lead) out.push(`<span class="qtext q-lead${gapCls}">${mdl(lead, true)}</span>`);
    let rows = "";
    for (let i = 2; i < bits.length; i += 3) {
      const t = (bits[i + 1] || "").trim(), plain = t.replace(/[«»]/g, "");
      rows += `<span class="qpart"><span class="qlab">${esc(bits[i])}</span> <span class="qpx">${isExpr(plain) ? `<code>${esc(plain)}</code>` : mdl(t, true)}</span></span>`;
    }
    out.push(`<span class="qparts">${rows}</span>`);
  }
  return out;
}
function drillQ(s) {
  /* "x : T" needs a space before the colon, so a label like "LibraryManagement: write …" stays text. */
  const isCode = (l) => /^\s+\S/.test(l) || /^\s*([!#]\(|[A-Za-z_]\w*(\s*=|\s+:)\s)/.test(l);
  let open = 0;   // brackets still open from earlier lines: inside a set that spans lines, keep its commas
  const tidy = (l) => {
    let t = l.replace(/[«»]/g, "").trim();
    for (const ch of t) { if ("([{".includes(ch)) open++; else if (")]}".includes(ch)) open--; }
    if (open <= 0) { open = 0; t = t.replace(/(,| and|\.)$/, ""); }
    let out = "", depth = 0;
    for (let i = 0; i < t.length; i++) {
      const ch = t[i]; if (ch === "(") depth++; if (ch === ")") depth--;
      out += ch; if (ch === "," && depth === 0 && t[i + 1] && t[i + 1] !== " ") out += " ";
    }
    return out;
  };
  const parts = []; let code = [], prose = [], gap = false;
  const flush = () => {
    if (prose.length) { proseParts(prose.join("\n"), gap && parts.length).forEach((p) => parts.push(p)); prose = []; gap = false; }
    if (code.length) {
      /* Keep each line's indent relative to the block's least-indented line, so clause bodies sit under their headers. */
      const lead = (l) => l.match(/^ */)[0].length, min = Math.min(...code.map(lead));
      parts.push(`<span class="qcode">${code.map((l) => " ".repeat(lead(l) - min) + esc(tidy(l))).join("\n")}</span>`); code = []; gap = false;
    }
  };
  for (const l of s.split("\n")) {
    if (!l.trim()) { flush(); gap = true; continue; }
    if (isCode(l)) { if (prose.length) flush(); code.push(l); }
    else { if (code.length) flush(); prose.push(l); }
  }
  flush();
  /* The last line of wording after the definitions is the actual ask ("Evaluate: …"): bold it, as CP Rehearsal does. */
  const k = parts.length - 1;
  if (k > 0 && parts[k].startsWith(`<span class="qtext`)) parts[k] = parts[k].replace(/^<span class="qtext( sb)?"/, `<span class="qtext q-ask"`);
  return parts.join("");
}

function renderDrill() {
  const list = dList(), right = dRight(); paintPadOff();
  $("meter").style.width = (100 * right / DSET.length) + "%";
  $("qa-count").textContent = tr("Score {0} / {1} · {2} answered", right, DSET.length, dDone());
  ["f-all", "f-again"].forEach((id) => $(id).setAttribute("aria-pressed", String((id === "f-all") === (dFilter === "all"))));
  const pos = list.indexOf(dq.at);
  if (dq.at !== -1 && pos < 0 && list.length) dq.at = list[0];
  $("qa-bar").innerHTML = list.map((i) => { const a = dq.ans[i]; return `<button class="rc-qn${a == null ? "" : a === 0 ? " rc-qok" : " rc-qno"}" data-q="${i}" aria-current="${i === dq.at ? "step" : "false"}" title="${tr("Question")} ${i + 1}">${i + 1}</button>`; }).join("")
    + `<button class="rc-qn rc-qres" data-q="-1" aria-current="${dq.at === -1 ? "step" : "false"}">${tr("Results")}</button>`;
  $("qa-bar").querySelectorAll("[data-q]").forEach((b) => b.onclick = () => dGo(+b.dataset.q));
  const qOnly = ["qa-q", "qa-tip", "qa-opts", "qa-fb", "qa-pad", "qa-lesson"];
  if (!list.length || dq.at === -1) {
    qOnly.forEach((id) => $(id).hidden = true); $("qa-a").hidden = true; $("qa-from").innerHTML = ""; $("qa-prev").hidden = true; $("qa-next").hidden = true;
    const r = $("qa-results"); r.hidden = false; padLoad(null); $("qa-card").classList.add("qa-done");
    if (!list.length) { r.innerHTML = `<p class="lead">${tr(dFilter === "again" ? "No wrong answers here. Pick “All questions” to keep going." : "No questions in this topic.")}</p>`; return; }
    const wrong = list.filter((i) => dq.ans[i] != null && dq.ans[i] !== 0), left = list.filter((i) => dq.ans[i] == null).length;
    r.innerHTML = `<p class="rc-score">${tr("Score")}: ${list.filter((i) => dq.ans[i] === 0).length} / ${list.length}</p>
      ${left ? `<p class="lead">${tr("{0} not answered yet. Tap a grey number above to go back to it.", left)}</p>` : ""}
      ${wrong.length ? `<p class="lead">${tr("The ones to look at again:")}</p><ul class="rc-miss">${wrong.map((i) => `<li><button class="btn sm" data-go="${i}">${i + 1}</button> ${fmtOpt(((s) => s.length > 140 ? s.slice(0, 137) + "…" : s)(DSET[i].q.replace(/\s+/g, " ").trim()))}</li>`).join("")}</ul>` : (left ? "" : `<p class="lead">${tr("Every question right.")}</p>`)}
      <div class="row">${wrong.length ? `<button class="btn" id="qa-retry">${tr("Try the wrong ones again")}</button>` : ""}<button class="btn push" id="qa-restart">${tr("Start again")}</button></div>`;
    r.querySelectorAll("[data-go]").forEach((b) => b.onclick = () => dGo(+b.dataset.go));
    if ($("qa-retry")) $("qa-retry").onclick = () => { wrong.forEach((i) => { delete dq.ans[i]; dq.perm[i] = permFor(); }); dFilter = "all"; dq.filter = "all"; dGo(wrong[0]); };
    $("qa-restart").onclick = () => { if (dDone() && !confirm(tr("Start again? All your drill answers will be cleared."))) return; dq.ans = {}; dq.perm = {}; dFilter = "all"; dq.filter = "all"; dGo(list[0]); };
    return;
  }
  $("qa-results").hidden = true; $("qa-card").classList.remove("qa-done"); qOnly.forEach((id) => $(id).hidden = false);
  const qi = dq.at, q = DSET[qi], L = LESSONS.find((x) => x.id === q.topic), opts = DMCQ[qi];
  if (!Array.isArray(dq.perm[qi]) || dq.perm[qi].length !== 4) { dq.perm[qi] = permFor(); saveDq(); }
  const Bd = isIct() && ICT_BADGES[q.b];
  $("qa-from").innerHTML = Bd ? `<span>${tr("Question")} ${qi + 1} · ${pos + 1} / ${list.length} · Q${q.n} · ${q.marks} ${tr("marks")}${L ? " · " + esc(L.title) : ""}</span><span class="ict-badge ${Bd.cls}" title="${esc(Bd.title || "")}">${esc(Bd.label)}</span><span class="ict-grp">${esc(ICT_GROUPS[q.g] || "")}</span>` : `<span>${tr("Question")} ${qi + 1} · ${pos + 1} / ${list.length} · ${esc(L ? L.title : "")}</span>${srcBtn(q.src, tr("Question: ") + refLabel(q.src))}${q.see ? srcBtn(q.see, tr("Theory: ") + refLabel(q.see)) : ""}`;
  $("qa-q").innerHTML = drillQ(q.q) + " " + ttsBtn("Read the question aloud") + cheatBtn(cheatKey(q.cheat, q.topic), true); syncCheat(cheatKey(q.cheat, q.topic));
  $("qa-a").innerHTML = ttsBtn("Read the answer aloud") + `<b>${tr("Full answer")}</b>` + mdl(q.a) + (q.code ? `<pre class="ict-code">${esc(q.code)}</pre>` : "") + (q.tbl ? ptTable(q.tbl.map((r, i) => i ? r : r.map((c) => tr(c)))) : "") + ptFigure(q.fig, tr("Question")) + (q.own ? `<div><span class="own">${tr('Answer worked out here, not printed on the sheet. Check it against the "Theory" slide.')}</span></div>` : "");
  $("qa-opts").innerHTML = dq.perm[qi].map((j) => `<button class="btn rc-opt" data-j="${j}">${optHTML(qi, opts[j])}</button>`).join("");
  $("qa-fb").innerHTML = ""; $("qa-a").hidden = true; $("qa-lesson").hidden = !L;
  const show = (j) => {
    $("qa-opts").querySelectorAll("button").forEach((x) => { const xj = +x.dataset.j; if (xj === 0) x.classList.add("rc-right"); else if (xj === j) x.classList.add("rc-wrong"); x.disabled = xj !== j && xj !== 0; });
    $("qa-fb").innerHTML = j === 0 ? `<span class="rc-good">${tr("Right.")}</span>` : `<span class="rc-bad">${tr("Not quite. The right answer is highlighted in green; the full answer below explains it.")}</span>`;
    $("qa-a").hidden = false; $("qa-tip").hidden = true;
    $("qa-next").innerHTML = pos === list.length - 1 ? tr("Results") + " ›" : tr("Next") + " ›";
  };
  $("qa-opts").querySelectorAll("button").forEach((b) => b.onclick = () => {
    if (dq.ans[qi] != null) return;
    dq.ans[qi] = +b.dataset.j; saveDq(); show(dq.ans[qi]);
    const nb = $("qa-bar").querySelector(`[data-q="${qi}"]`); if (nb) nb.classList.add(dq.ans[qi] === 0 ? "rc-qok" : "rc-qno");
    $("meter").style.width = (100 * dRight() / DSET.length) + "%"; $("qa-count").textContent = tr("Score {0} / {1} · {2} answered", dRight(), DSET.length, dDone());
  });
  $("qa-prev").hidden = false; $("qa-next").hidden = false;
  $("qa-prev").disabled = pos <= 0;
  $("qa-next").innerHTML = (pos === list.length - 1 ? tr("Results") : dq.ans[qi] == null ? tr("Skip") : tr("Next")) + " ›";
  if (dq.ans[qi] != null) show(dq.ans[qi]); else $("qa-tip").hidden = false;
  padLoad(q);
}
$("qa-next").onclick = () => { const list = dList(), p = list.indexOf(dq.at); dGo(p >= 0 && p < list.length - 1 ? list[p + 1] : -1); };
$("qa-prev").onclick = () => { const list = dList(), p = list.indexOf(dq.at); if (p > 0) dGo(list[p - 1]); };

/* Working pad: each question keeps its own typed notes and sketch on this device ("fmr:pad:<question key>").
   The sketch is stored as strokes in a fixed 1000 × 625 space, so it redraws at any width and in the
   current theme's ink colour. */
const PAD_W = 1000, PAD_H = 625;
/* One pad per set of ids: "pad" (under each drill question) and "lp" (one per lesson topic). */
function makePad(id) {
  const el = (k) => $(id + "-" + k);
  const P = { key: null, strokes: [], hist: [], redo: [], tool: "pen", cur: null, timer: 0 };
  const cv = el("canvas"), cx = cv.getContext("2d"), txt = el("text");
  function write() {
    clearTimeout(P.timer); P.timer = 0; if (!P.key) return;
    const t = txt.value;
    if (!t && !P.strokes.length) { try { localStorage.removeItem("fmr:" + P.key); } catch (e) {} }
    else store.set(P.key, { t, s: P.strokes });
    status();
  }
  function save() { clearTimeout(P.timer); P.timer = setTimeout(write, 300); }
  function status() { el("saved").textContent = (txt.value || P.strokes.length) ? tr("Saved on this device") : ""; }
  function load(key) {
    if (P.timer) write(); // finish saving the one we are leaving
    P.key = key;
    const d = key ? store.get(key, {}) : {};
    txt.value = d.t || ""; P.strokes = Array.isArray(d.s) ? d.s : []; P.hist = []; P.redo = []; P.cur = null;
    size(); status(); undoState();
    return !!(d.t || P.strokes.length);
  }
  function size() {
    const w = cv.clientWidth; if (!w) return;
    const r = window.devicePixelRatio || 1, W = Math.round(w * r), H = Math.round(w * PAD_H / PAD_W * r);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    draw();
  }
  function draw() {
    const s = cv.width / PAD_W;
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height); cx.setTransform(s, 0, 0, s, 0, 0);
    cx.lineCap = cx.lineJoin = "round"; cx.strokeStyle = getComputedStyle(cv).color;
    for (const st of P.cur ? P.strokes.concat([P.cur]) : P.strokes) {
      const p = st.p; if (!p || p.length < 2) continue;
      cx.globalCompositeOperation = st.e ? "destination-out" : "source-over"; cx.lineWidth = st.e ? 34 : 5;
      cx.beginPath(); cx.moveTo(p[0], p[1]);
      if (p.length === 2) cx.lineTo(p[0] + 0.1, p[1]); // a tap draws a dot
      for (let i = 2; i < p.length; i += 2) cx.lineTo(p[i], p[i + 1]);
      cx.stroke();
    }
    cx.globalCompositeOperation = "source-over";
  }
  const pt = (e) => { const b = cv.getBoundingClientRect(); return [Math.round((e.clientX - b.left) / b.width * PAD_W), Math.round((e.clientY - b.top) / b.height * PAD_H)]; };
  cv.addEventListener("pointerdown", (e) => {
    if (e.button > 0 && e.button !== 5) return;
    cv.setPointerCapture(e.pointerId);
    P.cur = { p: pt(e) }; if (P.tool === "eraser" || e.button === 5) P.cur.e = 1; // 5 = a stylus's eraser end
    draw(); e.preventDefault();
  });
  cv.addEventListener("pointermove", (e) => {
    if (!P.cur) return;
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    for (const ev of (evs.length ? evs : [e])) P.cur.p.push(...pt(ev));
    draw();
  });
  const end = () => {
    if (!P.cur) return;
    P.hist.push(P.strokes.slice()); P.strokes = P.strokes.concat([P.cur]); P.cur = null; P.redo = [];
    draw(); save(); undoState();
  };
  cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
  function tool(t) { P.tool = t; el("pen").setAttribute("aria-pressed", String(t === "pen")); el("eraser").setAttribute("aria-pressed", String(t === "eraser")); }
  function undoState() { el("undo").disabled = !P.hist.length; if (el("redo")) el("redo").disabled = !P.redo.length; el("clear").disabled = !P.strokes.length; }
  el("pen").onclick = () => tool("pen"); el("eraser").onclick = () => tool("eraser");
  el("undo").onclick = () => { if (!P.hist.length) return; P.redo.push(P.strokes); P.strokes = P.hist.pop(); draw(); save(); undoState(); };
  if (el("redo")) el("redo").onclick = () => { if (!P.redo.length) return; P.hist.push(P.strokes); P.strokes = P.redo.pop(); draw(); save(); undoState(); };
  el("clear").onclick = () => { if (!P.strokes.length) return; P.hist.push(P.strokes); P.strokes = []; P.redo = []; draw(); save(); undoState(); }; // Undo brings it back
  txt.addEventListener("input", save);
  addEventListener("pagehide", () => { if (P.timer) write(); });
  /* Phones may close an installed app without a pagehide, so also save the moment it goes to the background. */
  document.addEventListener("visibilitychange", () => { if (document.hidden && P.timer) write(); });
  if (window.ResizeObserver) new ResizeObserver(() => size()).observe(cv); else addEventListener("resize", size);
  return { load, draw };
}
const qaPad = makePad("pad"), lessonPad = makePad("lp");
function padLoad(q) { qaPad.load(q ? "pad:" + qkey(q) : null); }
function padDraw() { qaPad.draw(); lessonPad.draw(); }
/* Hide / show Your working and Sketch, so a long question or answer can use the full width. Remembered on this device. */
let padOff = store.get("padOff", false);
function paintPadOff() {
  $("qa-card").classList.toggle("pad-off", padOff);
  const b = $("pad-toggle"); b.setAttribute("aria-expanded", String(!padOff));
  b.textContent = tr(padOff ? "‹ Show working" : "Hide working ›");
  b.title = tr(padOff ? "Show Your working and Sketch" : "Hide Your working and Sketch so the question uses the full width");
}
$("pad-toggle").onclick = () => { padOff = !padOff; store.set("padOff", padOff); paintPadOff(); };
paintPadOff();
$("qa-lesson").onclick = () => { const q = DSET[dq.at]; if (!q) return; const i = LESSONS.findIndex((x) => x.id === q.topic); setMode("learn"); go(i); };
/* Reset all: every drill answer, working and sketch on this device. */
$("f-reset").onclick = () => {
  const ict = isIct();
  if (!confirm(ict ? tr("Reset ICT Prep? Every answer, typed working and sketch for all {0} ICT questions will be cleared from this device.", DSET.length) : tr("Reset the practice drill? Every answer, typed working, sketch and pen drawing for all 50 questions will be cleared from this device."))) return;
  qaPad.load(null);
  try { Object.keys(localStorage).filter((k) => ict ? k.startsWith("fmr:pad:ICT|") : (k.startsWith("fmr:pad:") && !k.startsWith("fmr:pad:ICT|")) || k.startsWith("fmr:ink:drill:")).forEach((k) => localStorage.removeItem(k)); } catch (e) {}
  dq = { perm: {}, ans: {}, at: 0, topic: "", filter: "all" }; dFilter = "all"; dTopic = ""; dBadge = ""; saveDq(); paintTopicFilter(); dGo(0);
};
$("f-all").onclick = () => { dFilter = "all"; dq.filter = "all"; saveDq(); renderDrill(); };
$("f-again").onclick = () => { dFilter = "again"; dq.filter = "again"; const l = dList(); dq.at = l.length ? l[0] : -1; saveDq(); renderDrill(); };
if ($("f-badge")) $("f-badge").onchange = (e) => { dBadge = e.target.value; dq.badge = dBadge; const l = dList(); dq.at = l.length ? l[0] : -1; saveDq(); renderDrill(); };
$("f-topic").onchange = (e) => { dTopic = e.target.value; dq.topic = dTopic; const l = dList(); dq.at = l.length ? l[0] : -1; saveDq(); renderDrill(); };

/* ── Machines ── */
let mIdx = store.get("machine", 0);
function renderMachine() {
  $("m-list").innerHTML = MACHINES.map((m, i) => `<button class="btn" aria-pressed="${i === mIdx}" data-i="${i}">${esc(m.name)}</button>`).join("");
  $("m-list").querySelectorAll("button").forEach((b) => b.onclick = () => { mIdx = +b.dataset.i; store.set("machine", mIdx); renderMachine(); });
  const m = MACHINES[mIdx];
  $("m-body").innerHTML = `<div class="mhead"><div><div class="eyebrow">${esc(m.file)}</div><h1 style="margin:2px 0">${esc(m.name)}</h1><p data-say>${md(m.intro)} ${ttsBtn()}</p></div>${m.img ? `<img src="img/${m.img}.webp" alt="" loading="lazy">` : ""}</div>
  <div class="chunks">${m.chunks.map((c) => `<div class="chunk${c.bug ? " bug" : ""}"><pre>${esc(c.c)}</pre><div class="cn" data-say>${ttsBtn("Read this explanation aloud")}${c.bug ? `<span class="bugtag">${tr("Bug in your file")}</span>` : ""}${c.own ? `<span class="extra" style="align-self:flex-start">${tr("suggested answer, not in the file")}</span>` : ""}<div>${mdl(c.n)}</div><div class="srcrow">${srcBtns(c.src)}</div></div></div>`).join("")}</div>`;
}

/* ── Playground ── */
const PLAY = [
  { name: "Sets", fn: pgSets }, { name: "Relation & function lab", fn: pgRel }, { name: "Override & compose", fn: pgOverride },
  { name: "Equivalence / order checker", fn: pgProps }, { name: "Truth tables", fn: pgTruth }, { name: "Quantifiers", fn: pgQuant }, { name: "Sequences", fn: pgSeq }
];
const PLAY_FOR = { sets: 0, fav: 1, features: 1, func: 1, override: 2, props: 3, truth: 4, quant: 5, seq: 6 };
let pgTab = store.get("pgTab", 0), pgPreset = null;
function renderPlay() {
  $("p-tabs").innerHTML = PLAY.map((p, i) => `<button class="btn" aria-pressed="${i === pgTab}" data-i="${i}">${tr(p.name)}</button>`).join("");
  $("p-tabs").querySelectorAll("button").forEach((b) => b.onclick = () => { pgTab = +b.dataset.i; pgPreset = null; store.set("pgTab", pgTab); renderPlay(); });
  $("p-body").innerHTML = ""; PLAY[pgTab].fn($("p-body"), pgPreset); pgPreset = null;
}
const parseList = (s) => { const out = []; s.replace(/[{}\[\]]/g, "").split(",").map((x) => x.trim()).filter(Boolean).forEach((x) => { if (!out.includes(x)) out.push(x); }); return out; };
const sortVals = (a) => a.every((x) => /^-?\d+$/.test(x)) ? [...a].sort((p, q) => p - q) : a;
const setStr = (a) => "{" + sortVals(a).join(", ") + "}";
const pairStr = (P) => "{" + P.map(([a, b]) => a + "|->" + b).join(", ") + "}";
const parsePairs = (s) => s.replace(/[{}]/g, "").split(",").map((x) => x.trim()).filter(Boolean).map((x) => x.split(/\|->|↦|->/).map((y) => y.trim())).filter((p) => p.length === 2 && p[0] && p[1]);
const presetBar = (items) => `<div class="presets"><span>${tr("Examples:")}</span>${items.map((p, i) => `<button class="btn sm" data-p="${i}">${esc(p.label)}</button>${p.src ? srcBtn(p.src) : ""}`).join("")}</div>`;
const dl = (rows) => `<dl class="out">${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${v}</dd>`).join("")}</dl>`;
/* Verdict titles and reasons go through tr(); only the fixed English parts are looked up, numbers and names are filled in after. */
const vd = (ok, title, why) => `<div class="vd ${ok ? "yes" : "no"}"><b><span class="${ok ? "yes" : "no"}-dot"></span>${esc(tr(title))}: ${tr(ok ? "yes" : "no")}</b>${why ? `<small>${why}</small>` : ""}</div>`;

function pgSets(el) {
  const P = [{ label: "L1 slide 24", A: "1,2,3,4,5", B: "1,4,9", src: "L1-24" }, { label: "L1 slide 29", A: "1,2,3,4,5,6,7,8", B: "1,4,7,9,10", src: "L1-29" }, { label: "ICT 1", A: "2,4,6,8,10", B: "3,4,5,6", src: "Q1-01" }];
  el.innerHTML = `<div class="pg"><h2>${tr("Set calculator")}</h2><p class="lead">${tr("Type two sets as comma lists (numbers or names). Every operator from Lecture 1 updates as you type.")}</p>${presetBar(P)}
  <div class="inrow"><label>A<input type="text" id="ps-a" value="${P[0].A}"></label><label>B<input type="text" id="ps-b" value="${P[0].B}"></label></div><div id="ps-out"></div></div>`;
  const run = () => {
    const A = parseList($("ps-a").value), B = parseList($("ps-b").value);
    const U = [...A, ...B.filter((x) => !A.includes(x))], I = A.filter((x) => B.includes(x)), AmB = A.filter((x) => !B.includes(x)), BmA = B.filter((x) => !A.includes(x));
    const sub = (X, Y) => X.every((x) => Y.includes(x));
    let pow = tr("only shown when A has 5 or fewer elements");
    if (A.length <= 5) { const S = sortVals(A), all = []; for (let m = 0; m < 1 << S.length; m++) all.push("{" + S.filter((_, i) => m >> i & 1).join(",") + "}"); all.sort((p, q) => p.length - q.length); pow = "{" + all.join(", ") + "}  " + tr("({0} subsets = 2^{1})", all.length, S.length); }
    const prod = A.length * B.length <= 30 ? "{" + sortVals(A).flatMap((a) => sortVals(B).map((b) => "(" + a + "," + b + ")")).join(", ") + "}" : tr("(too many to list)");
    $("ps-out").innerHTML = dl([["A \\/ B", setStr(U)], ["A /\\ B", setStr(I)], ["A - B", setStr(AmB)], ["B - A", setStr(BmA)], ["card(A), card(B)", A.length + ", " + B.length],
      ["A <: B", String(sub(A, B))], ["B <: A", String(sub(B, A))], ["A <<: B", String(sub(A, B) && A.length < B.length)], ["B <<: A", String(sub(B, A) && B.length < A.length)],
      ["POW(A)", esc(pow)], ["A * B", esc(prod) + "  card = " + A.length * B.length]]);
  };
  el.querySelectorAll("[data-p]").forEach((b) => b.onclick = () => { const p = P[+b.dataset.p]; $("ps-a").value = p.A; $("ps-b").value = p.B; run(); });
  $("ps-a").oninput = run; $("ps-b").oninput = run; run();
}

function pgRel(el, preset) {
  const P = [
    { key: "fav", label: "Favourites (L3)", L: "Alice,Bob,Carl,Diane", R: "Black,White,Red,Green,Blue", pairs: "Alice|->Black, Alice|->Green, Bob|->Green, Diane|->Blue", src: "L3-05" },
    { key: "features", label: "features (L3)", L: "Lion,Crocodile,Bat,Moth", R: "Teeth,Scales,Wings", pairs: "Lion|->Teeth, Crocodile|->Teeth, Crocodile|->Scales, Bat|->Teeth, Bat|->Wings, Moth|->Wings", src: "L3-11" },
    { key: "func", label: "f;g composite (L4)", L: "1,2,3,4", R: "5,6,7,8", pairs: "1|->6, 2|->8, 3|->5, 4|->7", src: "L4-11" },
    { key: "f", label: "f from override (L4)", L: "1,2,3,4", R: "a,b,c,d,e", pairs: "1|->a, 3|->d, 4|->e", src: "L4-13" },
    { key: "rel", label: "your Relations.mch", L: "Alex,Bob,Charles,David,Ethan,France", R: "Andrea,Susan,Lauren,Taylor,Janeeta,Shelshia", pairs: "Alex|->Susan, Alex|->Janeeta, Bob|->Lauren, Charles|->Shelshia, Ethan|->Shelshia", src: "L3-03" }
  ];
  let cur = P.find((p) => p.key === preset) || P[0];
  let Ls = parseList(cur.L), Rs = parseList(cur.R), pairs = parsePairs(cur.pairs), S = [], T = [];
  el.innerHTML = `<div class="pg"><h2>${tr("Relation &amp; function lab")}</h2><p class="lead">${tr("Click the grid to add or remove pairs. The diagram, the L3 operators and the L4 function checks all update at once. Pick some <b>left</b> values (S) and <b>right</b> values (T) to try the restrictions.")}</p>${presetBar(P)}
  <div class="inrow"><label>${tr("Source set")}<input type="text" id="pr-l"></label><label>${tr("Target set")}<input type="text" id="pr-r"></label></div>
  <div class="twocol"><div><div class="eyebrow">${tr("Pairs: rows are source values, columns are target values")}</div><div class="mx" id="pr-mx"></div></div><div class="diagram" id="pr-dg" style="margin:0"></div></div>
  <div class="inrow"><div><div class="eyebrow">${tr("S (left values)")}</div><div class="pick" id="pr-s"></div></div><div><div class="eyebrow">${tr("T (right values)")}</div><div class="pick" id="pr-t"></div></div></div>
  <div id="pr-out"></div><div class="eyebrow">${tr("Is it a function? (Lecture 4)")}</div><div class="verdicts" id="pr-fn"></div></div>`;
  const has = (a, b) => pairs.some(([x, y]) => x === a && y === b);
  function load(p) { cur = p; Ls = parseList(p.L); Rs = parseList(p.R); pairs = parsePairs(p.pairs); S = []; T = []; $("pr-l").value = Ls.join(", "); $("pr-r").value = Rs.join(", "); draw(); }
  function draw() {
    pairs = pairs.filter(([a, b]) => Ls.includes(a) && Rs.includes(b));
    $("pr-mx").innerHTML = `<table><tr><th></th>${Rs.map((r) => `<th>${esc(r)}</th>`).join("")}</tr>${Ls.map((l) => `<tr><th>${esc(l)}</th>${Rs.map((r) => `<td><button aria-pressed="${has(l, r)}" data-a="${esc(l)}" data-b="${esc(r)}" aria-label="${esc(l + " to " + r)}">${has(l, r) ? "↦" : ""}</button></td>`).join("")}</tr>`).join("")}</table>`;
    $("pr-mx").querySelectorAll("button").forEach((b) => b.onclick = () => { const a = b.dataset.a, c = b.dataset.b; pairs = has(a, c) ? pairs.filter(([x, y]) => !(x === a && y === c)) : [...pairs, [a, c]]; draw(); });
    $("pr-dg").innerHTML = relSvg(Ls, Rs, pairs, { uid: "p", hl: (ci, a) => S.includes(a) });
    const chips = (id, arr, sel, set) => { $(id).innerHTML = arr.map((v) => `<button aria-pressed="${sel.includes(v)}" data-v="${esc(v)}">${esc(v)}</button>`).join(""); $(id).querySelectorAll("button").forEach((b) => b.onclick = () => { set(b.dataset.v); draw(); }); };
    chips("pr-s", Ls, S, (v) => S = S.includes(v) ? S.filter((x) => x !== v) : [...S, v]);
    chips("pr-t", Rs, T, (v) => T = T.includes(v) ? T.filter((x) => x !== v) : [...T, v]);
    const dom = Ls.filter((l) => pairs.some(([a]) => a === l)), ran = Rs.filter((r) => pairs.some(([, b]) => b === r));
    const Sx = "{" + S.join(",") + "}", Tx = "{" + T.join(",") + "}";
    $("pr-out").innerHTML = dl([["R", esc(pairStr(pairs))], ["dom(R)", esc(setStr(dom))], ["ran(R)", esc(setStr(ran))], ["R~", esc(pairStr(pairs.map(([a, b]) => [b, a])))],
      [Sx + " <| R", esc(pairStr(pairs.filter(([a]) => S.includes(a))))], [Sx + " <<| R", esc(pairStr(pairs.filter(([a]) => !S.includes(a))))],
      ["R[" + Sx + "]", esc(setStr(Rs.filter((r) => pairs.some(([a, b]) => S.includes(a) && b === r))))],
      ["R |> " + Tx, esc(pairStr(pairs.filter(([, b]) => T.includes(b))))], ["R |>> " + Tx, esc(pairStr(pairs.filter(([, b]) => !T.includes(b))))]]);
    const many = Ls.filter((l) => pairs.filter(([a]) => a === l).length > 1), miss = Ls.filter((l) => !dom.includes(l));
    const shared = Rs.filter((r) => pairs.filter(([, b]) => b === r).length > 1), unused = Rs.filter((r) => !ran.includes(r));
    const isF = !many.length, tot = isF && !miss.length, inj = isF && !shared.length, sur = isF && !unused.length;
    const arrow = !isF ? "<->  " + tr("(relation only)") : (inj && sur && tot ? ">->>  bijection" : (tot ? (inj ? ">->" : sur ? "-->>" : "-->") : (inj ? ">+->" : sur ? "+->>" : "+->")));
    const onlyF = tr("only asked for functions");
    $("pr-fn").innerHTML = vd(isF, "Function", isF ? tr("every left value has at most one arrow") : tr("{0} has more than one arrow", esc(many.join(", "))))
      + vd(tot, "Total", !isF ? onlyF : tot ? tr("every source value is used") : tr("no value for {0}", esc(miss.join(", "))))
      + vd(inj, "Injective", !isF ? onlyF : inj ? tr("no two arrows hit the same target") : tr("{0} is hit more than once", esc(shared.join(", "))))
      + vd(sur, "Surjective", !isF ? onlyF : sur ? tr("every target value is hit") : tr("{0} is never hit", esc(unused.join(", "))))
      + `<div class="vd yes"><b>${tr("Best type")}</b><small class="mono" style="font-size:14px;color:var(--fg)">${esc(arrow)}</small></div>`;
  }
  el.querySelectorAll("[data-p]").forEach((b) => b.onclick = () => load(P[+b.dataset.p]));
  $("pr-l").onchange = () => { Ls = parseList($("pr-l").value); S = S.filter((x) => Ls.includes(x)); draw(); };
  $("pr-r").onchange = () => { Rs = parseList($("pr-r").value); T = T.filter((x) => Rs.includes(x)); draw(); };
  load(cur);
}

function pgOverride(el) {
  const P = [{ label: "f and g (L4)", R: "1|->a, 3|->d, 4|->e", S: "1|->b, 2|->c, 4|->d", src: "L4-13" }, { label: "favourites (L3)", R: "Alice|->black, Alice|->green, Bob|->red, Carl|->blue, Ellen|->green", S: "Bob|->green, Dina|->red", src: "L3-17" },
    { label: "birthday (L4)", R: "Alice|->21, Bob|->22, Cindy|->23", S: "Cindy|->24", src: "L4-15" }, { label: "parent ; parent", R: "Ann|->Bea, Bea|->Cal, Cal|->Dee", S: "Ann|->Bea, Bea|->Cal, Cal|->Dee", src: "L3-23" }];
  el.innerHTML = `<div class="pg"><h2>${tr("Override and compose")}</h2><p class="lead">${tr("Type two relations as maplets. Watch how «R <+ S» and «S <+ R» differ, and follow the arrows for «R ; S».")}</p>${presetBar(P)}
  <div class="inrow"><label>R<input type="text" id="po-r"></label><label>S<input type="text" id="po-s"></label></div><div id="po-out"></div><div class="diagram" id="po-dg"></div></div>`.replace(/«([^»]*)»/g, "<code>$1</code>");
  const ov = (A, B) => { const d = new Set(B.map(([a]) => a)); return [...A.filter(([a]) => !d.has(a)), ...B]; };
  const run = () => {
    const A = parsePairs($("po-r").value), B = parsePairs($("po-s").value);
    const comp = []; A.forEach(([x, y]) => B.forEach(([y2, z]) => { if (y === y2 && !comp.some(([p, q]) => p === x && q === z)) comp.push([x, z]); }));
    const uni = [...A, ...B.filter(([a, b]) => !A.some(([x, y]) => x === a && y === b))];
    $("po-out").innerHTML = dl([["R <+ S", esc(pairStr(ov(A, B)))], ["S <+ R", esc(pairStr(ov(B, A)))], ["R \\/ S", esc(pairStr(uni))], ["R ; S", esc(pairStr(comp))], ["R~", esc(pairStr(A.map(([a, b]) => [b, a])))]]);
    const c0 = [...new Set(A.map((p) => p[0]))], c1 = [...new Set([...A.map((p) => p[1]), ...B.map((p) => p[0])])], c2 = [...new Set(B.map((p) => p[1]))];
    $("po-dg").innerHTML = `<div class="dcap">${tr("R ; S: follow an R arrow, then an S arrow")}</div>` + (c0.length && c2.length ? drawCols([{ title: "dom R", items: c0 }, { title: "middle", items: c1 }, { title: "ran S", items: c2 }], A.map(([a, b]) => [0, a, b]).concat(B.map(([a, b]) => [1, a, b])), { uid: "o" }) : "");
  };
  el.querySelectorAll("[data-p]").forEach((b) => b.onclick = () => { const p = P[+b.dataset.p]; $("po-r").value = p.R; $("po-s").value = p.S; run(); });
  $("po-r").value = P[0].R; $("po-s").value = P[0].S; $("po-r").oninput = run; $("po-s").oninput = run; run();
}

function pgProps(el) {
  const P = [
    { label: "EQ Q1", A: "a,b,c", pairs: "a|->a,b|->b,c|->c,a|->b,b|->a,a|->c,c|->a,b|->c,c|->b", src: "EQ-01" },
    { label: "EQ Q2", A: "1,2,3", pairs: "1|->1,2|->2,1|->2,2|->1,1|->3,3|->1", src: "EQ-01" },
    { label: "EQ Q3", A: "1,2,3", pairs: "1|->1,2|->2,3|->3,1|->2,2|->1,2|->3,3|->2,1|->3,3|->1", src: "EQ-01" },
    { label: "EQ Q4", A: "1,2,3", pairs: "1|->1,2|->2,3|->3,1|->2", src: "EQ-01" },
    { label: "EQ Q5", A: "1,2,3", pairs: "1|->1,2|->2,3|->3,1|->2,2|->1,1|->3,3|->1", src: "EQ-01" },
    { label: "divides on {1,2,3,4,6}", A: "1,2,3,4,6", pairs: "1|->1,1|->2,1|->3,1|->4,1|->6,2|->2,2|->4,2|->6,3|->3,3|->6,4|->4,6|->6", src: "L4-20" }];
  let A = [], pairs = [];
  el.innerHTML = `<div class="pg"><h2>${tr("Equivalence / partial-order checker")}</h2><p class="lead">${tr("A relation on <b>one</b> set. Tick pairs and see which of the four properties hold, with a counter-example when one fails. All five Week 5 questions are loaded as examples.")}</p>${presetBar(P)}
  <label>Set A<input type="text" id="pp-a"></label><div class="mx" id="pp-mx"></div><div class="verdicts" id="pp-out"></div></div>`;
  const has = (a, b) => pairs.some(([x, y]) => x === a && y === b);
  function draw() {
    $("pp-mx").innerHTML = `<table><tr><th>x \\ y</th>${A.map((r) => `<th>${esc(r)}</th>`).join("")}</tr>${A.map((l) => `<tr><th>${esc(l)}</th>${A.map((r) => `<td><button aria-pressed="${has(l, r)}" data-a="${esc(l)}" data-b="${esc(r)}" aria-label="${esc(l + " to " + r)}">${has(l, r) ? "✓" : ""}</button></td>`).join("")}</tr>`).join("")}</table>`;
    $("pp-mx").querySelectorAll("button").forEach((b) => b.onclick = () => { const a = b.dataset.a, c = b.dataset.b; pairs = has(a, c) ? pairs.filter(([x, y]) => !(x === a && y === c)) : [...pairs, [a, c]]; draw(); });
    const noRef = A.filter((x) => !has(x, x));
    const noSym = pairs.find(([x, y]) => !has(y, x));
    const noAnti = pairs.find(([x, y]) => x !== y && has(y, x));
    let noTr = null; pairs.forEach(([x, y]) => pairs.forEach(([y2, z]) => { if (!noTr && y === y2 && !has(x, z)) noTr = [x, y, z]; }));
    const eq = !noRef.length && !noSym && !noTr, po = !noRef.length && !noAnti && !noTr;
    const pr = (a, b) => "(" + esc(a + "," + b) + ")";
    $("pp-out").innerHTML = vd(!noRef.length, "Reflexive", noRef.length ? tr("missing {0}", pr(noRef[0], noRef[0])) : tr("every (x,x) is there") + " · id(A) <: R")
      + vd(!noSym, "Symmetric", noSym ? tr("{0} but no {1}", pr(noSym[0], noSym[1]), pr(noSym[1], noSym[0])) : "R~ = R")
      + vd(!noAnti, "Anti-symmetric", noAnti ? tr("{0} and {1} with different values", pr(noAnti[0], noAnti[1]), pr(noAnti[1], noAnti[0])) : "R /\\ R~ <: id(A)")
      + vd(!noTr, "Transitive", noTr ? tr("{0} and {1} but no {2}", pr(noTr[0], noTr[1]), pr(noTr[1], noTr[2]), pr(noTr[0], noTr[2])) : "(R ; R) <: R")
      + vd(eq, "Equivalence relation", "reflexive + symmetric + transitive") + vd(po, "Partial order", "reflexive + anti-symmetric + transitive");
  }
  const load = (p) => { A = parseList(p.A); pairs = parsePairs(p.pairs); $("pp-a").value = A.join(", "); draw(); };
  el.querySelectorAll("[data-p]").forEach((b) => b.onclick = () => load(P[+b.dataset.p]));
  $("pp-a").onchange = () => { A = parseList($("pp-a").value); pairs = pairs.filter(([a, b]) => A.includes(a) && A.includes(b)); draw(); };
  load(P[0]);
}

/* Truth tables: precedence not > & > or > => > <=> (brackets win). */
function parseFormula(src) {
  const toks = src.match(/<=>|=>|&|\(|\)|[A-Za-z_][A-Za-z0-9_]*|\S/g) || []; let i = 0;
  const peek = () => toks[i], eat = (t) => { if (toks[i] === t) { i++; return true; } return false; };
  const vars = new Set();
  function iff() { let l = imp(); while (eat("<=>")) { const r = imp(), a = l; l = (v) => a(v) === r(v); } return l; }
  function imp() { const l = or(); if (eat("=>")) { const r = imp(); return (v) => !l(v) || r(v); } return l; }
  function or() { let l = and(); while (peek() && peek().toLowerCase() === "or") { i++; const r = and(), a = l; l = (v) => a(v) || r(v); } return l; }
  function and() { let l = not(); while (eat("&") || (peek() && peek().toLowerCase() === "and" && ++i)) { const r = not(), a = l; l = (v) => a(v) && r(v); } return l; }
  function not() { if (peek() && peek().toLowerCase() === "not") { i++; const a = not(); return (v) => !a(v); } return atom(); }
  function atom() {
    const t = toks[i++];
    if (t === "(") { const e = iff(); if (!eat(")")) throw Error("missing )"); return e; }
    if (!t) throw Error("formula ends too early");
    if (/^(TRUE|FALSE)$/i.test(t)) { const b = t.toUpperCase() === "TRUE"; return () => b; }
    if (/^[A-Za-z_]/.test(t) && !/^(or|and|not)$/i.test(t)) { vars.add(t); return (v) => v[t]; }
    throw Error("unexpected '" + t + "'");
  }
  const f = iff(); if (i < toks.length) throw Error("unexpected '" + toks[i] + "'");
  return { f, vars: [...vars] };
}
function pgTruth(el) {
  const P = [{ label: "P => Q", f: "P => Q", src: "L5-04" }, { label: "DPLL example", f: "(A or not B or C) & (not A or D) & B & (C or not D)", src: "L5-06" },
    { label: "De Morgan (valid)", f: "not (P & Q) <=> (not P or not Q)" }, { label: "contradiction", f: "P & not P" }, { label: "A & B or C", f: "A & B or C", src: "L5-04" }];
  el.innerHTML = `<div class="pg"><h2>${tr("Truth-table builder")}</h2><p class="lead">${tr("Type a formula with <code>not</code>, <code>&amp;</code>, <code>or</code>, <code>=&gt;</code>, <code>&lt;=&gt;</code> and brackets. This tool applies not first, then &amp;, then or, then =&gt;, then &lt;=&gt;. When in doubt, add brackets, as the slide says.")}</p>${presetBar(P)}
  <label>Formula<input type="text" id="pt-f" value="${esc(P[0].f)}"></label><div class="verdicts" id="pt-v"></div><div class="tt" id="pt-out"></div></div>`;
  const run = () => {
    try {
      const { f, vars } = parseFormula($("pt-f").value);
      if (vars.length > 6) throw Error(tr("use 6 variables or fewer"));
      const rows = []; for (let m = 0; m < 1 << vars.length; m++) { const v = {}; vars.forEach((x, k) => v[x] = !(m >> (vars.length - 1 - k) & 1)); rows.push([v, f(v)]); }
      const sat = rows.some((r) => r[1]), valid = rows.every((r) => r[1]);
      $("pt-v").innerHTML = vd(sat, "Satisfiable", tr(sat ? "at least one row is T" : "no row is T")) + vd(valid, "Valid", tr(valid ? "every row is T" : "some row is F, so not F is satisfiable"));
      const tf = (b) => `<td class="${b ? "T" : "F"}">${b ? "T" : "F"}</td>`;
      $("pt-out").innerHTML = `<table><tr>${vars.map((x) => `<th>${esc(x)}</th>`).join("")}<th class="res">formula</th></tr>${rows.map(([v, r]) => `<tr>${vars.map((x) => tf(v[x])).join("")}${tf(r).replace("<td", '<td data-r="1"').replace('class="', 'class="res ')}</tr>`).join("")}</table>`;
    } catch (e) { $("pt-v").innerHTML = ""; $("pt-out").innerHTML = `<p class="err">${esc(e.message)}</p>`; }
  };
  el.querySelectorAll("[data-p]").forEach((b) => b.onclick = () => { $("pt-f").value = P[+b.dataset.p].f; run(); });
  $("pt-f").oninput = run; run();
}

function pgQuant(el) {
  el.innerHTML = `<div class="pg"><h2>${tr("Does the order of quantifiers matter?")}</h2><p class="lead">${tr(`Lecture 5, slide 15. Edit the two sets and compare "for every x there is a y dividing it" with "there is one y dividing every x". The slide's own example, AA = {4, 6, 10}, makes both true (2 divides all three), so this starts with {4, 9, 10}. Try the slide's numbers to see.`)}</p>
  <div class="presets"><span>${tr("Source:")}</span>${srcBtn("L5-15")}<button class="btn sm" data-aa="4, 9, 10">AA = {4, 9, 10}</button><button class="btn sm" data-aa="4, 6, 10">${tr("slide's AA = {4, 6, 10}")}</button></div>
  <div class="inrow"><label>${tr("AA (numbers)")}<input type="text" id="pq-a" value="4, 9, 10"></label><label>${tr("BB (numbers)")}<input type="text" id="pq-b" value="2, 3, 5"></label></div><div id="pq-out"></div></div>`;
  const run = () => {
    const A = parseList($("pq-a").value).map(Number).filter((x) => x > 0), B = parseList($("pq-b").value).map(Number).filter((x) => x > 0);
    const per = A.map((x) => [x, B.filter((y) => x % y === 0)]), s1 = per.every(([, ys]) => ys.length);
    const each = B.map((y) => [y, A.filter((x) => x % y !== 0)]), w = each.find(([, bad]) => !bad.length), s2 = !!w;
    $("pq-out").innerHTML = `<div class="twocol"><div>${vd(s1, "!(xx).(xx:AA => #(yy).(yy:BB & xx mod yy = 0))", "")}<dl class="out" style="margin-top:8px">${per.map(([x, ys]) => `<dt>x = ${x}</dt><dd>${ys.length ? tr("divided by {0}", ys.join(", ")) : tr("no y works")}</dd>`).join("")}</dl></div>
    <div>${vd(s2, "#(yy).(yy:BB & !(xx).(xx:AA => xx mod yy = 0))", "")}<dl class="out" style="margin-top:8px">${each.map(([y, bad]) => `<dt>y = ${y}</dt><dd>${bad.length ? tr("fails for x = {0}", bad.join(", ")) : tr("divides every x")}</dd>`).join("")}</dl></div></div>`;
  };
  el.querySelectorAll("[data-aa]").forEach((b) => b.onclick = () => { $("pq-a").value = b.dataset.aa; run(); });
  $("pq-a").oninput = run; $("pq-b").oninput = run; run();
}

function pgSeq(el) {
  el.innerHTML = `<div class="pg"><h2>${tr("Sequence lab")}</h2><p class="lead">${tr("Lecture 7's operators on any sequence. Positions start at 1.")}</p>
  <div class="presets"><span>${tr("Examples:")}</span><button class="btn sm" data-s="red,green,green,blue,red">colSequence</button>${srcBtn("L7-07")}<button class="btn sm" data-s="2,3,5,7,11">primes</button>${srcBtn("L7-09")}<button class="btn sm" data-s="red,orange,yellow,green,blue,purple">rainbow</button>${srcBtn("L7-20")}<button class="btn sm" data-s="">${tr("empty []")}</button></div>
  <div class="inrow"><label>s<input type="text" id="pq-s" value="red,green,green,blue,red"></label><label>${tr("t (for s ^ t)")}<input type="text" id="pq-t" value="black,white"></label><label>n<input type="text" id="pq-n" value="2"></label><label>${tr("x (to insert)")}<input type="text" id="pq-x" value="pink"></label></div><div id="pq-out"></div></div>`;
  const run = () => {
    const s = $("pq-s").value.replace(/[\[\]]/g, "").split(",").map((x) => x.trim()).filter(Boolean), t = $("pq-t").value.replace(/[\[\]]/g, "").split(",").map((x) => x.trim()).filter(Boolean);
    const n = parseInt($("pq-n").value, 10), x = $("pq-x").value.trim() || "x", S = (a) => "[" + a.join(", ") + "]", und = `<span class="err">${tr("undefined for []")}</span>`;
    const nOk = Number.isInteger(n) && n >= 0 && n <= s.length, nIn = (lo) => `<span class="err">${tr("n must be in {0}", lo + ".." + s.length)}</span>`;
    $("pq-out").innerHTML = dl([[tr("s as a function"), esc("{" + s.map((v, i) => (i + 1) + "|->" + v).join(", ") + "}")], ["size(s) = card(s)", s.length],
      ["s(" + (Number.isInteger(n) ? n : "n") + ")", n >= 1 && n <= s.length ? esc(s[n - 1]) : nIn(1)],
      ["first(s)", s.length ? esc(s[0]) : und], ["last(s)", s.length ? esc(s[s.length - 1]) : und], ["front(s)", s.length ? esc(S(s.slice(0, -1))) : und], ["tail(s)", s.length ? esc(S(s.slice(1))) : und],
      ["rev(s)", esc(S([...s].reverse()))], ["s ^ t", esc(S([...s, ...t]))], [x + " -> s", esc(S([x, ...s]))], ["s <- " + x, esc(S([...s, x]))],
      ["s /|\\ " + n, nOk ? esc(S(s.slice(0, n))) : nIn(0)], ["s \\|/ " + n, nOk ? esc(S(s.slice(n))) : nIn(0)],
      [tr("s is in iseq?"), tr(new Set(s).size === s.length ? "yes (no repeats)" : "no (repeats)")], [tr("s \\/ t (set union!)"), esc("{" + [...s.map((v, i) => (i + 1) + "|->" + v), ...t.map((v, i) => (i + 1) + "|->" + v)].join(", ") + "}") + (s.length && t.length ? `  <span class="err">${tr("not a function, so not a sequence")}</span>` : "")]]);
  };
  el.querySelectorAll("[data-s]").forEach((b) => b.onclick = () => { $("pq-s").value = b.dataset.s; run(); });
  ["pq-s", "pq-t", "pq-n", "pq-x"].forEach((id) => $(id).oninput = run); run();
}

/* ── Coursework ── */
const cwState = store.get("cw", { master: {}, done: {}, tests: {} });
const saveCW = () => store.set("cw", cwState);
const lessonBtn = (id) => { const L = LESSONS.find((x) => x.id === id); return L ? `<button class="lesbtn" data-lesson="${id}" title="${tr("Open this lesson")}">${L.lec} · ${esc(SHORT[id] || L.title)}</button>` : ""; };
function phaseSvg() {
  const nodes = [[tr("Team selection"), "setPlayers"], [tr("Match setup"), "setupMatch · undo"], [tr("Game play"), "nextGame · playerScores"]];
  let s = `<svg viewBox="0 0 640 150" width="640" style="max-width:100%;height:auto" role="img" aria-label="Phase cycle"><defs><marker id="ahcw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="mk" d="M0 0L10 5L0 10z"/></marker></defs>`;
  nodes.forEach(([t, ops], i) => { const x = 10 + i * 220; s += `<rect class="bx" x="${x}" y="20" width="180" height="58" rx="8"/><text class="tx" x="${x + 90}" y="44" text-anchor="middle" font-weight="600">${t}</text><text class="tm" x="${x + 90}" y="64" text-anchor="middle">${ops}</text>`; });
  s += `<line class="ln" x1="190" y1="49" x2="228" y2="49" marker-end="url(#ahcw)"/><text class="tm" x="209" y="14" text-anchor="middle">${tr("2nd team set")}</text>`;
  s += `<line class="ln" x1="410" y1="49" x2="448" y2="49" marker-end="url(#ahcw)"/><text class="tm" x="429" y="14" text-anchor="middle">proceed</text>`;
  /* Curved return arrow: head drawn as a fixed triangle, not a marker, because some Android browsers ignore marker orientation on curves. */
  s += `<path class="ln" d="M540 80 C540 135, 100 135, 100 90"/><path class="mk" d="M100 79L105 90L95 90z"/><text class="tm" x="320" y="146" text-anchor="middle">${tr("restart (all games played)")}</text></svg>`;
  return s;
}
/* Step illustration: a button so it opens larger in the viewer, with a fixed 16:9 box so nothing shifts while it loads. */
function cwFigure(s, title) {
  if (!s || !s.image) return "";
  return `<figure class="cwimg"><button type="button" style="background:${esc(s.imageBg || "#0D1117")}" data-img="${esc(s.image)}" data-img-title="${esc(title)}" data-img-cap="${esc(s.imageCaption || "")}" aria-label="${tr("Enlarge illustration: ")}${esc(s.imageAlt)}"><img src="${esc(s.image)}" alt="${esc(s.imageAlt)}" width="1280" height="714" loading="lazy"></button><figcaption>${esc(s.imageCaption || "")} <span>· ${tr("AI illustration")}</span></figcaption></figure>`;
}
function openImage(src, title, cap, alt, note) {
  lb.deck = null;
  $("lb-img").src = src; $("lb-img").alt = alt || "";
  $("lb-title").textContent = title; $("lb-sub").textContent = cap + " · " + (note || tr("AI illustration"));
  $("lb-prev").disabled = true; $("lb-next").disabled = true; $("lb-flag").hidden = true;
  $("lb-imgwrap").classList.remove("zoom"); $("lb").hidden = false; $("lb-close").focus();
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-img]"); if (!b) return;
  openImage(b.dataset.img, b.dataset.imgTitle, b.dataset.imgCap, b.querySelector("img")?.alt, b.dataset.imgNote);
});
function renderCW() {
  const due = new Date(...CW.due), days = Math.ceil((due - Date.now()) / 864e5);
  const dueTxt = days > 1 ? tr("{0} days left", days) : tr(days === 1 ? "Due tomorrow" : days === 0 ? "Due today" : "Deadline passed");
  const total = CW.marks.reduce((a, b) => a + b.m, 0);
  const ready = CW.master.filter((m, i) => m.must && cwState.master[i]).length, must = CW.master.filter((m) => m.must).length;
  const brief = Array.from({ length: DECKS.CW.n }, (_, i) => refId("CW", i + 1));
  $("cw-body").innerHTML = `
  <div class="cw-hero">
    <div class="eyebrow">6SENG005W · Coursework 2026/27 · 50%</div>
    <h1>${esc(CW.title)}</h1>
    <div class="due"><b class="${days <= 5 ? "soon" : ""}">${dueTxt}</b><span>${tr("13:00, Tuesday 17 November 2026 · submit on Blackboard")}</span>${srcBtn("CW-01")}</div>
    <div class="facts">${CW.facts.map(([k, v], i) => `<span class="${i === CW.facts.length - 1 ? "viva" : ""}"><em>${esc(k)}</em>${esc(v)}</span>`).join("")}</div>
    <div class="integrity">${tr("This section explains the design and gives hints you reveal one at a time. It doesn't give a finished machine. The brief (page 3) says marks depend mainly on how well you explain your own work in the viva, so write the .mch yourself and use the hints only when you're stuck.")} ${srcBtn("CW-03")}</div>
    <div><div class="eyebrow">${tr("The brief, page by page")}</div><div class="thumbs">${brief.map((r) => `<button class="thumb" data-ref="${r}"><img src="slides/${r}.webp" alt="" loading="lazy"><span>${refLabel(r)}</span></button>`).join("")}</div></div>
  </div>

  <section id="cw-decoder"><h2>${tr("ChessTournament.mch decoder")}</h2><p class="note">${tr("Every line of the coursework machine explained: step through the hard lines one piece at a time, see each part drawn on a live tournament, and try the operations. Switch between the Normal Version and the Animation Version (the same machine plus a ProB graphical animation) at the top.")}</p>
    <div class="simwrap"><iframe class="simframe" src="decoder/index.html" title="${tr("ChessTournament.mch decoder")}" loading="lazy" allow="fullscreen" allowfullscreen></iframe></div>
    <div class="cwrow" style="margin-top:8px"><a class="btn sm" href="decoder/index.html" target="_blank" rel="noopener">${tr("Open full screen")}</a></div></section>

  <section><h2>${tr("Try it: interactive simulator")}</h2><p class="note">${tr("A playable model of the machine. Every operation button works in every phase, so you can see each guard fire and each report come back. Press Start Demo, then Next Step, to replay the test table; the final scores should be 6, 4, 2, 0 in every team. Built with Gemini Canvas and checked against the brief and ChessTournament.mch, but your own .mch in ProB is what gets marked.")}</p>
    <div class="simwrap"><iframe class="simframe" src="sim/tournament.html" title="${tr("Chess tournament machine simulator")}" loading="lazy"></iframe></div>
    <div class="cwrow" style="margin-top:8px"><a class="btn sm" href="sim/tournament.html" target="_blank" rel="noopener">${tr("Open full screen")}</a></div></section>

  <section><h2>${tr("Where the 100 marks are")}</h2><p class="note">${tr("Each block is sized by its marks. Click one to jump to how to build it.")} ${srcBtn("CW-07")}</p>
    <div class="mbar">${CW.marks.map((m) => `<button class="${m.m > 10 ? "big" : ""}" style="flex:${m.m} 1 0" data-step="${m.step}" title="${esc(m.part)}: ${tr("{0} marks", m.m)}">${m.m}</button>`).join("")}</div>
    <div class="mlegend">${CW.marks.map((m) => `<span><b>${m.m}</b>${esc(m.part)}</span>`).join("")}</div>
    <p class="note" style="margin-top:8px">${tr("{0} marks in total. 30 marks (sets, constants, variables, invariant) come before any operation, so get the data model right first; every operation depends on it.", total)}</p></section>

  <section><h2>${tr("What to master")}</h2><p class="note">${tr("Tick each one when you can explain it without notes. <b>{0} of {1}</b> essentials ready.", ready, must)}</p>
    ${CW.master.map((m, i) => `<div class="mrow${m.must ? "" : " nice"}"><input type="checkbox" id="cwm-${i}" data-master="${i}" ${cwState.master[i] ? "checked" : ""} aria-label="${tr("I can do this")}"><div><div class="mt">${md(m.what)} <span class="tag${m.must ? "" : " opt"}">${tr(m.must ? "essential" : "optional")}</span></div><div class="mu">${tr("Used for:")} ${esc(m.use)}</div></div><div class="ml">${m.lessons.map(lessonBtn).join("")}${m.src ? srcBtns(m.src) : ""}</div></div>`).join("")}
  </section>

  <section><h2>${tr("How the tournament moves")}</h2><p class="note">${tr("Three phases in a loop. Each arrow is the only operation that changes the phase.")} ${srcBtn("CW-04")}</p><div class="phase-svg">${phaseSvg()}</div></section>

  <section><h2>${tr("Build it step by step")}</h2><p class="note">${tr("Work through the steps in order. For each one: read the brief, decide your design, try writing it, and only then open the hints. Run the tests in ProB before ticking the step done.")}</p>
    ${CW.steps.map((s, i) => `<article class="cwstep${cwState.done[s.id] ? " done" : ""}" id="cw-${s.id}">
      <header><span class="n">${i}</span><h3>${esc(s.title)}</h3><span class="right">${s.marks ? `<span class="chip">${tr("{0} marks", s.marks)}</span>` : ""}${srcBtns(s.src)}<label><input type="checkbox" data-done="${s.id}" ${cwState.done[s.id] ? "checked" : ""}> ${tr("done")}</label></span></header>
      <div class="brief" data-say><small class="sayrow">${tr("What the brief asks")} ${ttsBtn()}</small>${mdl(s.brief)}</div>
      <div data-say><span class="lab sayrow">${tr("In plain English")} ${ttsBtn()}</span><div class="plain">${mdl(s.plain)}</div></div>
      ${cwFigure(s, s.title)}
      ${s.choices.length ? `<div data-say><span class="lab sayrow">${tr("Design decisions")} ${ttsBtn()}</span><ul>${s.choices.map((c) => `<li>${mdl(c)}</li>`).join("")}</ul></div>` : ""}
      ${s.hints.length ? `<div class="hints" data-hints="${s.id}"><span class="lab">${tr("Stuck? Hints, one at a time")}</span><button class="btn sm" data-hint="${s.id}" style="align-self:flex-start">${tr("Show hint {0} of {1}", 1, s.hints.length)}</button></div>` : ""}
      ${s.tests.length ? `<div class="tests"><span class="lab">${tr("Test it in ProB")}</span>${s.tests.map((t, j) => `<label><input type="checkbox" data-test="${s.id}:${j}" ${cwState.tests[s.id + ":" + j] ? "checked" : ""}><span>${md(t)}</span></label>`).join("")}</div>` : ""}
      ${s.lessons.length ? `<div class="cwrow"><span class="lab" style="margin:0">${tr("Revise")}</span>${s.lessons.map(lessonBtn).join("")}</div>` : ""}
    </article>`).join("")}
    <div class="cwstep" data-say><header><span class="n">★</span><h3>${tr("A full 36-match schedule for testing")}</h3><span class="right">${ttsBtn()}</span></header><div class="plain">${mdl(CW.schedule)}</div>${cwFigure(CW.scheduleImage, tr("A full 36-match schedule for testing"))}</div>
  </section>

  <section><h2>${tr("Unclear parts of the brief")}</h2><p class="note">${tr("Ask the module leader about these, or write your assumption as a comment at the top of the .mch so the marker and the viva panel can see your reasoning.")}</p>
    ${CW.unclear.map((u) => `<div class="unclear" data-say><div>${mdl(u.t)}</div><div class="cwrow"><span class="srcrow">${srcBtns(u.src)}</span>${ttsBtn()}</div></div>`).join("")}</section>

  <section><h2>${tr("Common mistakes")}</h2><ul class="pit">${CW.pitfalls.map((p) => `<li data-say>${mdl(p)} ${ttsBtn()}</li>`).join("")}</ul></section>

  <section><h2>${tr("Viva practice")}</h2><p class="note">${tr("Answer each question out loud about <b>your own</b> machine first, then open the guidance.")}</p>
    ${CW.viva.map((v) => `<details class="qa" data-say><summary><span>${md(v.q)}</span>${ttsBtn("Read the question (and the guidance when open)")}</summary><div class="qa-a">${mdl(v.a)}<div class="qa-src">${srcBtns(v.src)}</div></div></details>`).join("")}</section>`;

  const body = $("cw-body");
  body.querySelectorAll("[data-master]").forEach((c) => c.onchange = () => { cwState.master[c.dataset.master] = c.checked; saveCW(); renderCW(); });
  body.querySelectorAll("[data-done]").forEach((c) => c.onchange = () => { cwState.done[c.dataset.done] = c.checked; saveCW(); c.closest(".cwstep").classList.toggle("done", c.checked); });
  body.querySelectorAll("[data-test]").forEach((c) => c.onchange = () => { cwState.tests[c.dataset.test] = c.checked; saveCW(); });
  body.querySelectorAll("[data-step]").forEach((b) => b.onclick = () => $("cw-" + b.dataset.step).scrollIntoView({ block: "start" }));
  body.querySelectorAll("[data-hint]").forEach((b) => b.onclick = () => {
    const s = CW.steps.find((x) => x.id === b.dataset.hint), box = b.parentElement, shown = box.querySelectorAll(".hint").length;
    b.insertAdjacentHTML("beforebegin", `<div class="hint" data-say><b class="hn sayrow">${tr("Hint {0}", shown + 1)} ${ttsBtn()}</b>${mdl(s.hints[shown])}</div>`);
    if (shown + 1 >= s.hints.length) b.remove(); else b.textContent = tr("Show hint {0} of {1}", shown + 2, s.hints.length);
  });
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-lesson]"); if (!b) return;
  const i = LESSONS.findIndex((x) => x.id === b.dataset.lesson); if (i < 0) return;
  setMode("learn"); go(i);
});

/* ── Words ── */
function renderWords() {
  const q = $("w-search").value.trim().toLowerCase();
  const keys = Object.keys(WORDS).filter((k) => { const w = WORDS[k]; return !q || k.includes(q) || (w.asc || "").toLowerCase().includes(q) || (w.sym || "").includes(q) || w.d.toLowerCase().includes(q); }).sort();
  $("w-list").innerHTML = keys.length ? keys.map((k) => { const w = WORDS[k]; return `<div class="w" data-say><dt>${esc(k)}${w.sym || w.asc ? `<span class="sy">${esc([w.sym, w.asc].filter(Boolean).join("   "))}</span>` : ""}</dt><dd>${md(w.d)}</dd><div class="ws">${srcBtn(w.src)} ${ttsBtn()}</div></div>`; }).join("") : `<p class="note">${tr("No word matches “{0}”.", esc(q))}</p>`;
}
$("w-search").oninput = renderWords;

/* ── Keys (same as PP Rehearsal) ── */
document.addEventListener("keydown", (e) => {
  if (e.target.matches("input, select, textarea")) return;
  if (!$("lb").hidden) {
    if (e.key === "Escape") closeSlide(); else if (e.key === "ArrowLeft") $("lb-prev").click(); else if (e.key === "ArrowRight") $("lb-next").click();
    else return; e.preventDefault(); return;
  }
  if (e.key === "Escape") { hideTip(); return; }
  if (e.key === "t" || e.key === "T") { toggleTimer(); e.preventDefault(); return; }
  if (mode === "learn" || mode === "recall") {
    if (e.key === " " || e.key === "PageDown") { if (e.target.closest("button") && e.key === " ") return; nextPoint(); e.preventDefault(); }
    else if (e.key === "PageUp") { prevPoint(); e.preventDefault(); }
    else if (e.key === "ArrowRight") { go(ti + 1); e.preventDefault(); }
    else if (e.key === "ArrowLeft") { go(ti - 1); e.preventDefault(); }
  } else if (mode === "drill" || mode === "ict") {
    if (/^[1-4]$/.test(e.key) && !$("qa-opts").hidden) { const b = $("qa-opts").querySelectorAll("button")[+e.key - 1]; if (b && !b.disabled) { b.click(); e.preventDefault(); } }   /* 1–4 pick an option */
    else if (e.key === "ArrowRight" && !$("qa-next").hidden) { $("qa-next").click(); e.preventDefault(); }
    else if (e.key === "ArrowLeft" && !$("qa-prev").hidden) { $("qa-prev").click(); e.preventDefault(); }
  } else if (mode === "cheat") {
    const b = e.key === "ArrowRight" ? $("ch-snext") : e.key === "ArrowLeft" ? $("ch-sprev") : null;
    if (b && !$("ch-view").hidden) { b.click(); e.preventDefault(); }
  }
});

/* ── Theme picker: White, Blue, OLED black. The head script applies the saved one before first paint. ── */
function paintTheme() { const t = document.documentElement.getAttribute("data-theme") || "light"; document.querySelectorAll("#theme button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.setTheme === t))); }
document.querySelectorAll("#theme button").forEach((b) => b.onclick = () => { document.documentElement.setAttribute("data-theme", b.dataset.setTheme); store.set("theme", b.dataset.setTheme); paintTheme(); padDraw(); });
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => padDraw()); // sketch ink follows the theme
paintTheme();

/* ── Language toggle (Eng | Sin): swap the text in place and redraw whatever is on screen ── */
function paintLang() {
  document.querySelectorAll("#lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === I18N.lang)));
  $("recall-note").innerHTML = tr("Recall: say each point out loud first, then press <kbd>Space</kbd> to check it.");
  $("key-hint").innerHTML = tr("<kbd>Space</kbd> next point · <kbd>←</kbd><kbd>→</kbd> topics · <kbd>T</kbd> timer");
}
document.querySelectorAll("#lang button").forEach((b) => b.onclick = () => {
  if (b.dataset.lang === I18N.lang) return;
  stopSpeaking(); hideTip();
  I18N.set(b.dataset.lang);
  const keepPi = pi, y = scrollY;
  paintLang(); buildStrip(); paintTopicFilter(); paintDock(); paintGo(); loadVoices();
  renderTopic(); setMode(mode);
  if (mode === "learn" || mode === "recall") { pi = keepPi; renderSteps(); }
  if (!$("lb").hidden && lb.deck) showSlide();
  scrollTo({ top: y });
});

buildStrip(); paintLevel(); paintDock(); paintGo(); paintClock(); paintLang(); renderTopic(); setMode(mode);
})();
