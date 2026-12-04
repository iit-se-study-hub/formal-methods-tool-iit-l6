// Applies drill-layout.js: English question text into data-drill.js, Sinhala into overrides.json.
// Checks that the English only changes in whitespace (so saved marks and pads keep their keys),
// except the two ParkingLot questions, whose long code line is split into one code span per condition.
const fs = require("fs"), path = require("path");
const layout = require("./drill-layout.js");
const file = path.join(__dirname, "..", "data-drill.js");
let src = fs.readFileSync(file, "utf8");
const DRILL = new Function("const R = String.raw;" + src.replace(/^const R = String.raw;?/m, "") + ";return DRILL")();
const squash = (s) => s.replace(/\s+/g, " ").trim();
const ov = JSON.parse(fs.readFileSync(path.join(__dirname, "overrides.json"), "utf8"));
ov.SI = ov.SI.filter(([k]) => !/^DRILL\.\d+\.q$/.test(k));
for (const [i, en, si] of layout) {
  const old = DRILL[i].q;
  const same = squash(old) === squash(en), key40 = squash(old).slice(0, 40) === squash(en).slice(0, 40);
  if (!key40 || (!same && ![12, 13].includes(i))) throw new Error("question " + i + " changed more than whitespace");
  const at = src.indexOf("q: R`" + old + "`");
  if (at < 0 || src.indexOf("q: R`" + old + "`", at + 1) >= 0) throw new Error("question " + i + " not found once");
  src = src.slice(0, at) + "q: R`" + en + "`" + src.slice(at + 5 + old.length + 1);
  ov.SI.push(["DRILL." + i + ".q", null, si]);
}
fs.writeFileSync(file, src);
fs.writeFileSync(path.join(__dirname, "overrides.json"), JSON.stringify(ov, null, 2).replace(/\[\n\s+("[^"]*"),\n\s+(null|"[^"]*"),\n\s+("(?:[^"\\]|\\.)*")\n\s+\]/g, "[$1, $2, $3]") + "\n");
console.log("laid out", layout.length, "questions");
