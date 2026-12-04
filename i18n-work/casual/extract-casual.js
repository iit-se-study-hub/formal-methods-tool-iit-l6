// Collects every translatable string from the data files as {path: english}.
const fs = require("fs"), vm = require("vm"), path = require("path");
const dir = "D:/IIT/L6/Formal Methods/FM Rehearsal";
const ctx = {}; vm.createContext(ctx);
const src = ["data-lessons.js","data-drill.js","data-words.js","data-machines.js","data-cw.js"].map(f => fs.readFileSync(path.join(dir, f), "utf8")).join("\n")
  + "\nthis.__D = {DECKS, FLAGS, LESSONS, DRILL, WORDS, MACHINES, CW};";
vm.runInContext(src, ctx);
const D = ctx.__D;
const DENY = new Set(["id","lec","img","src","see","slides","anchors","k","lv","topic","file","c","bg","image","imageBg","play","step","lessons","due","sym","asc","L","R","P","diagramKey","n_"]);
const out = {};
function walk(v, p, top) {
  if (typeof v === "string") { if (/[A-Za-z]{2}/.test(v)) out[p] = v; return; }
  if (Array.isArray(v)) { v.forEach((x, i) => walk(x, p + "." + i, top)); return; }
  if (v && typeof v === "object") for (const k of Object.keys(v)) {
    if (DENY.has(k)) continue;
    if (top === "MACHINES" && k === "name") continue;
    if (top === "LESSONS" && k === "diagram" && typeof v[k] === "string") continue;
    walk(v[k], p + "." + k, top);
  }
}
for (const t of Object.keys(D)) walk(D[t], t, t);
// CW marks parts that are operation names stay as they are
for (const k of Object.keys(out)) if (/^CW\.marks\.\d+\.part$/.test(k) && /^[a-z][A-Za-z]+$/.test(out[k])) delete out[k];
fs.writeFileSync("D:/IIT/L6/Formal Methods/FM Rehearsal/i18n-work/casual/en-all.json", JSON.stringify(out, null, 1));
const n = Object.keys(out).length, chars = Object.values(out).join("").length;
console.log(n, "strings,", chars, "chars");
const by = {}; for (const k in out) { const t = k.split(".")[0]; by[t] = (by[t] || 0) + out[k].length; } console.log(by);
