/* Coursework section: the chess tournament B specification (6SENG005W CW 2026/27).
   Same markup as the lessons. src = brief page ("CW-05") or lecture slide. lessons = lesson ids to revise. */
const CW = {
  title: "Chess tournament B specification",
  due: [2026, 10, 17, 13, 0], // 13:00, Tuesday 17 November 2026 (month is 0-based)
  facts: [
    ["Weighting", "50% of the module"], ["Qualifying mark", "30%"], ["Deliver", "one .mch file on Blackboard"],
    ["Must", "type-check in Atelier B and animate in ProB"], ["Viva", "marks depend mainly on explaining your own work"]
  ],
  marks: [
    { part: "Sets and constants", m: 15, step: "sets" }, { part: "Variables, invariant, initialisation", m: 15, step: "state" },
    { part: "setPlayers", m: 10, step: "setPlayers" }, { part: "setupMatch", m: 10, step: "setupMatch" }, { part: "undo", m: 10, step: "undo" },
    { part: "proceed", m: 10, step: "proceed" }, { part: "nextGame", m: 10, step: "nextGame" }, { part: "restart", m: 10, step: "restart" },
    { part: "playerScores", m: 10, step: "playerScores" }
  ],

  /* What to master, in priority order. use = which coursework parts need it. */
  master: [
    { what: R`Enumerated sets and constants with PROPERTIES`, use: "Sets & constants", lessons: ["kinds", "setdefs"], must: true },
    { what: R`Typing variables in the INVARIANT, separators «& , ; ||», INITIALISATION`, use: "Variables & invariant", lessons: ["variables", "states"], must: true },
    { what: R`Operations with outputs: «report <-- op(x) = PRE … THEN IF … ELSIF … ELSE … END END»`, use: "All 7 operations", lessons: ["operations"], must: true },
    { what: R`Total and partial functions, bijections («-->», «+->», «>->>»)`, use: "Ability ranking, team membership, scores", lessons: ["functions", "jectives"], must: true },
    { what: R`dom, ran, inverse «~», relational image «R[S]», restriction «<|»`, use: "Team members, checks, playerScores", lessons: ["relations", "restrict", "algebra"], must: true },
    { what: R`Override «<+» to update one value (the birthday pattern)`, use: "nextGame scores, setPlayers", lessons: ["override", "funcalg"], must: true },
    { what: R`Sequences: «[]», «<-», «first», «tail», «front», «ran(s)»`, use: "Match order: setupMatch, undo, nextGame", lessons: ["seqs", "seqops"], must: true },
    { what: R`Cartesian product «*» and set comprehension «{x | …}» with «card»`, use: "Counting matches, zero scores", lessons: ["setdefs", "setops"], must: true },
    { what: R`Quantifiers «!(x).(x:S => P)» and DEFINITIONS`, use: "proceed's conditions, helper counts", lessons: ["quant", "equiv"], must: true },
    { what: R`Test tables and animating in ProB (Eval window)`, use: "Proving every operation works", lessons: ["operations"], must: true, src: "TT-01 T5-02" },
    { what: R`Equivalence relations and partial orders`, use: "Only to talk about 'stronger than' in the viva", lessons: ["equiv"], must: false },
    { what: R`Truth tables, SAT/DPLL, why formal methods`, use: "Not needed for the coursework (in-class test material)", lessons: ["proplogic", "sat", "why"], must: false }
  ],

  /* Step-by-step build. hints are revealed one at a time: concept → approach in words → the key B pieces. */
  steps: [
    { id: "numbers", image: "img/cw/cw-step-0.webp", imageBg: "#0F1522", imageAlt: "Three glowing platforms, red, blue and green, each with small figures, joined by arrows in a loop.", imageCaption: "Three teams of four, and the three phases running in a loop.",
      title: "Understand the tournament before writing any B", marks: null, src: "CW-04",
      brief: R`12 players ranked Alice (strongest) to Louis (weakest). Three teams of 4: red, blue, green. Three phases: team selection → match setup → game play, then back to team selection.`,
      plain: R`Do the arithmetic first; it tells you what a finished schedule looks like. Each pair of teams plays **12** matches, and there are 3 pairs of teams, so **36 matches** in total. Each player plays **6**: 12 players × 6 ÷ 2 players per match = 36 ✓. Between two teams of 4 there are 4 × 4 = 16 possible pairings; you pick 12 of them.`,
      choices: [R`Draw the phase cycle (below) and note which operation moves between phases: «setPlayers» (when the second team completes) → match setup, «proceed» → game play, «restart» → team selection.`],
      hints: [], tests: [], lessons: [] },

    { id: "sets", image: "img/cw/cw-step-1.webp", imageBg: "#101724", imageAlt: "Open boxes holding figurines, flags and envelopes, next to a staircase.", imageCaption: "Fixed things become sets and constants: the boxes are the enumerated sets, the staircase is the ability ranking.",
      title: "SETS and CONSTANTS", marks: 15, src: "CW-04",
      brief: R`Represent the players, their relative ability, the team names, the phases, and the messages operations report.`,
      plain: R`Everything with a fixed list of names becomes an **enumerated set**. "Ability" is fixed too, so it is a **constant** described in PROPERTIES.`,
      choices: [
        R`**Ability, option A (recommended):** a constant ranking function from players to 1..12, where 1 = strongest. It is a **bijection**: every player has exactly one rank and every rank belongs to exactly one player. "p beats q" then means "rank of p < rank of q".`,
        R`**Ability, option B:** a constant relation «stronger : PLAYERS <-> PLAYERS» listing every (stronger, weaker) pair. That's 66 pairs to write, so build it from the ranking with a set comprehension if you choose this.`,
        R`**REPORT set:** one message per failure reason, plus «success» and «teamsCompleted» (both named in the brief). Separate messages make your test table and your viva much clearer.`
      ],
      hints: [
        R`Revise enumerated sets (L2 slide 5), constants with PROPERTIES (L2 slide 9) and bijections «>->>» (L4 slide 6).`,
        R`You need four enumerated sets: players, teams, phases, reports. Then one constant for ability, typed in PROPERTIES and given its exact value as a set of maplets.`,
        R`Shapes to use: «SETS PLAYERS = {Alice, Bob, …, Louis}; TEAMS = {red, blue, green}; …» and «PROPERTIES rank : PLAYERS >->> 1..12 & rank = {Alice |-> 1, Bob |-> 2, …}». Every element name must be unique across **all** your sets.`
      ],
      tests: [R`Atelier B type-checks with no errors.`, R`In ProB's Eval window, «rank(Alice) < rank(Louis)» is TRUE.`],
      lessons: ["kinds", "jectives"] },

    { id: "state", image: "img/cw/cw-step-2.webp", imageBg: "#101624", imageAlt: "Three empty benches, red, blue and green, with two blank panels under a glowing protective dome.", imageCaption: "Everything starts empty, and the invariant (the dome) must hold in every state.",
      title: "VARIABLES, INVARIANT, INITIALISATION", marks: 15, src: "CW-04",
      brief: R`Current phase; members of each team (up to 4 each, initially none); scheduled matches (two players from different teams, up to 6 per player, up to 12 between each pair of teams, initially none, **order matters**); scores for each player and each team (initially 0).`,
      plain: R`Pick a type for each piece of data. The invariant should hold in **every** state, including halfway through team selection, so it holds the **limits** ("at most 4", "at most 6"), not the finishing targets ("exactly 6").`,
      choices: [
        R`**Team membership, option A (recommended):** a partial function «teamOf : PLAYERS +-> TEAMS». Because it is a function, no player can be in two teams; you get that rule for free. A team's members are «teamOf~[{t}]».`,
        R`**Team membership, option B:** «members : TEAMS --> POW(PLAYERS)». More direct, but then you must add an invariant saying different teams share no players.`,
        R`**Matches:** the brief says the order matters (undo removes the newest, nextGame plays the oldest), so use a **sequence of pairs**: «matches : seq(PLAYERS * PLAYERS)». A set of pairs would lose the order.`,
        R`**Scores:** total functions «playerScore : PLAYERS --> NAT» and «teamScore : TEAMS --> NAT». Keeping teamScore as its own variable avoids needing a sum operator, which the lectures don't cover.`,
        R`**Name clash warning:** the brief's operations use a parameter called «team», so don't call a variable «team» as well. «teamOf» avoids that.`
      ],
      hints: [
        R`Revise L2 slides 12–15 (variables and valid states), partial vs total functions (L4 slide 4), sequences (L7 slide 3) and set comprehension with card (L1 slide 26).`,
        R`Invariant ideas: each team has at most 4 members; every scheduled match is between players of different teams; no player has more than 6 matches; no pair of teams has more than 12. Count with «card» of a set comprehension, and give the counts names in DEFINITIONS so operations can reuse them.`,
        R`Useful pieces: «card(teamOf~[{t}]) <= 4»; "match number i involves p" is «matches(i) : ({p} * PLAYERS) \/ (PLAYERS * {p})» (this avoids «prj1», which needs type arguments in Atelier B); a constant all-zero function is «PLAYERS * {0}»; the empty sequence is «[]» and the empty function is «{}».`
      ],
      tests: [R`Initialise in ProB: the invariant holds (no red "invariant violated").`, R`Eval «card(teamOf~[{red}])» gives 0 after initialisation.`],
      lessons: ["variables", "states", "functions", "seqs"] },

    { id: "setPlayers", image: "img/cw/cw-step-3.webp", imageBg: "#121622", imageAlt: "Figures walking through a gate onto team benches while more figures ride a conveyor to another bench.", imageCaption: "Four players pass the checks onto one team; once the second team is full, the rest flow into the last team.",
      title: "report <-- setPlayers(team, members)", marks: 10, src: "CW-04 CW-05",
      brief: R`Succeeds if: phase is team selection; the team has no players yet; exactly four players are given; none of them is already in a team. If this is the **second** team completed, the remaining 4 players go to the empty team automatically and the phase becomes match setup. Report «teamsCompleted», «success» or an error.`,
      plain: R`The parameter «members» is a **set** of players. Check each condition in order and report the first one that fails. On success, add the four players to the team. If one team was already full before this call, also fill the third team with everyone left over.`,
      choices: [
        R`Use PRE only to give the parameters their types («team : TEAMS & members <: PLAYERS»). Check the business rules with IF/ELSIF so ProB still lets you call the operation and you can see the error report.`,
        R`"Second team completed" can be tested with the **old** state: exactly one team already has members.`,
        R`Filling the last team doesn't need you to name it: the set of still-empty teams has one element, and a product with that set gives the right maplets.`
      ],
      hints: [
        R`Revise IF/ELSIF (L2 slide 23), override and union on functions (L3 slide 16), inverse image (L3 slide 11) and «||» reading old values (L2 slide 22).`,
        R`Conditions in words: phase is teamSelection · the team is not in the range of teamOf · card of members is 4 · members and dom(teamOf) share nothing. Success: teamOf gains members × {team}. If ran(teamOf) had exactly one team before, it also gains (the leftover players) × (the leftover team set), the phase changes, and you report teamsCompleted.`,
        R`Pieces: «card(members) = 4», «members /\ dom(teamOf) = {}», «team /: ran(teamOf)», «card(ran(teamOf)) = 1», leftover players «PLAYERS - (dom(teamOf) \/ members)», leftover team «TEAMS - (ran(teamOf) \/ {team})», adding pairs with «\/» and «*».`
      ],
      tests: [R`setPlayers(red, {Alice, Dennis, Gabrielle, John}) → success`, R`setPlayers(red, {Bob, Eloise, Hugo, Kate}) → error: team not empty`, R`setPlayers(blue, {Bob, Eloise}) → error: not four players`, R`setPlayers(blue, {Alice, Bob, Eloise, Hugo}) → error: Alice already in a team`, R`setPlayers(blue, {Bob, Eloise, Hugo, Kate}) → teamsCompleted, green = the other 4, phase = matchSetup`, R`Any setPlayers now → error: wrong phase`],
      lessons: ["operations", "restrict", "override"] },

    { id: "setupMatch", image: "img/cw/cw-step-4.webp", imageBg: "#121826", imageAlt: "Red figures and blue figures on either side of a table, linked by a web of glowing lines.", imageCaption: "Each match pairs two players from different teams.",
      title: "report <-- setupMatch(players)", marks: 10, src: "CW-05",
      brief: R`Add a match between the given pair if: they haven't been scheduled against each other yet; they're in different teams; neither already has 6 matches; fewer than 12 matches are scheduled between their two teams.`,
      plain: R`Treat «players» as a **pair** «p1 |-> p2». Check the four rules, then add the pair to the **end** of the matches sequence, so the order is kept for undo and nextGame.`,
      choices: [
        R`"Not yet scheduled against each other" must check **both orders**: «p1 |-> p2» and «p2 |-> p1».`,
        R`Also require the match-setup phase, even though the brief doesn't say so (see "Unclear parts" below), and say so in a comment.`,
        R`Reuse the counting definitions from your invariant: games of a player, and games between two teams.`
      ],
      hints: [
        R`Revise sequences and «<-» (L7 slide 12), ran of a sequence (a sequence is a function: L7 slide 4) and DEFINITIONS (L4 slide 24).`,
        R`The scheduled pairs are «ran(matches)». "Different teams" compares teamOf of each player. The counts come from your definitions. Success appends the pair.`,
        R`Pieces: «players : PLAYERS * PLAYERS» in PRE; «prj1»/«prj2» need types in Atelier B: «prj1(PLAYERS, PLAYERS)(players)»; «(p2 |-> p1) /: ran(matches)»; «matches := matches <- players».`
      ],
      tests: [R`A valid pair → success`, R`The same pair again, or reversed → error: already scheduled`, R`Two players from the same team → error: same team`, R`A 7th match for one player → error: player full`, R`A 13th match between two teams → error: teams full (tip: use the schedule below)`],
      lessons: ["seqops", "relations", "equiv"] },

    { id: "undo", image: "img/cw/cw-step-5.webp", imageBg: "#141823", imageAlt: "A row of five glowing cards with the last card flipping back along a curved arrow.", imageCaption: "undo takes the newest match off the end of the sequence.",
      title: "report <-- undo", marks: 10, src: "CW-05",
      brief: R`Undo the most recently scheduled match, if any. Succeeds if at least one match is scheduled.`,
      plain: R`The newest match is the **last** element of the sequence. Removing it is one sequence operator.`,
      choices: [R`Decide whether undo needs a phase check. The brief only says it succeeds if at least one match is scheduled, so the closest reading has no phase check: in team selection the schedule is always empty (failure), and in game play undo removes the newest game still to be played.`],
      hints: [R`Revise «front» and «last» (L7 slide 9).`, R`If the sequence isn't empty, replace it with itself minus its last element; otherwise report failure.`, R`Pieces: «matches /= []», «front(matches)».`],
      tests: [R`undo with no matches → failure`, R`schedule A, then B, then undo → only A remains`],
      lessons: ["seqops"] },

    { id: "proceed", image: "img/cw/cw-step-6.webp", imageBg: "#131723", imageAlt: "Two rows of lit lamps leading to an open, glowing gateway.", imageCaption: "Every player's schedule is full, so the gate to game play opens.",
      title: "proceed", marks: 10, src: "CW-05",
      brief: R`Enter game play if every player has 6 scheduled matches and there are 12 between each pair of teams. Report success or failure.`,
      plain: R`These are "for every…" conditions, so they're **universal quantifiers**. This is the only place the "exactly 6" and "exactly 12" targets belong.`,
      choices: [R`The brief's heading shows no output, but its text says the operation "reports success or failure". Giving it «report <--» is the safest reading (see "Unclear parts").`],
      hints: [R`Revise quantifiers (L5 slides 11–12): «!(x).(x:S => P)».`, R`Condition: phase is matchSetup, and for all players p, games(p) = 6, and for all teams t1 ≠ t2, gamesBetween(t1, t2) = 12. Then set the phase to gamePlay.`, R`Pieces: «!(pp).(pp : PLAYERS => …)», «!(t1, t2).(t1 : TEAMS & t2 : TEAMS & t1 /= t2 => …)».`],
      tests: [R`proceed before the schedule is full → failure`, R`after the full 36-match schedule → success, phase = gamePlay`],
      lessons: ["quant"] },

    { id: "nextGame", image: "img/cw/cw-step-7.webp", imageBg: "#121823", imageAlt: "A tall blue chess king beside a toppled red pawn on a chessboard, with a glowing meter rising beside it.", imageCaption: "The stronger player always wins, and the winner's score goes up.",
      title: "nextGame", marks: 10, src: "CW-05",
      brief: R`Play the **first** still-scheduled game: the more skilled player wins, update the winner's score, remove the game. Succeeds only in game play with at least one game left.`,
      plain: R`The oldest match is «first(matches)». Compare the two players' ranks to find the winner, add 1 to the winner's score **and** to the winner's team score, then drop the first element.`,
      choices: [R`The brief doesn't say how many points a win is worth. Use 1 and state it in a comment.`, R`Two IF branches (first player wins / second player wins) avoid needing local variables.`],
      hints: [R`Revise «first» and «tail» (L7 slides 7–9) and the birthday override (L4 slides 14–15).`, R`In each branch: playerScore of the winner goes up by 1, teamScore of the winner's team goes up by 1, and matches becomes its tail. Do all three with «||».`, R`Pieces: «first(matches)», «rank(prj1(PLAYERS, PLAYERS)(first(matches)))», «playerScore <+ {w |-> playerScore(w) + 1}», «tail(matches)».`],
      tests: [R`nextGame in match setup → failure`, R`After proceed: the first match (e.g. Alice vs Bob) → Alice +1, Alice's team +1, 35 left`, R`After 36 games, nextGame → failure`],
      lessons: ["seqops", "funcalg", "override"] },

    { id: "restart", image: "img/cw/cw-step-8.webp", imageBg: "#131723", imageAlt: "Three empty benches, red, blue and green, under a large circular arrow.", imageCaption: "restart clears teams and scores and loops back to team selection.",
      title: "restart", marks: 10, src: "CW-06",
      brief: R`Back to team selection, resetting all teams and scores. Only allowed in game play once no matches are left.`,
      plain: R`Put every variable back to its starting value. The matches sequence is already empty because of the condition.`,
      choices: [R`Reuse exactly the expressions from your INITIALISATION; that makes it easy to argue in the viva that restart is correct.`],
      hints: [R`Revise INITIALISATION (L2 slide 12) and «||» (L2 slide 22).`, R`Condition: phase is gamePlay and matches is empty. Then phase, teamOf and both score functions go back to their initial values.`, R`Pieces: «matches = []», «teamOf := {}», «PLAYERS * {0}», «TEAMS * {0}».`],
      tests: [R`restart with games left → failure`, R`restart after all 36 games → phase = teamSelection, all scores 0, no teams`],
      lessons: ["variables"] },

    { id: "playerScores", image: "img/cw/cw-step-9.webp", imageBg: "#131723", imageAlt: "A spotlight on blue figures with glowing bars beside them, other figures dim in the background.", imageCaption: "playerScores lights up one team and reports each member's score.",
      title: "playerScores(team)", marks: 10, src: "CW-06",
      brief: R`Report the current scores of all players in the given team.`,
      plain: R`Return the part of the playerScore function that belongs to the team's members, which is a small function from player to score.`,
      choices: [R`The heading has no output variable, so add one (e.g. «scores <--»). This is an enquiry: it must not change the state.`],
      hints: [R`Revise relational image with inverse (L3 slides 11 and 22) and domain restriction (L3 slide 12).`, R`First get the set of the team's members, then keep only those players' pairs from playerScore.`, R`Pieces: «teamOf~[{team}]» is the member set; «S <| f» keeps the pairs of f whose left side is in S.`],
      tests: [R`After 0 games → four players, all 0`, R`After some games → matches the scores you expect from the ranks`],
      lessons: ["restrict", "algebra"] }
  ],

  scheduleImage: { image: "img/cw/cw-step-schedule.webp", imageBg: "#131722", imageAlt: "A magnifying glass over a glowing grid of tiles with one dark diagonal.", imageCaption: "Check the full schedule: every pairing except one diagonal." },

  /* A full valid schedule, so proceed and nextGame can actually be tested. */
  schedule: R`To test proceed you need all 36 matches. Here is a quick valid way to build them. For each pair of teams, list team A's players a1–a4 and team B's b1–b4, then schedule all 16 pairings **except** a1–b1, a2–b2, a3–b3 and a4–b4. That leaves 12 matches per pair of teams, and each player plays 3 opponents from each of the two other teams, which is 6 in total. Write the 36 calls in a comment so you can repeat the run quickly.`,

  /* Unclear parts of the brief. Ask the module leader, or state your assumption in a comment in the .mch. */
  unclear: [
    { t: R`«proceed», «nextGame» and «restart» are written without «report <--», but the text says they "report success or failure". **Safest:** give them a report output.`, src: "CW-05 CW-06" },
    { t: R`«playerScores(team)» "reports" scores but has no output variable in its heading. It needs one.`, src: "CW-06" },
    { t: R`«setupMatch» doesn't say which phase it's allowed in. Match setup is the sensible reading (teams must exist for the different-teams check). «undo» only asks for at least one scheduled match, so leave out a phase check.`, src: "CW-05" },
    { t: R`«setupMatch(players)» says "the given pair of players". This could be a pair «p1 |-> p2» or a set of two players. Pick one and be consistent.`, src: "CW-05" },
    { t: R`The points for a win aren't stated, and neither is whether the team score is the sum of its players' wins. Assume 1 point per win and that the team gets the same point.`, src: "CW-05" },
    { t: R`The data section says "up to 12" matches per pair of teams, while proceed needs exactly 12. These agree: the limit goes in the invariant and the exact number goes in proceed.`, src: "CW-04 CW-05" }
  ],

  pitfalls: [
    R`Naming a variable the same as a parameter (e.g. both «team»). Atelier B will reject it or behave confusingly.`,
    R`Expecting one side of «||» to see the other side's new value. Both sides read the **old** state.`,
    R`Putting "exactly 6 matches each" in the invariant: then the initial state (0 matches) is invalid and initialisation fails.`,
    R`Calling «teamOf(p)» for a player not in a team. Check membership (or the phase) before applying a partial function.`,
    R`Using «prj1(p)» without types: ProB accepts it but Atelier B needs «prj1(PLAYERS, PLAYERS)(p)».`,
    R`Forgetting the reversed pair when checking "already scheduled".`,
    R`Reusing an element name in two sets (e.g. «success» in REPORT and somewhere else). Enumerated names must be unique.`,
    R`Only testing the happy path. The marks are per operation, so show that **every** error case reports correctly, in a test-table comment at the end of the file.`,
    R`Submitting more than one file. The brief asks for a single .mch.`
  ],

  /* Viva practice. Answers are guidance for explaining YOUR design, not text to memorise. */
  viva: [
    { q: R`Why did you choose a function (or a relation) for team membership?`, a: R`With «teamOf : PLAYERS +-> TEAMS», each player maps to **at most one** team, so "no player in two teams" holds by the type itself. It's partial because during team selection some players have no team yet.`, src: "L4-04" },
    { q: R`Why is matches a sequence and not a set?`, a: R`undo removes the **most recent** match and nextGame plays the **first** one, so order matters. A set has no order. The sequence's positions 1..n record the scheduling order.`, src: "L7-02 CW-04" },
    { q: R`Which part of your invariant stops a team having 5 players?`, a: R`Point to your line, e.g. «card(teamOf~[{t}]) <= 4» for every team t, and explain «teamOf~[{t}]» as "all players whose team is t".`, src: "L3-11" },
    { q: R`Why isn't "every player has 6 matches" in your invariant?`, a: R`The invariant must hold in every state, including the start, where there are 0 matches. "Exactly 6" is only required to **enter** game play, so it's a condition of proceed.`, src: "L2-15" },
    { q: R`What's the difference between your PRE and your IF conditions?`, a: R`PRE only types the inputs. If it's false, the operation can't be called at all. IF conditions check the tournament rules and let the operation run and **report** which rule failed.`, src: "L2-20 L2-23" },
    { q: R`Walk me through setPlayers when the second team is completed.`, a: R`Before the call, exactly one team has members. The four new players join the requested team, every player still without a team joins the one empty team, the phase becomes match setup, and the report is teamsCompleted. All of this happens in parallel using the old values.`, src: "CW-05" },
    { q: R`How does nextGame know who wins?`, a: R`It compares ranks: the constant ranking gives 1 to the strongest player, and the lower rank wins. Explain why the ranking is a bijection: every player has exactly one rank and every rank is used once.`, src: "L4-06 CW-05" },
    { q: R`What does «PLAYERS * {0}» mean?`, a: R`The Cartesian product of the players with the one-element set {0}: every player paired with 0, which is a total function giving everyone a score of 0.`, src: "L1-26" },
    { q: R`How did you test setupMatch?`, a: R`Show your test table: one success case and one case per error report (already scheduled, including the reversed pair, same team, player full, teams full), with the state before and after.`, src: "TT-01" },
    { q: R`Why do 36 matches give each player exactly 6?`, a: R`3 pairs of teams × 12 matches = 36 matches, each with 2 players, so 72 player-slots ÷ 12 players = 6 each.`, src: "CW-04" },
    { q: R`Why does undo have no phase check?`, a: R`The brief only says undo succeeds if at least one match is scheduled. In team selection the schedule is always empty, so undo reports failure there anyway. In game play it removes the newest game still to be played; the invariant still holds, because removing a match never breaks the 6-per-player or 12-per-pair limits.`, src: "CW-05" }
  ]
};
