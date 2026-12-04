// One-off: adds the new point diagrams, two lesson top pictures and four machine pictures.
const fs = require("fs"), path = require("path");
const L = path.join(__dirname, "..", "data-lessons.js"), M = path.join(__dirname, "..", "data-machines.js");
const figs = [
  [59, "p33", "#F4F6F0", "Six stages from Requirements to Maintenance: bug markers under the first three, magnifying glasses under the last three, and cost-to-fix bars rising steeply to the right.", "Errors creep in early but are found late, and the later they're found the more they cost to fix."],
  [60, "p34", "#F5F5F1", "Three panels: one speech bubble branching to three different shapes (Natural language), a class diagram with a question mark (UML), and a torch lighting two bugs on a dark grid while others stay hidden (Testing).", "Natural language is ambiguous, UML isn't formal, and testing only finds the bugs it happens to hit."],
  [75, "p35", "#F2F3ED", "A cabinet of six drawers, top to bottom: SETS, CONSTANTS / PROPERTIES, VARIABLES, INVARIANT (highlighted), INITIALISATION, OPERATIONS.", "The main clauses in order: types, fixed values, state, rules, start values, actions."],
  [76, "p36", "#F8F5F1", "Three gauges with a wall at budget = 1000: spend = 0 and spend = 600 are ticked, spend = 1200 breaks through the wall and is crossed.", "spend <= budget: 0 and 600 are valid states, 1200 breaks the invariant."],
  [139, "p40", "#F5F4EF", "An 8 by 8 board numbered 1 to 8 with a white king on (5,1), eight black pawns along row 7, and the labels ChessBoard = 1..8 * 1..8, WhiteKingStart = (5,1), BlackPawnStart = 1..8 * {7}.", "Derived sets on a chessboard: the board is 1..8 * 1..8, the king starts at (5,1), the pawns fill row 7."],
  [189, "p42", "#F5F5EE", "Flowchart: C1 false leads to C2, C2 true leads to S2 (highlighted); S1 and ELSE: S are the other branches, and all three join at one end.", "C1 is false and C2 is true, so only S2 runs."],
  [211, "p41", "#F6F5F0", "Left, speaks: France to French, Canada to English and French, Spain to Spanish. Right, spoken_in: the same four arrows reversed.", "The inverse flips every pair: spoken_in = speaks~."],
  [230, "p39", "#F5F5EF", "An 8 by 8 grid numbered 1 to 8 on both axes, with only the diagonal cells from (1,1) to (8,8) filled amber, labelled id(1..8).", "id(1..8) is the main diagonal: every pair x |-> x."],
  [368, "p43", "#F6F6F1", "Left, for all: five students, each holding a pencil, with a tick under each. Right, there exists: five students, only the middle one holds a key.", "for all (!) needs every student to have a pencil; there exists (#) needs just one with a key."],
  [404, "p37", "#F8F4EE", "Top row: block x slides onto the front of z1, z2, z3 (x -> s). Bottom row: block y joins the back of z1, z2, z3 (s <- y).", "x -> s puts x at the front; s <- y adds y at the back."],
  [405, "p38", "#F6F3EC", "Three stacks: start with 3 and 5, push(9) puts 9 on top, pop leaves 3 and 5 and sets 9 aside as res = 9.", "push adds to the back (the top); pop returns last(stack) and keeps front(stack)."],
];
const lines = fs.readFileSync(L, "utf8").split("\n");
for (const [n, id, bg, alt, cap] of figs) {
  const i = n - 1;
  if (!/^    \{ k: "/.test(lines[i])) throw new Error("line " + n + " is not a plain point: " + lines[i].slice(0, 60));
  lines[i] = lines[i].replace(/^    \{ /, "    { fig: " + JSON.stringify({ img: "img/points/" + id + ".webp", bg, alt, cap }).replace(/"(img|bg|alt|cap)":/g, "$1: ").replace(/,(?=(bg|alt|cap): )/g, ", ") + ", ");
}
let s = lines.join("\n");
const top = (id, img, cap) => {
  const re = new RegExp('(\\{ id: "' + id + '",[^\\n]*?)img: null([^\\n]*\\n(?:  diagram:[^\\n]*\\n)?)  cap: "",');
  if (!re.test(s)) throw new Error("no lesson " + id);
  s = s.replace(re, (_, a, b) => a + 'img: "' + img + '"' + b + "  cap: " + JSON.stringify(cap) + ",");
};
top("setops", "setops", "Two friend groups on two rugs: union is everyone on either rug, intersection is the people in the overlap, and A - B is those only on A's rug.");
top("restrict", "restrict", "Restriction is a gate on a belt of pairs: only the pairs that match go through, and R[A] then keeps just the right-hand values.");
fs.writeFileSync(L, s);
let m = fs.readFileSync(M, "utf8");
for (const [id, img] of [["student", "student"], ["sets", "setsmch"], ["relations", "relationsmch"], ["favourites", "favourites"]]) {
  const re = new RegExp('(\\{ id: "' + id + '",[^\\n]*?)img: null');
  if (!re.test(m)) throw new Error("no machine " + id);
  m = m.replace(re, '$1img: "' + img + '"');
}
fs.writeFileSync(M, m);
console.log("done");
