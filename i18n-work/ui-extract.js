// Lists interface strings: tr("...") literals in app.js plus visible text and labels in index.html.
const fs = require("fs"), path = require("path");
const app = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const set = new Set();
const lit = /\btr\(\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\$]|\\.)*`)/g;
for (const m of app.matchAll(lit)) { let s = m[1]; s = s[0] === "`" ? s.slice(1, -1) : JSON.parse(s[0] === "'" ? '"' + s.slice(1, -1).replace(/"/g, '\\"') + '"' : s); set.add(s); }
// tr() calls fed by a variable
["Everyday idea", "Picture it", "The symbols", "In a machine", "Check yourself", "Slide check",
 "Dock right", "Dock left", "Dock bottom", "Move these controls to the right", "Move these controls to the left", "Move these controls to the bottom",
 "Set calculator", "Relation & function lab", "Override & compose", "Equivalence / order checker", "Truth tables", "Quantifiers", "Sequences",
 "Sets", "Read this aloud", "Read the question (and the answer when open)", "Read the question aloud", "Read the answer aloud",
 "Read this explanation aloud", "Read the question (and the guidance when open)",
 // second halves of ternaries inside tr()
 "Hide answer", "Open slide", "This slide has a mistake: open to see the note", "Pause", "Resume", "Start timer",
 "Slide {0} of {1} · original PDF", "Page {0} of {1} · original PDF", "Due tomorrow", "Due today", "Deadline passed",
 "essential", "optional", "yes", "no", "yes (no repeats)", "no (repeats)", "at least one row is T", "no row is T", "every row is T",
 "some row is F, so not F is satisfiable",
 "Recall: say each point out loud first, then press <kbd>Space</kbd> to check it.",
 "<kbd>Space</kbd> next point · <kbd>←</kbd><kbd>→</kbd> topics · <kbd>T</kbd> timer"].forEach((s) => set.add(s));
["Dock ", "Move these controls to the "].forEach((s) => set.delete(s));
const body0 = html.slice(html.indexOf("<header")).replace(/<script[\s\S]*?<\/script>/g, "").replace(/<(code|kbd|svg)[\s\S]*?<\/\1>/g, " ").replace(/<div class="lang"[\s\S]*?<\/div>/, "");
const body = body0.replace(/<(p|span)[^>]*data-dyn[^>]*>[\s\S]*?<\/\1>/g, "");
for (const m of body.matchAll(/(?:title|aria-label|placeholder)="([^"]+)"/g)) set.add(m[1].replace(/&amp;/g, "&"));
for (const m of body.matchAll(/>([^<>]+)</g)) { const t = m[1].replace(/\s+/g, " ").trim(); if (t) set.add(t.replace(/&amp;/g, "&")); }
// leave out keywords, symbols, numbers and names that should stay English
const KEEP = new Set(["FM Rehearsal", "Function", "Total", "Injective", "Surjective", "Reflexive", "Symmetric", "Anti-symmetric", "Transitive",
  "Equivalence relation", "Partial order", "Satisfiable", "Valid", "Sets", "0:00", "1.0×", "‹ Prev", "Next ›", "Sequences", "Quantifiers", "extra"]);
const out = [...set].filter((s) => !KEEP.has(s) && /[A-Za-z]{2}/.test(s) && !/^[A-Z]{1,3}\b.{0,3}$/.test(s));
fs.writeFileSync(path.join(__dirname, "ui-en.json"), JSON.stringify(out, null, 1));
console.log(out.length, "ui strings,", out.join("").length, "chars");
console.log(out.slice(0, 400).map((s, i) => i + 1 + ": " + s.slice(0, 90)).join("\n"));
