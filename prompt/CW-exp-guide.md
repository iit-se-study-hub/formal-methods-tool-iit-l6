## Coursework: Chess tournament B specification

### Coursework guide

Due Tue Nov 17 2026 at 13:00.

- **Weighting:** 50% of the module
- **Qualifying mark:** 30%
- **Deliver:** one .mch file on Blackboard
- **Must:** type-check in Atelier B and animate in ProB
- **Viva:** marks depend mainly on explaining your own work

**Marks:**

- Sets and constants: 15
- Variables, invariant, initialisation: 15
- setPlayers: 10
- setupMatch: 10
- undo: 10
- proceed: 10
- nextGame: 10
- restart: 10
- playerScores: 10

#### What to master

- Enumerated sets and constants with PROPERTIES — needed for: Sets & constants **(must)**
- Typing variables in the INVARIANT, separators `& , ; ||`, INITIALISATION — needed for: Variables & invariant **(must)**
- Operations with outputs: `report <-- op(x) = PRE … THEN IF … ELSIF … ELSE … END END` — needed for: All 7 operations **(must)**
- Total and partial functions, bijections (`-->`, `+->`, `>->>`) — needed for: Ability ranking, team membership, scores **(must)**
- dom, ran, inverse `~`, relational image `R[S]`, restriction `<|` — needed for: Team members, checks, playerScores **(must)**
- Override `<+` to update one value (the birthday pattern) — needed for: nextGame scores, setPlayers **(must)**
- Sequences: `[]`, `<-`, `first`, `tail`, `front`, `ran(s)` — needed for: Match order: setupMatch, undo, nextGame **(must)**
- Cartesian product `*` and set comprehension `{x | …}` with `card` — needed for: Counting matches, zero scores **(must)**
- Quantifiers `!(x).(x:S => P)` and DEFINITIONS — needed for: proceed's conditions, helper counts **(must)**
- Test tables and animating in ProB (Eval window) — needed for: Proving every operation works **(must)**
- Equivalence relations and partial orders — needed for: Only to talk about 'stronger than' in the viva
- Truth tables, SAT/DPLL, why formal methods — needed for: Not needed for the coursework (in-class test material)

#### Understand the tournament before writing any B

**Brief says:** 12 players ranked Alice (strongest) to Louis (weakest). Three teams of 4: red, blue, green. Three phases: team selection → match setup → game play, then back to team selection. _(source: CW-04)_

**In plain words:** Do the arithmetic first; it tells you what a finished schedule looks like. Each pair of teams plays **12** matches, and there are 3 pairs of teams, so **36 matches** in total. Each player plays **6**: 12 players × 6 ÷ 2 players per match = 36 ✓. Between two teams of 4 there are 4 × 4 = 16 possible pairings; you pick 12 of them.

**Design choices:**

- Draw the phase cycle (below) and note which operation moves between phases: `setPlayers` (when the second team completes) → match setup, `proceed` → game play, `restart` → team selection.

#### SETS and CONSTANTS (15 marks)

**Brief says:** Represent the players, their relative ability, the team names, the phases, and the messages operations report. _(source: CW-04)_

**In plain words:** Everything with a fixed list of names becomes an **enumerated set**. "Ability" is fixed too, so it is a **constant** described in PROPERTIES.

**Design choices:**

- **Ability, option A (recommended):** a constant ranking function from players to 1..12, where 1 = strongest. It is a **bijection**: every player has exactly one rank and every rank belongs to exactly one player. "p beats q" then means "rank of p < rank of q".
- **Ability, option B:** a constant relation `stronger : PLAYERS <-> PLAYERS` listing every (stronger, weaker) pair. That's 66 pairs to write, so build it from the ranking with a set comprehension if you choose this.
- **REPORT set:** one message per failure reason, plus `success` and `teamsCompleted` (both named in the brief). Separate messages make your test table and your viva much clearer.

**Hints:**

1. Revise enumerated sets (L2 slide 5), constants with PROPERTIES (L2 slide 9) and bijections `>->>` (L4 slide 6).
2. You need four enumerated sets: players, teams, phases, reports. Then one constant for ability, typed in PROPERTIES and given its exact value as a set of maplets.
3. Shapes to use: `SETS PLAYERS = {Alice, Bob, …, Louis}; TEAMS = {red, blue, green}; …` and `PROPERTIES rank : PLAYERS >->> 1..12 & rank = {Alice |-> 1, Bob |-> 2, …}`. Every element name must be unique across **all** your sets.

**Tests:**

- Atelier B type-checks with no errors.
- In ProB's Eval window, `rank(Alice) < rank(Louis)` is TRUE.

#### VARIABLES, INVARIANT, INITIALISATION (15 marks)

**Brief says:** Current phase; members of each team (up to 4 each, initially none); scheduled matches (two players from different teams, up to 6 per player, up to 12 between each pair of teams, initially none, **order matters**); scores for each player and each team (initially 0). _(source: CW-04)_

**In plain words:** Pick a type for each piece of data. The invariant should hold in **every** state, including halfway through team selection, so it holds the **limits** ("at most 4", "at most 6"), not the finishing targets ("exactly 6").

**Design choices:**

- **Team membership, option A (recommended):** a partial function `teamOf : PLAYERS +-> TEAMS`. Because it is a function, no player can be in two teams; you get that rule for free. A team's members are `teamOf~[{t}]`.
- **Team membership, option B:** `members : TEAMS --> POW(PLAYERS)`. More direct, but then you must add an invariant saying different teams share no players.
- **Matches:** the brief says the order matters (undo removes the newest, nextGame plays the oldest), so use a **sequence of pairs**: `matches : seq(PLAYERS * PLAYERS)`. A set of pairs would lose the order.
- **Scores:** total functions `playerScore : PLAYERS --> NAT` and `teamScore : TEAMS --> NAT`. Keeping teamScore as its own variable avoids needing a sum operator, which the lectures don't cover.
- **Name clash warning:** the brief's operations use a parameter called `team`, so don't call a variable `team` as well. `teamOf` avoids that.

**Hints:**

1. Revise L2 slides 12–15 (variables and valid states), partial vs total functions (L4 slide 4), sequences (L7 slide 3) and set comprehension with card (L1 slide 26).
2. Invariant ideas: each team has at most 4 members; every scheduled match is between players of different teams; no player has more than 6 matches; no pair of teams has more than 12. Count with `card` of a set comprehension, and give the counts names in DEFINITIONS so operations can reuse them.
3. Useful pieces: `card(teamOf~[{t}]) <= 4`; "match number i involves p" is `matches(i) : ({p} * PLAYERS) \/ (PLAYERS * {p})` (this avoids `prj1`, which needs type arguments in Atelier B); a constant all-zero function is `PLAYERS * {0}`; the empty sequence is `[]` and the empty function is `{}`.

**Tests:**

- Initialise in ProB: the invariant holds (no red "invariant violated").
- Eval `card(teamOf~[{red}])` gives 0 after initialisation.

#### report <-- setPlayers(team, members) (10 marks)

**Brief says:** Succeeds if: phase is team selection; the team has no players yet; exactly four players are given; none of them is already in a team. If this is the **second** team completed, the remaining 4 players go to the empty team automatically and the phase becomes match setup. Report `teamsCompleted`, `success` or an error. _(source: CW-04, CW-05)_

**In plain words:** The parameter `members` is a **set** of players. Check each condition in order and report the first one that fails. On success, add the four players to the team. If one team was already full before this call, also fill the third team with everyone left over.

**Design choices:**

- Use PRE only to give the parameters their types (`team : TEAMS & members <: PLAYERS`). Check the business rules with IF/ELSIF so ProB still lets you call the operation and you can see the error report.
- "Second team completed" can be tested with the **old** state: exactly one team already has members.
- Filling the last team doesn't need you to name it: the set of still-empty teams has one element, and a product with that set gives the right maplets.

**Hints:**

1. Revise IF/ELSIF (L2 slide 23), override and union on functions (L3 slide 16), inverse image (L3 slide 11) and `||` reading old values (L2 slide 22).
2. Conditions in words: phase is teamSelection · the team is not in the range of teamOf · card of members is 4 · members and dom(teamOf) share nothing. Success: teamOf gains members × {team}. If ran(teamOf) had exactly one team before, it also gains (the leftover players) × (the leftover team set), the phase changes, and you report teamsCompleted.
3. Pieces: `card(members) = 4`, `members /\ dom(teamOf) = {}`, `team /: ran(teamOf)`, `card(ran(teamOf)) = 1`, leftover players `PLAYERS - (dom(teamOf) \/ members)`, leftover team `TEAMS - (ran(teamOf) \/ {team})`, adding pairs with `\/` and `*`.

**Tests:**

- setPlayers(red, {Alice, Dennis, Gabrielle, John}) → success
- setPlayers(red, {Bob, Eloise, Hugo, Kate}) → error: team not empty
- setPlayers(blue, {Bob, Eloise}) → error: not four players
- setPlayers(blue, {Alice, Bob, Eloise, Hugo}) → error: Alice already in a team
- setPlayers(blue, {Bob, Eloise, Hugo, Kate}) → teamsCompleted, green = the other 4, phase = matchSetup
- Any setPlayers now → error: wrong phase

#### report <-- setupMatch(players) (10 marks)

**Brief says:** Add a match between the given pair if: they haven't been scheduled against each other yet; they're in different teams; neither already has 6 matches; fewer than 12 matches are scheduled between their two teams. _(source: CW-05)_

**In plain words:** Treat `players` as a **pair** `p1 |-> p2`. Check the four rules, then add the pair to the **end** of the matches sequence, so the order is kept for undo and nextGame.

**Design choices:**

- "Not yet scheduled against each other" must check **both orders**: `p1 |-> p2` and `p2 |-> p1`.
- Also require the match-setup phase, even though the brief doesn't say so (see "Unclear parts" below), and say so in a comment.
- Reuse the counting definitions from your invariant: games of a player, and games between two teams.

**Hints:**

1. Revise sequences and `<-` (L7 slide 12), ran of a sequence (a sequence is a function: L7 slide 4) and DEFINITIONS (L4 slide 24).
2. The scheduled pairs are `ran(matches)`. "Different teams" compares teamOf of each player. The counts come from your definitions. Success appends the pair.
3. Pieces: `players : PLAYERS * PLAYERS` in PRE; `prj1`/`prj2` need types in Atelier B: `prj1(PLAYERS, PLAYERS)(players)`; `(p2 |-> p1) /: ran(matches)`; `matches := matches <- players`.

**Tests:**

- A valid pair → success
- The same pair again, or reversed → error: already scheduled
- Two players from the same team → error: same team
- A 7th match for one player → error: player full
- A 13th match between two teams → error: teams full (tip: use the schedule below)

#### report <-- undo (10 marks)

**Brief says:** Undo the most recently scheduled match, if any. Succeeds if at least one match is scheduled. _(source: CW-05)_

**In plain words:** The newest match is the **last** element of the sequence. Removing it is one sequence operator.

**Design choices:**

- Decide whether undo needs a phase check. The brief only says it succeeds if at least one match is scheduled, so the closest reading has no phase check: in team selection the schedule is always empty (failure), and in game play undo removes the newest game still to be played.

**Hints:**

1. Revise `front` and `last` (L7 slide 9).
2. If the sequence isn't empty, replace it with itself minus its last element; otherwise report failure.
3. Pieces: `matches /= []`, `front(matches)`.

**Tests:**

- undo with no matches → failure
- schedule A, then B, then undo → only A remains

#### proceed (10 marks)

**Brief says:** Enter game play if every player has 6 scheduled matches and there are 12 between each pair of teams. Report success or failure. _(source: CW-05)_

**In plain words:** These are "for every…" conditions, so they're **universal quantifiers**. This is the only place the "exactly 6" and "exactly 12" targets belong.

**Design choices:**

- The brief's heading shows no output, but its text says the operation "reports success or failure". Giving it `report <--` is the safest reading (see "Unclear parts").

**Hints:**

1. Revise quantifiers (L5 slides 11–12): `!(x).(x:S => P)`.
2. Condition: phase is matchSetup, and for all players p, games(p) = 6, and for all teams t1 ≠ t2, gamesBetween(t1, t2) = 12. Then set the phase to gamePlay.
3. Pieces: `!(pp).(pp : PLAYERS => …)`, `!(t1, t2).(t1 : TEAMS & t2 : TEAMS & t1 /= t2 => …)`.

**Tests:**

- proceed before the schedule is full → failure
- after the full 36-match schedule → success, phase = gamePlay

#### nextGame (10 marks)

**Brief says:** Play the **first** still-scheduled game: the more skilled player wins, update the winner's score, remove the game. Succeeds only in game play with at least one game left. _(source: CW-05)_

**In plain words:** The oldest match is `first(matches)`. Compare the two players' ranks to find the winner, add 1 to the winner's score **and** to the winner's team score, then drop the first element.

**Design choices:**

- The brief doesn't say how many points a win is worth. Use 1 and state it in a comment.
- Two IF branches (first player wins / second player wins) avoid needing local variables.

**Hints:**

1. Revise `first` and `tail` (L7 slides 7–9) and the birthday override (L4 slides 14–15).
2. In each branch: playerScore of the winner goes up by 1, teamScore of the winner's team goes up by 1, and matches becomes its tail. Do all three with `||`.
3. Pieces: `first(matches)`, `rank(prj1(PLAYERS, PLAYERS)(first(matches)))`, `playerScore <+ {w |-> playerScore(w) + 1}`, `tail(matches)`.

**Tests:**

- nextGame in match setup → failure
- After proceed: the first match (e.g. Alice vs Bob) → Alice +1, Alice's team +1, 35 left
- After 36 games, nextGame → failure

#### restart (10 marks)

**Brief says:** Back to team selection, resetting all teams and scores. Only allowed in game play once no matches are left. _(source: CW-06)_

**In plain words:** Put every variable back to its starting value. The matches sequence is already empty because of the condition.

**Design choices:**

- Reuse exactly the expressions from your INITIALISATION; that makes it easy to argue in the viva that restart is correct.

**Hints:**

1. Revise INITIALISATION (L2 slide 12) and `||` (L2 slide 22).
2. Condition: phase is gamePlay and matches is empty. Then phase, teamOf and both score functions go back to their initial values.
3. Pieces: `matches = []`, `teamOf := {}`, `PLAYERS * {0}`, `TEAMS * {0}`.

**Tests:**

- restart with games left → failure
- restart after all 36 games → phase = teamSelection, all scores 0, no teams

#### playerScores(team) (10 marks)

**Brief says:** Report the current scores of all players in the given team. _(source: CW-06)_

**In plain words:** Return the part of the playerScore function that belongs to the team's members, which is a small function from player to score.

**Design choices:**

- The heading has no output variable, so add one (e.g. `scores <--`). This is an enquiry: it must not change the state.

**Hints:**

1. Revise relational image with inverse (L3 slides 11 and 22) and domain restriction (L3 slide 12).
2. First get the set of the team's members, then keep only those players' pairs from playerScore.
3. Pieces: `teamOf~[{team}]` is the member set; `S <| f` keeps the pairs of f whose left side is in S.

**Tests:**

- After 0 games → four players, all 0
- After some games → matches the scores you expect from the ranks

#### Building a valid 36-match schedule

To test proceed you need all 36 matches. Here is a quick valid way to build them. For each pair of teams, list team A's players a1–a4 and team B's b1–b4, then schedule all 16 pairings **except** a1–b1, a2–b2, a3–b3 and a4–b4. That leaves 12 matches per pair of teams, and each player plays 3 opponents from each of the two other teams, which is 6 in total. Write the 36 calls in a comment so you can repeat the run quickly.

#### Unclear points in the brief

- `proceed`, `nextGame` and `restart` are written without `report <--`, but the text says they "report success or failure". **Safest:** give them a report output. _(source: CW-05, CW-06)_
- `playerScores(team)` "reports" scores but has no output variable in its heading. It needs one. _(source: CW-06)_
- `setupMatch` doesn't say which phase it's allowed in. Match setup is the sensible reading (teams must exist for the different-teams check). `undo` only asks for at least one scheduled match, so leave out a phase check. _(source: CW-05)_
- `setupMatch(players)` says "the given pair of players". This could be a pair `p1 |-> p2` or a set of two players. Pick one and be consistent. _(source: CW-05)_
- The points for a win aren't stated, and neither is whether the team score is the sum of its players' wins. Assume 1 point per win and that the team gets the same point. _(source: CW-05)_
- The data section says "up to 12" matches per pair of teams, while proceed needs exactly 12. These agree: the limit goes in the invariant and the exact number goes in proceed. _(source: CW-04, CW-05)_

#### Pitfalls

- Naming a variable the same as a parameter (e.g. both `team`). Atelier B will reject it or behave confusingly.
- Expecting one side of `||` to see the other side's new value. Both sides read the **old** state.
- Putting "exactly 6 matches each" in the invariant: then the initial state (0 matches) is invalid and initialisation fails.
- Calling `teamOf(p)` for a player not in a team. Check membership (or the phase) before applying a partial function.
- Using `prj1(p)` without types: ProB accepts it but Atelier B needs `prj1(PLAYERS, PLAYERS)(p)`.
- Forgetting the reversed pair when checking "already scheduled".
- Reusing an element name in two sets (e.g. `success` in REPORT and somewhere else). Enumerated names must be unique.
- Only testing the happy path. The marks are per operation, so show that **every** error case reports correctly, in a test-table comment at the end of the file.
- Submitting more than one file. The brief asks for a single .mch.

#### Viva questions

- **Q:** Why did you choose a function (or a relation) for team membership?
  - **A:** With `teamOf : PLAYERS +-> TEAMS`, each player maps to **at most one** team, so "no player in two teams" holds by the type itself. It's partial because during team selection some players have no team yet. _(source: L4-04)_
- **Q:** Why is matches a sequence and not a set?
  - **A:** undo removes the **most recent** match and nextGame plays the **first** one, so order matters. A set has no order. The sequence's positions 1..n record the scheduling order. _(source: L7-02, CW-04)_
- **Q:** Which part of your invariant stops a team having 5 players?
  - **A:** Point to your line, e.g. `card(teamOf~[{t}]) <= 4` for every team t, and explain `teamOf~[{t}]` as "all players whose team is t". _(source: L3-11)_
- **Q:** Why isn't "every player has 6 matches" in your invariant?
  - **A:** The invariant must hold in every state, including the start, where there are 0 matches. "Exactly 6" is only required to **enter** game play, so it's a condition of proceed. _(source: L2-15)_
- **Q:** What's the difference between your PRE and your IF conditions?
  - **A:** PRE only types the inputs. If it's false, the operation can't be called at all. IF conditions check the tournament rules and let the operation run and **report** which rule failed. _(source: L2-20, L2-23)_
- **Q:** Walk me through setPlayers when the second team is completed.
  - **A:** Before the call, exactly one team has members. The four new players join the requested team, every player still without a team joins the one empty team, the phase becomes match setup, and the report is teamsCompleted. All of this happens in parallel using the old values. _(source: CW-05)_
- **Q:** How does nextGame know who wins?
  - **A:** It compares ranks: the constant ranking gives 1 to the strongest player, and the lower rank wins. Explain why the ranking is a bijection: every player has exactly one rank and every rank is used once. _(source: L4-06, CW-05)_
- **Q:** What does `PLAYERS * {0}` mean?
  - **A:** The Cartesian product of the players with the one-element set {0}: every player paired with 0, which is a total function giving everyone a score of 0. _(source: L1-26)_
- **Q:** How did you test setupMatch?
  - **A:** Show your test table: one success case and one case per error report (already scheduled, including the reversed pair, same team, player full, teams full), with the state before and after. _(source: TT-01)_
- **Q:** Why do 36 matches give each player exactly 6?
  - **A:** 3 pairs of teams × 12 matches = 36 matches, each with 2 players, so 72 player-slots ÷ 12 players = 6 each. _(source: CW-04)_
- **Q:** Why does undo have no phase check?
  - **A:** The brief only says undo succeeds if at least one match is scheduled. In team selection the schedule is always empty, so undo reports failure there anyway. In game play it removes the newest game still to be played; the invariant still holds, because removing a match never breaks the 6-per-player or 12-per-pair limits. _(source: CW-05)_
