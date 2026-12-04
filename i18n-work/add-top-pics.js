// Gives six lessons a top picture and caption in data-lessons.js (img: null -> name, cap: "" -> text).
const fs = require("fs"), f = "data-lessons.js";
let s = fs.readFileSync(f, "utf8");
const add = {
  setdefs: "Building a set is like a sorting line: list the items yourself, take a consecutive range, or let a rule-checking gate decide what goes in.",
  kinds: "An enumerated set is an open filing cabinet: every item is listed. A deferred set is a sealed cabinet: it has a name, but its contents come later.",
  variables: "A cockpit before take-off: the gauges are the variables, the red zones are the invariant's limits, and every needle at zero is the initialisation.",
  operations: "An operation is a guarded switch: the safety cover is the precondition, pressing it runs the body, and the display shows the output.",
  funcalg: "Functions as parcel routes: two hops chain into one direct route (composition), and re-routing one parcel leaves the rest unchanged (override).",
  seqmore: "Sequences as a train: uncouple after a carriage («/|\» and «\|/»), slot a new carriage into the gap, and couple the parts back together («^»)."
};
for (const id in add) {
  const re = new RegExp('(\{ id: "' + id + '",[^\n]*?img: )null([^\n]*\n\s*cap: )""');
  if (!re.test(s)) { console.log("NOT FOUND", id); continue; }
  s = s.replace(re, (m, a, b) => a + JSON.stringify(id) + b + "R`" + add[id] + "`");
  console.log("updated", id);
}
fs.writeFileSync(f, s);
