/* "Read the code" tab, second practice machine: SchoolQuiz.mch (10 lines; decoder, quiz, build the line, stepper).
   Same shape as KartRaces and the coursework, different rules: houses are filled one at a time,
   at most 4 rounds per student, no limit per pair of houses. It type-checks in Atelier B and runs in ProB.
   like: the KartRaces line that uses the same idea, shown so the pattern becomes familiar.
   CODE2_LINES fields are the same as CODE_LINES in data-code.js; CODE2_TILES and CODE2_STEPS the same as
   CODE_TILES and CODE_STEPS.
   The stepper follows one term: oak = {Amal, Dara, Gus}, ash = {Bina, Eli, Hana}, elm = {Chen, Fay, Ivo}, then this
   18-round draw (every student in exactly 4 rounds, 6 rounds between each pair of houses):
     Amal↦Eli, Amal↦Chen, Amal↦Fay, Amal↦Hana, Dara↦Bina, Bina↦Gus, Bina↦Chen, Bina↦Ivo, Dara↦Chen,
     Dara↦Hana, Dara↦Ivo, Gus↦Chen, Gus↦Eli, Gus↦Fay, Eli↦Fay, Eli↦Ivo, Hana↦Fay, Hana↦Ivo
   Final points: Amal 4, Dara 2, Gus 0 (oak 6) · Bina 4, Eli 3, Hana 1 (ash 8) · Chen 2, Fay 2, Ivo 0 (elm 4).
   Every state shown was produced by running the machine's rules on that draw, and matches the examples in CODE2_LINES. */
const CODE2_FILE = "SchoolQuiz.mch";
const CODE2_MACHINE = "/* SchoolQuiz: a second practice machine for the \"Read the code\" tab.\n * 9 students are enrolled into 3 houses of 3, one house at a time.\n * Quiz rounds are drawn between students from different houses (at most 4 each),\n * then played in the order they were drawn. The more skilled student always wins.\n */\nMACHINE\n    SchoolQuiz\n\nSETS\n    STUDENTS = {Amal, Bina, Chen, Dara, Eli, Fay, Gus, Hana, Ivo};\n    HOUSES = {oak, ash, elm};\n    STAGES = {enrolment, drawing, quizzing};\n    NOTES = {done, housesReady, failed, wrongStage, houseFull, notThree, alreadyIn, sameHouse, repeatRound, busyStudent}\n\nCONSTANTS\n    skill\n\nPROPERTIES\n    skill : STUDENTS >->> 1..9 &\n    skill = {Amal |-> 1, Bina |-> 2, Chen |-> 3, Dara |-> 4, Eli |-> 5,\n             Fay |-> 6, Gus |-> 7, Hana |-> 8, Ivo |-> 9}\n\nDEFINITIONS\n    membersIn(hh) == houseOf~[{hh}];\n    roundsOf(ss) == card({ii | ii : dom(rounds) & rounds(ii) : ({ss} * STUDENTS) \\/ (STUDENTS * {ss})})\n\nVARIABLES\n    stage, houseOf, rounds, points, housePoints\n\nINVARIANT\n    stage : STAGES &\n    houseOf : STUDENTS +-> HOUSES &\n    rounds : seq(STUDENTS * STUDENTS) &\n    points : STUDENTS --> 0..4 &\n    housePoints : HOUSES --> 0..12 &\n    !(hh).(hh : HOUSES => card(membersIn(hh)) <= 3) &\n    ran(rounds) <: {s1, s2 | s1 : dom(houseOf) & s2 : dom(houseOf) & houseOf(s1) /= houseOf(s2)} &\n    !(ss).(ss : STUDENTS => roundsOf(ss) <= 4) &\n    (stage /= enrolment => dom(houseOf) = STUDENTS)\n\nINITIALISATION\n    stage := enrolment ||\n    houseOf := {} ||\n    rounds := [] ||\n    points := STUDENTS * {0} ||\n    housePoints := HOUSES * {0}\n\nOPERATIONS\n    note <-- enrol(hh, group) =\n    PRE\n        hh : HOUSES & group : POW(STUDENTS)\n    THEN\n        IF stage /= enrolment THEN\n            note := wrongStage\n        ELSIF membersIn(hh) /= {} THEN\n            note := houseFull\n        ELSIF card(group) /= 3 THEN\n            note := notThree\n        ELSIF group /\\ dom(houseOf) /= {} THEN\n            note := alreadyIn\n        ELSIF card(dom(houseOf)) = 6 THEN\n            houseOf := houseOf \\/ (group * {hh}) ||\n            stage := drawing ||\n            note := housesReady\n        ELSE\n            houseOf := houseOf \\/ (group * {hh}) ||\n            note := done\n        END\n    END;\n\n    note <-- addRound(s1, s2) =\n    PRE\n        s1 : STUDENTS & s2 : STUDENTS\n    THEN\n        IF stage /= drawing THEN\n            note := wrongStage\n        ELSIF houseOf(s1) = houseOf(s2) THEN\n            note := sameHouse\n        ELSIF (s1 |-> s2) : ran(rounds) or (s2 |-> s1) : ran(rounds) THEN\n            note := repeatRound\n        ELSIF roundsOf(s1) = 4 or roundsOf(s2) = 4 THEN\n            note := busyStudent\n        ELSE\n            rounds := rounds <- (s1 |-> s2) ||\n            note := done\n        END\n    END;\n\n    note <-- cancelLast =\n    BEGIN\n        IF stage /= drawing THEN\n            note := wrongStage\n        ELSIF rounds = [] THEN\n            note := failed\n        ELSE\n            rounds := front(rounds) ||\n            note := done\n        END\n    END;\n\n    note <-- startQuiz =\n    BEGIN\n        IF stage /= drawing THEN\n            note := wrongStage\n        ELSIF !(ss).(ss : STUDENTS => roundsOf(ss) = 4) THEN\n            stage := quizzing ||\n            note := done\n        ELSE\n            note := failed\n        END\n    END;\n\n    note <-- playRound =\n    BEGIN\n        IF stage /= quizzing or rounds = [] THEN\n            note := failed\n        ELSE\n            LET s1, s2 BE\n                s1 = prj1(STUDENTS, STUDENTS)(first(rounds)) &\n                s2 = prj2(STUDENTS, STUDENTS)(first(rounds))\n            IN\n                IF skill(s1) < skill(s2) THEN\n                    points(s1) := points(s1) + 1 ||\n                    housePoints(houseOf(s1)) := housePoints(houseOf(s1)) + 1\n                ELSE\n                    points(s2) := points(s2) + 1 ||\n                    housePoints(houseOf(s2)) := housePoints(houseOf(s2)) + 1\n                END ||\n                rounds := tail(rounds) ||\n                note := done\n            END\n        END\n    END;\n\n    newTerm =\n    PRE\n        stage = quizzing & rounds = []\n    THEN\n        stage := enrolment ||\n        houseOf := {} ||\n        points := STUDENTS * {0} ||\n        housePoints := HOUSES * {0}\n    END;\n\n    pts <-- houseTable(hh) =\n    PRE\n        hh : HOUSES\n    THEN\n        pts := membersIn(hh) <| points\n    END\nEND\n";
const CODE2_LINES = [
  { op: "INVARIANT", like: "garageOf : DRIVERS +-> GARAGES", line: "houseOf : STUDENTS +-> HOUSES",
    toks: [["houseOf", "which house each student is in"], " ", [":", "has the type"], " ", ["STUDENTS", "inputs: the 9 students"], " ", ["+->", "partial function: each student is in at most one house, and may have none yet"], " ", ["HOUSES", "outputs: the 3 houses"]],
    say: "Each student is in at most one house, and before enrolment a student may have none.",
    opts: [["Each student is in at most one house, maybe none", "Right. Function = at most one house each; partial = not every student needs one."],
      ["Every student must always be in exactly one house", "No. That's a total function -->. Partial +-> allows students with no house."],
      ["A student can be in all three houses at once", "No. That would be a relation <->. A function gives at most one output."],
      ["Each house holds exactly one student, no more", "No. Many students can map to the same house."]] },
  { op: "PROPERTIES", like: "speed : DRIVERS >->> 1..6", line: "skill : STUDENTS >->> 1..9",
    toks: [["skill", "the fixed skill ranking (1 = most skilled)"], " ", [":", "has the type"], " ", ["STUDENTS", "inputs: the 9 students"], " ", [">->>", "bijection: every student gets exactly one number, and every number is used exactly once"], " ", ["1..9", "the numbers 1 to 9"]],
    say: "Every student has their own skill number from 1 to 9, with no two students sharing one.",
    opts: [["Every student has a different number, 1 to 9", "Right. A bijection is total, one-to-one and onto."],
      ["Two students may share the same skill number", "No. A bijection is injective: no two students share a number."],
      ["Some students may have no skill number at all", "No. A bijection is total: every student has one."],
      ["skill is a variable that changes every round", "No. It's a constant defined in PROPERTIES."]] },
  { op: "DEFINITIONS", like: "crewOf(gg) == garageOf~[{gg}]", line: "membersIn(hh) == houseOf~[{hh}]",
    toks: [["membersIn(hh)", "the nickname being made. hh is the house you give it, e.g. membersIn(oak)"], " ", ["==", "means: wherever you write the nickname on the left, B uses the formula on the right"], " ", ["houseOf~", "houseOf flipped round. houseOf goes student → house; the flipped table goes house → student"], ["[{hh}]", "look up house hh in the flipped table and collect every student listed under it"]],
    ex: ["houseOf = {Amal↦oak, Bina↦ash, Chen↦elm, Dara↦oak, Eli↦ash, Fay↦elm, Gus↦oak, Hana↦ash, Ivo↦elm}", "Flip it with ~ : {oak↦Amal, ash↦Bina, elm↦Chen, oak↦Dara, …}", "Look up oak with [{oak}] : Amal, Dara, Gus", "So membersIn(oak) = {Amal, Dara, Gus}: the students in Oak house."],
    say: "membersIn(hh) is a shortcut for: all the students whose house is hh.",
    opts: [["A shortcut for all the students in house hh", "Right. The flipped table goes house → students, and [{hh}] collects them."],
      ["Checks that the function houseOf equals hh", "No. == makes a nickname; it isn't a comparison."],
      ["The single house that student hh belongs to", "No. That's houseOf(s). ~ turns it round: house → students."],
      ["Removes house hh and its students from houseOf", "No. Nothing is removed; this only reads houseOf."]] },
  { op: "INITIALISATION", like: "wins := DRIVERS * {0}", line: "points := STUDENTS * {0}",
    toks: [["points", "each student's points"], " ", [":=", "becomes. This CHANGES the variable (one = would only ask a question)"], " ", ["STUDENTS", "all 9 students"], " ", ["*", "pair everything on the left with everything on the right. Not multiplication here"], " ", ["{0}", "a set with just 0 in it"]],
    say: "Every student's points become 0: STUDENTS * {0} is {Amal↦0, Bina↦0, …, Ivo↦0}.",
    opts: [["Gives each of the 9 students a total of 0 points", "Right. * pairs every student with 0, and := stores that as the new points."],
      ["Multiplies each student's number of points by 0", "No. Between two sets, * makes pairs; it isn't multiplication."],
      ["Checks that each student currently has 0 points", "No. := changes the value. A check would use =."],
      ["Gives only the first student, Amal, 0 points", "No. STUDENTS is the whole set of 9, so all of them get 0."]] },
  { op: "enrol", like: "", line: "ELSIF group /\\ dom(houseOf) /= {} THEN",
    toks: [["ELSIF", "otherwise, if this is true …"], " ", ["group /\\ dom(houseOf)", "the students who are in BOTH the new group and the list of students who already have a house (/\\ = in both; dom(houseOf) = everyone with a house)"], " ", ["/= {}", "is not empty: at least one such student exists"], " ", ["THEN", "… then the note is alreadyIn"]],
    ex: ["Oak is already {Amal, Dara, Gus}. Now try enrol(ash, {Amal, Eli, Hana}):", "dom(houseOf) = {Amal, Dara, Gus}", "group /\\ dom(houseOf) = {Amal}  (Amal is in both)", "{Amal} /= {} → true, so the note is alreadyIn."],
    say: "If anyone in the new group already has a house, the note is alreadyIn.",
    opts: [["If any of the new group already has a house", "Right. The overlap of the group and the students with a house isn't empty."],
      ["If none of the new group has a house yet", "No. /= {} means the overlap is NOT empty, so someone is taken."],
      ["If house hh already has some students in it", "No. That's the earlier check, membersIn(hh) /= {}."],
      ["Adds the new group to those with a house", "No. /\\ is 'in both' (intersection), and nothing changes here."]] },
  { op: "enrol", like: "", line: "ELSIF card(dom(houseOf)) = 6 THEN",
    toks: [["ELSIF", "otherwise, if this is true …"], " ", ["card(dom(houseOf))", "how many students already have a house (dom = everyone with a house, card = how many)"], " ", ["= 6", "is exactly 6: two houses are already full"], " ", ["THEN", "… then this group fills the last house, and enrolment is finished"]],
    say: "If 6 students already have a house, this group fills the third house, so enrolment is finished.",
    opts: [["If 6 students already have a house (2 houses full)", "Right. card(dom(houseOf)) counts the students who have a house."],
      ["If the group being enrolled has 6 students in it", "No. The group is checked separately with card(group) /= 3."],
      ["Sets the number of students with a house to 6", "No. = only checks; nothing is assigned."],
      ["If student number 6 in the list has a house", "No. card counts how many; it doesn't look at positions."]] },
  { op: "addRound", like: "races := races <- (d1 |-> d2)", line: "rounds := rounds <- (s1 |-> s2)",
    toks: [["rounds", "the list of quiz rounds"], " ", [":=", "becomes"], " ", ["rounds", "the old list"], " ", ["<-", "add to the END of the list"], " ", ["(s1 |-> s2)", "the pair s1 ↦ s2: one round"]],
    say: "The new round s1 ↦ s2 is added to the end of the list, so the newest round is always last.",
    opts: [["Adds the round s1 ↦ s2 to the end of the list", "Right. <- adds at the end (-> would add at the front)."],
      ["Adds the round s1 ↦ s2 to the front of the list", "No. Adding to the front is e -> s. Here it's s <- e: the end."],
      ["Checks that the round s1 ↦ s2 is in the list", "No. := changes rounds. Membership would be (s1 |-> s2) : ran(rounds)."],
      ["Replaces the whole list with just s1 ↦ s2", "No. That would be rounds := [s1 |-> s2]. Here the old list is kept."]] },
  { op: "cancelLast", like: "races := front(races)", line: "rounds := front(rounds)",
    toks: [["rounds", "the list of quiz rounds"], " ", [":=", "becomes"], " ", ["front", "the list WITHOUT its last item"], ["(rounds)", "applied to the current list of rounds"]],
    say: "The newest round (the last one) is removed.",
    opts: [["Removes the newest (last) round", "Right. front(s) keeps everything except the last item."],
      ["Removes the oldest (first) round", "No. Dropping the first item is tail(s)."],
      ["Keeps only the very first round", "No. That would be [first(s)]."],
      ["Moves the last round to the front", "No. Nothing is moved; one item is dropped."]] },
  { op: "INVARIANT", like: "!(dd).(dd : DRIVERS => racesOf(dd) <= 3)", line: "!(ss).(ss : STUDENTS => roundsOf(ss) <= 4)",
    toks: [["!(ss).(ss : STUDENTS =>", "for every student ss (any of the 9), it must be true that …"], " ", ["roundsOf(ss)", "… the number of rounds ss is in (a nickname from DEFINITIONS) …"], " ", ["<= 4)", "… is at most 4"]],
    ex: ["Check the students one by one, e.g. after a few rounds are drawn:", "Amal: 2 ≤ 4 ✓   Bina: 1 ≤ 4 ✓   Chen: 1 ≤ 4 ✓   … every student passes", "So the line is true.", "If any student ever had 5 rounds, the line would be false and ProB would report an invariant violation."],
    say: "Every student is in at most 4 rounds, in every state.",
    opts: [["Every student has at most 4 rounds", "Right. ! is 'for every', => is 'if … then', <= 4 is 'at most 4'."],
      ["Some student has exactly 4 rounds", "No. 'Some' would be # (exists), and <= is 'at most', not 'exactly'."],
      ["Every student has exactly 4 rounds", "No. <= allows fewer. It must be true at the start too, with 0 rounds."],
      ["Adds 4 more rounds for every student", "No. An invariant only states a fact; it never changes anything."]] },
  { op: "houseTable", like: "results := crewOf(gg) <| wins", line: "pts := membersIn(hh) <| points",
    toks: [["pts", "the operation's output"], " ", [":=", "becomes (the output is set)"], " ", ["membersIn(hh)", "the students in house hh (a nickname from DEFINITIONS)"], " ", ["<|", "keep only the pairs whose LEFT side (the student) is in this set"], " ", ["points", "every student's points, e.g. {Amal↦4, Bina↦4, …}"]],
    say: "The output becomes the points of only the students in house hh, e.g. {Amal↦4, Dara↦2, Gus↦0} for oak.",
    opts: [["Gives the points of just the students in house hh", "Right. <| keeps only the pairs whose student is in membersIn(hh)."],
      ["Gives the students whose point totals are in hh", "No. Filtering by the right side would be range restriction |>."],
      ["Gives every student's points except house hh's", "No. Removing would be domain subtraction <<|."],
      ["Checks house hh's points are below the others", "No. <| isn't 'less than'; it restricts a function to some inputs."]] }
];

/* Build the line: every answer is a real line (or condition) of SchoolQuiz.mch. extra = two wrong tiles mixed in,
   chosen from the look-alikes that are easy to mix up. */
const CODE2_TILES = [
  { en: "Give all three houses 0 points", ans: ["housePoints", ":=", "HOUSES", "*", "{0}"], extra: ["=", "+"] },
  { en: "Add the round s1 ↦ s2 to the end of the list", ans: ["rounds", ":=", "rounds", "<-", "(s1 |-> s2)"], extra: ["->", "tail"] },
  { en: "Remove the newest round", ans: ["rounds", ":=", "front", "(rounds)"], extra: ["tail", "last"] },
  { en: "Check: house hh already has students in it", ans: ["membersIn(hh)", "/=", "{}"], extra: ["=", "[]"] },
  { en: "Check: someone in the new group already has a house", ans: ["group", "/\\", "dom(houseOf)", "/=", "{}"], extra: ["\\/", "ran(houseOf)"] },
  { en: "Check: 6 students already have a house", ans: ["card", "(dom(houseOf))", "=", "6"], extra: [":=", "size"] },
  { en: "Put the new group into house hh, keeping everyone already placed", ans: ["houseOf", ":=", "houseOf", "\\/", "(group * {hh})"], extra: ["/\\", "-"] },
  { en: "Check: s1 or s2 is already in 4 rounds", ans: ["roundsOf(s1) = 4", "or", "roundsOf(s2) = 4"], extra: ["&", "roundsOf(s1) <= 4"] },
  { en: "Check: every student is in exactly 4 rounds", ans: ["!(ss).(ss : STUDENTS", "=>", "roundsOf(ss) = 4)"], extra: ["&", "#(ss).(ss : STUDENTS"] },
  { en: "The output becomes the points of only house hh's students", ans: ["pts", ":=", "membersIn(hh)", "<|", "points"], extra: ["|>", "="] }
];

/* Operation stepper: one term of the quiz, in order. Each step highlights one line (at) of code; s is the state
   after that line (null = unchanged), ch = the rows that just changed. */
const SQ_ENROL = ["note <-- enrol(hh, group) =",
  "PRE hh : HOUSES & group : POW(STUDENTS) THEN",
  "  IF stage /= enrolment THEN note := wrongStage",
  "  ELSIF membersIn(hh) /= {} THEN note := houseFull",
  "  ELSIF card(group) /= 3 THEN note := notThree",
  "  ELSIF group /\\ dom(houseOf) /= {} THEN note := alreadyIn",
  "  ELSIF card(dom(houseOf)) = 6 THEN",
  "       houseOf := houseOf \\/ (group * {hh}) ||",
  "       stage := drawing ||",
  "       note := housesReady",
  "  ELSE houseOf := houseOf \\/ (group * {hh}) ||",
  "       note := done",
  "  END",
  "END"];
const SQ_ADD = ["note <-- addRound(s1, s2) =",
  "PRE s1 : STUDENTS & s2 : STUDENTS THEN",
  "  IF stage /= drawing THEN note := wrongStage",
  "  ELSIF houseOf(s1) = houseOf(s2) THEN note := sameHouse",
  "  ELSIF (s1 |-> s2) : ran(rounds) or (s2 |-> s1) : ran(rounds) THEN note := repeatRound",
  "  ELSIF roundsOf(s1) = 4 or roundsOf(s2) = 4 THEN note := busyStudent",
  "  ELSE rounds := rounds <- (s1 |-> s2) ||",
  "       note := done",
  "  END",
  "END"];
const SQ_PLAY = ["note <-- playRound =",
  "BEGIN",
  "  IF stage /= quizzing or rounds = [] THEN note := failed",
  "  ELSE",
  "    LET s1, s2 BE s1 = prj1(STUDENTS, STUDENTS)(first(rounds)) &",
  "                  s2 = prj2(STUDENTS, STUDENTS)(first(rounds)) IN",
  "      IF skill(s1) < skill(s2) THEN",
  "        points(s1) := points(s1) + 1 ||",
  "        housePoints(houseOf(s1)) := housePoints(houseOf(s1)) + 1",
  "      ELSE",
  "        points(s2) := points(s2) + 1 ||",
  "        housePoints(houseOf(s2)) := housePoints(houseOf(s2)) + 1",
  "      END ||",
  "      rounds := tail(rounds) ||",
  "      note := done",
  "    END",
  "  END",
  "END"];
const CODE2_STEPS = [
  { name: "enrol (first house)", call: "enrol(oak, {Amal, Dara, Gus})", before: "Nobody has a house yet. stage = enrolment.", code: SQ_ENROL,
    steps: [
      { at: 1, n: "PRE: oak is a house and the group is a set of students, so the call is allowed.", s: { stage: "enrolment", oak: "", ash: "", elm: "", note: "" } },
      { at: 2, n: "stage = enrolment, so 'stage /= enrolment' is false. Skip this branch.", s: null },
      { at: 3, n: "Nobody is in oak yet: membersIn(oak) = {}, so '/= {}' is false. Skip.", s: null },
      { at: 4, n: "card({Amal, Dara, Gus}) = 3, so '/= 3' is false. Skip.", s: null },
      { at: 5, n: "Nobody has a house yet, so dom(houseOf) = {} and the overlap is {}. False. Skip.", s: null },
      { at: 6, n: "card(dom(houseOf)) = 0, not 6. False, so go to ELSE.", s: null },
      { at: 10, n: "group * {oak} = {Amal↦oak, Dara↦oak, Gus↦oak}. \\/ adds those pairs to houseOf and keeps any already there.", s: null },
      { at: 11, n: "|| : at the same time, note := done. Unlike KartRaces, one call fills only ONE house, so the stage stays enrolment.", s: { stage: "enrolment", oak: "Amal, Dara, Gus", ash: "", elm: "", note: "done" }, ch: ["oak", "note"] }
    ] },
  { name: "enrol (alreadyIn)", call: "enrol(ash, {Amal, Eli, Hana})", before: "oak = {Amal, Dara, Gus}. stage = enrolment. Amal is in the new group by mistake.", code: SQ_ENROL,
    steps: [
      { at: 1, n: "PRE: ash is a house and the group is a set of students, so the call is allowed.", s: { stage: "enrolment", oak: "Amal, Dara, Gus", ash: "", elm: "", note: "" } },
      { at: 2, n: "stage = enrolment, so this is false. Skip.", s: null },
      { at: 3, n: "membersIn(ash) = {}: ash is still empty. False. Skip.", s: null },
      { at: 4, n: "card({Amal, Eli, Hana}) = 3. False. Skip.", s: null },
      { at: 5, n: "group /\\ dom(houseOf) = {Amal, Eli, Hana} /\\ {Amal, Dara, Gus} = {Amal}. {Amal} /= {} is TRUE, so note := alreadyIn. An IF … ELSIF chain stops at the first true condition, so the rest is skipped and houseOf doesn't change.", s: { stage: "enrolment", oak: "Amal, Dara, Gus", ash: "", elm: "", note: "alreadyIn" }, ch: ["note"] }
    ] },
  { name: "enrol (last house)", call: "enrol(elm, {Chen, Fay, Ivo})", before: "oak = {Amal, Dara, Gus} and ash = {Bina, Eli, Hana}. stage = enrolment.", code: SQ_ENROL,
    steps: [
      { at: 1, n: "PRE: elm is a house and the group is a set of students, so the call is allowed.", s: { stage: "enrolment", oak: "Amal, Dara, Gus", ash: "Bina, Eli, Hana", elm: "", note: "" } },
      { at: 2, n: "stage = enrolment, so this is false. Skip.", s: null },
      { at: 3, n: "membersIn(elm) = {}. False. Skip.", s: null },
      { at: 4, n: "card({Chen, Fay, Ivo}) = 3. False. Skip.", s: null },
      { at: 5, n: "None of Chen, Fay, Ivo has a house, so the overlap is {}. False. Skip.", s: null },
      { at: 6, n: "card(dom(houseOf)) = 6: oak and ash are full. TRUE, so this group fills the last house.", s: null },
      { at: 7, n: "{Chen↦elm, Fay↦elm, Ivo↦elm} is added to houseOf.", s: null },
      { at: 8, n: "|| : at the same moment, the stage moves to drawing …", s: null },
      { at: 9, n: "|| : … and note := housesReady. All three use the old values and happen together.", s: { stage: "drawing", oak: "Amal, Dara, Gus", ash: "Bina, Eli, Hana", elm: "Chen, Fay, Ivo", note: "housesReady" }, ch: ["stage", "elm", "note"] }
    ] },
  { name: "addRound", call: "addRound(Amal, Chen)", before: "All three houses are full. stage = drawing. rounds = [Amal ↦ Eli].", code: SQ_ADD,
    steps: [
      { at: 1, n: "PRE: Amal and Chen are students, so the call is allowed.", s: { stage: "drawing", rounds: "[Amal ↦ Eli]", "roundsOf(Amal)": "1", "roundsOf(Chen)": "0", note: "" } },
      { at: 2, n: "stage = drawing, so this is false. Skip.", s: null },
      { at: 3, n: "houseOf(Amal) = oak, houseOf(Chen) = elm. Not equal, so false. Skip.", s: null },
      { at: 4, n: "Amal ↦ Chen isn't in the list, and neither is Chen ↦ Amal. False. Skip.", s: null },
      { at: 5, n: "roundsOf(Amal) = 1 and roundsOf(Chen) = 0. Neither is 4, so false. Go to ELSE.", s: null },
      { at: 6, n: "<- adds Amal ↦ Chen to the END of the list.", s: null },
      { at: 7, n: "|| : at the same time, note := done.", s: { stage: "drawing", rounds: "[Amal ↦ Eli, Amal ↦ Chen]", "roundsOf(Amal)": "2", "roundsOf(Chen)": "1", note: "done" }, ch: ["rounds", "roundsOf(Amal)", "roundsOf(Chen)", "note"] }
    ] },
  { name: "cancelLast", call: "cancelLast", before: "stage = drawing. rounds = [Amal ↦ Eli, Amal ↦ Chen].", code: ["note <-- cancelLast =", "BEGIN", "  IF stage /= drawing THEN note := wrongStage", "  ELSIF rounds = [] THEN note := failed", "  ELSE rounds := front(rounds) ||", "       note := done", "  END", "END"],
    steps: [
      { at: 1, n: "No inputs, so there's no PRE: BEGIN just starts the body.", s: { stage: "drawing", rounds: "[Amal ↦ Eli, Amal ↦ Chen]", note: "" } },
      { at: 2, n: "stage = drawing, so this is false. Skip.", s: null },
      { at: 3, n: "The list has 2 rounds, so 'rounds = []' is false. Go to ELSE.", s: null },
      { at: 4, n: "front drops the LAST element: the newest round, Amal ↦ Chen, is removed.", s: null },
      { at: 5, n: "|| : at the same time, note := done.", s: { stage: "drawing", rounds: "[Amal ↦ Eli]", note: "done" }, ch: ["rounds", "note"] }
    ] },
  { name: "addRound (busyStudent)", call: "addRound(Bina, Amal)", before: "stage = drawing. Amal's 4 rounds are drawn: rounds = [Amal ↦ Eli, Amal ↦ Chen, Amal ↦ Fay, Amal ↦ Hana].", code: SQ_ADD,
    steps: [
      { at: 1, n: "PRE: Bina and Amal are students, so the call is allowed.", s: { stage: "drawing", "size(rounds)": "4", "roundsOf(Bina)": "0", "roundsOf(Amal)": "4", note: "" } },
      { at: 2, n: "stage = drawing, so this is false. Skip.", s: null },
      { at: 3, n: "houseOf(Bina) = ash, houseOf(Amal) = oak. Not equal, so false. Skip.", s: null },
      { at: 4, n: "Neither Bina ↦ Amal nor Amal ↦ Bina is in the list. False. Skip.", s: null },
      { at: 5, n: "roundsOf(Bina) = 0, but roundsOf(Amal) = 4. 'or' needs only one side true, so this is TRUE: note := busyStudent. The list doesn't change, which is why Bina and Amal never meet in this term.", s: { stage: "drawing", "size(rounds)": "4", "roundsOf(Bina)": "0", "roundsOf(Amal)": "4", note: "busyStudent" }, ch: ["note"] }
    ] },
  { name: "startQuiz", call: "startQuiz", before: "stage = drawing. All 18 rounds are drawn, 6 between each pair of houses.", code: ["note <-- startQuiz =", "BEGIN", "  IF stage /= drawing THEN note := wrongStage", "  ELSIF !(ss).(ss : STUDENTS => roundsOf(ss) = 4) THEN", "       stage := quizzing ||", "       note := done", "  ELSE note := failed", "  END", "END"],
    steps: [
      { at: 1, n: "No inputs, so BEGIN starts the body.", s: { stage: "drawing", "size(rounds)": "18", "roundsOf(each student)": "4", note: "" } },
      { at: 2, n: "stage = drawing, so this is false. Skip.", s: null },
      { at: 3, n: "Check every student: Amal 4, Bina 4, Chen 4, … Ivo 4. All 9 are exactly 4, so the ! is TRUE. (KartRaces counted the races instead; 9 students × 4 rounds ÷ 2 per round = 18.)", s: null },
      { at: 4, n: "The stage moves to quizzing …", s: null },
      { at: 5, n: "|| : … and at the same time note := done.", s: { stage: "quizzing", "size(rounds)": "18", "roundsOf(each student)": "4", note: "done" }, ch: ["stage", "note"] }
    ] },
  { name: "playRound (s1 wins)", call: "playRound", before: "stage = quizzing. first(rounds) = Amal ↦ Eli. Amal (skill 1, oak) and Eli (skill 5, ash) both have 0 points.", code: SQ_PLAY,
    steps: [
      { at: 2, n: "Quizzing, with rounds left, so this is false. Go to ELSE.", s: { "points(Amal)": "0", "points(Eli)": "0", "housePoints(oak)": "0", "housePoints(ash)": "0", "first(rounds)": "Amal ↦ Eli", "size(rounds)": "18", note: "" } },
      { at: 4, n: "first(rounds) = Amal ↦ Eli. prj1 takes the left student: s1 = Amal.", s: null },
      { at: 5, n: "prj2 takes the right student: s2 = Eli.", s: null },
      { at: 6, n: "skill(Amal) = 1 < skill(Eli) = 5: true. Amal is more skilled, take THEN.", s: null },
      { at: 7, n: "Amal's points: 0 → 1.", s: null },
      { at: 8, n: "houseOf(Amal) = oak, so oak's total: 0 → 1.", s: null },
      { at: 13, n: "|| : tail drops the FIRST round, the one just played.", s: null },
      { at: 14, n: "|| : note := done. Everything above happened at the same moment.", s: { "points(Amal)": "1", "points(Eli)": "0", "housePoints(oak)": "1", "housePoints(ash)": "0", "first(rounds)": "Amal ↦ Chen", "size(rounds)": "17", note: "done" }, ch: ["points(Amal)", "housePoints(oak)", "first(rounds)", "size(rounds)", "note"] }
    ] },
  { name: "playRound (s2 wins)", call: "playRound", before: "Amal has won her 4 rounds (oak 4). first(rounds) = Dara ↦ Bina. Dara (skill 4, oak) and Bina (skill 2, ash) both have 0 points.", code: SQ_PLAY,
    steps: [
      { at: 2, n: "Quizzing, with rounds left, so this is false. Go to ELSE.", s: { "points(Dara)": "0", "points(Bina)": "0", "housePoints(oak)": "4", "housePoints(ash)": "0", "first(rounds)": "Dara ↦ Bina", "size(rounds)": "14", note: "" } },
      { at: 4, n: "s1 = Dara (left of the pair).", s: null },
      { at: 5, n: "s2 = Bina (right of the pair).", s: null },
      { at: 6, n: "skill(Dara) = 4 < skill(Bina) = 2? False. Bina is more skilled, so skip THEN …", s: null },
      { at: 9, n: "… and take ELSE: the second student wins.", s: null },
      { at: 10, n: "Bina's points: 0 → 1.", s: null },
      { at: 11, n: "houseOf(Bina) = ash, so ash's total: 0 → 1.", s: null },
      { at: 13, n: "|| : tail drops the round just played.", s: null },
      { at: 14, n: "|| : note := done.", s: { "points(Dara)": "0", "points(Bina)": "1", "housePoints(oak)": "4", "housePoints(ash)": "1", "first(rounds)": "Bina ↦ Gus", "size(rounds)": "13", note: "done" }, ch: ["points(Bina)", "housePoints(ash)", "first(rounds)", "size(rounds)", "note"] }
    ] },
  { name: "newTerm", call: "newTerm", before: "stage = quizzing. All 18 rounds have been played, so rounds = []. Points: Amal 4, Dara 2, Gus 0 (oak 6); Bina 4, Eli 3, Hana 1 (ash 8); Chen 2, Fay 2, Ivo 0 (elm 4).",
    code: ["newTerm =", "PRE stage = quizzing & rounds = [] THEN", "  stage := enrolment ||", "  houseOf := {} ||", "  points := STUDENTS * {0} ||", "  housePoints := HOUSES * {0}", "END"],
    steps: [
      { at: 1, n: "PRE: stage = quizzing is true AND rounds = [] is true, so newTerm is allowed. (Otherwise ProB wouldn't even offer it.)", s: { stage: "quizzing", houseOf: "all 9 students in houses", "points(Amal)": "4", "housePoints(ash)": "8", rounds: "[]" } },
      { at: 2, n: "Back to the first stage …", s: null },
      { at: 3, n: "|| : … all three houses are emptied …", s: null },
      { at: 4, n: "|| : … STUDENTS * {0} gives every student 0 points …", s: null },
      { at: 5, n: "|| : … and HOUSES * {0} gives every house 0. All four happen at once. No note: newTerm has no output.", s: { stage: "enrolment", houseOf: "{}", "points(Amal)": "0", "housePoints(ash)": "0", rounds: "[]" }, ch: ["stage", "houseOf", "points(Amal)", "housePoints(ash)"] }
    ] },
  { name: "houseTable", call: "houseTable(oak)", before: "All 18 rounds have been played: Amal 4, Dara 2, Gus 0 (oak); Bina 4, Eli 3, Hana 1 (ash); Chen 2, Fay 2, Ivo 0 (elm).",
    code: ["pts <-- houseTable(hh) =", "PRE hh : HOUSES THEN", "  pts := membersIn(hh) <| points", "END"],
    steps: [
      { at: 1, n: "PRE: oak is a house, so the call is allowed. There's no stage check: it works any time.", s: { "membersIn(oak)": "{Amal, Dara, Gus}", points: "{Amal↦4, Bina↦4, Chen↦2, Dara↦2, Eli↦3, Fay↦2, Gus↦0, Hana↦1, Ivo↦0}", pts: "" } },
      { at: 2, n: "<| keeps only the pairs whose student is in membersIn(oak). Nothing in the machine changes: only the output is set.", s: { "membersIn(oak)": "{Amal, Dara, Gus}", points: "{Amal↦4, Bina↦4, Chen↦2, Dara↦2, Eli↦3, Fay↦2, Gus↦0, Hana↦1, Ivo↦0}", pts: "{Amal↦4, Dara↦2, Gus↦0}" }, ch: ["pts"] }
    ] }
];
