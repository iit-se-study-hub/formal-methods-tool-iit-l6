// Flags Sinhala strings with likely corruption: replacement chars, digits or Latin letters glued onto Sinhala letters, odd scripts, stray marks.
const fs = require("fs"), vm = require("vm");
const c = {}; vm.createContext(c);
vm.runInContext(fs.readFileSync("../data-si.js", "utf8") + ";this.S=SI;", c);
const S = c.S, en = require("./en.json"), ids = require("./ids.json"); const rev = {}; for (const n in ids) rev[ids[n]] = n;
const strip = (s) => s.replace(/«[^»]*»/g, " ").replace(/\[\[[^\]]*\]\]/g, " ");
const out = [];
for (const k in S) {
  const s = strip(S[k]), why = [];
  if (/\uFFFD/.test(s)) why.push("U+FFFD");
  if (/[0-9][\u0D80-\u0DFF]|[\u0D80-\u0DFF][0-9]/.test(s)) why.push("digit glued");
  if (/[A-Za-z][\u0D80-\u0DFF]|[\u0D80-\u0DFF][A-Za-z]/.test(s)) why.push("latin glued");
  if (/[^\u0000-\u024F\u0D80-\u0DFF\u2000-\u2BFF\u200C\u200D\u00A0-\u00FF\u0370-\u03FF\u2190-\u22FF\u27E0-\u27FF\u2900-\u2AFF\u1D00-\u1DFF\u2070-\u209F\u2100-\u214F\uFB00-\uFB4F]/.test(s)) why.push("odd script " + [...new Set(s.match(/[^\u0000-\u024F\u0D80-\u0DFF\u2000-\u2BFF\u200C\u200D\u0370-\u03FF\u2190-\u22FF\u27E0-\u27FF\u2900-\u2AFF\u2070-\u209F\u2100-\u214F]/g))].map(ch => "U+" + ch.codePointAt(0).toString(16)).join(","));
  if (/(^|[\s(\"'])[\u0DCA-\u0DDF\u0D82\u0D83]/.test(s)) why.push("mark at word start");
  if (why.length) out.push(rev[k] + " " + k + " [" + why.join("; ") + "] " + S[k].slice(0, 90).replace(/\n/g, " "));
}
console.log(out.length); console.log(out.join("\n"));
