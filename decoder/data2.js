/* ChessTournament Decoder: the Animation version (coursework/v2).
   v2 is v1 plus 105 lines of DEFINITIONS (the ProB animation) after line 50 and a
   15-line comment in the test table. All the v1 notes stay keyed by their v1 line
   numbers; M() and INV() translate between the two numberings. */
const ANIM = (() => { try { return JSON.parse(localStorage.getItem("ctd:version")) === "anim"; } catch (e) { return false; } })();
const SRC = ANIM ? SRC_V2 : SRC_V1;
const VER_NAME = ANIM ? "Animation version" : "Normal version";
/* v1 line -> line shown on screen */
const M = (n) => !ANIM ? n : n <= 50 ? n : n <= 215 ? n + 105 : n + 120;
/* shown line -> v1 line, or null for a line that only the Animation version has */
const INV = (n) => !ANIM ? n : n <= 50 ? n : n <= 155 ? null : n <= 320 ? n - 105 : n <= 335 ? null : n - 120;
/* "line 38" / "lines 69–71" written for v1 -> the same lines in the version shown */
const mapStr = (s) => !ANIM ? s : String(s).replace(/\b(lines?) (\d+)(?:(\s?[–-]\s?)(\d+))?/g, (_, w, a, d, b) => `${w} ${M(+a)}${d ? d + M(+b) : ""}`);

/* Plain-English notes for the lines only the Animation version has (keyed by its own line numbers) */
const LN2 = {
  52: "playerAt(rr) is the player whose ability is rr. ability is a bijection, so its inverse ability~ is a function: playerAt(1) = Alice … playerAt(12) = Louis. Row r of the player table shows playerAt(r-2).",
  53: "teamRow numbers the teams 1, 2, 3. The animation uses its inverse, teamRow~, to turn a table row back into a team.",
  54: "teamImg gives each team the number of its badge picture: red 101, blue 102, green 103.",
  55: "isNext(aa, bb) is true when the first match in the schedule is aa against bb, in either order. That is the match nextGame will play.",
  56: "isScheduled(aa, bb) is true when aa and bb meet somewhere in the schedule, in either order.",
  57: "inSameTeam(aa, bb) is true when both players have a team and it is the same one. Checking dom(teamOf) first means teamOf is never applied to a player without a team.",
  59: "A comment explaining the layout choices. ProB centres each row on its own, so rows only line up if every cell in a column has the same width.",
  60: "Comment: that is why rows 2 to 14 are built only from pictures of fixed widths.",
  61: "Comment: with equal widths, the 12 grid columns line up under the A..L letters.",
  62: "Comment: picture 110+k is the name of the player with ability k.",
  63: "Comment: picture 130+n shows the number n, for n from 0 to 12.",
  64: "Comment: 150 to 154 are the column headers and 160+k is the letter above grid column k. The comment ends here.",
  65: "ANIMATION_FUNCTION_DEFAULT starts. ProB uses it for cells no other function fills. Here it holds the fixed text labels.",
  66: "Two labels in row 1: “PHASE” in column 1 and “MATCHES” in column 4. Each triple is row |-> column |-> value.",
  67: "Three labels in row 16, above the team table: “Team”, “Games” and “Score”.",
  69: "ANIMATION_FUNCTION1 writes the current phase as text in row 1, column 2.",
  70: "ANIMATION_FUNCTION2 starts: the header pictures and the player names.",
  71: "Row 2, columns 1 to 5: the column-header pictures 150 to 154 (Player, Team, Ability, Games, Score).",
  72: "Row 2, columns 7 to 18: the grid's column letters. Column c gets picture 160+(c-6), so column 7 shows A and column 18 shows L.",
  73: "Rows 3 to 14, column 1: the player names. Row r gets picture 110+(r-2), the name of the player with ability r-2.",
  74: "ANIMATION_FUNCTION3: rows 17 to 19, column 1 show the team names as text. teamRow~(r-16) turns row 17 into red, 18 into blue, 19 into green.",
  75: "ANIMATION_FUNCTION4 starts: all the numbers.",
  76: "Rows 3 to 14, column 3: each player's ability as a number picture. Row r is the player with ability r-2, so it shows 130+(r-2).",
  77: "Column 4: how many matches the player is in, gamesOf, as a number picture.",
  78: "Column 5: the player's score as a number picture.",
  79: "Row 1, column 5: how many matches are scheduled, size(matches). There is no 130+ here, so ProB shows the number as text.",
  80: "Rows 17 to 19, column 4: how many scheduled matches involve each team, counted the same way as gamesOf but for all the team's members. Shown as text.",
  81: "Rows 17 to 19, column 5: each team's score, shown as text. The ; ends ANIMATION_FUNCTION4.",
  83: "Picture 100: an empty grid cell.", 84: "Picture 101: the red team badge.", 85: "Picture 102: the blue team badge.", 86: "Picture 103: the green team badge.",
  87: "Picture 104: the badge for a player who has no team yet.", 88: "Picture 105: a dot for a scheduled match.", 89: "Picture 106: grey, for two players in the same team (they can never meet).",
  90: "Picture 107: the diagonal, a player against themself.", 91: "Picture 108: yellow, the next game nextGame will play.",
  93: "Comment: the next 12 pictures are the player names, in ability order.",
  107: "Comment: the next 13 pictures are the numbers 0 to 12.",
  122: "Comment: the five column headers.",
  129: "Comment: the letters A to L above the 12 grid columns.",
  144: "ANIMATION_FUNCTION5 starts: the team badges.",
  145: "Rows 3 to 14, column 2, for a player not in dom(teamOf): picture 104, ‘no team yet’. /: means ‘is not an element of’.",
  146: "The same cells for a player who has a team: that team's badge, teamImg(teamOf(…)). The guard on line 145 and this one never both hold, so each cell gets exactly one value.",
  147: "Rows 17 to 19, column 2: each team's badge next to its name.",
  149: "ANIMATION_FUNCTION6 starts: the 12 × 12 match grid, built from five layers joined with <+ (override). Where two layers give the same cell, the later one wins.",
  150: "Layer 1: every grid cell is empty (picture 100). Row r is the player with ability r-2, column c the player with ability c-6.",
  151: "Layer 2: a dot (105) where the row player and the column player are scheduled to meet.",
  152: "Layer 3: grey (106) where both are in the same team. This can never overlap layer 2, because the invariant forbids same-team matches.",
  153: "Layer 4: yellow (108) for the first match in the schedule, the one nextGame plays. It overrides the dot of layer 2.",
  154: "Layer 5, last so it always wins: the diagonal (107), where row and column are the same player.",
  321: "Comment: a separator line before the animation notes.",
  323: "Comment: the notes below are about the graphical animation in ProB Tcl/Tk.",
  324: "Comment: the pictures load from the images folder, relative to the .mch file, so keep the folder next to it.",
  325: "Comment: after INITIALISATION ProB opens its ‘Graphical Visualisation of Current State’ window.",
  326: "Comment: if it is closed, it is in the Visualize menu. It shows team badges, ability, games…",
  327: "Comment: …and score per player, team totals, and the 12 × 12 match grid.",
  328: "Comment: in the grid, a dot is a scheduled match, grey means same team and yellow is the next game.",
  329: "Comment: how to reach game play quickly with the trace file.",
  330: "Comment: step 1, set MAX_OPERATIONS to 0 and reopen, so ProB doesn't compute every possible next step while the trace replays.",
  331: "Comment: step 2, replay the trace from the History pane's right-click menu.",
  332: "Comment: the trace has 41 steps and ends in gamePlay.",
  333: "Comment: step 3, set MAX_OPERATIONS back to 10, without reopening (that would lose the state).",
  334: "Comment: step 4, run nextGame. If a dialog asks for values, leave it empty…",
  335: "Comment: …and press Execute."
};
(() => {
  const names = ["Alice", "Bob", "Christine", "Dennis", "Eloise", "Frank", "Gabrielle", "Hugo", "Ida", "John", "Kate", "Louis"];
  names.forEach((p, i) => LN2[94 + i] = `Picture ${111 + i}: the name ${p}, the player with ability ${i + 1}.`);
  for (let n = 0; n <= 12; n++) LN2[108 + n] = `Picture ${130 + n}: the number ${n}.`;
  ["Player", "Team", "Ability", "Games", "Score"].forEach((h, i) => LN2[123 + i] = `Picture ${150 + i}: the column header “${h}”.`);
  "ABCDEFGHIJKL".split("").forEach((l, i) => LN2[130 + i] = `Picture ${161 + i}: the letter ${l}, above grid column ${i + 1} (${names[i]}).`);
})();
/* the last v1 definition gains a semicolon */
const LN50_EXTRA = " In this version it ends with ; because more definitions follow.";

/* Words and symbols the Animation version adds */
const GL2 = {
  playerAt: ["Definition", "playerAt(rr) == ability~(rr): the player with ability rr. playerAt(1) = Alice, playerAt(12) = Louis."],
  teamRow: ["Definition", "teamRow == {red |-> 1, blue |-> 2, green |-> 3}: a number for each team. teamRow~ turns the number back into the team."],
  teamImg: ["Definition", "teamImg == {red |-> 101, blue |-> 102, green |-> 103}: the picture number of each team's badge."],
  isNext: ["Definition", "isNext(aa, bb): the first scheduled match is aa against bb, either way round. matches /= [] comes first so first(matches) is only used on a non-empty sequence."],
  isScheduled: ["Definition", "isScheduled(aa, bb): aa and bb meet somewhere in the schedule, either way round."],
  inSameTeam: ["Definition", "inSameTeam(aa, bb): both players have a team and it is the same team."],
  ANIMATION_FUNCTION_DEFAULT: ["ProB animation", "The background function: ProB uses its value only for cells that no other ANIMATION_FUNCTION fills. Here it holds the fixed text labels."],
  ANIMATION_FUNCTION1: ["ProB animation", "A set of (row |-> column |-> value) triples drawn in ProB's state window. This one draws the current phase as text."],
  ANIMATION_FUNCTION2: ["ProB animation", "Draws the header pictures in row 2 and the player names in column 1. All its values are integers, so ProB shows ANIMATION_IMGn for each."],
  ANIMATION_FUNCTION3: ["ProB animation", "Draws the team names (TEAMS values, shown as text) in rows 17 to 19."],
  ANIMATION_FUNCTION4: ["ProB animation", "Draws the numbers: ability, games and score as pictures (130+n), and the match count and team totals as plain integers."],
  ANIMATION_FUNCTION5: ["ProB animation", "Draws the team badges in column 2, for players and for the three team rows."],
  ANIMATION_FUNCTION6: ["ProB animation", "Draws the 12 × 12 match grid from five layers joined with <+, the later layer winning."],
  size: ["Built-in", "size(s): the length of a sequence. size(matches) is how many matches are still scheduled."],
  "/:": ["Symbol  ∉", "Not an element of: x /: S is true when x is not in S."],
  "<+": ["Symbol  ◁‒", "Override: f <+ g is f, except that wherever g gives a value, g's value is used instead. Layers joined with <+ let the later layer win."]
};
const SCOPED2 = {
  rr: [[52, 52, "Definition parameter", "The argument of playerAt: an ability, 1 to 12."]],
  aa: [[55, 57, "Definition parameter", "The first player argument of the definition."]],
  bb: [[55, 57, "Definition parameter", "The second player argument of the definition."]],
  r: [[65, 154, "Bound variable", "The row number in a set comprehension {r,c,v | …}. Row 1 is the top of ProB's window."]],
  c: [[65, 154, "Bound variable", "The column number in {r,c,v | …}. Column 1 is the left edge."]],
  v: [[65, 154, "Bound variable", "The value drawn in cell (r, c): an integer is shown as picture ANIMATION_IMGv, anything else as text."]],
  pos: [[80, 80, "Bound variable", "An index into the schedule, used to count the matches that involve the team."]]
};

/* Extra decoder lines (Animation version only; line = its own line number) */
const DEC2 = [
  { line: 52, v2only: true, sec: "DEFINITIONS · animation", anim: "F1",
    toks: [["playerAt(rr)", "the definition and its parameter, an ability 1..12"], " ", ["==", "is short for"], " ", ["ability~", "ability flipped: number ↦ player (a function, because ability is a bijection)"], ["(rr)", "applied to rr"], [";", "end of this definition"]],
    say: "playerAt(rr) is the player whose ability is rr.",
    ex: ["playerAt(1) = Alice, playerAt(12) = Louis.", "Player rows start at row 3, so row r shows playerAt(r-2): row 3 is Alice.", "Grid columns start at column 7, so column c shows playerAt(c-6): column 7 is Alice."] },
  { line: 55, v2only: true, sec: "DEFINITIONS · animation", anim: "F6",
    toks: [["isNext(aa, bb)", "the definition: two players"], " ", ["==", "is short for"], " ", ["(matches /= []", "there is at least one match left"], " ", ["&", "and"], " ", ["first(matches)", "the match nextGame plays next"], " ", [":", "is one of"], " ", ["{aa |->bb, bb |->aa})", "aa against bb, either way round"], [";", "end of this definition"]],
    say: "isNext(aa, bb) is true when the first scheduled match is aa against bb, in either order.",
    ex: ["With matches = [Alice ↦ Eloise, …], isNext(Alice, Eloise) and isNext(Eloise, Alice) are both true.", "So the grid marks the next game in two cells, one each side of the diagonal.", "matches /= [] is checked first: first([]) is undefined."] },
  { line: 73, v2only: true, sec: "ANIMATION_FUNCTION2", anim: "F2",
    toks: [["{r,c,v |", "the set of cells (r, c) with value v such that…"], " ", ["r:3..14", "the row is one of the 12 player rows"], " ", ["&", "and"], " ", ["c=1", "the column is the first"], " ", ["&", "and"], " ", ["v = 110+(r-2)", "the value is picture 110 + ability"], ["}", "end of the set"], [";", "end of ANIMATION_FUNCTION2"]],
    say: "In rows 3 to 14 of column 1, draw the name picture of the player whose ability is r-2.",
    ex: ["Row 3: r-2 = 1, v = 111, ANIMATION_IMG111 = name_alice.png.", "Row 14: r-2 = 12, v = 122 = name_louis.png.", "The names are pictures, not text, so every row has the same width and the grid lines up."] },
  { line: 77, v2only: true, sec: "ANIMATION_FUNCTION4", anim: "F4",
    toks: [["{r,c,v |", "cells (r, c) with value v such that…"], " ", ["r:3..14 & c=4", "column 4 of each player row"], " ", ["&", "and"], " ", ["v = 130+", "the number picture for…"], ["gamesOf(", "…how many matches involve…"], ["playerAt(r-2))", "…the player on this row"], ["}", "end of the set"], " ", ["\\/", "joined with the next part"]],
    say: "In column 4 of each player row, show the number of matches that player is in, as a number picture.",
    ex: ["If Alice is in 3 matches: row 3, v = 130 + 3 = 133 = num_3.png.", "gamesOf is at most 6 (the invariant), so pictures up to num_12 are plenty.", "The match count on line 79 has no 130+, so ProB shows it as text."] },
  { line: 80, v2only: true, sec: "ANIMATION_FUNCTION4", anim: "F4",
    toks: [["{r,c,v | r:17..19 & c=4 &", "column 4 of the three team rows"], " ", ["v = card(", "the value is the number of…"], ["{pos | pos : dom(matches) &", "…positions in the schedule…"], " ", ["matches(pos) :", "…whose match is in…"], " ", ["(membersOf(teamRow~(r-16)) * PLAYERS)", "…pairs that start with a member of this row's team…"], " ", ["\\/ (PLAYERS * membersOf(teamRow~(r-16)))", "…or end with one"], " ", ["})}", "close the set, card and the cell set"]],
    say: "In column 4 of each team row, show how many scheduled matches involve a member of that team.",
    ex: ["Row 17: teamRow~(1) = red, so it counts the matches with a red player in them.", "Each match has players from two teams, so it adds 1 to both teams' counts.", "With all 36 matches scheduled, each team shows 24."] },
  { line: 146, v2only: true, sec: "ANIMATION_FUNCTION5", anim: "F5",
    toks: [["{r,c,v | r:3..14 & c=2 &", "column 2 of each player row"], " ", ["playerAt(r-2) : dom(teamOf)", "where that player already has a team"], " ", ["&", "and"], " ", ["v = teamImg(teamOf(playerAt(r-2)))", "the value is the badge of the player's team"], ["}", "end of the set"], " ", ["\\/", "joined with the team rows"]],
    say: "For a player who has a team, column 2 shows that team's badge.",
    ex: ["Dennis in red: teamOf(Dennis) = red, teamImg(red) = 101 = red.png.", "Line 145 covers players with no team (v = 104). The two guards exclude each other, so every cell has one value.", "Without the dom(teamOf) guard, teamOf(Bob) would be undefined in teamSelection."] },
  { line: 151, v2only: true, sec: "ANIMATION_FUNCTION6", anim: "F6", label: "lines 149–154",
    toks: [["{… v = 100}", "layer 1: every grid cell empty"], " ", ["<+", "overridden by"], " ", ["{… isScheduled(playerAt(r-2), playerAt(c-6)) & v = 105}", "layer 2: a dot where the two players meet"], " ", ["<+", "overridden by"], " ", ["{… inSameTeam(…) & v=106}", "layer 3: grey for team-mates"], " ", ["<+", "overridden by"], " ", ["{… isNext(…) & v=108}", "layer 4: yellow for the next game"], " ", ["<+", "overridden by"], " ", ["{… r-2 = c-6 & v = 107}", "layer 5: the diagonal"]],
    say: "Start with an empty grid, then paint scheduled matches, team-mates, the next game and the diagonal on top, each layer winning over the ones before it.",
    ex: ["Alice against Eloise, scheduled first: layer 2 gives 105, layer 4 overrides it with 108 (yellow).", "Alice against Dennis, both red: layer 3 gives 106 (grey).", "Using \\/ instead of <+ would give a cell two values, so it would no longer be a function and ProB would reject it."] }
];

/* What each animation definition draws: [function key, name, first line, last line, cells, value type, explanation] */
const ANIM_FN = [
  ["D", "ANIMATION_FUNCTION_DEFAULT", 65, 67, "row 1 and row 16 labels", "STRING", "Fixed labels. ProB only uses the default where nothing else draws, and nothing else draws in these five cells."],
  ["1", "ANIMATION_FUNCTION1", 69, 69, "(1, 2)", "PHASES", "The current phase, as text."],
  ["2", "ANIMATION_FUNCTION2", 70, 73, "row 2; rows 3–14 column 1", "INTEGER → picture", "Column headers 150–154, grid letters 161–172 and player names 111–122."],
  ["3", "ANIMATION_FUNCTION3", 74, 74, "rows 17–19 column 1", "TEAMS", "The team names, as text."],
  ["4", "ANIMATION_FUNCTION4", 75, 81, "columns 3–5; (1, 5); rows 17–19", "INTEGER", "Ability, games and score as pictures 130+n. The match count and the team totals have no 130+, so they show as plain numbers."],
  ["5", "ANIMATION_FUNCTION5", 144, 147, "column 2", "INTEGER → picture", "Team badges 101–103, or 104 for a player with no team."],
  ["6", "ANIMATION_FUNCTION6", 149, 154, "rows 3–14, columns 7–18", "INTEGER → picture", "The match grid: five layers joined with <+."]
];
