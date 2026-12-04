/* Animation guide: how to draw a B machine's state in ProB (ANIMATION_FUNCTION), with the Battleships sample
   and a ready block for the ChessTournament coursework. Ported from the ChessTournament Decoder artifact.
   Self-contained: its own small copy of the tournament state for the previews. Exposes window.renderAnimGuide(el). */
(function () {
"use strict";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
/* T(): the Sinhala text for an English string when the page is in Sinhala (data-anim-si.js), else the English.
   {0}, {1} … are filled from the extra arguments. */
const T = (s, ...a) => {
  const si = typeof I18N !== "undefined" && I18N.lang === "si" && typeof ANIM_SI !== "undefined" && ANIM_SI[s];
  const t = si || s;
  return a.length ? t.replace(/\{(\d)\}/g, (m, i) => a[+i]) : t;
};
const store = {
  get(k, d) { try { const v = localStorage.getItem("fmr:anim:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("fmr:anim:" + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
};

/* ── The tournament state, just enough to drive the previews (same rules as ChessTournament.mch) ── */
const PLAYERS = ["Alice", "Bob", "Christine", "Dennis", "Eloise", "Frank", "Gabrielle", "Hugo", "Ida", "John", "Kate", "Louis"];
const TEAMS = ["red", "blue", "green"];
const ABIL = Object.fromEntries(PLAYERS.map((p, i) => [p, i + 1]));
const RED4 = ["Alice", "Dennis", "Gabrielle", "John"], BLUE4 = ["Bob", "Eloise", "Hugo", "Kate"];
const TRACE = "Alice-Eloise Alice-Hugo Alice-Kate Dennis-Bob Dennis-Hugo Dennis-Kate Gabrielle-Bob Gabrielle-Eloise Gabrielle-Kate John-Bob John-Eloise John-Hugo Alice-Frank Alice-Ida Alice-Louis Dennis-Christine Dennis-Ida Dennis-Louis Gabrielle-Christine Gabrielle-Frank Gabrielle-Louis John-Christine John-Frank John-Ida Bob-Frank Bob-Ida Bob-Louis Eloise-Christine Eloise-Ida Eloise-Louis Hugo-Christine Hugo-Frank Hugo-Louis Kate-Christine Kate-Frank Kate-Ida".split(" ").map((s) => s.split("-"));
const init = () => ({ phase: "teamSelection", teamOf: {}, matches: [], playerScore: Object.fromEntries(PLAYERS.map((p) => [p, 0])), teamScore: { red: 0, blue: 0, green: 0 } });
const membersOf = (s, t) => PLAYERS.filter((p) => s.teamOf[p] === t);
const domTeam = (s) => PLAYERS.filter((p) => p in s.teamOf);
const gamesOf = (s, p) => s.matches.filter(([a, b]) => a === p || b === p).length;
const scheduled = (s, a, b) => s.matches.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
function buildPreset(k) {
  const s = init();
  if (k === "start") return s;
  RED4.forEach((p) => { s.teamOf[p] = "red"; }); if (k === "red") return s;
  BLUE4.forEach((p) => { s.teamOf[p] = "blue"; }); PLAYERS.forEach((p) => { if (!(p in s.teamOf)) s.teamOf[p] = "green"; }); s.phase = "matchSetup"; if (k === "teams") return s;
  s.matches = TRACE.slice(0, k === "half" ? 18 : 36).map((m) => m.slice()); if (k === "half" || k === "scheduled") return s;
  s.phase = "gamePlay";
  for (let i = 0; i < (k === "mid" ? 10 : 36); i++) {
    const [a, b] = s.matches.shift(), w = ABIL[a] < ABIL[b] ? a : b;
    s.playerScore[w]++; s.teamScore[s.teamOf[w]]++;
  }
  return s;
}
const PRESETS = [["start", "Start"], ["red", "Red team set"], ["teams", "Teams complete"], ["half", "18 matches"], ["scheduled", "All 36 scheduled"], ["mid", "10 games played"], ["done", "All games played"]];
/* The previews show one fixed state: all teams set and 18 matches drawn. */
let preset = "half";
let S = buildPreset(preset);
const U = { regions: true, layers: [true, true, true, true, true, true] };

/* ── ProB definition blocks ── */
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
/* A paragraph shown as bullet points: each point is looked up in Sinhala on its own. */
const pts = (list) => list.map((x) => `<li>${T(x)}</li>`).join("");
let EL = null;
function renderAnim() {
  const el = EL, cells = animCells(S), B = bsBoard();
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
  let bs = "<i></i>"; for (let c = 1; c <= 10; c++) bs += `<i>${c}</i>`; for (let r = 1; r <= 10; r++) { bs += `<i>${r}</i>`; for (let c = 1; c <= 10; c++) { const im = bsCell(r, c); bs += `<span data-rc="${r},${c}" style="${im ? `background-image:url(${BS_IMG[im]})` : "background:var(--sunk)"}" title="(r, c) = (${r}, ${c})"></span>`; } }
  const mini = [[1, 1, 0], [1, 2, 0], [1, 3, 1], [2, 1, 2], [2, 2, 0], [2, 3, 0]];
  el.innerHTML = `<div class="sec"><span class="eyebrow">${T("Animation guide")}</span><h1>${T("Draw the state in ProB")}</h1>
    <div class="ag-intro"><ul class="ag-pts lead">${pts(["ProB can show a machine's state as a grid of pictures or text.","The whole drawing is defined in DEFINITIONS.","This page first explains how the Battleships sample does it.","Then it gives a ready animation block for ChessTournament."])}</ul>
    <button class="btn primary ag-view" aria-expanded="false" aria-controls="ag-drawer">${T("View the machine")}</button></div></div>
  <div class="callout"><ul class="ag-pts">${pts(["The brief asks for a single .mch on Blackboard.","The marking scheme has no animation row, so an animation is optional.","Use it to see your machine work and to demo it in the viva.","The text-only version below needs no image files, so it still fits in one .mch."])}</ul></div>

  <div class="sec"><h2>${T("Learn it step by step")}</h2>
    <ul class="ag-pts lead">${pts(["An interactive lesson in 6 levels: triples, comprehensions, pictures, layers with <code>&lt;+</code>, flipping a board, and a tiny machine you can run.","Each level has quick checks, and it ends with a spot-the-mistake challenge and a cheat sheet.","Made with Gemini Canvas and checked against the facts on this page. It is in English."])}</ul>
    <div class="ag-learn"><iframe class="ag-learnframe" src="learn/animation.html" title="${T("Interactive ProB animation lesson")}" loading="lazy"></iframe></div>
    <div class="row"><a class="btn sm ag-learnopen" href="learn/animation.html" target="_blank" rel="noopener">${T("Open full screen")}</a></div></div>

  <div class="sec"><h2>${T("1 · The one idea: a function from (row, column) to a value")}</h2>
    <ul class="ag-pts lead">${pts(["ProB evaluates <code>ANIMATION_FUNCTION</code> in the current state.","It must be a set of triples <code>(row, column, value)</code>, normally written <code>{r,c,i | …}</code>.","Row 1 is the top row; column 1 is the left column.","A number <i>n</i> is drawn as the picture <code>ANIMATION_IMGn</code>.","Any other value is shown as text."])}</ul>
    <div class="panel two"><div><span class="eyebrow">${T("The value (hover a triple)")}</span><p class="small" style="margin:6px 0"><code>{(1,1,0), (1,2,0), (1,3,1), (2,1,2), (2,2,0), (2,3,0)}</code></p><div class="triples" id="an-tr">${mini.map(([r, c, i]) => `<span data-k="${r},${c}">(${r}, ${c}) ↦ ${i}</span>`).join("")}</div></div>
    <div><span class="eyebrow">${T("What ProB draws")}</span><div class="mini" id="an-mini" style="grid-template-columns:repeat(4,auto);margin-top:6px"><span class="hd"></span><span class="hd">c = 1</span><span class="hd">c = 2</span><span class="hd">c = 3</span>${[1, 2].map((r) => `<span class="hd">r = ${r}</span>` + [1, 2, 3].map((c) => `<span data-k="${r},${c}">${["empty", "ship", "miss"][mini.find((m) => m[0] === r && m[1] === c)[2]]}</span>`).join("")).join("")}</div>
    <p class="small muted" style="margin-top:6px">${T("with ANIMATION_IMG0 = empty, IMG1 = ship, IMG2 = miss.")}</p></div></div></div>

  <div class="sec"><h2>${T("2 · The definitions ProB looks for")}</h2><ul class="ag-pts lead">${pts(["From the reference that ships with ProB (prob_summary.txt, version 1.16.1).","<i>n</i> can be empty or a number."])}</ul>
    <div class="panel scroll-x"><table class="grid"><thead><tr><th>${T("Definition")}</th><th>${T("What it does")}</th></tr></thead><tbody>
    ${[["ANIMATION_FUNCTIONn == e", "A function (INT*INT) +-> value: what to draw in each cell. You can have several (ANIMATION_FUNCTION, ANIMATION_FUNCTION1, …), each with its own value type."],
       ["ANIMATION_FUNCTION_DEFAULT == e", "The same, for cells nothing else fills: the background."],
       ["values", "Integers (with ANIMATION_IMGn they become pictures), BOOL, elements of any set, STRING values, or other values, which are pretty-printed as text."],
       ["ANIMATION_IMGn == \"path\"", "The picture for value n. The path is relative to the .mch file. The reference says gif; the Battleships sample uses png."],
       ["ANIMATION_STRn == \"text\"", "Show the integer n as this text instead (a string without spaces)."],
       ["ANIMATION_STR_JUSTIFY_LEFT == TRUE", "Pads strings to the longest one so text columns line up."],
       ["SET_PREF_TK_CUSTOM_STATE_VIEW_PADDING == n", "Extra pixels between images (…_STRING_PADDING for text)."],
       ["ANIMATION_RIGHT_CLICK(r, c) == S", "Right-clicking cell (r, c) offers the operation calls in substitution S (see the ProB examples Jars.mch, gol.mch)."],
       ["CUSTOM_GRAPH_NODES / _EDGES == e", "A different view: draw a set as graph nodes (optionally with colours) and a relation as edges."]].map(([a, b]) => `<tr><td><code>${esc(a)}</code></td><td>${esc(T(b))}</td></tr>`).join("")}</tbody></table></div></div>

  <div class="sec"><div class="sec-head"><h2>${T("3 · Reading the Battleships sample")}</h2><button class="btn sm ag-view" aria-expanded="false" aria-controls="ag-drawer">${T("View the machine")}</button></div>
    <ul class="ag-pts lead">${pts(["<code>BattleshipsGameSingleMCH.mch</code> draws both players' 10 × 10 boards side by side.","It uses three functions, each in its own range of columns.","Each board is built from layers joined with <code>&lt;+</code> (override): where two layers both give a cell, the later one wins.","With the machine open, tap a function or a layer below to see its lines."])}</ul>
    <div class="panel"><span class="eyebrow">${T("Where each function draws")}</span><div class="scroll-x" style="margin-top:8px"><div class="pgrid" style="grid-template-columns:repeat(21,auto)">${Array.from({ length: 21 }, (_, j) => { const c = j + 1; return `<span style="background:${c <= 10 ? "var(--blue-soft)" : c === 11 ? "var(--sunk)" : "var(--green-soft)"};min-width:24px">${c}</span>`; }).join("")}</div></div>
      <div class="legend2" style="margin-top:8px"><button type="button" class="ag-find" data-block="ANIMATION_FUNCTION =="><i style="background:var(--blue-soft)"></i>${T("c : 1..10 · ANIMATION_FUNCTION · player 1's board")}</button><button type="button" class="ag-find" data-block="ANIMATION_FUNCTION2 =="><i style="background:var(--sunk)"></i>${T("c = 11 · ANIMATION_FUNCTION2 · separator image")}</button><button type="button" class="ag-find" data-block="ANIMATION_FUNCTION1 =="><i style="background:var(--green-soft)"></i>${T("c : 12..21 · ANIMATION_FUNCTION1 · player 2's board (uses c-11)")}</button><button type="button" class="ag-find" data-block="ANIMATION_IMG0 =="><i style="background:var(--accent-soft)"></i>${T("ANIMATION_IMG0–7 · the pictures")}</button></div></div>
    <div class="panel two">
      <div><span class="eyebrow">${T("Player 1's board, layer by layer")}</span><ul class="ag-pts small muted" style="margin:6px 0 10px">${pts(["Switch layers off and on.","With the empty layer off, unfilled cells have no value at all."])}</ul>
        <div class="sec" style="gap:6px">${layerNames.map(([i, cond, img], k) => `<label class="row small" data-line="${LAYER_FIND[k]}"><input type="checkbox" data-layer="${k}" ${U.layers[k] ? "checked" : ""}><img src="${BS_IMG[img]}" alt="" width="18" height="18"><code>${esc(i)}</code><span class="muted">${esc(T(cond))}</span>${k < 5 ? `<span class="muted">&lt;+</span>` : ""}</label>`).join("")}</div></div>
      <div><span class="eyebrow">${T("The drawing (hover a square)")}</span><div class="bsgrid" id="bs" style="grid-template-columns:repeat(11,22px);margin-top:8px">${bs}</div>
        <p class="callout small" id="bs-msg" style="margin-top:10px">${T("ProB's rows count down from the top, but the game's y-axis counts up. So cell (r, c) shows board square <code>(c |-> 11 - r)</code>.")}</p></div></div>
    <div class="panel"><span class="eyebrow">${T("Two ways the sample is organised")}</span>
      <div class="two" style="margin-top:8px"><div><h3>${T("Single MCH approach")}</h3><ul class="ag-pts small muted" style="margin-top:4px">${pts(["Everything (ships, shots, hits) is a variable of one machine.","The animation reads them directly: <code>p1_submarine</code>, <code>hits_on_p1</code>.","This matches the coursework, which is one .mch."])}</ul></div>
      <div><h3>${T("Structuring approach")}</h3><ul class="ag-pts small muted" style="margin-top:4px">${pts(["<code>BattleShipsGamesCollectionMCH</code> INCLUDES two renamed copies: <code>P1_Ships.SinglePlayerShipsData</code> and <code>P2_Ships.SinglePlayerShipsData</code>.","It SEES <code>BattleshipsGameData</code>.","The animation reads the included variables with the prefix: <code>P1_Ships.submarine</code>.","Same pictures, more files."])}</ul></div></div></div></div>

  <div class="sec"><h2>${T("4 · An animation for ChessTournament")}</h2>
    <ul class="ag-pts lead">${pts(["A text-only table with one row per player, in rank order: team, games and score.","The phase and the team scores sit below it.","The 12 × 12 schedule is on the right.","It reads only your existing variables and definitions, so no operation changes."])}</ul>
    <div class="panel"><div class="sec-head"><span class="eyebrow">${T("Live preview of what the block computes for this state")}</span><label class="row small"><input type="checkbox" id="an-reg" ${U.regions ? "checked" : ""}> ${T("Colour each cell by the definition that fills it")}</label></div>
      <div class="scroll-x" style="margin-top:10px"><div class="pgrid ${U.regions ? "regions" : ""}" style="grid-template-columns:repeat(17,auto)">${Array.from({ length: 17 * 17 }, (_, k) => { const r = Math.floor(k / 17) + 1, c = (k % 17) + 1, x = cells[r + "," + c]; const tn = TEAMS.includes(x.v) ? ` class="tn t-${x.v}"` : ""; return `<span data-f="${x.f}"${tn} title="(${r}, ${c})${x.f !== "D" ? " · " + (x.f === "F" ? "ANIMATION_FUNCTION" : "ANIMATION_FUNCTION" + x.f.slice(1)) : ""}">${esc(x.v)}</span>`; }).join("")}</div></div>
      <div class="legend2" style="margin-top:10px"><span><i style="background:var(--accent-soft)"></i>${T("ANIMATION_FUNCTION (labels)")}</span><span><i style="background:var(--blue-soft)"></i>…1 PLAYERS</span><span><i style="background:var(--green-soft)"></i>…2 TEAMS</span><span><i style="background:var(--red-soft)"></i>${T("…3 integers")}</span><span><i style="background:var(--sunk);outline:2px solid var(--accent)"></i>${T("…4 phase")}</span><span><i style="background:color-mix(in srgb, var(--k-def) 18%, var(--panel))"></i>${T("…5 schedule strings")}</span><span><i style="background:var(--panel)"></i>DEFAULT</span></div>
      <ul class="ag-pts small muted" style="margin-top:8px">${pts(["This preview is drawn by the page, from the same rules.","ProB's own window will look plainer, with its own fonts and spacing."])}</ul></div>
    <div class="callout small">${T("The blocks in sections 4–6 use the names from one sample ChessTournament machine: <code>ability</code>, <code>teamOf</code>, <code>matches</code>, <code>gamesOf</code>, <code>playerScore</code>, <code>teamScore</code> and <code>phase</code>. If your machine names these differently, rename them in the block to match your .mch before you paste it.")}</div>
    <div class="codeblk"><button class="btn copy" data-copy="text">${T("Copy")}</button><pre>${esc(ANIM_TEXT)}</pre></div>
    <div class="panel scroll-x"><table class="grid"><tbody>${ANIM_EXPLAIN.map(([a, b]) => `<tr><td><code>${esc(a)}</code></td><td>${esc(T(b))}</td></tr>`).join("")}</tbody></table></div>
    <div class="callout small"><ul class="ag-pts">${pts(["Checked here, with this block added: probcli 1.16.1 type-checks the machine.","It replays ReachGamePlay.prob2trace (41 steps), and every function returns the cells shown above.","Atelier B's parser (bcomp) also accepts it."])}</ul></div></div>

  <div class="sec"><h2>${T("5 · Picture version of the schedule")}</h2>
    <ul class="ag-pts lead">${pts(["The same 12 × 12 schedule, drawn with images like Battleships.","Each value is a number, and ANIMATION_IMG0–3 say which picture to use.","You would need to make the four images and keep an <code>images</code> folder next to the .mch.","A single-file upload can't include that folder."])}</ul>
    <div class="panel two"><div class="codeblk" style="margin:0"><button class="btn copy" data-copy="img">${T("Copy")}</button><pre>${esc(ANIM_IMG)}</pre></div>
      <div><span class="eyebrow">${T("Preview (rows and columns in rank order)")}</span><div class="tiles" style="grid-template-columns:repeat(12,22px);margin-top:8px">${PLAYERS.map((a) => PLAYERS.map((b) => { const i = S.matches.some(([x, y]) => x === a && y === b) ? 2 : S.matches.some(([x, y]) => x === b && y === a) ? 3 : (a in S.teamOf && b in S.teamOf && S.teamOf[a] === S.teamOf[b]) ? 1 : 0; return `<span class="i${i}" title="${a} vs ${b}: ${i}"></span>`; }).join("")).join("")}</div>
      <div class="legend2" style="margin-top:8px"><span><i class="i0" style="background:var(--sunk)"></i>${T("0 free")}</span><span><i style="background:repeating-linear-gradient(135deg, var(--sunk) 0 3px, var(--muted) 3px 4px)"></i>${T("1 same team")}</span><span><i style="background:var(--accent)"></i>${T("2 row ↦ column")}</span><span><i style="background:var(--accent-soft);box-shadow:inset 0 0 0 2px var(--accent)"></i>${T("3 column ↦ row")}</span></div>
      <p class="small muted" style="margin-top:8px">${T("Here row r is rk(r) directly, with no header row.")}</p></div></div></div>

  <div class="sec"><h2>${T("6 · Graph version")}</h2><ul class="ag-pts lead">${pts(["CUSTOM_GRAPH draws the players as nodes, coloured by team.","Every scheduled match is an edge.","ProB Tcl/Tk lists it among its graph visualisations."])}</ul>
    <div class="panel two"><div class="codeblk" style="margin:0"><button class="btn copy" data-copy="graph">${T("Copy")}</button><pre>${esc(ANIM_GRAPH)}</pre></div><div id="an-graph"></div></div></div>

  <div class="sec"><h2>${T("7 · Adding it, step by step")}</h2>
    <ol class="checklist">
      <li><div>${T("<b>Work on a copy.</b> Copy the project folder and keep the file name <code>ChessTournament.mch</code>: the MACHINE name must match the file name.")}</div></li>
      <li><div>${T("<b>End your last definition with <code>;</code></b> Line 50 (gamesBetween) is the last definition and has no semicolon. Definitions are separated by <code>;</code>, with none after the very last one.")}</div></li>
      <li><div>${T("<b>Paste the block</b> straight after it, still inside DEFINITIONS (before OPERATIONS).")}</div></li>
      <li><div>${T("<b>Open it in ProB Tcl/Tk</b> (<code>tools/StartProB.bat</code>), run SETUP_CONSTANTS then INITIALISATION. The grid appears in the main window and updates after every operation.")}</div></li>
      <li><div>${T("<b>Play the tournament.</b> Run your test-table calls and watch the table: teams fill in, the X's appear in the schedule, scores rise in game play.")}</div></li>
      <li><div>${T("<b>Recheck in Atelier B</b> before you use the file anywhere else. Definitions are only expanded where they are used, and no operation uses these, so the type check and proof obligations should not change.")}</div></li>
      <li><div>${T("<b>Be ready to explain it.</b> If you show it in the viva, be able to read each <code>{r,c,i | …}</code> out loud.")}</div></li>
    </ol></div>

  <div class="sec"><h2>${T("8 · Common mistakes")}</h2><div class="pitfalls">
    ${[["One value type per function", "Mixing a string and a number in one function is a type error. Put each type in its own ANIMATION_FUNCTIONn, as the block does."],
       ["Use <+ for layers, not \\/", "A union of two layers that disagree gives a cell two values, so it's no longer a function. <+ lets the later layer win."],
       ["Keep the functions apart", "Give each ANIMATION_FUNCTIONn its own cells, and use ANIMATION_FUNCTION_DEFAULT for the background."],
       ["Guard partial functions", "teamOf(p) is undefined for a player with no team. Add p : dom(teamOf) before using it, or ProB reports a well-definedness error before every player has a team."],
       ["Row first, then column", "{r,c,i | …} is (row, column, value), and row 1 is the TOP. Battleships flips it with (c |-> 11 - r)."],
       ["Semicolons", "A ; between every two definitions, none after the last. A missing one gives a parse error that points at the next line."],
       ["Image paths", "Relative to the .mch file. A missing image file just doesn't show, so check the folder name."],
       ["ANIMATION_STRn", "The reference says the text must have no spaces. Returning STRING values directly, as above, avoids that limit."]].map(([a, b]) => `<div><b>${esc(T(a))}</b>${esc(T(b))}</div>`).join("")}</div></div>`;

  /* graph preview */
  const R = 120, cx = 160, cy = 150, ang = (i) => -Math.PI / 2 + i * 2 * Math.PI / 12;
  const order = domTeam(S).length === 12 ? TEAMS.flatMap((t) => membersOf(S, t)) : PLAYERS;
  const pos = Object.fromEntries(order.map((p, i) => [p, [cx + R * Math.cos(ang(i)), cy + R * Math.sin(ang(i))]]));
  $("#an-graph", el).innerHTML = `<svg class="map" viewBox="0 0 320 300" role="img" aria-label="${T("Match graph")}">${S.matches.map(([a, b]) => `<line x1="${pos[a][0]}" y1="${pos[a][1]}" x2="${pos[b][0]}" y2="${pos[b][1]}" style="stroke:var(--muted);stroke-width:1;opacity:.6"/>`).join("")}${order.map((p) => `<g class="${p in S.teamOf ? "" : "fd"}"><circle cx="${pos[p][0]}" cy="${pos[p][1]}" r="15" style="fill:${p in S.teamOf ? `var(--${S.teamOf[p]})` : "var(--sunk)"};stroke:var(--panel);stroke-width:2"/><text x="${pos[p][0]}" y="${pos[p][1] + 4}" text-anchor="middle" style="font-size:9.5px;font-weight:600;fill:var(--panel)">${p.slice(0, 3)}</text></g>`).join("")}<text x="160" y="295" text-anchor="middle" class="ax">${T("{0} edges = ran(matches)", S.matches.length)}</text></svg>${domTeam(S).length ? "" : `<p class="muted small">${T("Players without a team are not in CUSTOM_GRAPH_NODES (shown faded here).")}</p>`}`;

  /* interactions */
  const link = (k, on) => $$(`[data-k="${k}"]`, el).forEach((x) => x.classList.toggle("hl", on));
  $$("[data-k]", el).forEach((x) => { x.onmouseenter = () => link(x.dataset.k, true); x.onmouseleave = () => link(x.dataset.k, false); });
  $$("[data-layer]", el).forEach((x) => { x.onchange = () => { U.layers[+x.dataset.layer] = x.checked; markLines(x.closest("[data-line]").dataset.line, false); renderAnim(); }; });
  /* "View the machine": both buttons open the same drawer; functions and layers point at their lines in it. */
  $$(".ag-view", el).forEach((b) => { b.onclick = () => setDrawer(!drawerOpen()); });
  paintViewButtons();
  $$(".ag-find", el).forEach((b) => { b.onclick = () => { if (!drawerOpen()) setDrawer(true); markLines(b.dataset.block, true); }; });
  $$("label[data-line]", el).forEach((x) => { x.onmouseenter = () => markLines(x.dataset.line, false); });
  const bsMsg = $("#bs-msg", el);
  $$("#bs span", el).forEach((x) => { x.onmouseenter = () => { const [r, c] = x.dataset.rc.split(",").map(Number); x.classList.add("hl"); bsMsg.innerHTML = T("Cell (r, c) = ({0}, {1}) shows board square <code>(c |-> 11 - r)</code> = ({2} |-> {3}): {4}.", r, c, c, 11 - r, bsCell(r, c) || T("no value")); }; x.onmouseleave = () => x.classList.remove("hl"); });
  $("#an-reg", el).onchange = (e) => { U.regions = e.target.checked; renderAnim(); };
  $$("[data-copy]", el).forEach((b) => { b.onclick = () => {
    const txt = { text: ANIM_TEXT, img: ANIM_IMG, graph: ANIM_GRAPH }[b.dataset.copy];
    const done = () => { b.textContent = T("Copied"); setTimeout(() => { b.textContent = T("Copy"); }, 1400); };
    try { navigator.clipboard.writeText(txt).then(done, () => { selectPre(b); }); } catch (e) { selectPre(b); }
  }; });
}
function selectPre(b) { const pre = b.parentElement.querySelector("pre"), r = document.createRange(); r.selectNodeContents(pre); const s = window.getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = T("Press Ctrl+C"); }

/* ── "View the machine" drawer: BattleshipsGameSingleMCH.mch beside the guide on wide screens, a sheet from the
   bottom on phones. Same look as the drawer in "Read the code" (the .rc-drawer styles), with its own element, so the
   two never interfere. Its size is shared with that drawer (fmr:rcW / fmr:rcH). */
const LAYER_FIND = ["c:1..10 & i=0}", "p1_submarine & i=1", "p1_destroyer & i=1", "p1_cruiser & i=1", "(p2_shots - hits_on_p1) & i=2", "hits_on_p1 & i=3"];
const MLINES = BS_MCH.replace(/\n$/, "").split("\n");
const shared = {
  get(k) { try { return JSON.parse(localStorage.getItem("fmr:" + k)); } catch (e) { return null; } },
  set(k, v) { try { if (v == null) localStorage.removeItem("fmr:" + k); else localStorage.setItem("fmr:" + k, JSON.stringify(v)); } catch (e) {} }
};
const side = matchMedia("(min-width: 768px)");
const clampW = (w) => Math.round(Math.min(Math.max(w, 300), innerWidth - 260));
const clampH = (h) => Math.round(Math.min(Math.max(h, 180), innerHeight - 90));
let drawer = null;
const drawerOpen = () => !!drawer && !drawer.hidden;
function applySize() {
  const root = document.documentElement.style, w = shared.get("rcW"), h = shared.get("rcH");
  if (w) root.setProperty("--rc-w", clampW(w) + "px"); else root.removeProperty("--rc-w");
  if (h) root.setProperty("--rc-h", clampH(h) + "px"); else root.removeProperty("--rc-h");
}
function placeDrawer() {
  const h = document.querySelector("header.top");
  document.documentElement.style.setProperty("--rc-top", (h ? Math.max(0, h.getBoundingClientRect().bottom) : 0) + "px");
}
function buildDrawer() {
  drawer = document.createElement("aside");
  drawer.id = "ag-drawer"; drawer.className = "rc-drawer ag-drawer"; drawer.hidden = true; drawer.setAttribute("aria-label", BS_FILE); drawer.setAttribute("data-dyn", "");
  drawer.innerHTML = `<div class="rc-dhead"><div><b>${esc(BS_FILE)}</b><span id="ag-dsub"></span></div><button class="btn" type="button" id="ag-dclose"></button></div>
    <pre class="rc-mach" id="ag-mach">${MLINES.map((l, i) => `<span data-i="${i}"><i>${i + 1}</i>${esc(l) || " "}</span>`).join("")}</pre>`;
  document.body.appendChild(drawer);
  $("#ag-dclose").onclick = () => setDrawer(false);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawerOpen()) setDrawer(false); });
  /* Grip on the inner edge: drag (mouse, pen or finger) or arrow keys to resize; double-click to reset. */
  const g = document.createElement("div");
  g.className = "rc-grip"; g.id = "ag-grip"; g.tabIndex = 0; g.setAttribute("role", "separator");
  drawer.appendChild(g);
  const setW = (w) => { shared.set("rcW", clampW(w)); applySize(); }, setH = (h) => { shared.set("rcH", clampH(h)); applySize(); };
  g.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    e.preventDefault(); g.setPointerCapture(e.pointerId); g.classList.add("rc-dragging"); document.body.classList.add("rc-resizing");
    const move = (ev) => { if (side.matches) setW(innerWidth - ev.clientX); else setH(innerHeight - ev.clientY); };
    const up = () => { g.releasePointerCapture(e.pointerId); g.classList.remove("rc-dragging"); document.body.classList.remove("rc-resizing");
      g.removeEventListener("pointermove", move); g.removeEventListener("pointerup", up); g.removeEventListener("pointercancel", up); };
    g.addEventListener("pointermove", move); g.addEventListener("pointerup", up); g.addEventListener("pointercancel", up);
  });
  g.addEventListener("dblclick", () => { shared.set("rcW", null); shared.set("rcH", null); applySize(); });
  g.addEventListener("keydown", (e) => {
    const step = e.shiftKey ? 80 : 24, r = drawer.getBoundingClientRect();
    if (side.matches && (e.key === "ArrowLeft" || e.key === "ArrowRight")) { e.preventDefault(); setW(r.width + (e.key === "ArrowLeft" ? step : -step)); }
    else if (!side.matches && (e.key === "ArrowUp" || e.key === "ArrowDown")) { e.preventDefault(); setH(r.height + (e.key === "ArrowUp" ? step : -step)); }
    else if (e.key === "Home" || e.key === "Enter") { e.preventDefault(); shared.set("rcW", null); shared.set("rcH", null); applySize(); }
  });
  addEventListener("resize", () => { applySize(); if (drawerOpen()) placeDrawer(); });
  addEventListener("scroll", () => { if (drawerOpen()) placeDrawer(); }, { passive: true });
  applySize();
}
function paintDrawerText() {
  if (!drawer) return;
  $("#ag-dsub").textContent = T("From Blackboard's Sample Animation.zip");
  $("#ag-dclose").textContent = T("Close") + " ✕";
  const g = $("#ag-grip"); g.title = T("Drag to resize. Double-click to reset."); g.setAttribute("aria-label", T("Resize the machine panel"));
}
function paintViewButtons() {
  const open = drawerOpen();
  $$(".ag-view").forEach((b) => { b.setAttribute("aria-expanded", String(open)); b.textContent = open ? T("Hide the machine") : T("View the machine"); });
}
function setDrawer(open) {
  if (!drawer) buildDrawer();
  drawer.hidden = !open; document.body.classList.toggle("ag-open", open); store.set("drawer", open);
  placeDrawer(); paintViewButtons();
}
/* Highlight lines in the drawer. A "block" starts at the line containing the text and runs to the next blank line
   (a whole ANIMATION_FUNCTION); otherwise every line containing the text. Only the drawer scrolls, never the page. */
function markLines(text, block) {
  if (!drawer) return;
  drawer.querySelectorAll(".rc-mhl").forEach((x) => x.classList.remove("rc-mhl"));
  let hits = [];
  if (block) { const s = MLINES.findIndex((l) => l.includes(text)); if (s >= 0) for (let i = s; i < MLINES.length && MLINES[i].trim(); i++) hits.push(i); }
  else MLINES.forEach((l, i) => { if (l.includes(text)) hits.push(i); });
  hits.forEach((i) => drawer.querySelector(`[data-i="${i}"]`).classList.add("rc-mhl"));
  if (hits.length && drawerOpen()) { const m = $("#ag-mach"), f = drawer.querySelector(`[data-i="${hits[0]}"]`); m.scrollTop = Math.max(0, f.offsetTop - m.clientHeight / 3); }
}

window.renderAnimGuide = (el) => {
  EL = el;
  const first = !drawer;
  if (first) buildDrawer();
  paintDrawerText();
  renderAnim();
  if (first && store.get("drawer", false) && side.matches) setDrawer(true);
};
})();
