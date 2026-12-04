// Patch only LESSONS.* entries of FM data-si.js with casual/si.json (+ the user's lesson overrides). Everything else stays byte-identical.
const fs = require("fs"), vm = require("vm"), path = require("path");
const site = process.argv[2], f = path.join(site, "data-si.js");
const src = fs.readFileSync(f, "utf8");
const start = src.indexOf("const SI = {"), uiAt = src.indexOf("\nconst SI_UI = ");
const head = src.slice(0, start), tail = src.slice(uiAt);
const ctx = {}; vm.createContext(ctx); vm.runInContext(src + ";this.S=SI;", ctx);
const SI = Object.assign({}, ctx.S);
const cs = JSON.parse(fs.readFileSync(path.join(site, "i18n-work/casual/si.json"), "utf8"));
for (const k in cs) if (k.startsWith("LESSONS.")) SI[k] = cs[k];
const ov = JSON.parse(fs.readFileSync(path.join(site, "i18n-work/overrides.json"), "utf8")), probs = [];
for (const [k, from, to] of ov.SI || []) {
  if (!k.startsWith("LESSONS.") || !(k in cs)) continue;
  if (from === null) SI[k] = to; else if (SI[k].includes(from)) SI[k] = SI[k].split(from).join(to); else if (!SI[k].includes(to)) probs.push(k + " '" + from + "'");
}
const body = "const SI = " + JSON.stringify(SI, null, 0).replace(/","/g, '",\n"') + ";";
fs.writeFileSync(f, head + body + tail);
console.log("lesson keys set", Object.keys(cs).length, "| overrides not matched:", probs.join("; ") || "none");
