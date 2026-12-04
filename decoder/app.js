"use strict";
/* ChessTournament Decoder: views, a JS copy of the machine (for the simulator and visuals), and the ProB animation guide. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const LINES = SRC.split("\n");
const ABIL = Object.fromEntries(PLAYERS.map((p, i) => [p, i + 1]));
const PAIRS_T = [["red", "blue"], ["red", "green"], ["blue", "green"]];
const store = {
  get(k, d) { try { const v = localStorage.getItem("ctd:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("ctd:" + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
};

/* ================= The machine, in JavaScript (same checks, same order) ================= */
function init() { return { phase: "teamSelection", teamOf: {}, matches: [], playerScore: Object.fromEntries(PLAYERS.map((p) => [p, 0])), teamScore: { red: 0, blue: 0, green: 0 } }; }
const membersOf = (s, t) => PLAYERS.filter((p) => s.teamOf[p] === t);
const domTeam = (s) => PLAYERS.filter((p) => p in s.teamOf);
const ranTeam = (s) => TEAMS.filter((t) => Object.values(s.teamOf).includes(t));
const gamesOf = (s, p) => s.matches.filter(([a, b]) => a === p || b === p).length;
const gamesBetween = (s, t1, t2) => s.matches.filter(([a, b]) => (s.teamOf[a] === t1 && s.teamOf[b] === t2) || (s.teamOf[a] === t2 && s.teamOf[b] === t1)).length;
const scheduled = (s, a, b) => s.matches.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
const OPS = {
  setPlayers(s, tt, members) {
    if (s.phase !== "teamSelection") return { report: "wrongPhase", at: 57 };
    if (membersOf(s, tt).length) return { report: "teamNotEmpty", at: 59 };
    if (members.length !== 4) return { report: "notFourPlayers", at: 61 };
    if (members.some((p) => p in s.teamOf)) return { report: "playerAlreadyInTeam", at: 63 };
    if (!Object.keys(s.teamOf).length) { members.forEach((p) => { s.teamOf[p] = tt; }); return { report: "success", at: 65 }; }
    const used = ranTeam(s), leftT = TEAMS.filter((t) => !used.includes(t) && t !== tt);
    const leftP = PLAYERS.filter((p) => !(p in s.teamOf) && !members.includes(p));
    members.forEach((p) => { s.teamOf[p] = tt; }); leftP.forEach((p) => { s.teamOf[p] = leftT[0]; });
    s.phase = "matchSetup";
    return { report: "teamsCompleted", at: 68 };
  },
  setupMatch(s, p1, p2) {
    if (s.phase !== "matchSetup") return { report: "wrongPhase", at: 81 };
    if (s.teamOf[p1] === s.teamOf[p2]) return { report: "sameTeam", at: 83 };
    if (scheduled(s, p1, p2)) return { report: "alreadyScheduled", at: 85 };
    if (gamesOf(s, p1) === 6 || gamesOf(s, p2) === 6) return { report: "playerHasSixMatches", at: 87 };
    if (gamesBetween(s, s.teamOf[p1], s.teamOf[p2]) === 12) return { report: "teamsHaveTwelveMatches", at: 89 };
    s.matches.push([p1, p2]);
    return { report: "success", at: 91 };
  },
  undo(s) {
    if (!s.matches.length) return { report: "failure", at: 101 };
    s.matches.pop(); return { report: "success", at: 103 };
  },
  proceedOk: (s) => PAIRS_T.every(([a, b]) => gamesBetween(s, a, b) === 12) && PLAYERS.every((p) => gamesOf(s, p) === 6),
  proceed(s) {
    if (s.phase !== "matchSetup") return { report: "wrongPhase", at: 111 };
    if (OPS.proceedOk(s)) { s.phase = "gamePlay"; return { report: "success", at: 113 }; }
    return { report: "failure", at: 116 };
  },
  nextGame(s) {
    if (s.phase !== "gamePlay" || !s.matches.length) return { report: "failure", at: 123 };
    const [p1, p2] = s.matches[0], w = ABIL[p1] < ABIL[p2] ? p1 : p2;
    s.playerScore[w] += 1; s.teamScore[s.teamOf[w]] += 1; s.matches.shift();
    return { report: "success", at: w === p1 ? 130 : 133, note: `${p1} vs ${p2}: ${w} wins` };
  },
  restartOk: (s) => s.phase === "gamePlay" && !s.matches.length,
  restart(s) {
    if (!OPS.restartOk(s)) return { report: null, at: 145, blocked: true };
    s.phase = "teamSelection"; s.teamOf = {}; PLAYERS.forEach((p) => { s.playerScore[p] = 0; }); TEAMS.forEach((t) => { s.teamScore[t] = 0; });
    return { report: null, at: 147 };
  },
  playerScores: (s, tt) => ({ out: membersOf(s, tt).map((p) => [p, s.playerScore[p]]), at: 157 })
};
const fmtFn = (pairs) => "{" + pairs.map(([a, b]) => `${a}|->${b}`).join(", ") + "}";
function invariants(s) {
  const mx = (arr) => Math.max(0, ...arr);
  return [
    [29, "phase : PHASES", PHASES.includes(s.phase), s.phase],
    [30, "teamOf : PLAYERS +-> TEAMS", Object.entries(s.teamOf).every(([p, t]) => PLAYERS.includes(p) && TEAMS.includes(t)), `${domTeam(s).length} of 12 placed`],
    [31, "matches : seq(PLAYERS * PLAYERS)", s.matches.every((m) => m.length === 2 && m.every((p) => PLAYERS.includes(p))), `size ${s.matches.length}`],
    [32, "playerScore : PLAYERS --> 0..6", PLAYERS.every((p) => s.playerScore[p] >= 0 && s.playerScore[p] <= 6), `max ${mx(Object.values(s.playerScore))}`],
    [33, "teamScore : TEAMS --> 0..24", TEAMS.every((t) => s.teamScore[t] >= 0 && s.teamScore[t] <= 24), `max ${mx(Object.values(s.teamScore))}`],
    [34, "card(membersOf(tt)) <= 4 for every team", TEAMS.every((t) => membersOf(s, t).length <= 4), TEAMS.map((t) => `${t} ${membersOf(s, t).length}`).join(" · ")],
    [35, "every match is between different teams", s.matches.every(([a, b]) => a in s.teamOf && b in s.teamOf && s.teamOf[a] !== s.teamOf[b]), `${s.matches.length} pairs checked`],
    [36, "gamesOf(pp) <= 6 for every player", PLAYERS.every((p) => gamesOf(s, p) <= 6), `max ${mx(PLAYERS.map((p) => gamesOf(s, p)))}`],
    [37, "gamesBetween(t1, t2) <= 12", PAIRS_T.every(([a, b]) => gamesBetween(s, a, b) <= 12), PAIRS_T.map(([a, b]) => gamesBetween(s, a, b)).join(" · ")],
    [38, "phase /= teamSelection => dom(teamOf) = PLAYERS", s.phase === "teamSelection" || domTeam(s).length === 12, s.phase === "teamSelection" ? "left side false" : `${domTeam(s).length} placed`]
  ];
}
function buildPreset(k) {
  const s = init();
  if (k === "start") return s;
  OPS.setPlayers(s, "red", RED4); if (k === "red") return s;
  OPS.setPlayers(s, "blue", BLUE4); if (k === "teams") return s;
  TRACE.slice(0, k === "half" ? 18 : 36).forEach(([a, b]) => OPS.setupMatch(s, a, b)); if (k === "half" || k === "scheduled") return s;
  OPS.proceed(s);
  for (let i = 0; i < (k === "mid" ? 10 : 36); i++) OPS.nextGame(s);
  return s;
}
const PRESETS = [["start", "Start"], ["red", "Red team set"], ["teams", "Teams complete"], ["half", "18 matches"], ["scheduled", "All 36 scheduled"], ["mid", "10 games played"], ["done", "All games played"]];

let S = buildPreset(store.get("preset", "half"));
let LOG = [];
const U = { p1: "Alice", p2: "Dennis", tt: "blue", mem: ["Bob", "Eloise", "Hugo", "Kate"], mt: "red", rt: "red", thirdStep: 0, seq: null, seqMsg: "", spTt: "red", spMem: [], simP1: "Alice", simP2: "Eloise", simSc: "red", dec: store.get("dec", 0), regions: true, notes: store.get("notes", false), focus: null, order: "team", layers: [true, true, true, true, true, true], tests: null };

function run(label, fn) {
  const r = fn(S);
  LOG.unshift({ label, ...r });
  LOG = LOG.slice(0, 120);
  render();
  return r;
}
function setPreset(k) { S = buildPreset(k); store.set("preset", k); U.seq = null; LOG.unshift({ label: `state set to “${PRESETS.find((p) => p[0] === k)[1]}”`, preset: true }); render(); }

/* ================= Small HTML helpers ================= */
const tcls = (t) => (t ? "t-" + t : "");
const plChip = (p, s = S, extra = "") => `<span class="pl ${tcls(s.teamOf[p])} ${extra}"><b>${ABIL[p]}</b>${p}</span>`;
const repChip = (r) => r ? `<span class="chip ${r === "success" || r === "teamsCompleted" ? "ok" : "bad"}">${r}</span>` : `<span class="chip">no report</span>`;
/* lineLink takes a v1 line number and shows it as the line of the version on screen; rawLink takes a shown line. */
const rawLink = (n, txt) => `<button class="lnk" data-goline="${n}">${txt || "line " + n}</button>`;
const lineLink = (n, txt) => rawLink(M(n), typeof txt === "number" ? M(txt) : txt == null ? undefined : mapStr(txt));
/* Rewrites "line 38" in text written for v1 so it points at the same line in the Animation version */
function mapProse(root) {
  if (!ANIM || !root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (t) => /\blines? \d/.test(t.nodeValue) && !t.parentElement.closest(".cl-line, .ctxlines, .lnk, [data-nomap], .codeblk, pre:not(#codebox pre)") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
  const list = []; while (w.nextNode()) list.push(w.currentNode);
  list.forEach((t) => { if (MAPPED.has(t)) return; MAPPED.add(t); t.nodeValue = mapStr(t.nodeValue); });
}
/* each text node is rewritten once, whenever it appears (some views draw after render() returns) */
const MAPPED = new WeakSet();
if (ANIM) new MutationObserver((recs) => recs.forEach((r) => r.addedNodes.forEach((nd) => {
  if (nd.nodeType === 1) mapProse(nd); else if (nd.nodeType === 3 && nd.parentElement) mapProse(nd.parentElement);
}))).observe(document.body, { childList: true, subtree: true });
/* Decoder lines: the v1 ones (mapped) plus, in the Animation version, the extra ones */
const DECV = ANIM ? DEC.concat(DEC2).sort((a, b) => dline(a) - dline(b)) : DEC;
function dline(d) { return d.v2only ? d.line : M(d.line); }
const lineNote = (n) => { const o = INV(n); return o == null ? LN2[n] : o === 50 && ANIM ? (LN[50] || "") + LN50_EXTRA : LN[o]; };
const sel = (id, opts, val) => `<select id="${id}">${opts.map((o) => `<option${o === val ? " selected" : ""}>${o}</option>`).join("")}</select>`;
const pairHTML = ([a, b], i, cls = "") => `<span class="pair ${cls}"><i>${i}</i><span class="dot" style="background:var(--${S.teamOf[a] || "muted"})"></span>${a} ↦ ${b}<span class="dot" style="background:var(--${S.teamOf[b] || "muted"})"></span></span>`;
function stateBar() {
  const k = store.get("preset", "half");
  return `<div class="statebar"><span class="eyebrow">State</span>${PRESETS.map(([id, l]) => `<button class="btn" data-preset="${id}" aria-pressed="${LOG.length && !LOG[0].preset ? "false" : String(id === k)}">${l}</button>`).join("")}
  <span class="sum"><span class="phasepill">${S.phase}</span> · ${S.matches.length} matches · scores ${TEAMS.map((t) => `${t} ${S.teamScore[t]}`).join(" / ")} · <a href="#sim">change it in the Simulator</a></span></div>`;
}

/* ================= Tokenizer for the Code tab ================= */
const SYMS = ["<--", ">->>", "+->", "-->", "|->", "<-", "<|", "<+", "<:", "/:", "<=", "=>", "==", ":=", "||", "/=", "\\/", "/\\", "..", "[]", "{}", "!", "~", "&", ":", "=", "*", "+", "-", "<", ">", "|", "(", ")", "{", "}", "[", "]", ",", ";", "."];
const CLAUSES = new Set(["MACHINE", "SETS", "CONSTANTS", "PROPERTIES", "VARIABLES", "INVARIANT", "INITIALISATION", "DEFINITIONS", "OPERATIONS"]);
const KWS = new Set(["PRE", "THEN", "IF", "ELSIF", "ELSE", "END", "BEGIN", "LET", "BE", "IN", "or"]);
const BUILTINS = new Set(["card", "dom", "ran", "POW", "seq", "front", "tail", "first", "prj1", "prj2", "size"]);
const KIND = {};
["PLAYERS", "TEAMS", "PHASES", "REPORTS"].forEach((x) => KIND[x] = "set");
[...PLAYERS, ...TEAMS, ...PHASES, ...REPORTS].forEach((x) => KIND[x] = "elem");
["ability", "phase", "teamOf", "matches", "playerScore", "teamScore"].forEach((x) => KIND[x] = "cv");
["membersOf", "gamesOf", "gamesBetween"].forEach((x) => KIND[x] = "def");
["setPlayers", "setupMatch", "undo", "proceed", "nextGame", "restart", "playerScores"].forEach((x) => KIND[x] = "op");
["report", "scores", "members", "tt", "pp", "t1", "t2", "p1", "p2", "pos"].forEach((x) => KIND[x] = "io");
KIND.ChessTournament = "nm";
if (ANIM) { ["playerAt", "teamRow", "teamImg", "isNext", "isScheduled", "inSameTeam", "ANIMATION_FUNCTION_DEFAULT", "ANIMATION_FUNCTION1", "ANIMATION_FUNCTION2", "ANIMATION_FUNCTION3", "ANIMATION_FUNCTION4", "ANIMATION_FUNCTION5", "ANIMATION_FUNCTION6"].forEach((x) => KIND[x] = "def"); Object.keys(GL2).forEach((k) => { if (!GL[k]) GL[k] = GL2[k]; }); }
const CAT = { cl: "Clauses", kw: "Keywords", sym: "Symbols", bi: "Built-ins", set: "Sets", elem: "Set elements", cv: "Constant & variables", def: "Definitions", op: "Operations", io: "Inputs, outputs & bound names", num: "Numbers", com: "Comments" };
if (ANIM) CAT.str = "Strings";
function tokenize() {
  const out = []; let inCom = false;
  LINES.forEach((line, li) => {
    const n = li + 1, toks = []; let i = 0;
    while (i < line.length) {
      if (inCom) {
        const e = line.indexOf("*/", i);
        if (e < 0) { toks.push({ t: line.slice(i), c: "com" }); i = line.length; } else { toks.push({ t: line.slice(i, e + 2), c: "com" }); i = e + 2; inCom = false; }
        continue;
      }
      const ch = line[i];
      if (line.startsWith("/*", i)) { inCom = true; continue; }
      if (ch === '"') { const e = line.indexOf('"', i + 1), j = e < 0 ? line.length : e + 1; toks.push({ t: line.slice(i, j), c: "str" }); i = j; continue; }
      if (/\s/.test(ch)) { let j = i; while (j < line.length && /\s/.test(line[j])) j++; toks.push({ t: line.slice(i, j), c: "ws" }); i = j; continue; }
      if (/[A-Za-z_]/.test(ch)) {
        let j = i; while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) j++;
        const w = line.slice(i, j);
        if (/^ANIMATION_IMG\d+$/.test(w)) { toks.push({ t: w, c: "def" }); i = j; continue; }
        const c = CLAUSES.has(w) || (w === "END" && n === LINES.length) ? "cl" : KWS.has(w) ? "kw" : BUILTINS.has(w) ? "bi" : KIND[w] || "io";
        toks.push({ t: w, c }); i = j; continue;
      }
      if (/[0-9]/.test(ch)) { let j = i; while (j < line.length && /[0-9]/.test(line[j])) j++; toks.push({ t: line.slice(i, j), c: "num" }); i = j; continue; }
      const sy = SYMS.find((x) => line.startsWith(x, i));
      if (sy) { toks.push({ t: sy, c: "sym" }); i += sy.length; continue; }
      toks.push({ t: ch, c: "sym" }); i++;
    }
    out.push(toks);
  });
  return out;
}
const TOKS = tokenize();
function gloss(t, c, n2) {
  if (c === "str") return ["String", `The STRING value ${t}. In an animation function ProB shows it as text${/png"$/.test(t) ? "; in ANIMATION_IMGn it is the path of the picture, relative to the .mch file" : ""}.`];
  const im = /^ANIMATION_IMG(\d+)$/.exec(t); if (im) return ["ProB animation", `The picture for the value ${im[1]}: wherever an ANIMATION_FUNCTION gives a cell the integer ${im[1]}, ProB draws this image file.`];
  if (c === "com") return ["Comment", "Text between /* and */ is a comment. Atelier B and ProB skip it completely."];
  if (c === "num") return ["Number", `The integer ${t}.${ANIM && INV(n2) == null && CT_IMG[t] ? ` As a cell value it means picture ANIMATION_IMG${t}.` : ""}`];
  const n = INV(n2);
  if (n == null) {
    if (SCOPED2[t]) { const hit = SCOPED2[t].find(([a, b]) => n2 >= a && n2 <= b); if (hit) return [hit[2], hit[3]]; }
    if (t === "=" && /==/.test(LINES[n2 - 1]) === false) return ["Symbol", "Equality: inside {r,c,v | …} it fixes the row, the column or the value."];
    return GL[t] || ["", ""];
  }
  if (t === "END" && n2 === LINES.length) return ["Clause", "The final END closes the whole machine."];
  if (GLX[n + "|" + t]) return GLX[n + "|" + t];
  if (SCOPED[t]) { const hit = SCOPED[t].find(([a, b]) => n >= a && n <= b); if (hit) return [hit[2], hit[3]]; }
  return GL[t] || ["", ""];
}

/* ================= Popover ================= */
const pop = $("#pop");
let popAnchor = null;
function showPop(anchor, html) {
  pop.innerHTML = html; mapProse(pop); pop.hidden = false; popAnchor = anchor;
  const r = anchor.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
  let x = r.left + window.scrollX, y = r.bottom + window.scrollY + 8;
  x = Math.min(x, window.scrollX + document.documentElement.clientWidth - pw - 16); x = Math.max(window.scrollX + 16, x);
  if (r.bottom + ph + 16 > window.innerHeight && r.top - ph - 8 > 0) y = r.top + window.scrollY - ph - 8;
  pop.style.left = x + "px"; pop.style.top = y + "px";
  const xb = pop.querySelector(".x"); if (xb) xb.onclick = hidePop;
}
function hidePop() { pop.hidden = true; if (popAnchor) popAnchor.classList.remove("on"); popAnchor = null; }
document.addEventListener("keydown", (e) => { if (e.key === "Escape") hidePop(); });
document.addEventListener("click", (e) => { if (!pop.hidden && !pop.contains(e.target) && !e.target.closest(".tk, .no")) hidePop(); });
window.addEventListener("resize", hidePop);

/* ================= Tabs & routing ================= */
/* A host page can set window.CT_NO_CODE = true to leave out the Whole code tab; line links then open a popup instead. */
const NO_CODE = !!window.CT_NO_CODE, NO_VIVA = !!window.CT_NO_VIVA;
const TABS = [["overview", "Overview"], ["code", "Whole code"], ["decoder", "Line decoder"], ["visual", "Visualise"], ["sim", "Simulator"], ["animation", "Animation guide"], ["viva", "Viva Prep"]].filter(([id]) => !(NO_CODE && id === "code") && !(NO_VIVA && id === "viva"));
$("#tabs").innerHTML = TABS.map(([id, l]) => `<a href="#${id}" data-tab="${id}">${l}</a>`).join("");
/* Which machine the page explains: v1 (Normal) or v2 (Animation). Switching reloads, because the line numbers of everything change. */
$(".top .wrap").insertAdjacentHTML("beforeend", `<div class="ver" role="group" aria-label="Machine version">${[["normal", "Normal Version"], ["anim", "Animation Version"]].map(([k, l]) => `<button type="button" data-ver="${k}" aria-pressed="${String((k === "anim") === ANIM)}">${l}</button>`).join("")}</div>`);
/* Full screen: only offered where the browser allows it (not on iPhone Safari, nor in a frame that doesn't permit it). Key: F. */
(() => {
  const d = document, on = () => d.fullscreenElement || d.webkitFullscreenElement;
  if (!(d.fullscreenEnabled || d.webkitFullscreenEnabled)) return;
  const ICON_IN = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>`;
  const ICON_OUT = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>`;
  $(".top .wrap").insertAdjacentHTML("beforeend", `<button type="button" class="fsbtn" id="fsbtn"></button>`);
  const b = $("#fsbtn");
  const paint = () => { const f = !!on(); b.innerHTML = f ? ICON_OUT : ICON_IN; b.title = f ? "Exit full screen (F)" : "Full screen (F)"; b.setAttribute("aria-label", b.title); b.setAttribute("aria-pressed", String(f)); };
  const toggle = () => {
    const r = d.documentElement;
    try {
      if (on()) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
      else { const p = (r.requestFullscreen || r.webkitRequestFullscreen).call(r); if (p && p.catch) p.catch(() => {}); }
    } catch (e) { /* the browser refused */ }
  };
  b.onclick = toggle;
  d.addEventListener("fullscreenchange", paint); d.addEventListener("webkitfullscreenchange", paint);
  d.addEventListener("keydown", (e) => { if ((e.key === "f" || e.key === "F") && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.closest("input, select, textarea, [contenteditable]")) { e.preventDefault(); toggle(); } });
  paint();
})();
$$(".ver button").forEach((b) => { b.onclick = () => { if ((b.dataset.ver === "anim") === ANIM) return; store.set("version", b.dataset.ver); location.reload(); }; });
$(".brand .mk").innerHTML = ["red", "red", "red", "red", "blue", "blue", "blue", "blue", "green", "green", "green", "green"].map((t) => `<i style="background:var(--${t})"></i>`).join("");
let current = "overview", pendingLine = null;
function route() {
  const h = location.hash.slice(1);
  const m = /^L(\d+)$/.exec(h);
  if (m && !NO_CODE) { pendingLine = +m[1]; current = "code"; } else if (TABS.some((t) => t[0] === h)) current = h;
  ["overview", "code", "decoder", "visual", "sim", "animation", "viva"].forEach((id) => { $("#v-" + id).hidden = id !== current; });
  document.body.dataset.tab = current;
  $$("#tabs a").forEach((a) => a.setAttribute("aria-current", a.dataset.tab === current ? "page" : "false"));
  hidePop(); render();
  if (!m) window.scrollTo(0, 0);
}
function goLine(n, anchor) {
  if (NO_CODE) {
    if (!anchor || !LINES[n - 1]) return;
    const dec = DECV.findIndex((d) => dline(d) === n), note = lineNote(n);
    const ctx = [n - 1, n, n + 1].filter((k) => k >= 1 && k <= LINES.length).map((k) => `${String(k).padStart(3)}  ${k === n ? "▸ " : "  "}${LINES[k - 1]}`).join("\n");
    showPop(anchor, `<div class="ph"><span class="tok">Line ${n}</span><span class="chip">${VER_NAME}</span><button class="x" aria-label="Close">×</button></div><div class="ctxlines">${esc(ctx)}</div>${note ? `<p>${esc(note)}</p>` : ""}${dec >= 0 ? `<div class="row small"><button class="lnk" data-godec="${dec}">Decode this line ›</button></div>` : ""}`);
    return;
  }
  pendingLine = n; if (current === "code") { render(); } else location.hash = "code";
}
window.addEventListener("hashchange", route);
document.addEventListener("click", (e) => {
  const g = e.target.closest("[data-goline]"); if (g) { e.preventDefault(); goLine(+g.dataset.goline, g); return; }
  const p = e.target.closest("[data-preset]"); if (p) { setPreset(p.dataset.preset); return; }
  const d = e.target.closest("[data-godec]"); if (d) { U.dec = +d.dataset.godec; store.set("dec", U.dec); hidePop(); location.hash = "decoder"; if (current === "decoder") render(); return; }
  const v = e.target.closest("[data-govis]"); if (v) { hidePop(); const k = v.dataset.govis; if (current !== "visual") location.hash = "visual"; setTimeout(() => { const el = $("#vc-" + k); if (el) el.scrollIntoView({ behavior: "smooth" }); }, 250); }
});
function render() {
  ({ overview: renderOverview, code: renderCode, decoder: renderDecoder, visual: renderVisual, sim: renderSim, animation: renderAnim, viva: renderViva })[current]();
  mapProse($("#v-" + current));
}

/* ================= Overview ================= */
const ANAT = [
  ["MACHINE", 5, 6, "The machine's name. Must match the file name."],
  ["SETS", 8, 14, "PLAYERS, TEAMS, PHASES and REPORTS, all enumerated."],
  ["CONSTANTS", 16, 17, "ability: the fixed ranking of the players."],
  ["PROPERTIES", 19, 23, "ability is a bijection onto 1..12, with its values."],
  ["VARIABLES", 25, 26, "phase, teamOf, matches, playerScore, teamScore."],
  ["INVARIANT", 28, 38, "5 typing lines plus the brief's 5 rules."],
  ["INITIALISATION", 40, 45, "Team selection, nobody placed, no matches, zero scores."],
  ["DEFINITIONS", 47, 50, "membersOf, gamesOf, gamesBetween."],
  ["OPERATIONS", 52, 158, "setPlayers, setupMatch, undo, proceed, nextGame, restart, playerScores."]
];
const OPMAP = [
  ["setPlayers", 53, ["success", "teamsCompleted", "teamNotEmpty", "notFourPlayers", "playerAlreadyInTeam"], ["wrongPhase"], ["wrongPhase"]],
  ["setupMatch", 77, ["wrongPhase"], ["success", "sameTeam", "alreadyScheduled", "playerHasSixMatches", "teamsHaveTwelveMatches"], ["wrongPhase"]],
  ["undo", 97, ["failure"], ["success", "failure"], ["success", "failure"]],
  ["proceed", 109, ["wrongPhase"], ["success", "failure"], ["wrongPhase"]],
  ["nextGame", 121, ["failure"], ["failure"], ["success", "failure"]],
  ["restart", 143, ["—not offered"], ["—not offered"], ["—offered once matches = []"]],
  ["playerScores", 153, ["—scores"], ["—scores"], ["—scores"]]
];
const BRIEF = [
  ["The 12 players", [9, 10]], ["Their relative ability", [17, 20, 21]], ["Team names", [11]], ["Current phase", [12, 26, 29, 41]],
  ["Team members: up to 4 each, initially none", [30, 34, 42]], ["Scheduled matches: different teams, ≤ 6 per player, ≤ 12 per pair of teams, initially none, ordered", [31, 35, 36, 37, 43]],
  ["Scores for players and teams, initially 0", [32, 33, 44, 45]], ["setPlayers (incl. auto-filling the third team)", [53, 69]], ["setupMatch", [77]], ["undo", [97]], ["proceed", [109]], ["nextGame (stronger player wins)", [121, 130]], ["restart", [143]], ["playerScores", [153]]
];
/* ANAT in the numbering of the version on screen */
const ANATV = ANAT.map(([k, a, b, t]) => k === "DEFINITIONS" && ANIM ? [k, 47, 155, "membersOf, gamesOf, gamesBetween, 6 helpers and the ProB animation."] : [k, M(a), M(b), t]);
const V2CHANGES = [
  ["Helper definitions", 52, 57, "playerAt, teamRow, teamImg, isNext, isScheduled, inSameTeam: small names the animation reads."],
  ["Layout comment", 59, 64, "Why every row uses fixed-width pictures, and what the image numbers mean."],
  ["ANIMATION_FUNCTION_DEFAULT", 65, 67, "The fixed text labels."],
  ["ANIMATION_FUNCTION1 to 4", 69, 81, "Phase, headers and names, team names, and all the numbers."],
  ["ANIMATION_IMG100 to 172", 83, 141, "51 picture files in the images folder, one per number."],
  ["ANIMATION_FUNCTION5", 144, 147, "Team badges."],
  ["ANIMATION_FUNCTION6", 149, 154, "The 12 × 12 match grid, in five layers joined with <+."],
  ["How to run it", 321, 335, "A comment in the test table: replaying the trace to reach game play in ProB."]
];
function v2Panel() {
  if (!ANIM) return `<div class="callout">This page explains the <b>Normal Version</b> (coursework v1). The <b>Animation Version</b> (coursework v2) is the same machine plus a ProB graphical animation: switch at the top of the page.</div>`;
  return `<div class="sec" data-nomap><div class="sec-head"><h2>What the Animation Version adds</h2><span class="muted small">coursework/v2 · ${LINES.length} lines, 120 more than the Normal Version</span></div>
    <div class="panel scroll-x"><table class="grid"><thead><tr><th>Added</th><th>Lines</th><th>What it is</th></tr></thead><tbody>
    ${V2CHANGES.map(([k, a, b, t]) => `<tr><td><b>${esc(k)}</b></td><td>${rawLink(a, a === b ? String(a) : a + "–" + b)}</td><td>${esc(t)}</td></tr>`).join("")}
    <tr><td><b>Line 50</b></td><td>${rawLink(50, "50")}</td><td>gamesBetween now ends with <code>;</code> because more definitions follow it.</td></tr></tbody></table>
    <p class="small muted" style="margin-top:10px">Nothing else changes: the same sets, constant, variables, invariant, initialisation and operations. So the Visualise and Simulator tabs work the same for both versions. Every line from OPERATIONS down is 105 lines further on, and the end of the test table 120 lines further on.</p>
    <div class="row" style="margin-top:10px"><a class="btn primary" href="#animation">See the animation run</a><button class="btn" data-goline="52">Read the new lines</button></div></div></div>`;
}
function renderOverview() {
  const el = $("#v-overview");
  el.innerHTML = `
  <div class="hero">
    <div class="sec"><span class="eyebrow">6SENG005W coursework · B method · ${VER_NAME}</span><h1>Every line of ChessTournament.mch, explained</h1>
    <p class="lead">${NO_CODE ? "Click any line number for that line in plain English, step" : "Read the whole machine with a popup on every symbol, step"} through the hard lines one piece at a time, watch each part work on a live tournament, and see how to add a ProB animation.</p></div>
    <div class="facts"><span><b>${LINES.length}</b>lines</span><span><b>4</b>sets</span><span><b>1</b>constant</span><span><b>5</b>variables</span><span><b>10</b>invariant lines</span><span><b>${ANIM ? 9 : 3}</b>definitions</span>${ANIM ? `<span><b>7</b>animation functions</span><span><b>51</b>pictures</span>` : ""}<span><b>7</b>operations</span><span><b>11</b>reports</span></div>
  </div>
  ${v2Panel()}
  <div class="sec"><div class="sec-head"><h2>Machine anatomy</h2><span class="muted small">Click a clause to open it in the code</span></div>
    <div class="anatomy">${ANATV.map(([k, a, b, t]) => `<button class="clause" data-goline="${a}"><span class="kw">${k}</span><span class="ln" data-nomap>lines ${a}–${b}</span><p>${t}</p></button>`).join("")}</div></div>
  <div class="sec"><div class="sec-head"><h2>Set cheat sheet</h2><span class="muted small">Every set expression in the machine, with values</span></div>
    <div class="panel scroll-x"><img src="${CT_SHEET}" alt="Cheat sheet of the set expressions in ChessTournament.mch: the teams, teamOf with dom, ran, inverse and image, variable types, operators, sequences, definitions, invariants and the setPlayers completion worked step by step" style="display:block;width:100%;min-width:900px;height:auto;border-radius:8px"></div>
    <p class="small muted">Read any set formula inside-out: find the plain sets first, then apply each operator, then compare. Scroll sideways on a phone.</p></div>
  <div class="sec"><div class="sec-head"><h2>The tournament loop</h2><span class="muted small">Highlighted: the phase of the current example state</span></div>
    <div class="panel wide" id="ov-phases"></div></div>
  <div class="sec"><h2>What each operation reports, phase by phase</h2>
    <div class="panel scroll-x"><table class="grid"><thead><tr><th>Operation</th><th>teamSelection</th><th>matchSetup</th><th>gamePlay</th></tr></thead><tbody>
    ${OPMAP.map(([op, ln, ...cols]) => `<tr><td>${lineLink(ln, op)}</td>${cols.map((c) => `<td>${c.map((r) => r.startsWith("—") ? `<span class="muted">${r.slice(1)}</span>` : repChip(r)).join("")}</td>`).join("")}</tr>`).join("")}
    </tbody></table></div></div>
  <div class="sec"><h2>The brief, mapped to the code</h2>
    <div class="panel scroll-x"><table class="grid"><thead><tr><th>Requirement in the brief</th><th>Where it is</th></tr></thead><tbody>
    ${BRIEF.map(([r, ls]) => `<tr><td>${r}</td><td>${ls.map((n) => lineLink(n)).join(" · ")}</td></tr>`).join("")}</tbody></table></div></div>
  <div class="sec"><h2>Viva practice</h2><p class="lead">The brief says marks depend mainly on explaining your work in the viva. Try answering before you open each one.</p>
    <div class="panel">${VIVA.map(([q, a]) => `<details class="qa"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div></div>`;
  VIZ.phases.render($("#ov-phases"));
}

/* ================= Viva Prep ================= */
/* Accordions grouped by topic; a chip row filters by topic. Answers are short, to be said aloud. */
const vfmt = (t) => esc(t).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
function renderViva() {
  const el = $("#v-viva"), f = U.vivaF || "all";
  const total = VIVA_PREP.reduce((n, g) => n + g.items.length, 0);
  let n = 0;
  el.innerHTML = `
  <div class="sec" data-nomap><span class="eyebrow">6SENG005W · viva preparation · submitted v3</span><h1>Viva Prep</h1>
    <p class="lead">${total} likely questions with short answers you can say out loud. Try answering first, then open the card. The <b>bold words</b> are the part to remember.</p>
    <div class="callout">Answers follow the <b>submitted v3</b> file: <code>setupMatch(players)</code> takes one pair, and <code>undo</code> has no phase check. The other tabs still show v1/v2.</div></div>
  <div class="vv-bar" data-nomap>
    <div class="vv-chips" role="group" aria-label="Filter by topic">${[["all", "All"], ...VIVA_PREP.map((g) => [g.id, g.title])].map(([id, l]) => `<button type="button" class="btn" data-vf="${id}" aria-pressed="${f === id}">${esc(l)}</button>`).join("")}</div>
    <div class="row"><button type="button" class="btn" id="vv-open">Open all</button><button type="button" class="btn" id="vv-close">Close all</button></div></div>
  ${VIVA_PREP.map((g) => { const start = n; n += g.items.length; return f !== "all" && f !== g.id ? "" : `
  <div class="sec" data-nomap><div class="sec-head"><h2>${esc(g.title)}</h2><span class="muted small">${esc(g.sub)} · ${g.items.length} questions</span></div>
    <div class="vv-list">${g.items.map(([q, a, more, code], i) => `<details class="vv">
      <summary><span class="vv-n">${start + i + 1}</span><span class="vv-q">${vfmt(q)}</span><span class="vv-chev" aria-hidden="true"></span></summary>
      <div class="vv-a"><p>${vfmt(a)}</p>${code ? `<pre class="vv-code">${esc(code)}</pre>` : ""}${more ? `<p class="vv-more"><span>If they push</span>${vfmt(more)}</p>` : ""}</div></details>`).join("")}</div></div>`; }).join("")}`;
  $$("[data-vf]", el).forEach((b) => { b.onclick = () => { U.vivaF = b.dataset.vf; renderViva(); }; });
  $("#vv-open").onclick = () => $$("details.vv", el).forEach((d) => { d.open = true; });
  $("#vv-close").onclick = () => $$("details.vv", el).forEach((d) => { d.open = false; });
}

/* ================= Whole code ================= */
let codeBuilt = false;
function renderCode() {
  const el = $("#v-code");
  if (!codeBuilt) {
    codeBuilt = true;
    el.innerHTML = `<div class="sec"><span class="eyebrow">Whole code · ${VER_NAME}</span><h1>ChessTournament.mch</h1>
      <p class="lead">Click any word or symbol for what it means and what it does on that line. Click a line number for the whole line in plain English. Colours group the pieces by kind; click a group below to pick it out.${ANIM ? ` Lines with a brass edge are the ones the Animation Version adds.` : ""}</p></div>
      <div class="code-tools"><div class="legend row" id="legend">${Object.entries(CAT).map(([k, l]) => `<button class="c-${k}" data-cat="${k}" aria-pressed="false">${l}</button>`).join("")}</div></div>
      <div class="row"><label class="row small"><input type="checkbox" id="shownotes" ${U.notes ? "checked" : ""}> Show a plain-English note under every line</label>
      <span class="muted small">Jump to</span>${sel("jump", ANAT.map((a) => a[0]).concat(ANIM ? ["Animation helpers", "ANIMATION_FUNCTION6"] : [], ["setPlayers", "setupMatch", "undo", "proceed", "nextGame", "restart", "playerScores", "TEST TABLE"], ANIM ? ["How to run the animation"] : []), "")}</div>
      <div class="codebox ${U.notes ? "shownotes" : ""}" id="codebox"><pre>${TOKS.map((toks, li) => {
        const n = li + 1, dec = DECV.findIndex((d) => dline(d) === n), note = lineNote(n);
        return `<div class="cl-line${ANIM && INV(n) == null ? " v2new" : ""}" id="L${n}"><button class="no" data-n="${n}" aria-label="Line ${n}">${n}</button><span>${toks.map((t, ti) => t.c === "ws" ? t.t : `<span class="tk c-${t.c}" tabindex="0" role="button" data-ti="${ti}">${esc(t.t)}</span>`).join("")}</span></div>${note ? `<div class="note has">${esc(note)}${dec >= 0 ? ` <button class="lnk" data-godec="${dec}">decode</button>` : ""}</div>` : ""}`;
      }).join("")}</pre></div>`;
    const box = $("#codebox");
    const openTok = (tk) => {
      const line = +tk.closest(".cl-line").id.slice(1), t = TOKS[line - 1][+tk.dataset.ti];
      const [kind, txt] = gloss(t.t, t.c, line), [k1, glyph] = kind.split("  ");
      const dec = DECV.findIndex((d) => dline(d) === line), note = lineNote(line);
      $$(".tk.on").forEach((x) => x.classList.remove("on")); tk.classList.add("on");
      showPop(tk, `<div class="ph"><span class="tok">${esc(t.c === "com" ? "/* … */" : t.t)}</span>${glyph ? `<span class="glyph">${glyph}</span>` : ""}<span class="chip c-${t.c}">${esc(k1 || CAT[t.c])}</span><button class="x" aria-label="Close">×</button></div>
        <p>${esc(txt || "No note for this piece.")}</p>
        ${note ? `<div class="ctx"><b>Line ${line}:</b> ${esc(note)}</div>` : ""}
        <div class="row small">${dec >= 0 ? `<button class="lnk" data-godec="${dec}">Decode this line ›</button>` : ""}${dec >= 0 && DECV[dec].viz ? `<button class="lnk" data-govis="${DECV[dec].viz}">See it drawn ›</button>` : ""}${ANIM && INV(line) == null && line >= 65 && line <= 154 ? `<a class="lnk" href="#animation">See it in the animation ›</a>` : ""}</div>`);
    };
    box.addEventListener("click", (e) => {
      const tk = e.target.closest(".tk"); if (tk) { openTok(tk); return; }
      const no = e.target.closest(".no");
      if (no) {
        const n = +no.dataset.n, dec = DECV.findIndex((d) => dline(d) === n);
        showPop(no, `<div class="ph"><span class="tok">Line ${n}</span><button class="x" aria-label="Close">×</button></div><p>${esc(lineNote(n) || "Blank line.")}</p><code class="small" style="white-space:pre-wrap">${esc(LINES[n - 1].trim())}</code>${dec >= 0 ? `<div class="row small"><button class="lnk" data-godec="${dec}">Decode this line ›</button></div>` : ""}`);
      }
    });
    box.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("tk")) { e.preventDefault(); openTok(e.target); } });
    $("#shownotes").onchange = (e) => { U.notes = e.target.checked; store.set("notes", U.notes); box.classList.toggle("shownotes", U.notes); };
    $("#legend").onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return;
      const on = b.getAttribute("aria-pressed") !== "true";
      $$("#legend button").forEach((x) => x.setAttribute("aria-pressed", "false"));
      $$(".tk.match", box).forEach((x) => x.classList.remove("match"));
      box.classList.toggle("focus", on);
      if (on) { b.setAttribute("aria-pressed", "true"); $$(".tk.c-" + b.dataset.cat, box).forEach((x) => x.classList.add("match")); }
    };
    const JUMP = Object.fromEntries(ANAT.map((a) => [a[0], M(a[1])]).concat([["setPlayers", 53], ["setupMatch", 77], ["undo", 97], ["proceed", 109], ["nextGame", 121], ["restart", 143], ["playerScores", 153], ["TEST TABLE", 160]].map(([k, n]) => [k, M(n)]), [["Animation helpers", 52], ["ANIMATION_FUNCTION6", 149], ["How to run the animation", 323]]));
    $("#jump").insertAdjacentHTML("afterbegin", `<option value="" selected>…</option>`); $("#jump").value = "";
    $("#jump").onchange = (e) => { if (e.target.value) goLine(JUMP[e.target.value]); };
    mapProse(el);
  }
  if (pendingLine) {
    const n = pendingLine; pendingLine = null;
    $$(".cl-line.hl").forEach((x) => x.classList.remove("hl"));
    const ln = $("#L" + n);
    if (ln) { ln.classList.add("hl"); setTimeout(() => ln.scrollIntoView({ block: "center" }), 30); }
  }
}

/* ================= Line decoder ================= */
function renderDecoder() {
  const el = $("#v-decoder");
  let i = U.dec; if (!(i >= 0 && i < DECV.length)) i = 0;
  const L = DECV[i], DL = dline(L);
  el.toggleAttribute("data-nomap", !!L.v2only);
  const ctx = [DL - 2, DL - 1, DL, DL + 1, DL + 2].filter((n) => n >= 1 && n <= LINES.length).map((n) => `${String(n).padStart(3)}  ${n === DL ? "▸ " : "  "}${LINES[n - 1]}`).join("\n");
  el.innerHTML = `<div class="sec"><span class="eyebrow">Line decoder</span><h1>One line at a time</h1>
    <div class="mv-intro"><p class="lead">Tap each underlined piece to see what it means. Try to say the whole line in English, then reveal it. ${DECV.length} lines cover every idea in the machine${ANIM ? ", including the animation (the lines marked ▸)" : ""}.</p>
    <button class="btn primary" id="mv-view" aria-expanded="false" aria-controls="mv-drawer">View the machine</button></div></div>
    <div class="declist" aria-label="Pick a line">${DECV.map((d, j) => `<button data-di="${j}" aria-current="${j === i}" title="${esc(d.sec)}">${d.v2only ? "▸" : ""}${dline(d)}</button>`).join("")}</div>
    <div class="dec">
      <div class="sec">
        <div class="row"><span class="chip acc">${esc(L.sec)}</span><span class="muted small" data-nomap>${L.v2only ? (L.label || "line " + DL) : L.label ? mapStr(L.label) : "line " + DL} · ${i + 1} / ${DECV.length}</span>${rawLink(DL, "open in code")}</div>
        <div class="dec-line" id="dline"></div>
        <div class="meaning" id="dmean" aria-live="polite"><span class="muted">Tap a piece of the line above.</span></div>
        <div class="say" id="dsay" hidden></div>
        ${L.ex ? `<div class="ex" id="dex" hidden><b>Try it with real values</b><ol>${L.ex.map((s) => `<li>${esc(s)}</li>`).join("")}</ol></div>` : ""}
        <div class="row"><button class="btn" id="dprev">‹ Prev</button><button class="btn primary" id="dreveal">Reveal the whole line</button>${L.ex ? `<button class="btn" id="dexb" aria-expanded="false">Try it with real values</button>` : ""}<button class="btn" id="dnext">Next ›</button></div>
        <div class="panel"><span class="eyebrow">Around it</span><div class="ctxlines">${esc(ctx)}</div></div>
      </div>
      <div class="sec">${L.anim ? `<div class="panel"><div class="vh"><h3>What ProB draws</h3><a class="lnk" href="#animation">open the Animation guide ›</a></div><p class="small muted" style="margin:4px 0 10px">The cells this line fills are bright; the rest of the window is dimmed. Hover a cell for its value.</p><div id="dviz"></div></div>` : L.viz ? `<div class="panel"><div class="vh"><h3>${esc(VIZ[L.viz].title)}</h3><button class="lnk" data-govis="${L.viz}">open in Visualise ›</button></div><div id="dviz"></div></div>` : `<div class="panel muted">This line is about types, so there is nothing to draw. The meanings on the left cover it.</div>`}</div>
    </div>`;
  const line = $("#dline");
  L.toks.forEach((t) => {
    if (typeof t === "string") { line.appendChild(document.createTextNode(t)); return; }
    const b = document.createElement("button"); b.type = "button"; b.textContent = t[0]; b.setAttribute("aria-pressed", "false");
    b.onclick = () => { $$("button", line).forEach((x) => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true"); $("#dmean").innerHTML = t[1] ? `<code>${esc(t[0])}</code> ${esc(t[1])}` : `<code>${esc(t[0])}</code> <span class="muted">bracket: groups what's inside.</span>`; if (!L.v2only) mapProse($("#dmean")); };
    line.appendChild(b);
  });
  $("#dreveal").onclick = () => { const s = $("#dsay"); s.hidden = false; s.textContent = L.say; };
  if (L.ex) $("#dexb").onclick = () => { const x = $("#dex"); x.hidden = !x.hidden; $("#dexb").setAttribute("aria-expanded", String(!x.hidden)); };
  const move = (d) => { U.dec = (i + d + DECV.length) % DECV.length; store.set("dec", U.dec); renderDecoder(); };
  $("#dprev").onclick = () => move(-1); $("#dnext").onclick = () => move(1);
  $$(".declist button", el).forEach((b) => { b.onclick = () => { U.dec = +b.dataset.di; store.set("dec", U.dec); renderDecoder(); }; });
  if (L.anim) probGrid($("#dviz"), S, { focus: L.anim }); else if (L.viz) VIZ[L.viz].render($("#dviz"));
  if (!L.v2only) mapProse(el);
  MV.wire(); MV.mark(DL, L.toks.map((t) => typeof t === "string" ? t : t[0]).join(""));
}

/* ── "View the machine" panel on the Line decoder (same as the Read the code tab in FM Rehearsal): the whole
   machine beside the decoder on wide screens, a sheet from the bottom on phones, with the line being decoded
   highlighted. The button is always shown, with or without a stylus. A stylus touch is still recorded
   (fmr:ink-pen) for the FM Rehearsal site's pen button, since both share this origin's storage. */
const MV = (() => {
  const norm = (s) => s.replace(/\s+/g, " ").trim();
  const seenKey = () => { try { return JSON.parse(localStorage.getItem("fmr:ink-pen")) === true; } catch (e) { return false; } };
  const api = { penSeen: !!store.get("pen", false) || seenKey() };
  let drawer = null, hl = [], hlLine = 0;
  const side = matchMedia("(min-width: 768px)");
  const MIN_W = 300, MIN_H = 180;
  const clampW = (w) => Math.round(Math.min(Math.max(w, MIN_W), innerWidth - 260));
  const clampH = (h) => Math.round(Math.min(Math.max(h, MIN_H), innerHeight - 90));
  function applySize() {
    const root = document.documentElement.style, w = store.get("mvW", null), h = store.get("mvH", null);
    if (w) root.setProperty("--mv-w", clampW(w) + "px"); else root.removeProperty("--mv-w");
    if (h) root.setProperty("--mv-h", clampH(h) + "px"); else root.removeProperty("--mv-h");
  }
  function build() {
    drawer = document.createElement("aside");
    drawer.id = "mv-drawer"; drawer.className = "mv-drawer"; drawer.hidden = true;
    drawer.setAttribute("aria-label", "ChessTournament.mch");
    drawer.innerHTML = `<div class="mv-dhead"><div><b>ChessTournament.mch</b><span>${ANIM ? "Animation Version" : "Normal Version"}</span></div><button class="btn" id="mv-close">Close ✕</button></div>
      <pre class="mv-mach" id="mv-mach">${LINES.map((l, i) => `<span data-i="${i + 1}"><i>${i + 1}</i>${esc(l) || " "}</span>`).join("")}</pre>`;
    document.body.appendChild(drawer);
    $("#mv-close").onclick = () => set(false);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !drawer.hidden) set(false); });
    /* Resizing: drag the grip (mouse, pen or finger), or focus it and use the arrow keys. Double-click resets. */
    const g = document.createElement("div");
    g.className = "mv-grip"; g.tabIndex = 0; g.setAttribute("role", "separator");
    g.title = "Drag to resize. Double-click to reset."; g.setAttribute("aria-label", "Resize the machine panel");
    drawer.appendChild(g);
    const label = () => g.setAttribute("aria-orientation", side.matches ? "vertical" : "horizontal");
    const setW = (w) => { store.set("mvW", clampW(w)); applySize(); };
    const setH = (h) => { store.set("mvH", clampH(h)); applySize(); };
    const reset = () => { store.set("mvW", null); store.set("mvH", null); applySize(); };
    g.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault(); g.setPointerCapture(e.pointerId); g.classList.add("mv-dragging"); document.body.classList.add("mv-resizing");
      document.body.style.cursor = side.matches ? "col-resize" : "row-resize";
      const move = (ev) => { if (side.matches) setW(innerWidth - ev.clientX); else setH(innerHeight - ev.clientY); };
      const up = () => { g.releasePointerCapture(e.pointerId); g.classList.remove("mv-dragging"); document.body.classList.remove("mv-resizing"); document.body.style.cursor = "";
        g.removeEventListener("pointermove", move); g.removeEventListener("pointerup", up); g.removeEventListener("pointercancel", up); };
      g.addEventListener("pointermove", move); g.addEventListener("pointerup", up); g.addEventListener("pointercancel", up);
    });
    g.addEventListener("dblclick", reset);
    g.addEventListener("keydown", (e) => {
      const step = e.shiftKey ? 80 : 24, r = drawer.getBoundingClientRect();
      if (side.matches && (e.key === "ArrowLeft" || e.key === "ArrowRight")) { e.preventDefault(); setW(r.width + (e.key === "ArrowLeft" ? step : -step)); }
      else if (!side.matches && (e.key === "ArrowUp" || e.key === "ArrowDown")) { e.preventDefault(); setH(r.height + (e.key === "ArrowUp" ? step : -step)); }
      else if (e.key === "Home" || e.key === "Enter") { e.preventDefault(); reset(); }
    });
    label(); side.addEventListener("change", label);
    addEventListener("resize", applySize);
    applySize();
  }
  /* On wide screens the panel starts below the sticky header, so the tabs stay usable. */
  function place() {
    const h = document.querySelector("header.top");
    document.documentElement.style.setProperty("--mv-top", (h ? Math.max(0, h.getBoundingClientRect().bottom) : 0) + "px");
  }
  addEventListener("resize", () => { if (drawer && !drawer.hidden) place(); });
  addEventListener("scroll", () => { if (drawer && !drawer.hidden) place(); }, { passive: true });
  function set(open) {
    if (!drawer) build();
    drawer.hidden = !open; document.body.classList.toggle("mv-open", open); store.set("mvDrawer", open);
    place();
    const b = $("#mv-view"); if (b) { b.setAttribute("aria-expanded", String(open)); b.textContent = open ? "Hide the machine" : "View the machine"; }
    if (open) paint();
  }
  function paint() {
    if (!drawer) return;
    $$(".mv-hl", drawer).forEach((x) => x.classList.remove("mv-hl"));
    let first = null;
    hl.forEach((n) => { const el = $(`[data-i="${n}"]`, drawer); if (el) { el.classList.add("mv-hl"); if (!first) first = el; } });
    /* Scroll only the panel's code, never the page. */
    if (first && !drawer.hidden) { const m = $("#mv-mach"); m.scrollTop = Math.max(0, first.offsetTop - m.clientHeight / 2); }
  }
  /* Highlight the decoded line, plus the lines after it when the decoded text runs on over several lines. */
  api.mark = (n, text) => {
    hlLine = n; hl = [n];
    const want = norm(text);
    let acc = norm(LINES[n - 1] || "");
    for (let k = n; k < LINES.length && acc.length < want.length - 2; k++) {
      const nx = norm(LINES[k]).replace(/\s*(\|\||&|;)$/, ""); if (!nx || !want.includes(nx)) break;
      acc += " " + nx; hl.push(k + 1);
    }
    paint();
  };
  api.wire = () => {
    const b = $("#mv-view"); if (!b) return;
    b.onclick = () => set(!drawer || drawer.hidden);
    const open = !!drawer && !drawer.hidden;
    b.setAttribute("aria-expanded", String(open)); b.textContent = open ? "Hide the machine" : "View the machine";
    if (!api.started) { api.started = true; if (store.get("mvDrawer", false) && side.matches) set(true); }
  };
  /* Remember the first time a stylus touches or hovers over the page. */
  function sawPen(e) {
    if (api.penSeen) return;
    let pen = e.pointerType === "pen";
    if (e.touches) for (let i = 0; i < e.touches.length; i++) if (e.touches[i].touchType === "stylus") pen = true;
    if (!pen) return;
    api.penSeen = true; store.set("pen", true);
    try { localStorage.setItem("fmr:ink-pen", "true"); } catch (err) { /* storage unavailable */ }
    api.wire();
  }
  ["pointerdown", "pointermove", "pointerover"].forEach((ev) => document.addEventListener(ev, sawPen, true));
  document.addEventListener("touchstart", sawPen, { capture: true, passive: true });
  return api;
})();
document.addEventListener("keydown", (e) => {
  if (current !== "decoder" || e.target.closest("input, select, textarea")) return;
  if (e.key === "ArrowRight") { $("#dnext").click(); } else if (e.key === "ArrowLeft") { $("#dprev").click(); }
});

/* ================= Visualisations (each renders into any element) ================= */
function mapSVG(left, right, pairs, o = {}) {
  const rh = o.rh || 24, W = 520, top = 26, lx = 150, rx = W - 150;
  const H = top + Math.max(left.length, right.length) * rh + 6;
  const n = Math.max(left.length, right.length), offL = (n - left.length) * rh / 2, offR = (n - right.length) * rh / 2;
  const ly = (i) => top + offL + i * rh + rh / 2, ry = (j) => top + offR + j * rh + rh / 2;
  let s = `<svg class="map" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label || "")}"><text class="ax" x="${lx}" y="14" text-anchor="end">${esc(o.lt || "")}</text><text class="ax" x="${rx}" y="14">${esc(o.rt || "")}</text>`;
  pairs.forEach(([a, b, col]) => { const i = left.findIndex((x) => x.id === a), j = right.findIndex((x) => x.id === b); if (i < 0 || j < 0) return; s += `<path class="edge" d="M${lx + 6} ${ly(i)} C ${(lx + rx) / 2} ${ly(i)}, ${(lx + rx) / 2} ${ry(j)}, ${rx - 6} ${ry(j)}" style="stroke:${col || "var(--muted)"}"/>`; });
  left.forEach((x, i) => { s += `<g class="${x.fade ? "fd" : ""}"><text x="${lx - 10}" y="${ly(i) + 4}" text-anchor="end">${esc(x.label)}</text><circle cx="${lx}" cy="${ly(i)}" r="4.5" style="fill:${x.col || "var(--ink)"}"/></g>`; });
  right.forEach((x, j) => { s += `<g class="${x.fade ? "fd" : ""}"><circle cx="${rx}" cy="${ry(j)}" r="4.5" style="fill:${x.col || "var(--ink)"}"/><text x="${rx + 10}" y="${ry(j) + 4}">${esc(x.label)}</text></g>`; });
  return s + "</svg>";
}
const teamVar = (t) => t ? `var(--${t})` : "var(--muted)";
function ladder(rungs, final) {
  let stopped = false;
  const rows = rungs.map(([ln, cond, test, rep, detail]) => {
    if (stopped) return `<div class="rung skip"><span class="l">${ln}</span><div><code>${esc(cond)}</code><div class="d">not reached</div></div><span></span></div>`;
    const v = test(), d = detail ? detail() : "";
    if (v) stopped = true;
    return `<div class="rung ${v ? "hit" : "no"}"><span class="l">${lineLink(ln, ln)}</span><div><code>${esc(cond)}</code><div class="d">${esc(d)} → ${v ? "TRUE" : "false"}</div></div>${v ? repChip(rep) : `<span class="muted small">next</span>`}</div>`;
  });
  rows.push(stopped ? `<div class="rung skip"><span class="l">ELSE</span><div><code>${esc(final[1])}</code></div><span></span></div>` : `<div class="rung win"><span class="l">${lineLink(final[0], final[0])}</span><div><code>${esc(final[1])}</code></div>${repChip(final[2])}</div>`);
  return `<div class="ladder">${rows.join("")}</div>`;
}
const setStr = (a) => "{" + a.join(", ") + "}";
const VIZ = {
  phases: { title: "The tournament loop", lines: [12, 29, 38, 72, 114, 147], cap: "Three phases. setPlayers moves on once the second team is set, proceed once all 36 matches exist, and restart closes the loop after the last game. playerScores works in every phase.",
    render(el) {
      const node = (x, id, label, sub) => `<g><rect x="${x}" y="88" width="190" height="66" rx="12" style="fill:${S.phase === id ? "var(--accent-soft)" : "var(--panel)"};stroke:${S.phase === id ? "var(--accent)" : "var(--rule)"};stroke-width:${S.phase === id ? 2 : 1.2}"/><text x="${x + 95}" y="116" text-anchor="middle" style="font-family:var(--f-mono);font-weight:600;font-size:14px">${id}</text><text x="${x + 95}" y="137" text-anchor="middle" style="fill:var(--muted);font-size:11.5px">${sub}</text></g>`;
      const loop = (x, txt) => `<path d="M${x + 60} 88 C ${x + 60} 40, ${x + 130} 40, ${x + 130} 88" style="fill:none;stroke:var(--muted);stroke-width:1.3" marker-end="url(#ah)"/><text x="${x + 95}" y="32" text-anchor="middle" style="font-size:11.5px;fill:var(--muted)">${txt}</text>`;
      el.innerHTML = `<svg class="flow" viewBox="0 0 780 250" role="img" aria-label="Phase diagram"><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" style="fill:var(--muted)"/></marker></defs>
        ${loop(20, "setPlayers: success / errors")}${loop(295, "setupMatch, undo, proceed: failure")}${loop(570, "nextGame: success")}
        ${node(20, "teamSelection", "", "teams are filled")}${node(295, "matchSetup", "", "matches are scheduled")}${node(570, "gamePlay", "", "games are played")}
        <path d="M210 121 L291 121" style="stroke:var(--ink);stroke-width:1.6" marker-end="url(#ah)"/><text x="250" y="110" text-anchor="middle" style="font-size:11px">setPlayers</text><text x="250" y="140" text-anchor="middle" style="font-size:10.5px;fill:var(--muted)">teamsCompleted</text>
        <path d="M485 121 L566 121" style="stroke:var(--ink);stroke-width:1.6" marker-end="url(#ah)"/><text x="525" y="110" text-anchor="middle" style="font-size:11px">proceed</text><text x="525" y="140" text-anchor="middle" style="font-size:10.5px;fill:var(--muted)">36 scheduled</text>
        <path d="M665 154 C 665 235, 115 235, 115 158" style="fill:none;stroke:var(--ink);stroke-width:1.6" marker-end="url(#ah)"/><text x="390" y="214" text-anchor="middle" style="font-size:12px">restart  (PRE: phase = gamePlay &amp; matches = [])</text></svg>`;
    } },
  ability: { title: "ability : PLAYERS >->> 1..12", lines: [20, 21], cap: "A total bijection: every player has exactly one rank, no rank is shared, and every rank from 1 to 12 is used. That is why the lines never cross or merge, and why ability~ is a function too.",
    render(el) { el.innerHTML = mapSVG(PLAYERS.map((p) => ({ id: p, label: p })), PLAYERS.map((p, i) => ({ id: i + 1, label: String(i + 1) + (i === 0 ? "  strongest" : i === 11 ? "  weakest" : "") })), PLAYERS.map((p, i) => [p, i + 1, "var(--accent)"]), { lt: "PLAYERS", rt: "1..12", label: "ability" }); } },
  teamOf: { title: "teamOf : PLAYERS +-> TEAMS", lines: [30, 66, 69], cap: "A partial function: each player has at most one team. Faded players are not in dom(teamOf) yet, which a total function --> would not allow.",
    render(el) {
      const d = domTeam(S);
      el.innerHTML = `<p class="small" style="margin-bottom:8px">dom(teamOf) = <code>${setStr(d)}</code> (${d.length} of 12)</p>` + mapSVG(PLAYERS.map((p) => ({ id: p, label: p, fade: !(p in S.teamOf), col: teamVar(S.teamOf[p]) })), TEAMS.map((t) => ({ id: t, label: t, col: teamVar(t) })), PLAYERS.filter((p) => p in S.teamOf).map((p) => [p, S.teamOf[p], teamVar(S.teamOf[p])]), { lt: "PLAYERS", rt: "TEAMS", label: "teamOf" });
    } },
  functions: { title: "playerScore and teamScore: total functions", lines: [32, 33, 44, 45, 131, 132], cap: "Total (-->): every player and every team has a score at all times, starting at 0. The bar length is out of the invariant's upper bound: 6 for a player, 24 for a team.",
    render(el) {
      const bar = (lab, v, max, t) => `<div class="bar ${tcls(t)}"><span>${lab}</span><div class="tr"><span style="width:${(v / max) * 100}%"></span></div><span class="v">${v} / ${max}</span></div>`;
      el.innerHTML = `<div class="two"><div><span class="eyebrow">playerScore : PLAYERS --> 0..6</span><div class="bars" style="margin-top:8px">${PLAYERS.map((p) => bar(p, S.playerScore[p], 6, S.teamOf[p])).join("")}</div></div>
        <div><span class="eyebrow">teamScore : TEAMS --> 0..24</span><div class="bars" style="margin-top:8px">${TEAMS.map((t) => bar(t, S.teamScore[t], 24, t)).join("")}</div>
        <p class="small muted" style="margin-top:12px">INITIALISATION: <code>PLAYERS * {0}</code> pairs every player with 0, and <code>TEAMS * {0}</code> every team.</p></div></div>`;
    } },
  members: { title: "membersOf(tt) == teamOf~[{tt}]", lines: [48, 34, 59, 157], cap: "Flip every arrow of teamOf (that is teamOf~), then collect everything {tt} points to (the relational image […]). Pick a team.",
    render(el) {
      const t = U.mt, flip = PLAYERS.filter((p) => p in S.teamOf).map((p) => [S.teamOf[p], p]);
      el.innerHTML = `<div class="row" style="margin-bottom:10px">${TEAMS.map((x) => `<button class="btn" data-mt="${x}" aria-pressed="${x === t}"><span class="dot" style="background:var(--${x})"></span> ${x}</button>`).join("")}</div>
        <p class="small">teamOf~ = <code>${flip.length ? setStr(flip.map(([a, b]) => `${a}↦${b}`)) : "{}"}</code></p>
        <p style="margin-top:6px">membersOf(${t}) = teamOf~[{${t}}] = <code>${setStr(membersOf(S, t))}</code> &nbsp;·&nbsp; card = ${membersOf(S, t).length} ${membersOf(S, t).length <= 4 ? "≤ 4 ✓" : "✗"}</p>` +
        mapSVG(TEAMS.map((x) => ({ id: x, label: x, col: teamVar(x), fade: x !== t })), PLAYERS.map((p) => ({ id: p, label: p, col: teamVar(S.teamOf[p]), fade: S.teamOf[p] !== t })), flip.filter(([a]) => a === t).map(([a, b]) => [a, b, teamVar(a)]), { lt: "TEAMS", rt: "PLAYERS", label: "teamOf inverse" }) +
        (domTeam(S).length ? "" : `<p class="muted small">No teams yet, so every image is {}. Pick a later state above.</p>`);
      $$("[data-mt]", el).forEach((b) => { b.onclick = () => { U.mt = b.dataset.mt; VIZ.members.render(el); }; });
    } },
  third: { title: "How setPlayers fills the third team", lines: [69, 70, 71], cap: "Worked on the test-table call setPlayers(blue, {Bob, Eloise, Hugo, Kate}) with red already set. Step through how lines 69–71 build the full teamOf in one assignment.",
    render(el) {
      const placed = RED4, mem = BLUE4, both = PLAYERS.filter((p) => placed.includes(p) || mem.includes(p)), left = PLAYERS.filter((p) => !both.includes(p));
      const steps = [
        ["dom(teamOf)", setStr(placed), "players already placed (red)"],
        ["dom(teamOf) \\/ members", setStr(both), "placed + the four being placed now"],
        ["PLAYERS - (dom(teamOf) \\/ members)", setStr(left), "the four nobody has placed"],
        ["ran(teamOf) \\/ {tt}", "{red, blue}", "teams used + the one being filled"],
        ["TEAMS - (ran(teamOf) \\/ {tt})", "{green}", "the only team left"],
        ["(leftover players) * {green}", setStr(left.map((p) => p + "↦green")), "Cartesian product: each leftover player paired with green"],
        ["teamOf \\/ (members * {tt}) \\/ …", "12 pairs", "the union is a total function now, so invariant line 38 holds in matchSetup"]
      ];
      const k = U.thirdStep, stage = (p) => placed.includes(p) ? "red" : mem.includes(p) ? "blue" : k >= 5 ? "green" : null;
      el.innerHTML = `<div class="row" style="margin-bottom:12px">${PLAYERS.map((p) => `<span class="pl ${stage(p) ? "t-" + stage(p) : ""} ${k >= 2 && left.includes(p) && k < 5 ? "" : ""}" style="${k >= 2 && left.includes(p) && k < 5 ? "border-style:dashed;border-color:var(--green)" : ""}"><b>${ABIL[p]}</b>${p}</span>`).join("")}</div>
        <div class="steps">${steps.map(([e, v, d], j) => `<div class="step ${j > k ? "dim" : ""}"><div><code>${esc(e)}</code> = <code>${esc(v)}</code><div class="small muted">${d}</div></div></div>`).join("")}</div>
        <div class="row" style="margin-top:10px"><button class="btn" id="th-b" ${k === 0 ? "disabled" : ""}>‹ Back</button><button class="btn primary" id="th-n" ${k >= steps.length - 1 ? "disabled" : ""}>Next step ›</button><span class="muted small">step ${k + 1} of ${steps.length}</span></div>`;
      $("#th-n", el).onclick = () => { U.thirdStep++; VIZ.third.render(el); }; $("#th-b", el).onclick = () => { U.thirdStep--; VIZ.third.render(el); };
    } },
  guardsSet: { title: "setPlayers: the checks in order", lines: [57, 59, 61, 63, 65], cap: "IF / ELSIF tries each condition top to bottom and stops at the first true one. Choose a team and players, then run it on the current state.",
    render(el) {
      const tt = U.tt, mem = U.mem;
      el.innerHTML = `<div class="row" style="margin-bottom:8px"><span class="opsig">setPlayers(</span>${sel("gs-tt", TEAMS, tt)}<span class="opsig">, {${mem.join(", ")}})</span></div>
        <div class="pick" style="margin-bottom:12px">${PLAYERS.map((p) => `<button class="pl ${tcls(S.teamOf[p])}" data-gp="${p}" aria-pressed="${mem.includes(p)}"><b>${ABIL[p]}</b>${p}</button>`).join("")}</div>` +
        ladder([
          [57, "phase /= teamSelection", () => S.phase !== "teamSelection", "wrongPhase", () => `phase = ${S.phase}`],
          [59, "membersOf(tt) /= {}", () => membersOf(S, tt).length > 0, "teamNotEmpty", () => `membersOf(${tt}) = ${setStr(membersOf(S, tt))}`],
          [61, "card(members) /= 4", () => mem.length !== 4, "notFourPlayers", () => `card = ${mem.length}`],
          [63, "members /\\ dom(teamOf) /= {}", () => mem.some((p) => p in S.teamOf), "playerAlreadyInTeam", () => `intersection = ${setStr(mem.filter((p) => p in S.teamOf))}`],
          [65, "teamOf = {}", () => false, "", () => ""]
        ].slice(0, 4), Object.keys(S.teamOf).length ? [68, "ELSE: fill tt and the leftover team, phase := matchSetup", "teamsCompleted"] : [65, "teamOf = {}: teamOf := members * {tt}", "success"]) +
        `<div class="row" style="margin-top:10px"><button class="btn primary" id="gs-run">Run setPlayers on this state</button><span class="muted small" id="gs-out"></span></div>`;
      $("#gs-tt", el).onchange = (e) => { U.tt = e.target.value; VIZ.guardsSet.render(el); };
      $$("[data-gp]", el).forEach((b) => { b.onclick = () => { const p = b.dataset.gp; U.mem = U.mem.includes(p) ? U.mem.filter((x) => x !== p) : PLAYERS.filter((x) => U.mem.includes(x) || x === p); VIZ.guardsSet.render(el); }; });
      $("#gs-run", el).onclick = () => run(`setPlayers(${tt}, ${setStr(mem)})`, (s) => OPS.setPlayers(s, tt, mem.slice()));
    } },
  guardsMatch: { title: "setupMatch: the checks in order", lines: [81, 83, 85, 87, 89, 92], cap: "The phase check comes first, so teamOf(p1) is only looked up when every player has a team. Pick two players and watch which check stops them.",
    render(el) {
      const p1 = U.p1, p2 = U.p2, t1 = S.teamOf[p1], t2 = S.teamOf[p2];
      el.innerHTML = `<div class="row" style="margin-bottom:12px"><span class="opsig">setupMatch(</span>${sel("gm-1", PLAYERS, p1)}<span class="opsig">,</span>${sel("gm-2", PLAYERS, p2)}<span class="opsig">)</span></div>` +
        ladder([
          [81, "phase /= matchSetup", () => S.phase !== "matchSetup", "wrongPhase", () => `phase = ${S.phase}`],
          [83, "teamOf(p1) = teamOf(p2)", () => t1 === t2, "sameTeam", () => `teamOf(${p1}) = ${t1}, teamOf(${p2}) = ${t2}`],
          [85, "(p1 |-> p2) : ran(matches) or (p2 |-> p1) : ran(matches)", () => scheduled(S, p1, p2), "alreadyScheduled", () => `${p1}↦${p2} or ${p2}↦${p1} in the ${S.matches.length} scheduled`],
          [87, "gamesOf(p1) = 6 or gamesOf(p2) = 6", () => gamesOf(S, p1) === 6 || gamesOf(S, p2) === 6, "playerHasSixMatches", () => `gamesOf(${p1}) = ${gamesOf(S, p1)}, gamesOf(${p2}) = ${gamesOf(S, p2)}`],
          [89, "gamesBetween(teamOf(p1), teamOf(p2)) = 12", () => gamesBetween(S, t1, t2) === 12, "teamsHaveTwelveMatches", () => `gamesBetween(${t1}, ${t2}) = ${gamesBetween(S, t1, t2)}`]
        ], [91, "ELSE: matches := matches <- (p1 |-> p2)", "success"]) +
        `<div class="row" style="margin-top:10px"><button class="btn primary" id="gm-run">Run setupMatch on this state</button></div>`;
      $("#gm-1", el).onchange = (e) => { U.p1 = e.target.value; VIZ.guardsMatch.render(el); };
      $("#gm-2", el).onchange = (e) => { U.p2 = e.target.value; VIZ.guardsMatch.render(el); };
      $("#gm-run", el).onclick = () => run(`setupMatch(${p1}, ${p2})`, (s) => OPS.setupMatch(s, p1, p2));
    } },
  matrix: { title: "The schedule as a 12 × 12 grid", lines: [35, 36, 37, 49, 50, 113], cap: "Row player against column player. A filled square means row ↦ column is scheduled (the number is its position in matches); a pale square means column ↦ row. Hatched squares are same-team pairs that can never be scheduled. The right column is gamesOf, and the chips are gamesBetween.",
    render(el) {
      const full = domTeam(S).length === 12, ord = U.order === "team" && full ? TEAMS.flatMap((t) => membersOf(S, t)) : PLAYERS;
      const pos = {}; S.matches.forEach(([a, b], i) => { pos[a + ">" + b] = i + 1; });
      let h = `<div class="row" style="margin-bottom:10px"><span class="muted small">Order:</span><button class="btn" data-ord="team" aria-pressed="${U.order === "team"}" ${full ? "" : "disabled"}>by team</button><button class="btn" data-ord="ability" aria-pressed="${U.order !== "team" || !full}">by ability</button></div>`;
      h += `<div class="scroll-x"><table class="mtx"><thead><tr><th></th>${ord.map((p) => `<th class="ch" style="color:${teamVar(S.teamOf[p])}">${p}</th>`).join("")}<th class="ch">gamesOf</th></tr></thead><tbody>`;
      ord.forEach((r) => {
        h += `<tr><th class="rh" style="color:${teamVar(S.teamOf[r])}">${r}</th>`;
        ord.forEach((c) => {
          const same = r === c || (S.teamOf[r] && S.teamOf[r] === S.teamOf[c]);
          const a = pos[r + ">" + c], b = pos[c + ">" + r];
          h += a ? `<td class="s1" title="${r} ↦ ${c}: position ${a}">${a}</td>` : b ? `<td class="s2" title="${c} ↦ ${r}: position ${b}">${b}</td>` : `<td class="${same ? "blk" : ""}" title="${same ? "same team" : "free"}"></td>`;
        });
        const g = gamesOf(S, r); h += `<td class="tot ${g === 6 ? "full" : ""}">${g}/6</td></tr>`;
      });
      h += `</tbody></table></div><div class="row" style="margin-top:12px">${PAIRS_T.map(([a, b]) => { const g = gamesBetween(S, a, b); return `<span class="chip ${g === 12 ? "ok" : ""}"><span class="dot" style="background:var(--${a})"></span><span class="dot" style="background:var(--${b})"></span>gamesBetween(${a}, ${b}) = ${g} / 12</span>`; }).join("")}<span class="chip ${OPS.proceedOk(S) ? "ok" : ""}">proceed would ${S.phase === "matchSetup" ? (OPS.proceedOk(S) ? "succeed" : "fail") : "report " + (S.phase === "matchSetup" ? "" : "wrongPhase")}</span></div>`;
      el.innerHTML = h;
      $$("[data-ord]", el).forEach((b) => { b.onclick = () => { U.order = b.dataset.ord; VIZ.matrix.render(el); }; });
    } },
  sequence: { title: "matches is a sequence: <-, front, first, tail", lines: [31, 92, 104, 127, 137], cap: "A sandbox copy of the schedule, so you can try the sequence operators without changing the state. Green outline = first (played next by nextGame); brass outline = last (removed by undo).",
    render(el) {
      if (!U.seq) U.seq = (S.matches.length ? S.matches : TRACE.slice(0, 4)).map((m) => m.slice());
      const q = U.seq, show = q.slice(0, 14);
      el.innerHTML = `<div class="queue">${q.length ? show.map((m, i) => pairHTML(m, i + 1, (i === 0 ? "first " : "") + (i === q.length - 1 ? "last " : "") + (U.seqNew && i === q.length - 1 ? "new" : ""))).join("") + (q.length > 14 ? `<span class="muted small">… ${q.length - 14} more (last: ${q[q.length - 1].join(" ↦ ")})</span>` : "") : `<code>[]</code> <span class="muted small">empty sequence</span>`}</div>
        <p class="small" style="margin-top:8px">size(matches) = ${q.length} · dom(matches) = ${q.length ? `1..${q.length}` : "{}"}</p>
        <div class="row" style="margin-top:10px"><button class="btn" data-sq="app">matches <- (p1 |-> p2)</button><button class="btn" data-sq="front">front(matches)</button><button class="btn" data-sq="tail">tail(matches)</button><button class="btn" data-sq="first">first(matches)</button><button class="btn" data-sq="reset">Copy from state</button></div>
        <p class="callout" style="margin-top:10px">${U.seqMsg || "Try each button. front and tail both shorten the sequence, from opposite ends."}</p>`;
      U.seqNew = false;
      $$("[data-sq]", el).forEach((b) => { b.onclick = () => {
        const k = b.dataset.sq, q2 = U.seq;
        const shortS = (a) => a.length ? `[${a.slice(0, 2).map((m) => m.join("↦")).join(", ")}${a.length > 2 ? ", …" : ""}]` : "[]";
        if (k === "app") { const nx = TRACE.find(([a, c]) => !q2.some(([x, y]) => (x === a && y === c) || (x === c && y === a))) || ["Alice", "Bob"]; const before = shortS(q2); q2.push(nx.slice()); U.seqNew = true; U.seqMsg = `${before} <- (${nx.join(" |-> ")}) adds it as the new LAST element (setupMatch, line 92).`; }
        if (k === "front") { if (!q2.length) U.seqMsg = "front([]) is undefined, which is why undo checks matches = [] first (line 101)."; else { const m = q2.pop(); U.seqMsg = `front removed the LAST element, ${m.join(" ↦ ")} (undo, line 104).`; } }
        if (k === "tail") { if (!q2.length) U.seqMsg = "tail([]) is undefined, which is why nextGame checks matches = [] first (line 123)."; else { const m = q2.shift(); U.seqMsg = `tail removed the FIRST element, ${m.join(" ↦ ")} (nextGame, line 137).`; } }
        if (k === "first") U.seqMsg = q2.length ? `first(matches) = ${q2[0].join(" ↦ ")}. Nothing changes: first only reads (nextGame, lines 127–128).` : "first([]) is undefined.";
        if (k === "reset") { U.seq = null; U.seqMsg = "Copied the current state's matches."; }
        VIZ.sequence.render(el);
      }; });
    } },
  nextgame: { title: "nextGame, step by step", lines: [123, 127, 128, 130, 131, 132, 137], cap: "How one game is played. In game play this uses the state's real first match; otherwise it shows the test-table example Dennis vs Bob.",
    render(el) {
      const live = S.phase === "gamePlay" && S.matches.length, [p1, p2] = live ? S.matches[0] : ["Dennis", "Bob"];
      const tm = live ? S.teamOf : Object.fromEntries([...RED4.map((p) => [p, "red"]), ...BLUE4.map((p) => [p, "blue"])]);
      const p1w = ABIL[p1] < ABIL[p2], w = p1w ? p1 : p2, wt = tm[w] || "green", ps = live ? S.playerScore[w] : 0, ts = live ? S.teamScore[wt] : 0;
      el.innerHTML = `<p class="small muted" style="margin-bottom:10px">${live ? `Live: the first of ${S.matches.length} scheduled matches.` : "Example (the state isn't in game play with matches left)."}</p><div class="steps">
        <div class="step"><div><code>first(matches)</code> = <code>${p1} |-> ${p2}</code></div></div>
        <div class="step"><div><code>p1 = prj1(PLAYERS, PLAYERS)(…)</code> = <b>${p1}</b> &nbsp; <code>p2 = prj2(…)</code> = <b>${p2}</b></div></div>
        <div class="step"><div><code>ability(p1) &lt; ability(p2)</code> → ${ABIL[p1]} &lt; ${ABIL[p2]} → <b>${p1w ? "TRUE: p1 wins (THEN, line 130)" : "false: p2 wins (ELSE, line 133)"}</b></div></div>
        <div class="step"><div><code>playerScore(${w}) := ${ps} + 1</code> &nbsp;||&nbsp; <code>teamScore(teamOf(${w})) := teamScore(${wt}) = ${ts} + 1</code></div></div>
        <div class="step"><div><code>matches := tail(matches)</code> → ${live ? S.matches.length : "n"} becomes ${live ? S.matches.length - 1 : "n − 1"} &nbsp;||&nbsp; <code>report := success</code></div></div></div>
        ${live ? `<div class="row" style="margin-top:10px"><button class="btn primary" id="ng-run">Play it (nextGame)</button></div>` : ""}`;
      if (live) $("#ng-run", el).onclick = () => run("nextGame", (s) => OPS.nextGame(s));
    } },
  restrict: { title: "playerScores: membersOf(tt) <| playerScore", lines: [157], cap: "Domain restriction keeps only the pairs whose LEFT side (the player) is in the given set. Struck-out rows are dropped.",
    render(el) {
      const t = U.rt, keep = membersOf(S, t);
      el.innerHTML = `<div class="row" style="margin-bottom:10px">${TEAMS.map((x) => `<button class="btn" data-rt="${x}" aria-pressed="${x === t}"><span class="dot" style="background:var(--${x})"></span> ${x}</button>`).join("")}</div>
        <div class="two"><div class="bars">${PLAYERS.map((p) => `<div class="bar ${tcls(S.teamOf[p])}" style="${keep.includes(p) ? "" : "opacity:.35;text-decoration:line-through"}"><span>${p}</span><div class="tr"><span style="width:${S.playerScore[p] / 6 * 100}%"></span></div><span class="v">↦ ${S.playerScore[p]}</span></div>`).join("")}</div>
        <div class="sec"><p>membersOf(${t}) = <code>${setStr(keep)}</code></p><p>scores = <code>${esc(fmtFn(OPS.playerScores(S, t).out))}</code></p><p class="small muted">Compare: <code>playerScore |&gt; S</code> would filter on the score (the right side), and <code>S &lt;&lt;| playerScore</code> would drop the team's players instead.</p></div></div>`;
      $$("[data-rt]", el).forEach((b) => { b.onclick = () => { U.rt = b.dataset.rt; VIZ.restrict.render(el); }; });
    } },
  invariant: { title: "The invariant, checked on this state", lines: [29, 38], cap: "ProB checks every one of these after every operation (invariant_ok). Change the state and watch them stay true.",
    render(el) { el.innerHTML = `<div class="inv">${invariants(S).map(([ln, txt, ok, d]) => `<div><span class="${ok ? "ok" : "bad"}">${ok ? "✓" : "✗"}</span>${lineLink(ln, ln)}<code>${esc(txt)}</code><span class="muted small">${esc(d)}</span></div>`).join("")}</div>`; } }
};
const VORDER = ["phases", "ability", "teamOf", "functions", "members", "invariant", "guardsSet", "third", "guardsMatch", "matrix", "sequence", "nextgame", "restrict"];
function renderVisual() {
  const el = $("#v-visual");
  el.innerHTML = `<div class="sec"><span class="eyebrow">Visualise</span><h1>Each part, drawn</h1><p class="lead">Every picture is computed from the same state with the same rules as the machine. Pick a state, or change it from the Simulator and come back.</p></div>${stateBar()}
    <div class="vis-layout"><nav class="vis-nav" aria-label="Visualisations">${VORDER.map((k) => `<a href="#visual" data-jump="${k}">${esc(VIZ[k].title.split(":")[0].replace(" == teamOf~[{tt}]", ""))}</a>`).join("")}</nav>
    <div class="vis-body">${VORDER.map((k) => `<article class="panel vcard" id="vc-${k}"><div class="vh"><h3>${esc(VIZ[k].title)}</h3><span class="small">${VIZ[k].lines.map((n) => lineLink(n, n)).join(" ")}</span></div><p class="cap">${esc(VIZ[k].cap)}</p><div class="vz"></div></article>`).join("")}</div></div>`;
  VORDER.forEach((k) => VIZ[k].render($("#vc-" + k + " .vz")));
  $$("[data-jump]", el).forEach((a) => { a.onclick = (e) => { e.preventDefault(); $("#vc-" + a.dataset.jump).scrollIntoView({ behavior: "smooth" }); }; });
}

/* ================= Simulator ================= */
const TESTS = (() => {
  const rep = (f) => (s) => f(s).report;
  const many = (arr) => arr.every((r) => r === arr[0]) ? `${arr[0]} ×${arr.length}` : arr.join(", ");
  const ps = (t) => (s) => fmtFn(OPS.playerScores(s, t).out);
  const rs = (s) => OPS.restartOk(s) ? "yes" : "no";
  return [
    ["0", "playerScores(red)", "{}", ps("red")], ["1", "nextGame", "failure", rep((s) => OPS.nextGame(s))], ["2", "undo", "failure", rep((s) => OPS.undo(s))], ["3", "proceed", "wrongPhase", rep((s) => OPS.proceed(s))],
    ["4", "setPlayers(red, {Bob, Eloise})", "notFourPlayers", rep((s) => OPS.setPlayers(s, "red", ["Bob", "Eloise"]))],
    ["5", "setPlayers(red, {Alice, Dennis, Gabrielle, John})", "success", rep((s) => OPS.setPlayers(s, "red", RED4))],
    ["6", "setPlayers(red, {Bob, Eloise, Hugo, Kate})", "teamNotEmpty", rep((s) => OPS.setPlayers(s, "red", BLUE4))],
    ["7", "setPlayers(blue, {Alice, Bob, Eloise, Hugo})", "playerAlreadyInTeam", rep((s) => OPS.setPlayers(s, "blue", ["Alice", "Bob", "Eloise", "Hugo"]))],
    ["8", "setPlayers(blue, {Bob, Eloise, Hugo, Kate})", "teamsCompleted", rep((s) => OPS.setPlayers(s, "blue", BLUE4))],
    ["·", "is restart enabled?", "no", rs],
    ["9", "setPlayers(green, {Christine, Frank, Ida, Louis})", "wrongPhase", rep((s) => OPS.setPlayers(s, "green", ["Christine", "Frank", "Ida", "Louis"]))],
    ["10", "undo", "failure", rep((s) => OPS.undo(s))], ["11", "setupMatch(Alice, Dennis)", "sameTeam", rep((s) => OPS.setupMatch(s, "Alice", "Dennis"))],
    ["12", "setupMatch(Alice, Eloise)", "success", rep((s) => OPS.setupMatch(s, "Alice", "Eloise"))], ["13", "setupMatch(Eloise, Alice)", "alreadyScheduled", rep((s) => OPS.setupMatch(s, "Eloise", "Alice"))],
    ["14", "remaining 11 red-blue matches", "success ×11", (s) => many(TRACE.slice(1, 12).map(([a, b]) => OPS.setupMatch(s, a, b).report))],
    ["15", "setupMatch(Alice, Bob)", "teamsHaveTwelveMatches", rep((s) => OPS.setupMatch(s, "Alice", "Bob"))],
    ["16", "remaining 24 matches (red-green, blue-green)", "success ×24", (s) => many(TRACE.slice(12).map(([a, b]) => OPS.setupMatch(s, a, b).report))],
    ["17", "setupMatch(Alice, Bob)", "playerHasSixMatches", rep((s) => OPS.setupMatch(s, "Alice", "Bob"))], ["18", "undo", "success", rep((s) => OPS.undo(s))],
    ["19", "proceed", "failure", rep((s) => OPS.proceed(s))], ["20", "setupMatch(Kate, Ida)", "success", rep((s) => OPS.setupMatch(s, "Kate", "Ida"))],
    ["21", "proceed", "success", rep((s) => OPS.proceed(s))], ["22", "setupMatch(Alice, Bob)", "wrongPhase", rep((s) => OPS.setupMatch(s, "Alice", "Bob"))], ["·", "is restart enabled?", "no", rs],
    ["23", "nextGame (Alice vs Eloise)", "success", rep((s) => OPS.nextGame(s))],
    ["24", "nextGame ×3 (the 4th game is Dennis vs Bob)", "success ×3", (s) => many([0, 1, 2].map(() => OPS.nextGame(s).report))],
    ["25", "nextGame until no matches are left", "success ×32", (s) => many(Array.from({ length: 32 }, () => OPS.nextGame(s).report))],
    ["26", "nextGame", "failure", rep((s) => OPS.nextGame(s))],
    ["27", "playerScores(red)", "{Alice|->6, Dennis|->4, Gabrielle|->2, John|->0}", ps("red")], ["28", "playerScores(blue)", "{Bob|->6, Eloise|->4, Hugo|->2, Kate|->0}", ps("blue")],
    ["·", "teamScore", "{red|->12, blue|->12, green|->12}", (s) => fmtFn(TEAMS.map((t) => [t, s.teamScore[t]]))],
    ["29", "restart", "(no report)", (s) => OPS.restart(s).blocked ? "not enabled" : "(no report)"], ["30", "playerScores(red)", "{}", ps("red")],
    ["31", "setPlayers(red, {Alice, Dennis, Gabrielle, John})", "success", rep((s) => OPS.setPlayers(s, "red", RED4))]
  ];
})();
function testStep() {
  const T = U.tests || (U.tests = { i: 0, res: [] });
  if (T.i === 0) { S = init(); LOG.unshift({ label: "INITIALISATION (test table start)", preset: true }); }
  if (T.i >= TESTS.length) return;
  const [n, call, exp, f] = TESTS[T.i], got = f(S), invOk = invariants(S).every((r) => r[2]);
  T.res[T.i] = { got, pass: got === exp, invOk }; T.i++;
  LOG.unshift({ label: `test ${n}: ${call}`, out: got });
}
function renderSim() {
  const el = $("#v-sim"), T = U.tests || { i: 0, res: [] }, inv = invariants(S), invOk = inv.every((r) => r[2]);
  const unplaced = PLAYERS.filter((p) => !(p in S.teamOf));
  const nextTrace = TRACE.find(([a, b]) => !scheduled(S, a, b));
  el.innerHTML = `<div class="sec"><span class="eyebrow">Simulator</span><h1>Run the machine</h1><p class="lead">A JavaScript copy of every operation, with the same checks in the same order, so it behaves like the ProB animator. Each result says which line decided it.</p></div>${stateBar()}
  <div class="sim">
    <div class="panel">
      <div class="opcard"><span class="opsig">report &lt;-- setPlayers(tt, members)</span>
        <div class="row">${sel("sp-tt", TEAMS, U.spTt)}<span class="muted small">members: ${U.spMem.length} picked</span></div>
        <div class="pick">${PLAYERS.map((p) => `<button class="pl ${tcls(S.teamOf[p])}" data-sp="${p}" aria-pressed="${U.spMem.includes(p)}"><b>${ABIL[p]}</b>${p}</button>`).join("")}</div>
        <div class="row"><button class="btn primary" id="sp-run">Run setPlayers</button><button class="btn" id="sp-clr">Clear picks</button></div></div>
      <div class="opcard"><span class="opsig">report &lt;-- setupMatch(p1, p2)</span>
        <div class="row">${sel("sm-1", PLAYERS, U.simP1)}${sel("sm-2", PLAYERS, U.simP2)}<button class="btn primary" id="sm-run">Run</button></div>
        <div class="row"><button class="btn" id="sm-next" ${S.phase === "matchSetup" && nextTrace ? "" : "disabled"}>Schedule next from the trace${nextTrace ? ` (${nextTrace.join(" vs ")})` : ""}</button><button class="btn" id="sm-all" ${S.phase === "matchSetup" ? "" : "disabled"}>Schedule all remaining</button></div></div>
      <div class="opcard"><span class="opsig">no inputs</span>
        <div class="row"><button class="btn" id="op-undo">undo</button><button class="btn" id="op-proceed">proceed</button><button class="btn" id="op-next">nextGame</button><button class="btn" id="op-all" ${S.phase === "gamePlay" && S.matches.length ? "" : "disabled"}>Play all remaining</button></div>
        <div class="row"><button class="btn" id="op-restart" ${OPS.restartOk(S) ? "" : "disabled"}>restart</button><span class="muted small">${OPS.restartOk(S) ? "PRE is true: ProB offers restart." : "Disabled: its PRE (phase = gamePlay & matches = []) is false, so ProB greys it out too."}</span></div></div>
      <div class="opcard"><span class="opsig">scores &lt;-- playerScores(tt)</span><div class="row">${sel("ps-tt", TEAMS, U.simSc)}<button class="btn primary" id="ps-run">Run</button></div></div>
      <div class="opcard"><button class="btn" id="op-init">Back to INITIALISATION</button></div>
    </div>
    <div class="sec">
      <div class="panel sec"><div class="row"><span class="phasepill">phase = ${S.phase}</span><span class="chip ${invOk ? "ok" : "bad"}">invariant ${invOk ? "holds ✓" : "BROKEN ✗"}</span><span class="muted small">size(matches) = ${S.matches.length}</span></div>
        <div class="teams3">${TEAMS.map((t) => `<div class="tcol t-${t}"><h3><span>${t}</span><span class="mono small">teamScore ${S.teamScore[t]}</span></h3>${membersOf(S, t).map((p) => `<div class="m">${p}<span>ab ${ABIL[p]} · ${gamesOf(S, p)} games · ${S.playerScore[p]} pts</span></div>`).join("") || `<span class="muted small">membersOf(${t}) = {}</span>`}</div>`).join("")}</div>
        ${unplaced.length ? `<div class="row small"><span class="muted">Not in dom(teamOf):</span>${unplaced.map((p) => plChip(p)).join("")}</div>` : ""}
        <div><span class="eyebrow">matches</span><div class="queue" style="margin-top:6px">${S.matches.length ? S.matches.map((m, i) => pairHTML(m, i + 1, (i === 0 ? "first " : "") + (i === S.matches.length - 1 ? "last" : ""))).join("") : "<code>[]</code>"}</div></div></div>
      <div class="panel"><div class="sec-head"><h3>Log</h3><span class="muted small">newest first</span></div><div class="log" style="margin-top:8px">${LOG.length ? LOG.map((r) => `<div><code>${esc(r.label)}</code>${r.preset ? "" : r.out !== undefined ? `<code class="chip acc">${esc(r.out)}</code>` : r.blocked ? `<span class="chip bad">not enabled (PRE false)</span>` : repChip(r.report)}${r.note ? `<span class="muted small">${esc(r.note)}</span>` : ""}${r.at ? lineLink(r.at) : ""}</div>`).join("") : `<span class="muted small">Run an operation and it appears here.</span>`}</div></div>
    </div>
  </div>
  <div class="sec"><div class="sec-head"><h2>Your test table, replayed</h2><div class="row"><button class="btn primary" id="tt-all">Run all from INITIALISATION</button><button class="btn" id="tt-step">${T.i && T.i < TESTS.length ? "Run next test" : "Step through"}</button><button class="btn" id="tt-reset">Reset</button></div></div>
    <p class="lead">The calls from the comment at the end of ChessTournament.mch, in order. Batch rows use the 36-match order from ReachGamePlay.prob2trace. Expected = what your table says; Got = what the machine's rules give.</p>
    <div class="panel scroll-x"><table class="grid tests"><thead><tr><th>#</th><th>Call</th><th>Expected</th><th>Got</th><th></th></tr></thead><tbody>
    ${TESTS.map(([n, c, e], i) => { const r = T.res[i]; return `<tr class="${i === T.i - 1 ? "cur" : ""}"><td>${n}</td><td><code>${esc(c)}</code></td><td>${esc(e)}</td><td>${r ? esc(r.got) : ""}</td><td>${r ? `<span class="${r.pass && r.invOk ? "pass" : "fail"}">${r.pass ? "✓" : "✗"}${r.invOk ? "" : " invariant!"}</span>` : ""}</td></tr>`; }).join("")}
    </tbody></table></div>
    ${T.res.length === TESTS.length ? `<p class="callout">${T.res.every((r) => r.pass && r.invOk) ? `All ${TESTS.length} rows match your table, and the invariant held after every one.` : `${T.res.filter((r) => !r.pass).length} rows differ from the table.`}</p>` : ""}</div>`;
  const W = (id, f) => { const b = $("#" + id, el); if (b) b.onclick = f; };
  $$("[data-sp]", el).forEach((b) => { b.onclick = () => { const p = b.dataset.sp; U.spMem = U.spMem.includes(p) ? U.spMem.filter((x) => x !== p) : PLAYERS.filter((x) => U.spMem.includes(x) || x === p); renderSim(); }; });
  $("#sp-tt", el).onchange = (e) => { U.spTt = e.target.value; }; $("#sm-1", el).onchange = (e) => { U.simP1 = e.target.value; }; $("#sm-2", el).onchange = (e) => { U.simP2 = e.target.value; }; $("#ps-tt", el).onchange = (e) => { U.simSc = e.target.value; };
  W("sp-run", () => run(`setPlayers(${U.spTt}, ${setStr(U.spMem)})`, (s) => OPS.setPlayers(s, U.spTt, U.spMem.slice())));
  W("sp-clr", () => { U.spMem = []; renderSim(); });
  W("sm-run", () => run(`setupMatch(${U.simP1}, ${U.simP2})`, (s) => OPS.setupMatch(s, U.simP1, U.simP2)));
  W("sm-next", () => run(`setupMatch(${nextTrace[0]}, ${nextTrace[1]})`, (s) => OPS.setupMatch(s, nextTrace[0], nextTrace[1])));
  W("sm-all", () => { let k = 0; TRACE.forEach(([a, b]) => { if (OPS.setupMatch(S, a, b).report === "success") k++; }); run(`setupMatch × ${k} (from the trace)`, () => ({ report: k ? "success" : "failure", note: `${k} scheduled; size(matches) = ${S.matches.length}` })); });
  W("op-undo", () => run("undo", (s) => OPS.undo(s))); W("op-proceed", () => run("proceed", (s) => OPS.proceed(s))); W("op-next", () => run("nextGame", (s) => OPS.nextGame(s)));
  W("op-all", () => { let k = 0; while (OPS.nextGame(S).report === "success") k++; run(`nextGame × ${k}`, () => ({ report: "success", note: `final team scores ${TEAMS.map((t) => t + " " + S.teamScore[t]).join(", ")}` })); });
  W("op-restart", () => run("restart", (s) => OPS.restart(s)));
  W("ps-run", () => run(`playerScores(${U.simSc})`, (s) => ({ out: fmtFn(OPS.playerScores(s, U.simSc).out), at: 157 })));
  W("op-init", () => { S = init(); run("INITIALISATION", () => ({ preset: true })); });
  W("tt-all", () => { U.tests = { i: 0, res: [] }; while (U.tests.i < TESTS.length) testStep(); render(); });
  W("tt-step", () => { if (U.tests && U.tests.i >= TESTS.length) U.tests = null; testStep(); render(); });
  W("tt-reset", () => { U.tests = null; render(); });
}

/* ================= Animation guide ================= */
const ANIM_TEXT = String.raw`    /* ---------- ProB graphical animation (text only, no image files) ---------- */
    rk(nn) == ability~(nn);                  /* rank 1..12 -> player: rk(1) = Alice */
    ANIMATION_FUNCTION_DEFAULT == {r,c,i | r : 1..17 & c : 1..17 & i = " "};
    ANIMATION_FUNCTION  == {(1,1,"Player"), (1,2,"Team"), (1,3,"Games"), (1,4,"Score"),
                            (15,1,"Phase"), (16,1,"Teams"), (17,1,"Wins")};
    ANIMATION_FUNCTION1 == {r,c,i | r : 2..13 & c = 1 & i = rk(r-1)}
                        \/ {r,c,i | r = 1 & c : 6..17 & i = rk(c-5)};
    ANIMATION_FUNCTION2 == {r,c,i | r : 2..13 & c = 2 & rk(r-1) : dom(teamOf) & i = teamOf(rk(r-1))}
                        \/ {r,c,i | r = 16 & c : 2..4 & i = {2 |-> red, 3 |-> blue, 4 |-> green}(c)};
    ANIMATION_FUNCTION3 == {r,c,i | r : 2..13 & c = 3 & i = gamesOf(rk(r-1))}
                        \/ {r,c,i | r : 2..13 & c = 4 & i = playerScore(rk(r-1))}
                        \/ {r,c,i | r = 17 & c : 2..4 & i = teamScore({2 |-> red, 3 |-> blue, 4 |-> green}(c))};
    ANIMATION_FUNCTION4 == {r,c,i | r = 15 & c = 2 & i = phase};
    ANIMATION_FUNCTION5 == {r,c,i | r : 2..13 & c : 6..17 & i = "."}
        <+ {r,c,i | r : 2..13 & c : 6..17 & rk(r-1) : dom(teamOf) & rk(c-5) : dom(teamOf)
                    & teamOf(rk(r-1)) = teamOf(rk(c-5)) & i = "#"}
        <+ {r,c,i | r : 2..13 & c : 6..17 & ((rk(r-1) |-> rk(c-5)) : ran(matches)
                    or (rk(c-5) |-> rk(r-1)) : ran(matches)) & i = "X"}`;
const ANIM_IMG = String.raw`    rk(nn) == ability~(nn);
    ANIMATION_FUNCTION == {r,c,i | r : 1..12 & c : 1..12 & i = 0}
        <+ {r,c,i | r : 1..12 & c : 1..12 & rk(r) : dom(teamOf) & rk(c) : dom(teamOf)
                    & teamOf(rk(r)) = teamOf(rk(c)) & i = 1}
        <+ {r,c,i | r : 1..12 & c : 1..12 & (rk(r) |-> rk(c)) : ran(matches) & i = 2}
        <+ {r,c,i | r : 1..12 & c : 1..12 & (rk(c) |-> rk(r)) : ran(matches) & i = 3};
    ANIMATION_IMG0 == "images/free.png";       /* different teams, not scheduled */
    ANIMATION_IMG1 == "images/sameteam.png";   /* same team (and the diagonal)  */
    ANIMATION_IMG2 == "images/rowfirst.png";   /* scheduled as row |-> column   */
    ANIMATION_IMG3 == "images/colfirst.png"    /* scheduled as column |-> row   */`;
const ANIM_GRAPH = String.raw`    CUSTOM_GRAPH_NODES == {pp, col | pp : dom(teamOf) &
                           col = {red |-> "red", blue |-> "blue", green |-> "green"}(teamOf(pp))};
    CUSTOM_GRAPH_EDGES == ran(matches)`;
const ANIM_EXPLAIN = [
  ["rk(nn) == ability~(nn)", "A helper. ability is a bijection, so its inverse is a function: rk(1) = Alice … rk(12) = Louis. Row r of the table shows player rk(r-1)."],
  ["ANIMATION_FUNCTION_DEFAULT", "The background: a blank string in every cell of a 17 × 17 grid. ProB uses it wherever no other function gives a value."],
  ["ANIMATION_FUNCTION", "Fixed labels, written as a set of literal triples (row, column, text)."],
  ["ANIMATION_FUNCTION1", "PLAYERS values: player names down column 1 (rows 2–13) and across row 1 above the grid (columns 6–17)."],
  ["ANIMATION_FUNCTION2", "TEAMS values: each player's team in column 2. The guard rk(r-1) : dom(teamOf) leaves the cell blank for players without a team, so teamOf is never applied outside its domain."],
  ["ANIMATION_FUNCTION3", "Integers: gamesOf in column 3, playerScore in column 4, teamScore in row 17."],
  ["ANIMATION_FUNCTION4", "A PHASES value: the current phase in row 15."],
  ["ANIMATION_FUNCTION5", "Strings for the 12 × 12 schedule grid, built in three layers with <+ : '.' everywhere, '#' for same-team pairs, 'X' for scheduled pairs. Later layers win."]
];
function animCells(s) {
  const g = {}, put = (r, c, v, f) => { g[r + "," + c] = { v: String(v), f }; }, rk = (n) => PLAYERS[n - 1], TM = { 2: "red", 3: "blue", 4: "green" };
  for (let r = 1; r <= 17; r++) for (let c = 1; c <= 17; c++) put(r, c, "", "D");
  [[1, 1, "Player"], [1, 2, "Team"], [1, 3, "Games"], [1, 4, "Score"], [15, 1, "Phase"], [16, 1, "Teams"], [17, 1, "Wins"]].forEach(([r, c, v]) => put(r, c, v, "F"));
  for (let r = 2; r <= 13; r++) { const p = rk(r - 1); put(r, 1, p, "F1"); if (p in s.teamOf) put(r, 2, s.teamOf[p], "F2"); put(r, 3, gamesOf(s, p), "F3"); put(r, 4, s.playerScore[p], "F3"); }
  for (let c = 6; c <= 17; c++) put(1, c, rk(c - 5), "F1");
  for (let c = 2; c <= 4; c++) { put(16, c, TM[c], "F2"); put(17, c, s.teamScore[TM[c]], "F3"); }
  put(15, 2, s.phase, "F4");
  for (let r = 2; r <= 13; r++) for (let c = 6; c <= 17; c++) {
    const a = rk(r - 1), b = rk(c - 5);
    put(r, c, scheduled(s, a, b) ? "X" : (a in s.teamOf && b in s.teamOf && s.teamOf[a] === s.teamOf[b]) ? "#" : ".", "F5");
  }
  return g;
}
function bsBoard() {
  /* A sample Player 1 board, in board coordinates (x, y) with y = 10 at the top, as in the Battleships machine */
  const ships = [[2, 9], [3, 9], [4, 9], [7, 7], [7, 6], [5, 3]], miss = [[1, 1], [9, 9], [6, 5]], hit = [[3, 9], [7, 6]];
  return { ships, miss, hit };
}
function renderAnim() {
  const el = $("#v-animation"), cells = animCells(S), B = bsBoard();
  const has = (arr, x, y) => arr.some(([a, b]) => a === x && b === y);
  const layerNames = [["i = 0", "every square: empty", "empty"], ["i = 1", "(c|->11-r) : p1_submarine", "ship"], ["i = 1", "(c|->11-r) : p1_destroyer", "ship"], ["i = 1", "(c|->11-r) : p1_cruiser", "ship"], ["i = 2", "(c|->11-r) : (p2_shots - hits_on_p1)", "miss"], ["i = 3", "(c|->11-r) : hits_on_p1", "hit"]];
  const bsCell = (r, c) => {
    const x = c, y = 11 - r; let img = U.layers[0] ? "empty" : null;
    if (U.layers[1] && has(B.ships.slice(5), x, y)) img = "ship";
    if (U.layers[2] && has(B.ships.slice(3, 5), x, y)) img = "ship";
    if (U.layers[3] && has(B.ships.slice(0, 3), x, y)) img = "ship";
    if (U.layers[4] && has(B.miss, x, y)) img = "miss";
    if (U.layers[5] && has(B.hit, x, y)) img = "hit";
    return img;
  };
  let bs = ""; for (let r = 1; r <= 10; r++) for (let c = 1; c <= 10; c++) { const im = bsCell(r, c); bs += `<span data-rc="${r},${c}" style="${im ? `background-image:url(${BS_IMG[im]})` : "background:var(--sunk)"}" title="(r, c) = (${r}, ${c})"></span>`; }
  const mini = [[1, 1, 0], [1, 2, 0], [1, 3, 1], [2, 1, 2], [2, 2, 0], [2, 3, 0]];
  el.innerHTML = `<div class="sec"><span class="eyebrow">Animation guide</span><h1>Draw the state in ProB</h1>
    <p class="lead">ProB can show a machine's state as a grid of pictures or text, defined entirely in DEFINITIONS. This page explains how the Battleships sample does it, then ${ANIM ? "runs your Animation Version's own animation on a live tournament" : "gives a ready animation block for ChessTournament that has been checked with ProB 1.16.1 (probcli) against your trace"}.</p></div>
  ${ANIM ? `<div class="callout">The Animation Version draws its pictures from the <code>images</code> folder next to the .mch (51 PNG files). Keep the folder with the file wherever you open it. ${rawLink(324, "Line 324")} says the same.</div><div class="row"><a class="btn primary" href="#an-live">Jump to your animation</a></div>` : `<div class="callout">The brief asks for a single .mch on Blackboard and the marking scheme has no animation row. So an animation is optional: a way to see your machine work and to demo it in the viva. The text-only version below needs no image files, so it still fits in one .mch.</div>`}

  <div class="sec"><h2>1 · The one idea: a function from (row, column) to a value</h2>
    <p class="lead">ProB evaluates <code>ANIMATION_FUNCTION</code> in the current state. It must be a set of triples <code>(row, column, value)</code>, normally written <code>{r,c,i | …}</code>. Row 1 is the top row, column 1 the left column. Each value is drawn in its cell: a number <i>n</i> shows the picture <code>ANIMATION_IMGn</code>; anything else is shown as text.</p>
    <div class="panel two"><div><span class="eyebrow">The value (hover a triple)</span><p class="small" style="margin:6px 0"><code>{(1,1,0), (1,2,0), (1,3,1), (2,1,2), (2,2,0), (2,3,0)}</code></p><div class="triples" id="an-tr">${mini.map(([r, c, i]) => `<span data-k="${r},${c}">(${r}, ${c}) ↦ ${i}</span>`).join("")}</div></div>
    <div><span class="eyebrow">What ProB draws</span><div class="mini" id="an-mini" style="grid-template-columns:repeat(4,auto);margin-top:6px"><span class="hd"></span><span class="hd">c = 1</span><span class="hd">c = 2</span><span class="hd">c = 3</span>${[1, 2].map((r) => `<span class="hd">r = ${r}</span>` + [1, 2, 3].map((c) => `<span data-k="${r},${c}">${["empty", "ship", "miss"][mini.find((m) => m[0] === r && m[1] === c)[2]]}</span>`).join("")).join("")}</div>
    <p class="small muted" style="margin-top:6px">with ANIMATION_IMG0 = empty, IMG1 = ship, IMG2 = miss.</p></div></div></div>

  <div class="sec"><h2>2 · The definitions ProB looks for</h2><p class="lead">From the reference that ships with your ProB (tools/ProB/ProB/tcl/prob_summary.txt, version 1.16.1). <i>n</i> can be empty or a number.</p>
    <div class="panel scroll-x"><table class="grid"><thead><tr><th>Definition</th><th>What it does</th></tr></thead><tbody>
    ${[["ANIMATION_FUNCTIONn == e", "A function (INT*INT) +-> value: what to draw in each cell. You can have several (ANIMATION_FUNCTION, ANIMATION_FUNCTION1, …), each with its own value type."],
       ["ANIMATION_FUNCTION_DEFAULT == e", "The same, for cells nothing else fills: the background."],
       ["values", "Integers (with ANIMATION_IMGn they become pictures), BOOL, elements of any set, STRING values, or other values, which are pretty-printed as text."],
       ["ANIMATION_IMGn == \"path\"", "The picture for value n. The path is relative to the .mch file. The reference says gif; the Battleships sample uses png."],
       ["ANIMATION_STRn == \"text\"", "Show the integer n as this text instead (a string without spaces)."],
       ["ANIMATION_STR_JUSTIFY_LEFT == TRUE", "Pads strings to the longest one so text columns line up."],
       ["SET_PREF_TK_CUSTOM_STATE_VIEW_PADDING == n", "Extra pixels between images (…_STRING_PADDING for text)."],
       ["ANIMATION_RIGHT_CLICK(r, c) == S", "Right-clicking cell (r, c) offers the operation calls in substitution S (see the ProB examples Jars.mch, gol.mch)."],
       ["CUSTOM_GRAPH_NODES / _EDGES == e", "A different view: draw a set as graph nodes (optionally with colours) and a relation as edges."]].map(([a, b]) => `<tr><td><code>${esc(a)}</code></td><td>${esc(b)}</td></tr>`).join("")}</tbody></table></div></div>

  <div class="sec"><h2>3 · Reading the Battleships sample</h2>
    <p class="lead"><code>BattleshipsGameSingleMCH.mch</code> draws both players' 10 × 10 boards side by side using three functions in three column ranges, and builds each board from layers joined with <code>&lt;+</code> (override): where two layers both give a cell, the later one wins.</p>
    <div class="panel"><span class="eyebrow">Where each function draws</span><div class="scroll-x" style="margin-top:8px"><div class="pgrid" style="grid-template-columns:repeat(21,auto)">${Array.from({ length: 21 }, (_, j) => { const c = j + 1; return `<span style="background:${c <= 10 ? "var(--blue-soft)" : c === 11 ? "var(--sunk)" : "var(--green-soft)"};min-width:24px">${c}</span>`; }).join("")}</div></div>
      <div class="legend2" style="margin-top:8px"><span><i style="background:var(--blue-soft)"></i>c : 1..10 · ANIMATION_FUNCTION · player 1's board</span><span><i style="background:var(--sunk)"></i>c = 11 · ANIMATION_FUNCTION2 · separator image</span><span><i style="background:var(--green-soft)"></i>c : 12..21 · ANIMATION_FUNCTION1 · player 2's board (uses c-11)</span></div></div>
    <div class="panel two">
      <div><span class="eyebrow">Player 1's board, layer by layer</span><p class="small muted" style="margin:6px 0 10px">Switch layers off and on. With the empty layer off, unfilled cells have no value at all.</p>
        <div class="sec" style="gap:6px">${layerNames.map(([i, cond, img], k) => `<label class="row small"><input type="checkbox" data-layer="${k}" ${U.layers[k] ? "checked" : ""}><img src="${BS_IMG[img]}" alt="" width="18" height="18"><code>${esc(i)}</code><span class="muted">${esc(cond)}</span>${k < 5 ? `<span class="muted">&lt;+</span>` : ""}</label>`).join("")}</div></div>
      <div><span class="eyebrow">The drawing (hover a square)</span><div class="bsgrid" id="bs" style="grid-template-columns:repeat(10,22px);margin-top:8px">${bs}</div>
        <p class="callout small" id="bs-msg" style="margin-top:10px">ProB's rows count down from the top, but the game's y-axis counts up. So cell (r, c) shows board square <code>(c |-> 11 - r)</code>.</p></div></div>
    <div class="panel"><span class="eyebrow">Two ways the sample is organised</span>
      <div class="two" style="margin-top:8px"><div><h3>Single MCH approach</h3><p class="small muted" style="margin-top:4px">Everything (ships, shots, hits) is a variable of one machine, and the animation reads them directly: <code>p1_submarine</code>, <code>hits_on_p1</code>. This matches the coursework, which is one .mch.</p></div>
      <div><h3>Structuring approach</h3><p class="small muted" style="margin-top:4px"><code>BattleShipsGamesCollectionMCH</code> INCLUDES two renamed copies, <code>P1_Ships.SinglePlayerShipsData</code> and <code>P2_Ships.SinglePlayerShipsData</code>, and SEES <code>BattleshipsGameData</code>. The animation reads the included variables with the prefix: <code>P1_Ships.submarine</code>. Same pictures, more files.</p></div></div></div></div>

  ${ANIM ? animV2HTML() : `<div class="sec"><h2>4 · An animation for ChessTournament</h2>
    <p class="lead">A text-only table: one row per player (rank order) with team, games and score, the phase and team scores below, and the 12 × 12 schedule on the right. It reads only your existing variables and definitions, so no operation changes.</p>
    ${stateBar()}
    <div class="panel"><div class="sec-head"><span class="eyebrow">Live preview of what the block computes for this state</span><label class="row small"><input type="checkbox" id="an-reg" ${U.regions ? "checked" : ""}> Colour each cell by the definition that fills it</label></div>
      <div class="scroll-x" style="margin-top:10px"><div class="pgrid ${U.regions ? "regions" : ""}" style="grid-template-columns:repeat(17,auto)">${Array.from({ length: 17 * 17 }, (_, k) => { const r = Math.floor(k / 17) + 1, c = (k % 17) + 1, x = cells[r + "," + c]; const tn = TEAMS.includes(x.v) ? ` class="tn t-${x.v}"` : ""; return `<span data-f="${x.f}"${tn} title="(${r}, ${c})${x.f !== "D" ? " · " + (x.f === "F" ? "ANIMATION_FUNCTION" : "ANIMATION_FUNCTION" + x.f.slice(1)) : ""}">${esc(x.v)}</span>`; }).join("")}</div></div>
      <div class="legend2" style="margin-top:10px"><span><i style="background:var(--accent-soft)"></i>ANIMATION_FUNCTION (labels)</span><span><i style="background:var(--blue-soft)"></i>…1 PLAYERS</span><span><i style="background:var(--green-soft)"></i>…2 TEAMS</span><span><i style="background:var(--red-soft)"></i>…3 integers</span><span><i style="background:var(--sunk);outline:2px solid var(--accent)"></i>…4 phase</span><span><i style="background:color-mix(in srgb, var(--k-def) 18%, var(--panel))"></i>…5 schedule strings</span><span><i style="background:var(--panel)"></i>DEFAULT</span></div>
      <p class="small muted" style="margin-top:8px">This preview is drawn by the page from the same rules. ProB's own window will look plainer, with its own fonts and spacing.</p></div>
    <div class="codeblk"><button class="btn copy" data-copy="text">Copy</button><pre>${esc(ANIM_TEXT)}</pre></div>
    <div class="panel scroll-x"><table class="grid"><tbody>${ANIM_EXPLAIN.map(([a, b]) => `<tr><td><code>${esc(a)}</code></td><td>${esc(b)}</td></tr>`).join("")}</tbody></table></div>
    <p class="callout small">Checked here: with this block added, probcli 1.16.1 type-checks the machine, replays ReachGamePlay.prob2trace (41 steps), and every function returns the cells shown above. Atelier B's parser (bcomp) also accepts it. It was not opened in the ProB Tcl/Tk window, so check the drawing there yourself.</p></div>

  <div class="sec"><h2>5 · Picture version of the schedule</h2>
    <p class="lead">The same 12 × 12 schedule with images, like Battleships. Each value is a number, and ANIMATION_IMG0–3 say which picture to use. You would need to make the four images and keep an <code>images</code> folder next to the .mch, which a single-file upload can't include.</p>
    <div class="panel two"><div class="codeblk" style="margin:0"><button class="btn copy" data-copy="img">Copy</button><pre>${esc(ANIM_IMG)}</pre></div>
      <div><span class="eyebrow">Preview (rows and columns in rank order)</span><div class="tiles" style="grid-template-columns:repeat(12,22px);margin-top:8px">${PLAYERS.map((a) => PLAYERS.map((b) => { const i = S.matches.some(([x, y]) => x === a && y === b) ? 2 : S.matches.some(([x, y]) => x === b && y === a) ? 3 : (a in S.teamOf && b in S.teamOf && S.teamOf[a] === S.teamOf[b]) ? 1 : 0; return `<span class="i${i}" title="${a} vs ${b}: ${i}"></span>`; }).join("")).join("")}</div>
      <div class="legend2" style="margin-top:8px"><span><i class="i0" style="background:var(--sunk)"></i>0 free</span><span><i style="background:repeating-linear-gradient(135deg, var(--sunk) 0 3px, var(--muted) 3px 4px)"></i>1 same team</span><span><i style="background:var(--accent)"></i>2 row ↦ column</span><span><i style="background:var(--accent-soft);box-shadow:inset 0 0 0 2px var(--accent)"></i>3 column ↦ row</span></div>
      <p class="small muted" style="margin-top:8px">Here row r is rk(r) directly, with no header row. Checked with probcli the same way as the text version.</p></div></div></div>

  <div class="sec"><h2>6 · Graph version</h2><p class="lead">CUSTOM_GRAPH draws the players as nodes coloured by team and every scheduled match as an edge. ProB Tcl/Tk lists it among its graph visualisations.</p>
    <div class="panel two"><div class="codeblk" style="margin:0"><button class="btn copy" data-copy="graph">Copy</button><pre>${esc(ANIM_GRAPH)}</pre></div><div id="an-graph"></div></div></div>

  <div class="sec"><h2>7 · Adding it, step by step</h2>
    <ol class="checklist">
      <li><div><b>Work on a copy.</b> Copy the project folder (for example <code>coursework/v1-anim/</code>) and keep the file name <code>ChessTournament.mch</code>: the MACHINE name must match the file name, so renaming the file means renaming line 6 too.</div></li>
      <li><div><b>End your last definition with <code>;</code></b> Line 50 (gamesBetween) is the last definition and has no semicolon. Definitions are separated by <code>;</code>, with none after the very last one.</div></li>
      <li><div><b>Paste the block</b> straight after it, still inside DEFINITIONS (before OPERATIONS).</div></li>
      <li><div><b>Open it in ProB Tcl/Tk</b> (<code>tools/StartProB.bat</code>), run SETUP_CONSTANTS then INITIALISATION. The grid appears in the main window and updates after every operation.</div></li>
      <li><div><b>Play the tournament.</b> Run your test-table calls and watch the table: teams fill in, the X's appear in the schedule, scores rise in game play.</div></li>
      <li><div><b>Recheck in Atelier B</b> before you use the file anywhere else. Definitions are only expanded where they are used, and no operation uses these, so the type check and proof obligations should not change.</div></li>
      <li><div><b>Be ready to explain it.</b> If you show it in the viva, be able to read each <code>{r,c,i | …}</code> out loud the way the Line decoder does.</div></li>
    </ol></div>

  <div class="sec"><h2>8 · Common mistakes</h2><div class="pitfalls">
    ${[["One value type per function", "Mixing a string and a number in one function is a type error. Put each type in its own ANIMATION_FUNCTIONn, as the block does."],
       ["Use <+ for layers, not \\/", "A union of two layers that disagree gives a cell two values, so it's no longer a function. <+ lets the later layer win."],
       ["Keep the functions apart", "Give each ANIMATION_FUNCTIONn its own cells, and use ANIMATION_FUNCTION_DEFAULT for the background."],
       ["Guard partial functions", "teamOf(p) is undefined for a player with no team. Add p : dom(teamOf) before using it, or ProB reports a well-definedness error in teamSelection."],
       ["Row first, then column", "{r,c,i | …} is (row, column, value), and row 1 is the TOP. Battleships flips it with (c |-> 11 - r)."],
       ["Semicolons", "A ; between every two definitions, none after the last. A missing one gives a parse error that points at the next line."],
       ["Image paths", "Relative to the .mch file. A missing image file just doesn't show, so check the folder name."],
       ["ANIMATION_STRn", "The reference says the text must have no spaces. Returning STRING values directly, as above, avoids that limit."]].map(([a, b]) => `<div><b>${esc(a)}</b>${esc(b)}</div>`).join("")}</div></div>`}`;

  if (ANIM) animV2Wire(el);
  /* graph preview */
  if (!ANIM) {
  const R = 120, cx = 160, cy = 150, ang = (i) => -Math.PI / 2 + i * 2 * Math.PI / 12;
  const order = domTeam(S).length === 12 ? TEAMS.flatMap((t) => membersOf(S, t)) : PLAYERS;
  const pos = Object.fromEntries(order.map((p, i) => [p, [cx + R * Math.cos(ang(i)), cy + R * Math.sin(ang(i))]]));
  $("#an-graph").innerHTML = `<svg class="map" viewBox="0 0 320 300" role="img" aria-label="Match graph">${S.matches.map(([a, b]) => `<line x1="${pos[a][0]}" y1="${pos[a][1]}" x2="${pos[b][0]}" y2="${pos[b][1]}" style="stroke:var(--muted);stroke-width:1;opacity:.6"/>`).join("")}${order.map((p) => `<g class="${p in S.teamOf ? "" : "fd"}"><circle cx="${pos[p][0]}" cy="${pos[p][1]}" r="15" style="fill:${p in S.teamOf ? `var(--${S.teamOf[p]})` : "var(--sunk)"};stroke:var(--panel);stroke-width:2"/><text x="${pos[p][0]}" y="${pos[p][1] + 4}" text-anchor="middle" style="font-size:9.5px;font-weight:600;fill:var(--panel)">${p.slice(0, 3)}</text></g>`).join("")}<text x="160" y="295" text-anchor="middle" class="ax">${S.matches.length} edges = ran(matches)</text></svg>${domTeam(S).length ? "" : `<p class="muted small">Players without a team are not in CUSTOM_GRAPH_NODES (shown faded here).</p>`}`;
  }

  /* interactions */
  const link = (k, on) => $$(`[data-k="${k}"]`, el).forEach((x) => x.classList.toggle("hl", on));
  $$("[data-k]", el).forEach((x) => { x.onmouseenter = () => link(x.dataset.k, true); x.onmouseleave = () => link(x.dataset.k, false); });
  $$("[data-layer]", el).forEach((x) => { x.onchange = () => { U.layers[+x.dataset.layer] = x.checked; renderAnim(); }; });
  const bsMsg = $("#bs-msg");
  $$("#bs span", el).forEach((x) => { x.onmouseenter = () => { const [r, c] = x.dataset.rc.split(",").map(Number); x.classList.add("hl"); bsMsg.innerHTML = `Cell (r, c) = (${r}, ${c}) shows board square <code>(c |-> 11 - r)</code> = (${c} |-> ${11 - r}): ${bsCell(r, c) || "no value"}.`; }; x.onmouseleave = () => x.classList.remove("hl"); });
  if (!ANIM) $("#an-reg").onchange = (e) => { U.regions = e.target.checked; renderAnim(); };
  $$("[data-copy]", el).forEach((b) => { b.onclick = () => {
    const txt = { text: ANIM_TEXT, img: ANIM_IMG, graph: ANIM_GRAPH }[b.dataset.copy];
    const done = () => { b.textContent = "Copied"; setTimeout(() => { b.textContent = "Copy"; }, 1400); };
    try { navigator.clipboard.writeText(txt).then(done, () => { selectPre(b); }); } catch (e) { selectPre(b); }
  }; });
}
function selectPre(b) { const pre = b.parentElement.querySelector("pre"), r = document.createRange(); r.selectNodeContents(pre); const s = window.getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = "Press Ctrl+C"; }

/* ================= The Animation Version's ProB window ================= */
const IMG_PATH = Object.fromEntries([...SRC_V2.matchAll(/ANIMATION_IMG(\d+) == "([^"]+)"/g)].map((m) => [m[1], m[2]]));
const FN_NAME = (f) => f === "D" ? "ANIMATION_FUNCTION_DEFAULT" : "ANIMATION_FUNCTION" + f;
const FN_LINES = Object.fromEntries(ANIM_FN.map(([f, , a, b]) => [f, [a, b]]));
const L6 = [["v = 100", "every cell empty", 100], ["isScheduled → 105", "the two players meet", 105], ["inSameTeam → 106", "team-mates", 106], ["isNext → 108", "the next game", 108], ["r-2 = c-6 → 107", "the diagonal", 107]];
if (!U.l6) U.l6 = [true, true, true, true, true];
if (!U.af) U.af = "";
/* Every cell ProB draws, computed from the state exactly as lines 65–154 say */
function probCells(s, l6 = U.l6) {
  const g = {}, put = (r, c, f, v, img) => { g[r + "," + c] = { f, v, img }; }, pa = (n) => PLAYERS[n - 1], TR = ["red", "blue", "green"], badge = { red: 101, blue: 102, green: 103 };
  const teamGames = (t) => s.matches.filter(([a, b]) => s.teamOf[a] === t || s.teamOf[b] === t).length;
  [[1, 1, "PHASE"], [1, 4, "MATCHES"], [16, 1, "Team"], [16, 4, "Games"], [16, 5, "Score"]].forEach(([r, c, v]) => put(r, c, "D", v, false));
  put(1, 2, "1", s.phase, false);
  for (let c = 1; c <= 5; c++) put(2, c, "2", 149 + c, true);
  for (let c = 7; c <= 18; c++) put(2, c, "2", 160 + (c - 6), true);
  for (let r = 3; r <= 14; r++) {
    const p = pa(r - 2);
    put(r, 1, "2", 110 + (r - 2), true);
    put(r, 2, "5", p in s.teamOf ? badge[s.teamOf[p]] : 104, true);
    put(r, 3, "4", 130 + (r - 2), true); put(r, 4, "4", 130 + gamesOf(s, p), true); put(r, 5, "4", 130 + s.playerScore[p], true);
  }
  put(1, 5, "4", s.matches.length, false);
  for (let r = 17; r <= 19; r++) { const t = TR[r - 17]; put(r, 1, "3", t, false); put(r, 2, "5", badge[t], true); put(r, 4, "4", teamGames(t), false); put(r, 5, "4", s.teamScore[t], false); }
  const nx = s.matches[0];
  for (let r = 3; r <= 14; r++) for (let c = 7; c <= 18; c++) {
    const a = pa(r - 2), b = pa(c - 6); let v = l6[0] ? 100 : null;
    if (l6[1] && scheduled(s, a, b)) v = 105;
    if (l6[2] && a in s.teamOf && b in s.teamOf && s.teamOf[a] === s.teamOf[b]) v = 106;
    if (l6[3] && nx && ((nx[0] === a && nx[1] === b) || (nx[0] === b && nx[1] === a))) v = 108;
    if (l6[4] && r - 2 === c - 6) v = 107;
    if (v != null) put(r, c, "6", v, true);
  }
  return g;
}
const WIDTH = [100, 28, 44, 44, 44, 0, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28];
function cellInfo(r, c, x) {
  if (!x) return `(${r}, ${c}) · no function gives this cell a value, so ProB leaves it empty.`;
  const pa = (n) => PLAYERS[n - 1];
  let what = "";
  if (x.img) {
    const v = x.v;
    what = `picture ${v}: <code>${esc(IMG_PATH[v] || "?")}</code>`;
    if (r >= 3 && r <= 14 && c >= 7) what += ` · ${pa(r - 2)} (row) against ${pa(c - 6)} (column)`;
    else if (r >= 3 && r <= 14) what += ` · the row of ${pa(r - 2)}, ability ${r - 2}`;
  } else what = `text <code>${esc(x.v)}</code>${typeof x.v === "number" ? " (an integer with no ANIMATION_IMG of its own, so ProB prints it)" : ""}`;
  const [a, b] = FN_LINES[x.f];
  return `(${r}, ${c}) · <b>${FN_NAME(x.f)}</b> (${rawLink(a, a === b ? "line " + a : "lines " + a + "–" + b)}) · ${what}`;
}
function probGrid(el, s, o = {}) {
  const g = probCells(s), focus = o.focus || "";
  let html = "";
  for (let r = 1; r <= 19; r++) {
    let row = "";
    for (let c = 1; c <= 18; c++) {
      const x = g[r + "," + c], dim = focus && (!x || x.f !== focus) ? " dim" : "";
      if (!x) { if (r >= 2 && r <= 14) row += `<span class="pc gap" style="width:${WIDTH[c - 1] || 12}px" data-rc="${r},${c}"></span>`; continue; }
      row += x.img ? `<span class="pc${dim}" data-rc="${r},${c}"><img src="${CT_IMG[x.v]}" alt="${esc(IMG_PATH[x.v] || "")}"></span>` : `<span class="pc txt${dim}" data-rc="${r},${c}">${esc(x.v)}</span>`;
    }
    html += `<div class="prow${r === 15 ? " blank" : ""}">${row}</div>`;
  }
  el.innerHTML = `<div class="probwin-wrap"><div class="probwin" role="img" aria-label="ProB state window for the current state">${html}</div></div><p class="small muted pinfo" aria-live="polite">Hover or tap a cell to see which definition draws it.</p>`;
  const info = $(".pinfo", el);
  $$(".pc", el).forEach((p) => { const show = () => { const [r, c] = p.dataset.rc.split(",").map(Number); $$(".pc.on", el).forEach((q) => q.classList.remove("on")); p.classList.add("on"); info.innerHTML = cellInfo(r, c, g[r + "," + c]); }; p.onmouseenter = show; p.onclick = show; });
}
function animV2HTML() {
  const legend = [[100, "empty"], [105, "scheduled"], [106, "same team"], [108, "next game"], [107, "same player"], [104, "no team yet"], [101, "red"], [102, "blue"], [103, "green"]];
  return `<div class="sec" id="an-live" data-nomap><h2>4 · Your animation, live</h2>
    <p class="lead">This is what ProB's “Graphical Visualisation of Current State” window shows for the Animation Version, worked out from the state below with the rules on ${rawLink(52, "lines 52–154")}. Change the state here or in the Simulator and the window follows.</p>
    ${stateBar()}
    <div class="panel">
      <div class="row" style="margin-bottom:12px"><span class="eyebrow">Pick out one definition</span>${[["", "All"]].concat(ANIM_FN.map(([f, n]) => [f, n.replace("ANIMATION_FUNCTION", "…").replace("…_DEFAULT", "DEFAULT")])).map(([f, l]) => `<button class="btn" data-af="${f}" aria-pressed="${String(U.af === f)}">${esc(l)}</button>`).join("")}</div>
      <div id="an-win"></div>
      <div class="legend2" style="margin-top:12px">${legend.map(([n, l]) => `<span><img src="${CT_IMG[n]}" alt="" width="14" height="14" style="vertical-align:-2px;margin-right:5px;border-radius:2px">${l}</span>`).join("")}</div>
      <p class="small muted" style="margin-top:8px">Drawn by this page from the same rules and the real pictures. ProB's own window uses its own fonts for the text cells and centres every row on its own, so the spacing differs a little.</p></div>
    <div class="panel"><span class="eyebrow">The five layers of ANIMATION_FUNCTION6 (${rawLink(149, "lines 149–154")})</span>
      <p class="small muted" style="margin:6px 0 10px">Switch layers off and watch the grid. Each layer overrides the ones above it with <code>&lt;+</code>, so the order matters: put the diagonal first and the next-game layer would paint over it.</p>
      <div class="sec" style="gap:6px">${L6.map(([a, b, n], k) => `<label class="row small"><input type="checkbox" data-l6="${k}" ${U.l6[k] ? "checked" : ""}><img src="${CT_IMG[n]}" alt="" width="18" height="18"><code>${esc(a)}</code><span class="muted">${esc(b)}</span>${k < 4 ? `<span class="muted">&lt;+</span>` : ""}</label>`).join("")}</div></div></div>

  <div class="sec" data-nomap><h2>5 · What each definition draws</h2>
    <div class="panel scroll-x"><table class="grid"><thead><tr><th>Definition</th><th>Lines</th><th>Cells</th><th>Values</th><th>What it shows</th></tr></thead><tbody>
    ${ANIM_FN.map(([f, n, a, b, cells, ty, t]) => `<tr><td><button class="lnk" data-af="${f}">${n}</button></td><td>${rawLink(a, a === b ? String(a) : a + "–" + b)}</td><td>${esc(cells)}</td><td>${esc(ty)}</td><td>${esc(t)}</td></tr>`).join("")}</tbody></table></div>
    <div class="two">
      <div class="panel"><h3>Rows and columns back to players</h3><ul class="small" style="margin:8px 0 0;padding-left:18px">
        <li>Player rows 3 to 14: row r is <code>playerAt(r-2)</code>, so row 3 is Alice (ability 1) and row 14 is Louis.</li>
        <li>Grid columns 7 to 18: column c is <code>playerAt(c-6)</code>, in the same order, so the diagonal is a player against themself.</li>
        <li>Team rows 17 to 19: row r is <code>teamRow~(r-16)</code>: red, blue, green.</li>
        <li>Column 6 and row 15 are left empty as gaps.</li></ul></div>
      <div class="panel"><h3>Picture numbers</h3><ul class="small" style="margin:8px 0 0;padding-left:18px">
        <li>100–108: grid cells and badges (${rawLink(83, "83–91")}).</li>
        <li>110+k: the name of the player with ability k (${rawLink(94, "94–105")}).</li>
        <li>130+n: the number n, 0 to 12 (${rawLink(108, "108–120")}).</li>
        <li>150–154: column headers; 160+k: the letter above grid column k (${rawLink(123, "123–141")}).</li></ul></div></div></div>

  <div class="sec" data-nomap><h2>6 · Running it in ProB</h2><p class="lead">These steps are the comment on ${rawLink(323, "lines 323–335")}, with what each one is for.</p>
    <ol class="checklist">
      <li><div><b>Keep the images folder next to the .mch.</b> Every ANIMATION_IMG path starts with <code>images/</code>, relative to the file.</div></li>
      <li><div><b>Open it in ProB Tcl/Tk</b> and run SETUP_CONSTANTS, then INITIALISATION. The state window appears; if it is closed, it is in the Visualize menu.</div></li>
      <li><div><b>Set MAX_OPERATIONS to 0, then File → Reopen.</b> With 0, ProB doesn't work out every enabled operation after each step, so the 41-step trace replays quickly.</div></li>
      <li><div><b>Replay the trace.</b> Right-click the History pane → Check Trace from Trace File → <code>ChessTournament.trace</code>. It ends in gamePlay with all 36 matches scheduled.</div></li>
      <li><div><b>Set MAX_OPERATIONS back to 10, without reopening</b>, so the operations are offered again and the state is kept.</div></li>
      <li><div><b>Run nextGame.</b> If a dialog asks for values, leave it empty and press Execute. The yellow cells move to the next match and the scores rise.</div></li>
    </ol>
    <div class="row"><button class="btn" data-preset="scheduled">Show the state after the trace here</button></div></div>

  <div class="sec" data-nomap><h2>7 · Things to know</h2><div class="pitfalls">
    ${[["Fixed widths line the grid up", "ProB centres each row on its own. Names, headers and numbers are pictures of fixed widths (100, 28 and 44 pixels), so rows 2 to 14 all have the same width and the grid columns stay under the letters."],
       ["Some numbers are text", "size(matches) and the team totals have no 130+, so ProB prints them as text. Picture numbers only go up to 12, and a team can be in 24 matches, so pictures wouldn't cover them anyway."],
       ["Guard partial functions", "Line 145 uses /: dom(teamOf) and line 146 uses : dom(teamOf), so teamOf is never applied to a player without a team. inSameTeam does the same."],
       ["<+, not \\/", "The grid layers overlap on purpose. A union would give one cell two values, so it wouldn't be a function. Override lets the later layer win."],
       ["isNext checks for an empty schedule", "first([]) is undefined, so matches /= [] comes first. In teamSelection the grid simply has no yellow cells."],
       ["The machine itself is unchanged", "The animation only reads variables. No operation, invariant or initialisation changed, so the Simulator and Visualise tabs apply to both versions."]].map(([a, b]) => `<div><b>${esc(a)}</b>${esc(b)}</div>`).join("")}</div></div>`;
}
function animV2Wire(el) {
  probGrid($("#an-win"), S, { focus: U.af });
  $$("[data-af]", el).forEach((b) => { b.onclick = () => { U.af = U.af === b.dataset.af && b.dataset.af ? "" : b.dataset.af; renderAnim(); if (b.closest("table")) $("#an-live").scrollIntoView({ behavior: "smooth" }); }; });
  $$("[data-l6]", el).forEach((x) => { x.onchange = () => { U.l6[+x.dataset.l6] = x.checked; probGrid($("#an-win"), S, { focus: U.af }); }; });
}

route();
