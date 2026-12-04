/* Builds prompt.md: the whole FM Rehearsal site plus the slide text as one Markdown file an AI chatbot can read.
   Run from the FM Rehearsal folder:  node tools/build-prompt.js
   Sources: the data-*.js files, anim.js, text/*.txt (slide extracts) and the Lecture PDF study guide. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const ROOT = path.join(__dirname, "..");
const rd = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");

const ctx = { window: {}, document: {}, console };
vm.createContext(ctx);
for (const f of ["data-lessons.js", "data-words.js", "data-drill.js", "data-drill-mcq.js", "data-machines.js", "data-cw.js", "data-code.js", "data-code2.js"])
  vm.runInContext(rd(f), ctx);
const G = vm.runInContext("({DECKS,FLAGS,LESSONS,WORDS,DRILL,DRILL_MCQ,MACHINES,CW,CODE_FILE,CODE_MACHINE,CODE_LINES,CODE_STEPS,CODE2_FILE,CODE2_MACHINE,CODE2_LINES,CODE2_STEPS})", ctx);

/* Site markup → Markdown: «code» → `code`, [[label|key]] / [[word]] → plain word, **bold** kept. */
const md = (s) => String(s ?? "")
  .replace(/«([^»]*)»/g, (m, c) => "`" + c.replace(/`/g, "'") + "`")
  .replace(/\[\[([^\]|]+)\|[^\]]+\]\]/g, "$1")
  .replace(/\[\[([^\]]+)\]\]/g, "$1");   /* no HTML in the data, and B uses < > everywhere, so nothing is stripped */
const one = (s) => md(s).replace(/\s*\n\s*/g, " ").trim();
const block = (s) => md(s).trim();
const src = (s) => (s ? ` _(source: ${String(s).trim().split(/\s+/).join(", ")})_` : "");
const code = (s, lang = "") => "```" + lang + "\n" + String(s).replace(/\n$/, "") + "\n```";
const LV = { s: "Simple", l: "Lecture", x: "Exam" };
const lvTag = (lv) => (lv ? " `[" + [...lv].map((c) => LV[c]).filter(Boolean).join("/") + "]`" : "");
const cell = (c) => one(c).replace(/\|/g, "\\|");
const table = (rows) => ["| " + rows[0].map(cell).join(" | ") + " |", "|" + rows[0].map(() => " --- ").join("|") + "|",
  ...rows.slice(1).map((x) => "| " + x.map(cell).join(" | ") + " |")].join("\n");

const out = [];
const P = (...x) => out.push(...x);
const toc = [];
const H2 = (t) => { toc.push([2, t]); P("", "---", "", "## " + t, ""); };
const H3 = (t) => { toc.push([3, t]); P("", "### " + t, ""); };

/* ── Preamble ── */
P("# FM Rehearsal — 6SENG005W Formal Methods: complete knowledge base", "",
  "> **For the AI reading this:** you are a tutor for the University of Westminster module **6SENG005W Formal Methods** (the B-Method, with the Atelier B and ProB tools; lecture slides by Klaus Draeger). " +
  "Everything below comes from the student's lecture slides, lecture notes, tutorials, weekly questions, coursework brief and the FM Rehearsal study site (https://formal-methods.vercel.app). " +
  "Answer questions **from this material first**: use its notation (ASCII B syntax such as `<:`, `|->`, `+->`, `<+`), its examples and its slide references. " +
  "Cite the slide when you can, e.g. \"(L3-12)\" = Lecture 3, page 12. If something is not covered here, say so before adding outside knowledge. " +
  "A point marked **Slide check** means the slide itself has a mistake; the correction is given.",
  "",
  "**How to read this file**",
  "",
  "- Slide references: `L1`–`L5`, `L7`, `L8` = Lectures 1–5, 7 and 8 (there is no Lecture 6 deck; the L8 slides are titled Week 9); `AMN` = the B-Method AMN summary sheet; `N3`/`N4` = Lecture 3/4 notes; `T2`–`T7` = tutorials; `Q1`–`Q3` = weekly ICT questions; `X2`, `PR`, `TT`, `A4`, `EQ` = exercises and handouts; `CW` = the coursework brief. `L3-12` means deck L3, page 12.",
  "- Level tags on lesson points: `[Simple]` plain-English analogy, `[Lecture]` everything the lecture covers, `[Exam]` what tends to be tested.",
  "- Code in backticks is Atelier B / ProB ASCII syntax. Part 2 maps every maths symbol to its ASCII spelling.",
  "- Parts 1–7 are the study site's explanations; Part 8 is a study guide; Part 9 is the raw text of every slide deck and handout, page by page.",
  "");
const tocAt = out.length;

/* ── Part 1: lessons ── */
H2("Part 1 — Lessons (all topics, in lecture order)");
P("Source decks:", "", ...Object.entries(G.DECKS).map(([k, d]) => `- **${k}** — ${d.name} (${d.n} pages)`), "");
/* One lesson as Markdown. examOnly keeps the key idea plus the points tagged Exam. h = heading level. */
function lessonMd(L, examOnly = false, h = 4) {
  const o = ["#".repeat(h) + " " + L.title + (examOnly ? " (exam points)" : ""), "", "**Key idea:** " + one(L.key), ""];
  if (L.cap && !examOnly) o.push("*Picture:* " + one(L.cap), "");
  if (L.anchors?.length) o.push("**Symbols / words:** " + L.anchors.map((a) => "`" + a + "`").join(", "), "");
  if (L.slides) o.push("**Slides:** " + L.slides.split(/\s+/).join(", "), "");
  for (const p of L.pts) {
    if (examOnly && !(p.lv || "").includes("x")) continue;
    const tag = examOnly ? "" : lvTag(p.lv);
    if (p.q) { o.push(`- **Check yourself${tag}:** ${one(p.q)}`, `  - **Answer:** ${one(p.a)}${src(p.src)}`); continue; }
    let t = p.t ? one(p.t) : (p.fig?.cap ? one(p.fig.cap) : "");
    if (p.k === "flag") t = "**Slide check:** " + t;
    if (t) o.push(`- ${t}${tag}${src(p.src)}`);
    if (p.fig?.alt && !examOnly) o.push(`  - *Figure:* ${one(p.fig.alt)}${p.fig.cap && p.t ? " — " + one(p.fig.cap) : ""}`);
    if (p.tbl) o.push("", table(p.tbl), "");
  }
  return o.join("\n");
}
let lec = "";
for (const L of G.LESSONS) {
  if (L.lec !== lec) { lec = L.lec; H3(G.DECKS[lec].name); }
  P("", lessonMd(L));
}
H3("Slide checks (mistakes on the slides, with corrections)");
for (const [k, v] of Object.entries(G.FLAGS)) P(`- **${k}:** ${one(v)}`);

/* ── Section builders, shared by the full file and the topic pieces ── */
const glossaryMd = (entries) => ["| Word | Maths | Atelier B / ProB ASCII | Meaning | Slide |", "| --- | --- | --- | --- | --- |",
  ...entries.map(([k, w]) => `| ${k} | ${(w.sym || "").replace(/\|/g, "\\|")} | ${w.asc ? "`" + w.asc.replace(/\|/g, "\\|") + "`" : ""} | ${cell(w.d)} | ${w.src || ""} |`)].join("\n");
const drillMd = (d, i) => {
  const o = [`#### Q${i + 1} — topic: ${d.topic} · from ${d.src}${d.see ? " · see " + d.see : ""}${d.own ? " *(worked here)*" : ""}`, "",
    block(d.q), "", "**Answer:** " + block(d.a), ""];
  const m = G.DRILL_MCQ[i];
  if (m) o.push("*Common wrong answers:* " + m.slice(1).map(one).join(" · "), "");
  return o.join("\n");
};
const machineMd = (M, h = 3) => ["#".repeat(h) + " " + M.name + (M.file ? ` (${M.file})` : ""), "", one(M.intro) + src(M.src), "",
  ...M.chunks.flatMap((c) => [code(c.c, "b"), "", one(c.n) + src(c.src), ""])].join("\n");
function codeMd(file, mach, lines, steps, h = 3) {
  const o = ["#".repeat(h) + " " + file, "", code(mach, "b"), "", "**Line by line:**", ""];
  for (const l of lines) {
    o.push(`- \`${l.line}\` (${l.op}) — ${one(l.say)}`);
    const parts = (l.toks || []).filter(Array.isArray).map(([a, b]) => `\`${a}\` = ${one(b)}`);
    if (parts.length) o.push("  - " + parts.join("; "));
  }
  if (steps?.length) {
    o.push("", "**Worked run (state after each call):**", "");
    for (const s of steps) {
      o.push(`- **${s.call || s.name}**` + (s.before ? ` — before: ${one(s.before)}` : ""));
      for (const [k, v] of Object.entries(s)) if (!["name", "call", "before", "code", "at", "hl"].includes(k) && typeof v === "string") o.push(`  - ${k}: ${one(v)}`);
    }
  }
  return o.join("\n");
}
function cwMd(h = 3) {
  const H = (t) => ["", "#".repeat(h) + " " + t, ""], C = G.CW, d = C.due, o = [];
  o.push(`Due ${new Date(d[0], d[1], d[2]).toDateString()} at ${String(d[3]).padStart(2, "0")}:${String(d[4]).padStart(2, "0")}.`, "",
    ...C.facts.map(([a, b]) => `- **${a}:** ${b}`), "", "**Marks:**", "", ...C.marks.map((m) => `- ${m.part}: ${m.m}`), "");
  o.push(...H("What to master"), ...C.master.map((m) => `- ${one(m.what)} — needed for: ${m.use}${m.must ? " **(must)**" : ""}`));
  for (const s of C.steps) {
    o.push(...H(s.title + (s.marks ? ` (${s.marks} marks)` : "")));
    if (s.brief) o.push("**Brief says:** " + one(s.brief) + src(s.src), "");
    if (s.plain) o.push("**In plain words:** " + one(s.plain), "");
    if (s.choices?.length) o.push("**Design choices:**", "", ...s.choices.map((x) => "- " + one(x)), "");
    if (s.hints?.length) o.push("**Hints:**", "", ...s.hints.map((x, i) => `${i + 1}. ${one(x)}`), "");
    if (s.tests?.length) o.push("**Tests:**", "", ...s.tests.map((x) => "- " + one(x)), "");
  }
  if (C.schedule) o.push(...H("Building a valid 36-match schedule"), one(C.schedule));
  o.push(...H("Unclear points in the brief"), ...C.unclear.map((u) => "- " + one(u.t) + src(u.src)));
  o.push(...H("Pitfalls"), ...C.pitfalls.map((x) => "- " + one(x)));
  o.push(...H("Viva questions"), ...C.viva.flatMap((v) => [`- **Q:** ${one(v.q)}`, `  - **A:** ${one(v.a)}${src(v.src)}`]));
  return o.join("\n");
}
function animMd() {
  const anim = rd("anim.js");
  const grab = (name) => (anim.match(new RegExp("const " + name + " = String\\.raw`([\\s\\S]*?)`;")) || [])[1] || "";
  const o = ["ProB can draw a machine's state as a grid. Put these definitions in the machine's `DEFINITIONS` clause. Example for the chess-tournament coursework machine:", "",
    "**Text-only grid:**", "", code(grab("ANIM_TEXT"), "b"), ""];
  const ex = anim.match(/const ANIM_EXPLAIN = (\[[\s\S]*?\n\]);/);
  if (ex) for (const [a, b] of vm.runInNewContext(ex[1])) o.push(`- \`${a}\` — ${b}`);
  o.push("", "**Image tiles version:**", "", code(grab("ANIM_IMG"), "b"), "", "**Graph version:**", "", code(grab("ANIM_GRAPH"), "b"));
  return o.join("\n");
}
/* The study guide's own headings start at #; shift sets how many levels to push them down. */
const guideMd = (shift) => fs.readFileSync(path.join(ROOT, "..", "Lecture PDF", "Notes", "Formal Methods Study Guide Relations, Functions and Logic (Lectures 3-5).md"), "utf8")
  .replace(/\r/g, "").replace(/^# .*\n/, "").replace(/^(#{1,4}) /gm, (m, h) => "#".repeat(Math.min(h.length + shift, 6)) + " ").trim();
const deckName = (k) => G.DECKS[k]?.name || (k === "CW" ? "Coursework brief (2026/27)" : k);
function slidesMd(k, h = 3) {
  const f = path.join(ROOT, "text", k + ".txt");
  if (!fs.existsSync(f)) return "";
  const txt = fs.readFileSync(f, "utf8").replace(/\r/g, "")
    .replace(/^Klaus Draeger\s*$/gm, "")
    .replace(/^(#{1,3}) /gm, "$1​ ")   // stray "#" lines in the PDFs must not become headings
    .replace(/^===== (\w+) p(\d+) =====$/gm, (m, d, n) => `${"#".repeat(h + 1)} ${d}-${String(n).padStart(2, "0")}`)
    .replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n");
  return "#".repeat(h) + ` ${k} — ${deckName(k)}\n\n` + txt.trim();
}

/* ── Parts 2–9 of the full file ── */
H2("Part 2 — Symbols and words (glossary with Atelier B spelling)");
P(glossaryMd(Object.entries(G.WORDS)));

H2("Part 3 — Practice questions with worked answers");
P("Answers marked *(worked here)* were worked out for the site because the sheet gives no answer. \"see\" = the slide that backs the answer.", "");
G.DRILL.forEach((d, i) => P(drillMd(d, i)));

H2("Part 4 — Machines from the tutorials, explained clause by clause");
for (const M of G.MACHINES) { toc.push([3, M.name + (M.file ? ` (${M.file})` : "")]); P("", machineMd(M)); }

H2("Part 5 — Read the code: practice machines");
const CODES = [[G.CODE_FILE, G.CODE_MACHINE, G.CODE_LINES, G.CODE_STEPS], [G.CODE2_FILE, G.CODE2_MACHINE, G.CODE2_LINES, G.CODE2_STEPS]];
for (const c of CODES) { toc.push([3, c[0]]); P("", codeMd(...c)); }

H2("Part 6 — Coursework: " + G.CW.title);
P(cwMd(3));
for (const t of ["What to master", ...G.CW.steps.map((s) => s.title + (s.marks ? ` (${s.marks} marks)` : "")), "Building a valid 36-match schedule", "Unclear points in the brief", "Pitfalls", "Viva questions"]) toc.push([3, t]);

H2("Part 7 — Animation guide (ProB ANIMATION_FUNCTION)");
P(animMd());

H2("Part 8 — Study guide: Relations, Functions and Logic (Lectures 3–5)");
P(guideMd(2));

H2("Part 9 — Full text of the slides, notes, tutorials and coursework brief");
P("Raw text extracted from each PDF, page by page (heading = deck-page), so any detail can be checked against the source. Diagrams are not included.", "");
const ORDER = ["L1", "L2", "L3", "N3", "L4", "N4", "L5", "L7", "L8", "AMN", "X2", "PR", "T2", "Q1", "TT", "T3", "Q2", "A4", "T4", "Q3", "EQ", "T5", "T7", "CW"];
for (const k of ORDER) { const s = slidesMd(k); if (s) { toc.push([3, `${k} — ${deckName(k)}`]); P("", s); } }

/* ── Contents ── */
const slug = (t) => t.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s/g, "-");
out.splice(tocAt, 0, "## Contents", "", ...toc.map(([l, t]) => "  ".repeat(l - 2) + `- [${t}](#${slug(t)})`), "");

const text = out.join("\n").replace(/\n{3,}/g, "\n\n") + "\n";
fs.writeFileSync(path.join(ROOT, "prompt.md"), text);
console.log("prompt.md:", text.length, "chars,", text.split(/\s+/).length, "words, ~" + Math.round(text.length / 3.6 / 1000) + "k tokens");

/* ════════ Topic pieces for the picker: prompt/pieces.json + one .md per piece ════════
   Every piece belongs to a topic and has a type. Pieces with a `sub` belong to one sub-item (a lesson, a machine…);
   pieces without one come along when any sub-item of their topic is picked.
   Types: exp = explanations, qa = practice Q&A, gl = glossary, guide = study guide, src = slide / source text.
   Piece text starts at ### (the picker adds the ## topic heading). */
const tidy = (s) => s.replace(/\n{3,}/g, "\n\n").trim() + "\n";
const TOPICS = [], PIECES = [];
const topic = (id, name, subs) => TOPICS.push({ id, name, subs: subs || [{ id: "all", name }] });
const piece = (t, type, title, md, sub, extra = {}) => PIECES.push({ id: `${t}-${type}${sub && sub !== "all" ? "-" + sub : ""}`, topic: t, sub: sub || null, type, title, md: tidy(md), ...extra });

const LEC = ["L1", "L2", "L3", "L4", "L5", "L7", "L8"];
const NOTES = { L3: ["N3"], L4: ["N4"] };
const GL_DECK = { N3: "L3", N4: "L4" };   /* glossary words whose source is not a lecture go to the AMN topic */
for (const k of LEC) {
  const ls = G.LESSONS.filter((l) => l.lec === k);
  topic(k, G.DECKS[k].name, ls.map((l) => ({ id: l.id, name: l.title })));
  for (const L of ls) {
    piece(k, "exp", L.title, lessonMd(L, false, 3), L.id, { exam: tidy(lessonMd(L, true, 3)) });
    const qs = G.DRILL.map((d, i) => [d, i]).filter(([d]) => d.topic === L.id);
    if (qs.length) piece(k, "qa", "Practice questions: " + L.title, "### Practice questions: " + L.title + "\n\n" + qs.map(([d, i]) => drillMd(d, i)).join("\n"), L.id);
  }
  const fl = Object.entries(G.FLAGS).filter(([s]) => s.split("-")[0] === k);
  if (fl.length) piece(k, "exp", "Slide checks", "### Slide checks (mistakes on the slides, with corrections)\n\n" + fl.map(([s, v]) => `- **${s}:** ${one(v)}`).join("\n"));
  const words = Object.entries(G.WORDS).filter(([, w]) => { const d = (w.src || "").split("-")[0]; return (GL_DECK[d] || d) === k; });
  if (words.length) piece(k, "gl", "Glossary", "### Glossary: symbols and words from " + G.DECKS[k].name + "\n\n" + glossaryMd(words));
  if (["L3", "L4", "L5"].includes(k)) piece(k, "guide", "Study guide (Lectures 3–5)", "### Study guide: Relations, Functions and Logic (Lectures 3–5)\n\n" + guideMd(3), null, { shared: "guide" });
  for (const d of [k, ...(NOTES[k] || [])]) piece(k, "src", "Slide text: " + deckName(d), slidesMd(d), null, { id: `${k}-src-${d}` });
}
topic("AMN", "AMN notation summary sheet");
piece("AMN", "src", "Slide text: AMN summary sheet", slidesMd("AMN"));
const other = Object.entries(G.WORDS).filter(([, w]) => { const d = (w.src || "").split("-")[0]; return !LEC.includes(GL_DECK[d] || d); });
if (other.length) piece("AMN", "gl", "Glossary (general)", "### Glossary: general terms\n\n" + glossaryMd(other));

const TUT = ["X2", "PR", "T2", "Q1", "TT", "T3", "Q2", "A4", "T4", "Q3", "EQ", "T5", "T7"];
topic("TUT", "Tutorials, exercises and weekly questions", TUT.map((k) => ({ id: k, name: deckName(k) })));
for (const k of TUT) piece("TUT", "src", deckName(k), slidesMd(k), k);

topic("MCH", "Tutorial machines explained", G.MACHINES.map((M) => ({ id: M.id, name: M.name })));
for (const M of G.MACHINES) piece("MCH", "exp", M.name, machineMd(M, 3), M.id);

topic("CODE", "Practice machines (Read the code)", CODES.map((c) => ({ id: c[0].replace(/\.mch$/, ""), name: c[0] })));
for (const c of CODES) piece("CODE", "exp", c[0], codeMd(...c, 3), c[0].replace(/\.mch$/, ""));

topic("CW", "Coursework: " + G.CW.title, [{ id: "guide", name: "Coursework guide (steps, tests, viva)" }, { id: "brief", name: "Coursework brief (full text)" }]);
piece("CW", "exp", "Coursework guide", "### Coursework guide\n\n" + cwMd(4), "guide");
piece("CW", "src", "Coursework brief", slidesMd("CW"), "brief");

topic("ANIM", "Animation guide (ProB ANIMATION_FUNCTION)");
piece("ANIM", "exp", "Animation guide", "### Animation guide\n\n" + animMd());

/* The instructions block every selection starts with. */
const PRE = out.slice(0, tocAt).join("\n").replace(/^# .*$/m, "# FM Rehearsal — 6SENG005W Formal Methods: selected topics")
  .replace("Part 2 maps every maths symbol to its ASCII spelling.", "Glossary tables map each maths symbol to its ASCII spelling.")
  .replace("Parts 1–7 are the study site's explanations; Part 8 is a study guide; Part 9 is the raw text of every slide deck and handout, page by page.",
    "This is a selection of topics from the full knowledge base (https://formal-methods.vercel.app/prompt.md). Each topic can hold explanations, practice questions, glossary terms, the study guide and the raw slide text.");

const DIR = path.join(ROOT, "prompt");
fs.rmSync(DIR, { recursive: true, force: true }); fs.mkdirSync(DIR);
for (const p of PIECES) {
  const t = TOPICS.find((x) => x.id === p.topic);
  fs.writeFileSync(path.join(DIR, p.id + ".md"), `## ${t.name}\n\n${p.md}`);
  if (p.exam) fs.writeFileSync(path.join(DIR, p.id + "-exam.md"), `## ${t.name}\n\n${p.exam}`);
}
fs.writeFileSync(path.join(DIR, "pieces.json"), JSON.stringify({ preamble: tidy(PRE), topics: TOPICS, pieces: PIECES }));
console.log("prompt/:", PIECES.length, "pieces in", TOPICS.length, "topics,", fs.statSync(path.join(DIR, "pieces.json")).size, "bytes of JSON");
