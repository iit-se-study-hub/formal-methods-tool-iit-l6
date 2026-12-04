/* "Read the code" tab: ways to practise reading B with two practice machines,
   KartRaces.mch (data-code.js) and SchoolQuiz.mch (data-code2.js), each with a decoder, quiz, build the line and stepper.
   app.js keeps its helpers private, so the small ones are repeated here (same "fmr:" storage prefix);
   tr() is the global from i18n.js. app.js's setMode() calls window.renderCode(). */
(() => {
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const store = {
  get(k, d) { try { const v = localStorage.getItem("fmr:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("fmr:" + k, JSON.stringify(v)); } catch (e) {} }
};
/* The practice machines. sfx is added to each saved key, so every machine keeps its own place and answers
   (KartRaces uses no suffix, so progress saved before the second machine existed is kept). */
const MACHINES = [
  { id: "kart", sfx: "", file: CODE_FILE, machine: CODE_MACHINE, lines: CODE_LINES, tiles: CODE_TILES, steps: CODE_STEPS,
    intro: "6 drivers in 2 garages, races planned in a list, and the faster kart always wins." },
  { id: "school", sfx: ":school", file: CODE2_FILE, machine: CODE2_MACHINE, lines: CODE2_LINES, tiles: CODE2_TILES, steps: CODE2_STEPS,
    intro: "9 students in 3 houses, quiz rounds planned in a list, and the more skilled student always wins. Try it after KartRaces: each line shows the KartRaces line that works the same way." }
];
let mi = Math.max(0, MACHINES.findIndex((m) => m.id === store.get("rcMachine", "kart")));
const cur = () => MACHINES[mi];
const SUBS = [
  { name: "Line decoder", fn: rcDecoder },
  { name: "What does it say?", fn: rcQuiz },
  { name: "Build the line", fn: rcTiles, needs: "tiles" },
  { name: "Operation stepper", fn: rcStepper, needs: "steps" }
];
const subsFor = (m) => SUBS.map((s, i) => i).filter((i) => !SUBS[i].needs || m[SUBS[i].needs]);
let rcTab = store.get("rcTab", 0);
if (!(rcTab >= 0 && rcTab < SUBS.length)) rcTab = 0;
const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const opTag = (op) => `<span class="rc-op">${esc(op)}</span>`;

/* ── "View the machine" drawer: the whole practice machine, beside the exercise on wide screens,
   a sheet from the bottom on phones. The line being practised is highlighted (never in Build the line,
   where it would give the answer away). */
const norm = (s) => s.replace(/\s+/g, " ").trim();
let MLINES = [], STARTS = [], shownId = null;
let drawer = null, hlText = null;
function buildDrawer() {
  drawer = document.createElement("aside");
  drawer.id = "rc-drawer"; drawer.className = "rc-drawer"; drawer.hidden = true;
  drawer.innerHTML = `<div class="rc-dhead"><div><b id="rc-dtitle"></b><span>${tr("Practice machine, not your coursework")}</span></div><button class="btn" id="rc-dclose">${tr("Close")} ✕</button></div>
    <pre class="rc-mach" id="rc-mach"></pre>`;
  document.body.appendChild(drawer);
  $("rc-dclose").onclick = () => setDrawer(false);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawer && !drawer.hidden) setDrawer(false); });
  addGrip();
  fillDrawer();
}
/* Put the selected machine's text in the drawer (and work out where its clauses and operations start). */
function fillDrawer() {
  const m = cur();
  if (!drawer || shownId === m.id) return;
  shownId = m.id; MLINES = m.machine.split("\n");
  STARTS = MLINES.map((l, i) => (CLAUSES.test(l) || /^ {4}\S.*=\s*$/.test(l)) ? i : -1).filter((i) => i >= 0);
  drawer.setAttribute("aria-label", m.file); $("rc-dtitle").textContent = m.file;
  $("rc-mach").innerHTML = MLINES.map((l, i) => `<span data-i="${i}"><i>${i + 1}</i>${esc(l) || " "}</span>`).join("");
  $("rc-mach").scrollTop = 0;
}

/* ── Resizing: drag the grip on the panel's inner edge (mouse, pen or finger), or focus it and use the arrow keys.
   Side panel (768px and wider): the width changes. Bottom sheet (phones): the height changes.
   Double-click or double-tap the grip to go back to the default size. The size is remembered on this device. */
const side = matchMedia("(min-width: 768px)");
const MIN_W = 300, MIN_H = 180;
const clampW = (w) => Math.round(Math.min(Math.max(w, MIN_W), innerWidth - 260));
const clampH = (h) => Math.round(Math.min(Math.max(h, MIN_H), innerHeight - 90));
function applySize() {
  const root = document.documentElement.style, w = store.get("rcW", null), h = store.get("rcH", null);
  if (w) root.setProperty("--rc-w", clampW(w) + "px"); else root.removeProperty("--rc-w");
  if (h) root.setProperty("--rc-h", clampH(h) + "px"); else root.removeProperty("--rc-h");
}
function addGrip() {
  const g = document.createElement("div");
  g.className = "rc-grip"; g.tabIndex = 0; g.setAttribute("role", "separator");
  g.title = tr("Drag to resize. Double-click to reset."); g.setAttribute("aria-label", tr("Resize the machine panel"));
  drawer.appendChild(g);
  const label = () => g.setAttribute("aria-orientation", side.matches ? "vertical" : "horizontal");
  const setW = (w) => { store.set("rcW", clampW(w)); applySize(); };
  const setH = (h) => { store.set("rcH", clampH(h)); applySize(); };
  g.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    e.preventDefault(); g.setPointerCapture(e.pointerId); g.classList.add("rc-dragging"); document.body.classList.add("rc-resizing");
    document.body.style.cursor = side.matches ? "col-resize" : "row-resize";
    const move = (ev) => { if (side.matches) setW(innerWidth - ev.clientX); else setH(innerHeight - ev.clientY); };
    const up = () => { g.releasePointerCapture(e.pointerId); g.classList.remove("rc-dragging"); document.body.classList.remove("rc-resizing"); document.body.style.cursor = "";
      g.removeEventListener("pointermove", move); g.removeEventListener("pointerup", up); g.removeEventListener("pointercancel", up); };
    g.addEventListener("pointermove", move); g.addEventListener("pointerup", up); g.addEventListener("pointercancel", up);
  });
  g.addEventListener("dblclick", () => { store.set("rcW", null); store.set("rcH", null); applySize(); });
  g.addEventListener("keydown", (e) => {
    const step = e.shiftKey ? 80 : 24, r = drawer.getBoundingClientRect();
    if (side.matches && (e.key === "ArrowLeft" || e.key === "ArrowRight")) { e.preventDefault(); setW(r.width + (e.key === "ArrowLeft" ? step : -step)); }
    else if (!side.matches && (e.key === "ArrowUp" || e.key === "ArrowDown")) { e.preventDefault(); setH(r.height + (e.key === "ArrowUp" ? step : -step)); }
    else if (e.key === "Home" || e.key === "Enter") { e.preventDefault(); store.set("rcW", null); store.set("rcH", null); applySize(); }
  });
  label(); side.addEventListener("change", label);
  addEventListener("resize", applySize);
  applySize();
}
/* On wide screens the drawer starts below the sticky header, so the mode buttons stay usable. */
function placeDrawer() {
  const h = document.querySelector("header.top");
  document.documentElement.style.setProperty("--rc-top", (h ? Math.max(0, h.getBoundingClientRect().bottom) : 0) + "px");
}
addEventListener("resize", () => { if (drawer && !drawer.hidden) placeDrawer(); });
addEventListener("scroll", () => { if (drawer && !drawer.hidden) placeDrawer(); }, { passive: true });
function setDrawer(open) {
  if (!drawer) buildDrawer();
  drawer.hidden = !open; document.body.classList.toggle("rc-open", open); store.set("rcDrawer", open);
  placeDrawer();
  const b = $("rc-view"); if (b) { b.setAttribute("aria-expanded", String(open)); b.textContent = open ? tr("Hide the machine") : tr("View the machine"); }
  if (open) markLine(hlText, hlOp);
}
/* Where each clause or operation starts: a machine clause name at the start of a line, or an operation
   header (4-space indent, ending in "="). Highlights stay inside the clause or operation being practised. */
const CLAUSES = /^(MACHINE|SETS|CONSTANTS|PROPERTIES|DEFINITIONS|VARIABLES|INVARIANT|INITIALISATION|OPERATIONS|END)\s*$/;
/* Highlight the machine lines that match a practised line. Stepper lines are written compactly, so if the
   whole line isn't found, the part up to THEN, before ||, or without PRE/ELSE/LET is tried. */
function rangeOf(op) {
  if (!op) return [0, MLINES.length];
  const name = op.split(" ")[0];
  const s = STARTS.find((i) => { const n = norm(MLINES[i]); return n === name || new RegExp("(^|<-- )" + name + "(\\(| =)").test(n); });
  if (s == null) return [0, MLINES.length];
  const e = STARTS.find((i) => i > s);
  return [s, e == null ? MLINES.length : e];
}
let hlOp = null;
function markLine(text, op) {
  hlText = text; hlOp = op;
  if (!drawer) return;
  drawer.querySelectorAll(".rc-mhl").forEach((x) => x.classList.remove("rc-mhl"));
  if (!text) return;
  const t = norm(text), cands = [t];
  if (t.includes(" THEN ")) cands.push(t.slice(0, t.indexOf(" THEN ") + 5));
  if (t.includes(" ||")) cands.push(t.slice(0, t.indexOf(" ||")));
  /* The machine puts PRE, ELSE and LET … BE on lines of their own, so also try without them. */
  const bare = t.replace(/^(PRE|ELSE|BEGIN) /, "").replace(/^LET [\w, ]+ BE /, "").replace(/ THEN$/, "");
  if (bare !== t) { cands.push(bare); if (bare.includes(" ||")) cands.push(bare.slice(0, bare.indexOf(" ||"))); }
  let first = null;
  const [lo, hi] = rangeOf(op);
  for (const c of cands) {
    let hits = [];
    MLINES.forEach((l, i) => { if (i < lo || i >= hi) return; const n = norm(l); if (n && (n === c || (c.length > 12 && n.includes(c)) || (n.length > 12 && c.startsWith(n) && c.length - n.length < 4))) hits.push(i); });
    /* A bare keyword such as ELSE can appear twice in one operation; the stepper only shows it for the inner IF, the later one. */
    if (hits.length > 1 && c.length <= 5) hits = hits.slice(-1);
    hits.forEach((i) => { const el = drawer.querySelector(`[data-i="${i}"]`); el.classList.add("rc-mhl"); if (!first) first = el; });
    if (first) break;
  }
  /* Scroll only the drawer's code, never the page. */
  if (first && !drawer.hidden) { const m = $("rc-mach"); m.scrollTop = Math.max(0, first.offsetTop - m.clientHeight / 2); }
}

window.renderCode = function () {
  if (!drawer) buildDrawer();
  fillDrawer();
  const vb = $("rc-view");
  if (vb && !vb.dataset.wired) { vb.dataset.wired = "1"; vb.onclick = () => setDrawer(drawer.hidden); setDrawer(!!store.get("rcDrawer", false) && matchMedia("(min-width: 768px)").matches); }
  const m = cur(), allowed = subsFor(m);
  if (!allowed.includes(rcTab)) rcTab = allowed[0];
  const note = $("rc-intro-text");
  if (note) note.innerHTML = `${tr("Practise reading B with a small practice machine,")} <b>${esc(m.file)}</b>: ${esc(tr(m.intro))} ${tr("It uses the same symbols as the coursework, so the skills carry over.")}`;
  $("rc-machines").innerHTML = `<span class="rc-mlabel">${tr("Machine")}</span>` + MACHINES.map((x, i) => `<button class="btn" aria-pressed="${i === mi}" data-m="${i}">${esc(x.file.replace(".mch", ""))} <small>${x.lines.length} ${tr("lines")}</small></button>`).join("");
  $("rc-machines").querySelectorAll("button").forEach((b) => b.onclick = () => { mi = +b.dataset.m; store.set("rcMachine", cur().id); window.renderCode(); });
  $("rc-tabs").innerHTML = allowed.map((i) => `<button class="btn" aria-pressed="${i === rcTab}" data-i="${i}">${tr(SUBS[i].name)}</button>`).join("");
  $("rc-tabs").querySelectorAll("button").forEach((b) => b.onclick = () => { rcTab = +b.dataset.i; store.set("rcTab", rcTab); window.renderCode(); });
  $("rc-body").innerHTML = ""; SUBS[rcTab].fn($("rc-body"));
};

/* 1. Line decoder: tap a piece of the line to see what it means. Lines with an example ("ex") get a
   "Try it with real values" box; lines with "like" show the KartRaces line that works the same way. */
function rcDecoder(el) {
  const LINES = cur().lines, key = "rcDec" + cur().sfx;
  let decIdx = store.get(key, 0);
  if (!(decIdx >= 0 && decIdx < LINES.length)) decIdx = 0;
  const L = LINES[decIdx];
  markLine(L.line, L.op);
  el.innerHTML = `<div class="pg rc">
    <div class="rc-head"><h2>${tr("Line decoder")}</h2><span class="budget">${decIdx + 1} / ${LINES.length}</span></div>
    <p class="lead">${tr("Tap each underlined piece to see what it means. Try to say the whole line in English, then reveal it.")}</p>
    <div>${opTag(L.op)}</div>
    <div class="rc-line" id="rc-line"></div>
    ${L.like ? `<p class="rc-like">${tr("Same idea in KartRaces:")} <code>${esc(L.like)}</code></p>` : ""}
    <div class="rc-meaning" id="rc-mean" aria-live="polite">${tr("Tap a piece of the line above.")}</div>
    <div class="rc-say" id="rc-say" hidden></div>
    ${L.ex ? `<div class="rc-ex" id="rc-ex" hidden><b>${tr("Try it with real values")}</b><ol>${L.ex.map((s) => `<li>${esc(tr(s))}</li>`).join("")}</ol></div>` : ""}
    <div class="rc-row"><button class="btn" id="rc-prev">‹ ${tr("Prev")}</button><button class="btn primary" id="rc-reveal">${tr("Reveal the whole line")}</button>${L.ex ? `<button class="btn" id="rc-exbtn" aria-expanded="false" aria-controls="rc-ex">${tr("Try it with real values")}</button>` : ""}<button class="btn push" id="rc-next">${tr("Next")} ›</button></div>
  </div>`;
  if (L.ex) $("rc-exbtn").onclick = () => { const x = $("rc-ex"); x.hidden = !x.hidden; $("rc-exbtn").setAttribute("aria-expanded", String(!x.hidden)); };
  const line = $("rc-line");
  L.toks.forEach((t) => {
    if (typeof t === "string") { line.appendChild(document.createTextNode(t)); return; }
    const b = document.createElement("button"); b.type = "button"; b.className = "rc-tok"; b.textContent = t[0];
    b.onclick = () => { line.querySelectorAll(".rc-tok").forEach((x) => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true");
      $("rc-mean").innerHTML = `<code>${esc(t[0])}</code> ${esc(tr(t[1]))}`; };
    b.setAttribute("aria-pressed", "false"); line.appendChild(b);
  });
  $("rc-reveal").onclick = () => { const s = $("rc-say"); s.hidden = false; s.textContent = tr(L.say); };
  const move = (d) => { store.set(key, (decIdx + d + LINES.length) % LINES.length); rcDecoder(el); };
  $("rc-prev").onclick = () => move(-1); $("rc-next").onclick = () => move(1);
}

/* 2. What does it say? Four readings, look-alike symbols as the wrong ones.
   Progress is saved on this device after every answer and every move (store key "rcQuiz"):
     order: the question order (indexes into CODE_LINES)   perm: the on-screen option order for each question
     ans:   the option picked for each answered question (index into L.opts; 0 is the right one)
     i:     the question showing; i === order.length means the results page.
   Prev / Next move freely (unanswered questions can be skipped) and the numbered bar jumps to any question.
   An answered question stays answered: going back shows what you picked and the feedback. */
/* Each machine has its own round (key "rcQuiz" + the machine's sfx). */
let quiz = null;
const quizzes = {};
const permFor = () => shuffle([0, 1, 2, 3]);
function newQuiz(ks) {
  const order = shuffle(ks || cur().lines.map((_, i) => i));
  quiz = { order, perm: Object.fromEntries(order.map((k) => [k, permFor()])), ans: {}, i: 0 };
  quizzes[cur().id] = quiz;
  saveQuiz();
}
function saveQuiz() { store.set("rcQuiz" + cur().sfx, quiz); }
function loadQuiz() {
  const q = store.get("rcQuiz" + cur().sfx, null), n = cur().lines.length;
  const ok = q && Array.isArray(q.order) && q.order.length && q.order.every((k) => Number.isInteger(k) && k >= 0 && k < n)
    && q.perm && q.order.every((k) => Array.isArray(q.perm[k]) && q.perm[k].length === 4) && q.ans && typeof q.ans === "object"
    && Number.isInteger(q.i) && q.i >= 0 && q.i <= q.order.length;
  if (ok) { quiz = q; quizzes[cur().id] = q; } else newQuiz();
}
const qScore = () => quiz.order.filter((k) => quiz.ans[k] === 0).length;
const qDone = () => quiz.order.filter((k) => quiz.ans[k] != null).length;
const qMissed = () => quiz.order.filter((k) => quiz.ans[k] != null && quiz.ans[k] !== 0);
function rcQuiz(el) {
  quiz = quizzes[cur().id] || null;
  if (!quiz) loadQuiz();
  const LINES = cur().lines;
  const N = quiz.order.length, go = (i) => { quiz.i = Math.max(0, Math.min(N, i)); saveQuiz(); rcQuiz(el); };
  const bar = `<nav class="rc-qbar" aria-label="${tr("Questions")}">${quiz.order.map((k, j) => { const a = quiz.ans[k];
    const st = a == null ? "" : a === 0 ? " rc-qok" : " rc-qno";
    return `<button class="rc-qn${st}" data-q="${j}" aria-current="${j === quiz.i ? "step" : "false"}" title="${tr("Question")} ${j + 1}${a == null ? "" : a === 0 ? " · " + tr("right") : " · " + tr("wrong")}">${j + 1}</button>`; }).join("")}<button class="rc-qn rc-qres" data-q="${N}" aria-current="${quiz.i === N ? "step" : "false"}">${tr("Results")}</button></nav>`;
  const wire = () => el.querySelectorAll("[data-q]").forEach((b) => b.onclick = () => go(+b.dataset.q));

  if (quiz.i >= N) {
    markLine(null);
    const miss = qMissed(), left = N - qDone();
    const list = miss.map((k) => `<li><code>${esc(LINES[k].line)}</code><br><span class="rc-small">${esc(tr(LINES[k].say))}</span></li>`).join("");
    el.innerHTML = `<div class="pg rc"><div class="rc-head"><h2>${tr("What does it say?")}</h2><span class="budget">${tr("Results")}</span></div>${bar}
      <p class="rc-score">${tr("Score")}: ${qScore()} / ${N}</p>
      ${left ? `<p class="lead">${tr("{0} not answered yet. Tap a grey number above to go back to it.", left)}</p>` : ""}
      ${list ? `<p class="lead">${tr("The ones to look at again:")}</p><ul class="rc-miss">${list}</ul>` : (left ? "" : `<p class="lead">${tr("Every line right.")}</p>`)}
      <div class="rc-row"><button class="btn" id="rc-qback">‹ ${tr("Back to the questions")}</button>${miss.length ? `<button class="btn" id="rc-retry">${tr("Only the missed ones")}</button>` : ""}<button class="btn primary push" id="rc-again">${tr("Start again")}</button></div></div>`;
    wire();
    $("rc-qback").onclick = () => { const first = quiz.order.findIndex((k) => quiz.ans[k] == null); go(first >= 0 ? first : N - 1); };
    $("rc-again").onclick = () => { if (qDone() && !confirm(tr("Start again? Your answers in this round will be cleared."))) return; newQuiz(); rcQuiz(el); };
    if ($("rc-retry")) $("rc-retry").onclick = () => { newQuiz(qMissed()); rcQuiz(el); };
    return;
  }

  const k = quiz.order[quiz.i], L = LINES[k], picked = quiz.ans[k];
  markLine(L.line, L.op);
  const opts = quiz.perm[k].map((j) => ({ j, t: L.opts[j][0], fb: L.opts[j][1], ok: j === 0 }));
  el.innerHTML = `<div class="pg rc">
    <div class="rc-head"><h2>${tr("What does it say?")}</h2><span class="budget">${quiz.i + 1} / ${N} · ${tr("Score")} ${qScore()} · ${tr("{0} answered", qDone())}</span></div>
    ${bar}
    <p class="lead">${tr("Pick the plain-English reading of this line.")}</p>
    <div>${opTag(L.op)}</div>
    <div class="rc-line"><code class="rc-plain">${esc(L.line)}</code></div>
    <div class="rc-opts" id="rc-opts">${opts.map((o) => `<button class="btn rc-opt" data-j="${o.j}">${esc(tr(o.t))}</button>`).join("")}</div>
    <div class="rc-fb" id="rc-fb" aria-live="polite"></div>
    <div class="rc-row"><button class="btn" id="rc-qprev"${quiz.i === 0 ? " disabled" : ""}>‹ ${tr("Prev")}</button><button class="btn primary push" id="rc-qnext">${quiz.i === N - 1 ? tr("Results") : picked == null ? tr("Skip") : tr("Next")} ›</button></div>
  </div>`;
  wire();
  const show = (j) => {
    const o = opts.find((x) => x.j === j);
    $("rc-opts").querySelectorAll("button").forEach((x) => { const xj = +x.dataset.j; if (xj === 0) x.classList.add("rc-right"); else if (xj === j) x.classList.add("rc-wrong"); x.disabled = xj !== j && xj !== 0; });
    $("rc-fb").innerHTML = `<span class="${o.ok ? "rc-good" : "rc-bad"}">${esc(tr(o.fb))}</span>${o.ok ? "" : `<br><span class="rc-small">${tr("The line says")}: ${esc(tr(L.say))}</span>`}`
      + (L.like ? `<p class="rc-like">${tr("Same idea in KartRaces:")} <code>${esc(L.like)}</code></p>` : "")
      + (L.ex && !o.ok ? `<div class="rc-ex"><b>${tr("Try it with real values")}</b><ol>${L.ex.map((s) => `<li>${esc(tr(s))}</li>`).join("")}</ol></div>` : "");
    $("rc-qnext").textContent = (quiz.i === N - 1 ? tr("Results") : tr("Next")) + " ›";
  };
  if (picked != null) show(picked);
  $("rc-opts").querySelectorAll("button").forEach((b) => b.onclick = () => {
    if (quiz.ans[k] != null) return;
    quiz.ans[k] = +b.dataset.j; saveQuiz();
    show(quiz.ans[k]);
    const sc = el.querySelector(".rc-head .budget"); if (sc) sc.textContent = `${quiz.i + 1} / ${N} · ${tr("Score")} ${qScore()} · ${tr("{0} answered", qDone())}`;
    const nb = el.querySelector(`.rc-qn[data-q="${quiz.i}"]`); if (nb) nb.classList.add(quiz.ans[k] === 0 ? "rc-qok" : "rc-qno");
    $("rc-qnext").focus();
  });
  $("rc-qprev").onclick = () => go(quiz.i - 1);
  $("rc-qnext").onclick = () => go(quiz.i + 1);
}

/* Where each machine is in Build the line and the stepper: kept in memory as well as on this device,
   so Next still works when storage is blocked (private windows). */
const placeMem = {};
const getPlace = (k) => (k in placeMem ? placeMem[k] : store.get(k, 0));
const setPlace = (k, v) => { placeMem[k] = v; store.set(k, v); };

/* 3. Build the line: tap tiles in order. Tap a placed tile to take it back.
   Each machine keeps its own place (key "rcTile" + the machine's sfx). */
function rcTiles(el) {
  const TILES = cur().tiles, key = "rcTile" + cur().sfx;
  let tileIdx = getPlace(key);
  if (!(tileIdx >= 0 && tileIdx < TILES.length)) tileIdx = 0;
  const T = TILES[tileIdx];
  markLine(null);   /* no highlight here: it would show the answer */
  const pool = shuffle([...T.ans, ...T.extra].map((t, i) => ({ t, id: i })));
  let got = [];
  el.innerHTML = `<div class="pg rc">
    <div class="rc-head"><h2>${tr("Build the line")}</h2><span class="budget">${tileIdx + 1} / ${TILES.length}</span></div>
    <p class="lead">${tr("Tap the tiles in order to write this in B. Tap a tile in your answer to take it back. Two tiles are spares you won't need.")}</p>
    <p class="rc-task">${esc(tr(T.en))}</p>
    <div class="rc-answer" id="rc-ans" aria-label="${tr("Your answer")}"></div>
    <div class="rc-pool" id="rc-pool"></div>
    <div class="rc-fb" id="rc-tfb" aria-live="polite"></div>
    <div class="rc-row"><button class="btn" id="rc-tprev">‹ ${tr("Prev")}</button><button class="btn" id="rc-tclear">${tr("Clear")}</button><button class="btn" id="rc-tshow">${tr("Show answer")}</button><button class="btn primary" id="rc-tcheck">${tr("Check")}</button><button class="btn push" id="rc-tnext">${tr("Next")} ›</button></div>
  </div>`;
  const draw = () => {
    $("rc-ans").innerHTML = got.length ? got.map((p, i) => `<button class="rc-tile" data-a="${i}">${esc(p.t)}</button>`).join("") : `<span class="rc-ph">${tr("Your line appears here")}</span>`;
    $("rc-pool").innerHTML = pool.map((p) => got.includes(p) ? `<span class="rc-tile rc-used">${esc(p.t)}</span>` : `<button class="rc-tile" data-p="${p.id}">${esc(p.t)}</button>`).join("");
    $("rc-ans").querySelectorAll("button").forEach((b) => b.onclick = () => { got.splice(+b.dataset.a, 1); $("rc-tfb").textContent = ""; draw(); });
    $("rc-pool").querySelectorAll("button").forEach((b) => b.onclick = () => { got.push(pool.find((p) => p.id === +b.dataset.p)); $("rc-tfb").textContent = ""; draw(); });
  };
  $("rc-tcheck").onclick = () => {
    const fb = $("rc-tfb");
    if (!got.length) { fb.innerHTML = `<span class="rc-bad">${tr("Tap some tiles first.")}</span>`; return; }
    const ok = got.map((p) => p.t).join(" ") === T.ans.join(" ");
    fb.innerHTML = ok ? `<b class="rc-good">${tr("Correct")}</b> <code>${esc(T.ans.join(" "))}</code>`
      : `<b class="rc-bad">${tr("Not yet")}</b> ${tr("Check := (changes) against = (asks), and which end of the list each operator works on.")}`;
  };
  $("rc-tshow").onclick = () => { $("rc-tfb").innerHTML = `${tr("Answer")}: <code>${esc(T.ans.join(" "))}</code>`; };
  $("rc-tclear").onclick = () => { got = []; $("rc-tfb").textContent = ""; draw(); };
  const move = (d) => { setPlace(key, (tileIdx + d + TILES.length) % TILES.length); rcTiles(el); };
  $("rc-tprev").onclick = () => move(-1); $("rc-tnext").onclick = () => move(1);
  draw();
}

/* 4. Operation stepper: walk through one operation, line by line, with the state beside it.
   Each machine keeps its own operation and step (keys "rcOp" / "rcStep" + the machine's sfx). */
function rcStepper(el) {
  const STEPS = cur().steps, kOp = "rcOp" + cur().sfx, kStep = "rcStep" + cur().sfx;
  let stepOp = getPlace(kOp), stepK = getPlace(kStep);
  if (!(stepOp >= 0 && stepOp < STEPS.length)) { stepOp = 0; stepK = 0; }
  if (!(stepK >= 0 && stepK < STEPS[stepOp].steps.length)) stepK = 0;
  const save = () => { setPlace(kOp, stepOp); setPlace(kStep, stepK); };   /* reopen on the same operation and step */
  save();
  const O = STEPS[stepOp], S = O.steps[stepK];
  markLine(O.code[S.at], O.name);
  let state = null; for (let j = stepK; j >= 0 && !state; j--) state = O.steps[j].s;
  const changed = S.s ? (S.ch || []) : [];
  el.innerHTML = `<div class="pg rc">
    <div class="rc-head"><h2>${tr("Operation stepper")}</h2><span class="budget">${tr("Step")} ${stepK + 1} / ${O.steps.length}</span></div>
    <div class="rc-ops" id="rc-ops">${STEPS.map((o, i) => `<button class="btn sm" aria-pressed="${i === stepOp}" data-o="${i}">${esc(o.name)}</button>`).join("")}</div>
    <p class="rc-call"><code>${esc(O.call)}</code></p>
    <p class="rc-small"><b>${tr("Before")}:</b> ${esc(tr(O.before))}</p>
    <div class="rc-grid">
      <pre class="rc-code">${O.code.map((l, j) => `<span class="${j === S.at ? "rc-hl" : ""}">${esc(l)}</span>`).join("")}</pre>
      <div>
        <div class="rc-note" aria-live="polite">${esc(tr(S.n))}</div>
        <table class="rc-state"><caption>${S.s && stepK === O.steps.length - 1 ? tr("State after the call") : tr("State")}</caption>${Object.entries(state).map(([k, v]) => `<tr class="${changed.includes(k) ? "rc-ch" : ""}"><th>${esc(k)}</th><td>${esc(v || "–")}</td></tr>`).join("")}</table>
      </div>
    </div>
    <div class="rc-row"><button class="btn" id="rc-sback"${stepK === 0 ? " disabled" : ""}>‹ ${tr("Back")}</button><button class="btn" id="rc-sstart">${tr("Start over")}</button><button class="btn primary push" id="rc-snext">${stepK === O.steps.length - 1 ? tr("Next operation") + " ›" : tr("Next step") + " ›"}</button></div>
  </div>`;
  $("rc-ops").querySelectorAll("button").forEach((b) => b.onclick = () => { stepOp = +b.dataset.o; stepK = 0; save(); rcStepper(el); });
  $("rc-sback").onclick = () => { if (stepK > 0) { stepK--; save(); rcStepper(el); } };
  $("rc-sstart").onclick = () => { stepK = 0; save(); rcStepper(el); };
  $("rc-snext").onclick = () => { if (stepK < O.steps.length - 1) stepK++; else { stepOp = (stepOp + 1) % STEPS.length; stepK = 0; } save(); rcStepper(el); };
}

/* app.js ran setMode() on start-up before this file existed, so render now if the tab was left open. */
if (document.body.dataset.mode === "code") window.renderCode();
})();
