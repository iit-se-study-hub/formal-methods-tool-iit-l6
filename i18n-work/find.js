// Prints where each Sinhala phrase occurs in SI (content) and SI_UI (labels).
const fs = require("fs"), vm = require("vm"); const c = {}; vm.createContext(c);
vm.runInContext(fs.readFileSync("../data-si.js", "utf8") + ";this.S=SI;this.U=SI_UI;", c);
const q = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
for (const s of q) {
  const hits = [...Object.entries(c.S).filter(([, v]) => v.includes(s)).map(([k, v]) => "SI " + k + " = " + JSON.stringify(v.slice(Math.max(0, v.indexOf(s) - 30), v.indexOf(s) + s.length + 30))),
                ...Object.entries(c.U).filter(([, v]) => v.includes(s)).map(([k, v]) => "UI " + JSON.stringify(k) + " = " + JSON.stringify(v))];
  console.log("## " + s + "\n  " + (hits.join("\n  ") || "NOT FOUND"));
}
