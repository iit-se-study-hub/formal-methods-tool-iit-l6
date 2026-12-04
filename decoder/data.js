/* ChessTournament Decoder: data. SRC is the machine exactly as in coursework/v1/ChessTournament_CW. */
const SRC_V1 = String.raw`/* ChessTournament
 * Author: User2
 * Creation date: 11/10/2026
 */
MACHINE
    ChessTournament
    
SETS
    PLAYERS = {Alice, Bob, Christine, Dennis, Eloise, Frank,
               Gabrielle, Hugo, Ida, John, Kate, Louis};
    TEAMS = {red, blue, green};
    PHASES = { teamSelection, matchSetup, gamePlay };
    REPORTS = { success, teamsCompleted, failure, wrongPhase, teamNotEmpty, notFourPlayers, playerAlreadyInTeam,
                alreadyScheduled, sameTeam, playerHasSixMatches, teamsHaveTwelveMatches }
    
CONSTANTS
    ability
    
PROPERTIES
    ability : PLAYERS >->> 1..12 &
    ability = { Alice |-> 1, Bob |-> 2, Christine |-> 3, Dennis |-> 4,
             Eloise |-> 5, Frank |-> 6, Gabrielle |-> 7, Hugo |-> 8,
             Ida |-> 9, John |-> 10, Kate |-> 11, Louis |-> 12 }
         
VARIABLES
    phase, teamOf, matches, playerScore, teamScore
    
INVARIANT
    phase : PHASES &
    teamOf : PLAYERS +-> TEAMS &
    matches : seq(PLAYERS * PLAYERS) &
    playerScore : PLAYERS --> 0..6 &
    teamScore : TEAMS --> 0..24 &
    !(tt).(tt : TEAMS => card(membersOf(tt)) <= 4) &
    ran(matches) <: {p1, p2 | p1 : dom(teamOf) & p2 : dom(teamOf) & teamOf(p1) /= teamOf(p2)} &
    !(pp).(pp : PLAYERS => gamesOf(pp) <= 6) &
    !(t1, t2) . (t1 : TEAMS & t2 : TEAMS & t1 /= t2 => gamesBetween(t1, t2) <= 12) &
    (phase /= teamSelection => dom(teamOf) = PLAYERS)
    
INITIALISATION
    phase := teamSelection ||
    teamOf := {} ||
    matches := [] ||
    playerScore := PLAYERS * {0} ||
    teamScore := TEAMS * {0}
    
DEFINITIONS
    membersOf(tt) == teamOf~[{tt}];
    gamesOf(pp) == card({pos | pos : dom(matches) & matches(pos) : ({pp} * PLAYERS) \/ (PLAYERS * {pp})});
    gamesBetween(t1,t2) == card({pos | pos : dom(matches) & matches(pos) : (membersOf(t1) * membersOf(t2)) \/ (membersOf(t2) * membersOf(t1))})
    
OPERATIONS
    report <-- setPlayers(tt, members) =
    PRE
        tt : TEAMS & members : POW(PLAYERS)
    THEN
        IF phase /= teamSelection THEN
            report := wrongPhase
        ELSIF membersOf(tt) /= {} THEN
            report := teamNotEmpty
        ELSIF card(members) /= 4 THEN
            report := notFourPlayers
        ELSIF members /\ dom(teamOf) /= {} THEN
            report := playerAlreadyInTeam
        ELSIF teamOf = {} THEN
            teamOf := members * {tt} ||
            report := success
        ELSE
            teamOf := teamOf \/ (members * {tt})
                      \/ ((PLAYERS - (dom(teamOf) \/ members)) *                           
                      (TEAMS - (ran(teamOf) \/ {tt}))) || 
            phase := matchSetup ||
            report := teamsCompleted
        END
    END;

    report <-- setupMatch(p1,p2) =
    PRE
        p1 : PLAYERS & p2 : PLAYERS
    THEN
        IF phase /= matchSetup THEN
            report := wrongPhase
        ELSIF teamOf(p1) = teamOf(p2) THEN
            report := sameTeam
        ELSIF (p1 |-> p2) : ran(matches) or (p2 |-> p1) : ran(matches) THEN
            report := alreadyScheduled
        ELSIF gamesOf(p1) = 6 or gamesOf(p2) = 6 THEN
            report := playerHasSixMatches
        ELSIF gamesBetween(teamOf(p1), teamOf(p2)) = 12 THEN
            report := teamsHaveTwelveMatches
        ELSE
            matches := matches <- (p1 |-> p2) ||
            report := success
        END
    END;
    
    report <-- undo =
    BEGIN
        /* No phase check: the brief only asks for at least one
           scheduled match, so undo works in game play too. */
        IF matches = [] THEN
            report := failure
        ELSE
            matches := front(matches) ||
            report := success
        END
    END;
    
    report <-- proceed =
    BEGIN
        IF phase /= matchSetup THEN
            report := wrongPhase
        ELSIF !(t1, t2).(t1 : TEAMS & t2 : TEAMS & t1 /= t2 => gamesBetween(t1, t2) = 12) & !(pp).(pp : PLAYERS => gamesOf(pp) = 6) THEN
            phase := gamePlay ||
            report := success
        ELSE
            report := failure
        END
    END;
    
    report <-- nextGame =
    BEGIN
        IF phase /= gamePlay or matches = [] THEN
            report := failure
        ELSE
            LET p1, p2 BE
                p1 = prj1(PLAYERS, PLAYERS)(first(matches)) &
                p2 = prj2(PLAYERS, PLAYERS)(first(matches))
            IN
                IF ability(p1) < ability(p2) THEN
                    playerScore(p1) := playerScore(p1) + 1 ||
                    teamScore(teamOf(p1)) := teamScore(teamOf(p1)) + 1
                ELSE
                    playerScore(p2) := playerScore(p2) + 1 ||
                    teamScore(teamOf(p2)) := teamScore(teamOf(p2)) + 1
                END ||
                matches := tail(matches) ||
                report := success
            END
        END
    END;
    
    restart =
        PRE
            phase = gamePlay & matches = []
        THEN
            phase := teamSelection ||
            teamOf := {} ||
            playerScore := PLAYERS * {0} ||
            teamScore := TEAMS * {0}
        END;
        
    scores <-- playerScores(tt) =
    PRE
        tt : TEAMS
    THEN
        scores := membersOf(tt) <| playerScore
    END

/*
 ======================================================================
  TEST TABLE  (animated in ProB 1.16.1, run in this order from INITIALISATION)
  Teams used: red = {Alice, Dennis, Gabrielle, John}
              blue = {Bob, Eloise, Hugo, Kate}
              green = {Christine, Frank, Ida, Louis} (filled automatically)
 ======================================================================
  #   Call                                              Report / output         State after the call
  --  ------------------------------------------------  ----------------------  --------------------------------------------
  Team selection phase
  0   playerScores(red)                                 {}                      unchanged (no members yet)
  1   nextGame                                         failure                 unchanged (not in game play)
  2   undo                                              failure                 unchanged
  3   proceed                                           wrongPhase              unchanged
  4   setPlayers(red, {Bob, Eloise})                    notFourPlayers          unchanged
  5   setPlayers(red, {Alice, Dennis, Gabrielle, John}) success                 red has 4 players
  6   setPlayers(red, {Bob, Eloise, Hugo, Kate})        teamNotEmpty            unchanged
  7   setPlayers(blue, {Alice, Bob, Eloise, Hugo})      playerAlreadyInTeam     unchanged
  8   setPlayers(blue, {Bob, Eloise, Hugo, Kate})       teamsCompleted          blue filled, green gets the other 4,
                                                                                phase = matchSetup
  restart is not enabled here (its PRE needs phase = gamePlay)

  Match setup phase
  9   setPlayers(green, {Christine, Frank, Ida, Louis}) wrongPhase              unchanged
  10  undo                                              failure                 unchanged (no matches to undo)
  11  setupMatch(Alice, Dennis)                         sameTeam                unchanged (both red)
  12  setupMatch(Alice, Eloise)                         success                 matches = [Alice|->Eloise]
  13  setupMatch(Eloise, Alice)                         alreadyScheduled        unchanged (reversed pair)
  14  remaining 11 red-blue matches                     success x 11            red-blue = 12 matches
  15  setupMatch(Alice, Bob)                            teamsHaveTwelveMatches  unchanged
  16  remaining 24 matches (red-green, blue-green)      success x 24            size(matches) = 36,
                                                                                every player has 6 matches
  17  setupMatch(Alice, Bob)                            playerHasSixMatches     unchanged
  18  undo                                              success                 last match (Kate|->Ida) removed, 35 left
  19  proceed                                           failure                 unchanged (35 of 36 matches)
  20  setupMatch(Kate, Ida)                             success                 36 matches again
  21  proceed                                           success                 phase = gamePlay
  22  setupMatch(Alice, Bob)                            wrongPhase              unchanged
  restart is not enabled here (36 matches still scheduled)

  Game play phase
  23  nextGame  (Alice vs Eloise)                       success                 Alice 1, red 1, 35 matches left
  24  nextGame  (Dennis vs Bob, 4th game)               success                 Bob wins (ability 2 < 4), blue +1
  25  nextGame  until no matches are left               success x 36 in total   matches = []
  26  nextGame                                          failure                 unchanged (no games left)
  27  playerScores(red)                                 {Alice|->6, Dennis|->4, Gabrielle|->2, John|->0}
  28  playerScores(blue)                                {Bob|->6, Eloise|->4, Hugo|->2, Kate|->0}
      final teamScore = {red|->12, blue|->12, green|->12}
  29  restart                                           (no report)             phase = teamSelection, teamOf = {},
                                                                                all scores 0
  30  playerScores(red)                                 {}                      unchanged (teams are empty again)
  31  setPlayers(red, {Alice, Dennis, Gabrielle, John}) success                 the tournament loop starts again

  invariant_ok in every state above.
  Every REPORTS value is produced by at least one test.
  Atelier B: type check passes with no errors.
 ======================================================================
*/

END`;

const PLAYERS = ["Alice", "Bob", "Christine", "Dennis", "Eloise", "Frank", "Gabrielle", "Hugo", "Ida", "John", "Kate", "Louis"];
const TEAMS = ["red", "blue", "green"];
const PHASES = ["teamSelection", "matchSetup", "gamePlay"];
const REPORTS = ["success", "teamsCompleted", "failure", "wrongPhase", "teamNotEmpty", "notFourPlayers", "playerAlreadyInTeam", "alreadyScheduled", "sameTeam", "playerHasSixMatches", "teamsHaveTwelveMatches"];
/* The 36 matches in the order of ReachGamePlay.prob2trace */
const TRACE = "Alice-Eloise Alice-Hugo Alice-Kate Dennis-Bob Dennis-Hugo Dennis-Kate Gabrielle-Bob Gabrielle-Eloise Gabrielle-Kate John-Bob John-Eloise John-Hugo Alice-Frank Alice-Ida Alice-Louis Dennis-Christine Dennis-Ida Dennis-Louis Gabrielle-Christine Gabrielle-Frank Gabrielle-Louis John-Christine John-Frank John-Ida Bob-Frank Bob-Ida Bob-Louis Eloise-Christine Eloise-Ida Eloise-Louis Hugo-Christine Hugo-Frank Hugo-Louis Kate-Christine Kate-Frank Kate-Ida".split(" ").map((s) => s.split("-"));
const RED4 = ["Alice", "Dennis", "Gabrielle", "John"], BLUE4 = ["Bob", "Eloise", "Hugo", "Kate"];

/* ---------- Symbol and word meanings (the Code tab popups) ---------- */
const GL = {
  /* clauses */
  MACHINE: ["Clause", "Starts an abstract machine. The name after it must match the file name, so this file has to be called ChessTournament.mch."],
  SETS: ["Clause", "Declares the machine's own sets. All four here are enumerated: the elements are listed in braces, and B treats each one as a distinct constant of that set's type."],
  CONSTANTS: ["Clause", "Declares names whose values never change while the machine runs. Their values are pinned down in PROPERTIES."],
  PROPERTIES: ["Clause", "Facts about the constants. ProB solves them to find the constant values (that is the SETUP_CONSTANTS step you click first)."],
  VARIABLES: ["Clause", "Declares the state: the values that operations are allowed to change."],
  INVARIANT: ["Clause", "Conditions that must be true in every reachable state. ProB checks them after every step; Atelier B turns them into proof obligations. The first lines also give every variable its type."],
  INITIALISATION: ["Clause", "Gives every variable its starting value. The assignments are joined with || so they all happen at once."],
  DEFINITIONS: ["Clause", "Named abbreviations (macros). Wherever a definition's name is used, the tools paste in its body with the arguments substituted. They hold no state of their own."],
  OPERATIONS: ["Clause", "The things you can do to the machine. Each one is written outputs <-- name(inputs) = body, and the operations are separated by ;"],
  /* substitution keywords */
  PRE: ["Keyword", "Precondition. ProB only offers the operation when this is true; outside it, B makes no promise about what happens. Here PRE mostly just gives the inputs their types. In restart it is a real condition, so the operation is greyed out until it holds."],
  THEN: ["Keyword", "Starts the body after a PRE, or the branch after an IF / ELSIF condition."],
  IF: ["Keyword", "Conditional: when the condition is true, run the THEN branch."],
  ELSIF: ["Keyword", "Else-if: only tested when every earlier condition in this IF was false. The order matters: the first true condition wins and the rest are skipped."],
  ELSE: ["Keyword", "Runs when none of the IF / ELSIF conditions were true."],
  END: ["Keyword", "Closes the nearest open block: IF, PRE, BEGIN, LET, or (on the last line) the whole machine."],
  BEGIN: ["Keyword", "Starts a plain block with no precondition. Operations written with BEGIN can be called at any time; the checks are done by IF inside, which is how they can report an error instead of being blocked."],
  LET: ["Keyword", "LET x, y BE x = … & y = … IN body END gives local names to values so the body reads more easily. The names are read-only."],
  BE: ["Keyword", "Separates the LET names from the equations that define them."],
  IN: ["Keyword", "Ends the LET equations. The body that uses the names follows."],
  or: ["Logic", "Logical OR (∨): true when at least one side is true."],
  /* built-in functions */
  card: ["Built-in", "card(S): the number of elements in the finite set S. card({Alice, Bob}) = 2."],
  dom: ["Built-in", "dom(R): the domain, the left-hand side of every pair (the inputs). dom(teamOf) = the players who already have a team. dom(matches) = the positions 1..n of the sequence."],
  ran: ["Built-in", "ran(R): the range, the right-hand side of every pair (the outputs). ran(teamOf) = the teams that have players. For a sequence, ran(matches) = the set of match pairs, without their positions."],
  POW: ["Built-in", "POW(S): power set, the set of all subsets of S. members : POW(PLAYERS) says members is some set of players, of any size."],
  seq: ["Built-in", "seq(S): all finite sequences of elements of S. A sequence is a function from positions 1..n to values, so it keeps order and allows repeats."],
  front: ["Built-in", "front(s): the sequence without its LAST element. front([a, b, c]) = [a, b]."],
  tail: ["Built-in", "tail(s): the sequence without its FIRST element. tail([a, b, c]) = [b, c]."],
  first: ["Built-in", "first(s): the first element of a non-empty sequence. first([a, b, c]) = a."],
  prj1: ["Built-in", "prj1(S, T): the projection that returns the FIRST part of a pair in S * T. prj1(PLAYERS, PLAYERS)(Alice |-> Eloise) = Alice."],
  prj2: ["Built-in", "prj2(S, T): returns the SECOND part of a pair. prj2(PLAYERS, PLAYERS)(Alice |-> Eloise) = Eloise."],
  /* symbols */
  ":": ["Symbol  ∈", "Membership: x : S means x is an element of S. On INVARIANT and PRE lines it also gives x its type."],
  ">->>": ["Symbol  ⤖", "Total bijection: every player maps to exactly one number, no two players share a number, and every number in the target is used."],
  "..": ["Symbol", "Integer range: a..b is the set {a, a+1, …, b}. 1..12 has 12 elements."],
  "|->": ["Symbol  ↦", "Maplet: builds an ordered pair. Alice |-> 1 is the pair (Alice, 1)."],
  "=": ["Symbol", "Equality test: true when both sides are the same value. It never changes anything; changing a variable needs :="],
  "&": ["Symbol  ∧", "Logical AND: both sides must be true."],
  "+->": ["Symbol  ⇸", "Partial function: each element on the left has AT MOST one value. Players with no team yet are simply missing from the domain."],
  "*": ["Symbol  ×", "Cartesian product: every pairing of an element on the left with an element on the right. In this file * is never number multiplication."],
  "-->": ["Symbol  →", "Total function: EVERY element on the left has exactly one value on the right."],
  "!": ["Symbol  ∀", "For all: !(x).(P => Q) means every x that makes P true also makes Q true."],
  ".": ["Symbol", "Separates the quantified variables from the predicate: !(x).(…)."],
  "=>": ["Symbol  ⇒", "Implies: P => Q is only false when P is true and Q is false. If P is false the whole thing is true."],
  "<=": ["Symbol  ≤", "Less than or equal."],
  "<": ["Symbol", "Less than."],
  "~": ["Symbol  ⁻¹", "Inverse: flips every pair. teamOf maps player ↦ team, so teamOf~ maps team ↦ player."],
  "<:": ["Symbol  ⊆", "Subset or equal: every element of the left set is also in the right set."],
  "/=": ["Symbol  ≠", "Not equal."],
  "\\/": ["Symbol  ∪", "Union: everything that is in either set."],
  "/\\": ["Symbol  ∩", "Intersection: only what is in both sets."],
  ":=": ["Symbol", "Becomes: assigns a new value. This is the only way an operation changes a variable or sets an output."],
  "||": ["Symbol", "Parallel composition: the assignments on both sides happen at the same instant and all read the OLD values. A variable may not be assigned twice in one ||."],
  "==": ["Symbol", "Definition: the name on the left is an abbreviation for the expression on the right."],
  "<--": ["Symbol", "Output arrow: the names on the left are the operation's results."],
  "<-": ["Symbol  ←", "Append: s <- x adds x as the new LAST element of sequence s. [a, b] <- c = [a, b, c]."],
  "<|": ["Symbol  ◁", "Domain restriction: S <| f keeps only the pairs of f whose input is in S."],
  "+": ["Symbol", "Integer addition."],
  "-": ["Symbol  ∖", "Set difference: the elements of the left set that are not in the right set. Not number subtraction here."],
  "|": ["Symbol", "Such that: {x | P} is the set of every x that makes P true."],
  "{}": ["Symbol  ∅", "The empty set."],
  "[]": ["Symbol", "The empty sequence."],
  "{": ["Bracket", "Opens a set: either listed elements {a, b} or a comprehension {x | P}."],
  "}": ["Bracket", "Closes a set."],
  "(": ["Bracket", "Opens a group, a parameter list, or a function application f(x)."],
  ")": ["Bracket", "Closes the group, parameter list or application."],
  "[": ["Bracket", "Relational image R[S]: every value that R gives for an element of S."],
  "]": ["Bracket", "Closes the relational image."],
  ",": ["Separator", "Separates items: set elements, parameters, or quantified variables."],
  ";": ["Separator", "Separates declarations: one set from the next, one definition from the next, one operation from the next. It is NOT sequencing inside an operation; there B uses ||."],
  /* names: machine, sets, constants, variables, definitions, operations */
  ChessTournament: ["Machine name", "The machine's name. It must match the file name ChessTournament.mch, or both tools refuse to load it."],
  PLAYERS: ["Set", "The 12 players. Listed strongest first, but the listing order means nothing to B; the ranking lives in the constant ability."],
  TEAMS: ["Set", "The three team names: red, blue, green."],
  PHASES: ["Set", "The three phases of the tournament: teamSelection → matchSetup → gamePlay."],
  REPORTS: ["Set", "Every message an operation can send back. Each value is produced by at least one branch, and each is tested in the test table."],
  ability: ["Constant", "Each player's rank: Alice 1 (strongest) … Louis 12 (weakest). A smaller number means a stronger player, so the smaller number wins in nextGame."],
  phase: ["Variable", "The current phase: teamSelection, matchSetup or gamePlay."],
  teamOf: ["Variable", "Which team each player is in, as a partial function PLAYERS +-> TEAMS. Starts as {} (nobody placed)."],
  matches: ["Variable", "The scheduled matches as a sequence of pairs, in the order they were scheduled. Position matters: undo removes the last one and nextGame plays the first one."],
  playerScore: ["Variable", "Each player's number of wins so far, 0..6."],
  teamScore: ["Variable", "Each team's number of wins so far, 0..24."],
  membersOf: ["Definition", "membersOf(tt) = the set of players in team tt, worked out as teamOf~[{tt}]."],
  gamesOf: ["Definition", "gamesOf(pp) = how many scheduled matches involve player pp, on either side of the pair."],
  gamesBetween: ["Definition", "gamesBetween(t1, t2) = how many scheduled matches are between a t1 player and a t2 player, in either order."],
  setPlayers: ["Operation", "Fills one team with exactly four players. The second successful call also fills the third team and moves to matchSetup."],
  setupMatch: ["Operation", "Schedules one match between two players from different teams, appended to the end of matches."],
  undo: ["Operation", "Removes the most recently scheduled match."],
  proceed: ["Operation", "Moves from matchSetup to gamePlay once all 36 matches are scheduled (12 per pair of teams, 6 per player)."],
  nextGame: ["Operation", "Plays the first scheduled match: the stronger player (smaller ability) wins a point for themself and their team, and the match is removed."],
  restart: ["Operation", "Goes back to teamSelection with empty teams and zero scores. Only enabled when every game has been played."],
  playerScores: ["Operation", "Returns the scores of the players in one team, as a function player ↦ score."],
  report: ["Output", "The operation's output: one value from REPORTS."],
  scores: ["Output", "playerScores' output: the part of playerScore that belongs to team tt's members."],
  members: ["Input", "setPlayers' input: the set of players to put into team tt."],
  pos: ["Bound variable", "A position in the sequence (1, 2, 3, …). It ranges over dom(matches)."],
  /* elements */
  red: ["Element of TEAMS", "One of the three teams."], blue: ["Element of TEAMS", "One of the three teams."], green: ["Element of TEAMS", "One of the three teams."],
  teamSelection: ["Element of PHASES", "Phase 1: players are put into teams with setPlayers."],
  matchSetup: ["Element of PHASES", "Phase 2: matches are scheduled with setupMatch and undo, then proceed."],
  gamePlay: ["Element of PHASES", "Phase 3: matches are played with nextGame; restart when none are left."],
  success: ["Report", "The operation did what was asked. Used by setPlayers (first team), setupMatch, undo, proceed and nextGame."],
  teamsCompleted: ["Report", "setPlayers filled the second team, so the third was filled automatically and the phase is now matchSetup."],
  failure: ["Report", "Generic failure: undo with nothing to undo, proceed before all 36 matches exist, or nextGame outside gamePlay / with no games left."],
  wrongPhase: ["Report", "The operation isn't allowed in the current phase."],
  teamNotEmpty: ["Report", "setPlayers: the chosen team already has players."],
  notFourPlayers: ["Report", "setPlayers: members doesn't contain exactly 4 players."],
  playerAlreadyInTeam: ["Report", "setPlayers: at least one of the members is already in another team."],
  alreadyScheduled: ["Report", "setupMatch: these two already have a match, in either order."],
  sameTeam: ["Report", "setupMatch: both players are in the same team (this also catches a player against themself)."],
  playerHasSixMatches: ["Report", "setupMatch: one of the two players already has 6 matches."],
  teamsHaveTwelveMatches: ["Report", "setupMatch: the two teams already have 12 matches between them."]
};
PLAYERS.forEach((p, i) => GL[p] = ["Element of PLAYERS", `${p}: ability ${i + 1} of 12${i === 0 ? ", the strongest player" : i === 11 ? ", the weakest player" : ""}.`]);

/* Names whose meaning depends on where they appear: [fromLine, toLine, kind, text] */
const SCOPED = {
  tt: [[34, 34, "Bound variable", "tt ranges over every team inside the ∀ quantifier. It only exists inside the brackets."],
       [48, 48, "Definition parameter", "The argument of membersOf. Whatever you pass in replaces tt in the body."],
       [53, 75, "Input", "setPlayers' first input: the team to fill."],
       [153, 158, "Input", "playerScores' input: the team whose scores you want."]],
  pp: [[36, 36, "Bound variable", "pp ranges over every player inside the ∀ quantifier."],
       [49, 49, "Definition parameter", "The argument of gamesOf: the player whose matches are counted."],
       [113, 113, "Bound variable", "pp ranges over every player in the second ∀ of proceed's condition."]],
  t1: [[37, 37, "Bound variable", "One of the two teams the ∀ ranges over."], [50, 50, "Definition parameter", "First team argument of gamesBetween."], [113, 113, "Bound variable", "One of the two teams the ∀ ranges over."]],
  t2: [[37, 37, "Bound variable", "The other team the ∀ ranges over."], [50, 50, "Definition parameter", "Second team argument of gamesBetween."], [113, 113, "Bound variable", "The other team the ∀ ranges over."]],
  p1: [[35, 35, "Bound variable", "First part of each pair in the set comprehension {p1, p2 | …}."],
       [77, 95, "Input", "setupMatch's first input: the first player of the match."],
       [126, 136, "LET name", "Local name for the first player of the first scheduled match."]],
  p2: [[35, 35, "Bound variable", "Second part of each pair in the set comprehension {p1, p2 | …}."],
       [77, 95, "Input", "setupMatch's second input: the second player of the match."],
       [126, 136, "LET name", "Local name for the second player of the first scheduled match."]]
};
/* Single-token overrides: "line|token" */
const GLX = {
  "48|[": ["Bracket", "Relational image: teamOf~[{tt}] = every player that teamOf~ links to tt."],
  "48|]": ["Bracket", "Closes the relational image."],
  "127|=": ["Symbol", "Inside LET … BE, = defines the local name. It reads ‘let p1 be …’."],
  "128|=": ["Symbol", "Inside LET … BE, = defines the local name."],
  "21|=": ["Symbol", "Equality used as a definition of the constant's value: ability is exactly this set of pairs."],
  "70|*": ["Symbol  ×", "Cartesian product: pairs every leftover player with the leftover team."]
};
["53", "77", "97", "109", "121", "143", "153"].forEach((n) => GLX[n + "|="] = ["Symbol", "Ends the operation's heading: the operation's body follows."]);

/* ---------- Plain-English note for every line ---------- */
const LN = {
  1: "A comment opens with /* and closes with */. The tools ignore it. This one names the machine.", 2: "Comment: who wrote the file.", 3: "Comment: when it was created.", 4: "The comment closes here.",
  5: "MACHINE starts the abstract machine.", 6: "The machine's name, which must match the file name.",
  8: "SETS: the four enumerated sets this machine defines.",
  9: "PLAYERS is the set of the 12 players, listed strongest first.", 10: "…the rest of PLAYERS. The ; ends this set and starts the next one.",
  11: "TEAMS is the set of three team names.", 12: "PHASES is the set of the three tournament phases.",
  13: "REPORTS lists every message an operation can return…", 14: "…the last four setupMatch errors. No ; after the last set.",
  16: "CONSTANTS: values that never change.", 17: "ability is the only constant: the players' ranking.",
  19: "PROPERTIES: the facts that fix the constant's value.",
  20: "ability is a bijection from the 12 players onto 1..12: every player gets a different rank and every rank is used.",
  21: "The actual ranks: Alice 1, Bob 2, Christine 3, Dennis 4…", 22: "…Eloise 5, Frank 6, Gabrielle 7, Hugo 8…", 23: "…Ida 9, John 10, Kate 11, Louis 12. A smaller number means a stronger player.",
  25: "VARIABLES: the state that operations can change.", 26: "Five variables: the phase, team membership, the match schedule, and the two kinds of score.",
  28: "INVARIANT: what must be true in every state. The first five lines give types; the rest are the brief's rules.",
  29: "phase is always one of the three phases.",
  30: "teamOf is a partial function from players to teams: a player is in at most one team, and may be in none yet.",
  31: "matches is a sequence of player pairs. A sequence (not a set) keeps the scheduling order that undo and nextGame need.",
  32: "Every player always has a score from 0 to 6 (a player plays at most 6 games).",
  33: "Every team always has a score from 0 to 24 (4 players × 6 games).",
  34: "Every team has at most 4 members.",
  35: "Every scheduled pair is two players who both have a team, and different teams.",
  36: "No player is in more than 6 scheduled matches.",
  37: "Between any two different teams there are at most 12 scheduled matches.",
  38: "Once we have left teamSelection, every player is in a team.",
  40: "INITIALISATION: the starting state. Every line runs at the same time (||).",
  41: "We start in teamSelection.", 42: "Nobody is in a team: teamOf is the empty function.", 43: "No matches are scheduled: the empty sequence.",
  44: "Every player's score is 0. PLAYERS * {0} = {Alice↦0, Bob↦0, …, Louis↦0}.", 45: "Every team's score is 0: {red↦0, blue↦0, green↦0}.",
  47: "DEFINITIONS: three named shortcuts used by the invariant and the operations.",
  48: "membersOf(tt) is the set of players whose team is tt: flip teamOf and take the image of {tt}.",
  49: "gamesOf(pp) counts the positions in matches whose pair has pp on the left or on the right.",
  50: "gamesBetween(t1, t2) counts the positions whose pair is a t1 member against a t2 member, in either order.",
  52: "OPERATIONS: the seven operations follow, separated by ;",
  53: "setPlayers takes a team tt and a set of players, and returns a report.",
  54: "PRE: the precondition, here just the input types.", 55: "tt is a team and members is a set of players (any size; the size is checked below).", 56: "THEN: the body.",
  57: "Check 1: are we in teamSelection?", 58: "If not, report wrongPhase and change nothing.",
  59: "Check 2: does team tt already have players?", 60: "If so, report teamNotEmpty.",
  61: "Check 3: is the set exactly 4 players?", 62: "If not, report notFourPlayers.",
  63: "Check 4: do members and the players already placed overlap?", 64: "If so, report playerAlreadyInTeam.",
  65: "All checks passed. If nobody has a team yet, this is the FIRST team being filled.", 66: "Put the four players into tt…", 67: "…and report success.",
  68: "Otherwise one team is already full, so this call fills the SECOND team.",
  69: "The new teamOf is the old one plus the four new members in tt…",
  70: "…plus every player still unplaced (not already placed, not in members)…",
  71: "…paired with the one team still empty (not used yet, not tt). That fills the third team automatically.",
  72: "At the same time the phase becomes matchSetup…", 73: "…and the report is teamsCompleted.", 74: "End of the IF.", 75: "End of setPlayers. The ; separates it from the next operation.",
  77: "setupMatch takes two players and returns a report.", 78: "PRE: input types.", 79: "p1 and p2 are both players.", 80: "THEN: the body.",
  81: "Check 1: are we in matchSetup?", 82: "If not, report wrongPhase.",
  83: "Check 2: same team? (Safe to look up teamOf(p1) because in matchSetup everyone has a team, by invariant line 38.)", 84: "If so, report sameTeam. This also stops a player being matched with themself.",
  85: "Check 3: is this pair already scheduled, in either order?", 86: "If so, report alreadyScheduled.",
  87: "Check 4: does either player already have 6 matches?", 88: "If so, report playerHasSixMatches.",
  89: "Check 5: do the two teams already have 12 matches between them?", 90: "If so, report teamsHaveTwelveMatches.",
  91: "All checks passed:", 92: "add the pair p1 ↦ p2 at the END of matches…", 93: "…and report success.", 94: "End of the IF.", 95: "End of setupMatch.",
  97: "undo has no inputs and returns a report.", 98: "BEGIN: no precondition; the checks are IFs.",
  99: "Comment: undo has no phase check, because the brief only asks for at least one scheduled match…", 100: "…so it also works during game play.", 101: "Nothing scheduled?", 102: "Then there is nothing to undo: failure.",
  103: "Otherwise:", 104: "drop the LAST match (the most recently scheduled one)…", 105: "…and report success.", 106: "End of the IF.", 107: "End of undo.",
  109: "proceed has no inputs and returns a report.", 110: "BEGIN: no precondition.", 111: "Only allowed in matchSetup…", 112: "…otherwise wrongPhase.",
  113: "Every pair of different teams has exactly 12 matches AND every player has exactly 6 matches…",
  114: "…then move to gamePlay…", 115: "…and report success.", 116: "Otherwise:", 117: "report failure; nothing changes.", 118: "End of the IF.", 119: "End of proceed.",
  121: "nextGame has no inputs and returns a report.", 122: "BEGIN: no precondition.",
  123: "If we're not playing yet, or no games are left…", 124: "…report failure.", 125: "Otherwise:",
  126: "Give names to the two players of the first scheduled match:", 127: "p1 is the left player of the first match…", 128: "…and p2 is the right player.", 129: "IN: the body that uses p1 and p2.",
  130: "If p1 has the smaller ability number (p1 is stronger)…", 131: "…p1 gets one more point…", 132: "…and so does p1's team.",
  133: "Otherwise p2 is stronger (two players never share a rank):", 134: "p2 gets one more point…", 135: "…and so does p2's team.",
  136: "End of the inner IF, which runs in parallel (||) with the next two lines.", 137: "Remove the first match from the schedule…", 138: "…and report success.",
  139: "End of LET.", 140: "End of the outer IF.", 141: "End of nextGame.",
  143: "restart has no inputs and no output.", 144: "PRE: a real condition this time, so ProB only enables restart when it holds.", 145: "Only in gamePlay, and only once every game has been played.", 146: "THEN:",
  147: "back to teamSelection…", 148: "…teams emptied…", 149: "…player scores back to 0…", 150: "…and team scores back to 0. (matches is already [], so it doesn't need resetting.)", 151: "End of restart.",
  153: "playerScores takes a team and returns scores.", 154: "PRE: input type.", 155: "tt is a team.", 156: "THEN:",
  157: "scores becomes playerScore with only the pairs for tt's members kept, e.g. {Alice↦6, Dennis↦4, Gabrielle↦2, John↦0}.", 158: "End of playerScores. No ; after the last operation.",
  219: "END closes the machine."
};
for (let i = 160; i <= 217; i++) LN[i] = LN[i] || "Part of the test-table comment. The tools ignore it, but it documents every call you ran in ProB, in order, with the expected report.";
LN[162] = "The heading: the tests were run in ProB 1.16.1 in this order, starting from INITIALISATION.";
LN[213] = "Claim: the invariant held in every state. ProB's invariant_ok shows this in the State Properties panel.";
LN[215] = "Claim: the machine type-checks in Atelier B.";

/* ---------- Line decoder (fm-rehearsal style) ---------- */
const DEC = [
  { line: 20, sec: "PROPERTIES", viz: "ability",
    toks: [["ability", "the constant being described"], " ", [":", "is an element of"], " ", ["PLAYERS", "the 12 players (left side)"], " ", [">->>", "total bijection: one rank each, no sharing, every rank used"], " ", ["1..12", "the numbers 1, 2, …, 12 (right side)"], " ", ["&", "and the next property must also hold"]],
    say: "ability pairs each of the 12 players with a different number from 1 to 12, using every number once.",
    ex: ["ability(Alice) = 1 and ability(Louis) = 12.", "No two players can share a rank (that's the injective part).", "Every rank 1..12 belongs to someone (the surjective part).", "Because it is a bijection, ability~ is a function too: ability~(3) = Christine."] },
  { line: 30, sec: "INVARIANT", viz: "teamOf",
    toks: [["teamOf", "which team each player is in"], " ", [":", "has the type"], " ", ["PLAYERS", "inputs: players"], " ", ["+->", "partial function: at most one team each, some may have none"], " ", ["TEAMS", "outputs: teams"], " ", ["&", "and"]],
    say: "teamOf links each player to at most one team, and players without a team are simply missing from it.",
    ex: ["After setPlayers(red, {Alice, Dennis, Gabrielle, John}): teamOf = {Alice↦red, Dennis↦red, Gabrielle↦red, John↦red}.", "dom(teamOf) = {Alice, Dennis, Gabrielle, John}. Bob isn't in it yet.", "A total function --> would force every player to have a team from the start, which is wrong for teamSelection."] },
  { line: 31, sec: "INVARIANT", viz: "sequence",
    toks: [["matches", "the schedule"], " ", [":", "has the type"], " ", ["seq(", "a sequence of …"], ["PLAYERS * PLAYERS", "… pairs of players (Cartesian product)"], [")", "end of seq"], " ", ["&", "and"]],
    say: "matches is an ordered list of player pairs, oldest first.",
    ex: ["After two setupMatch calls: matches = [Alice↦Eloise, Alice↦Hugo].", "As a function that is {1↦(Alice↦Eloise), 2↦(Alice↦Hugo)}.", "Order is needed: undo removes position 2 (the newest), nextGame plays position 1 (the oldest)."] },
  { line: 32, sec: "INVARIANT", viz: "functions",
    toks: [["playerScore", "each player's wins"], " ", [":", "has the type"], " ", ["PLAYERS", "every player…"], " ", ["-->", "total function: every player has a value"], " ", ["0..6", "…a whole number from 0 to 6"], " ", ["&", "and"]],
    say: "Every player always has a score between 0 and 6.",
    ex: ["Each player plays exactly 6 games, so 6 wins is the most possible.", "Total (-->) because a score exists for everybody from INITIALISATION on."] },
  { line: 34, sec: "INVARIANT", viz: "members",
    toks: [["!(tt).", "for every tt …"], ["(", ""], ["tt : TEAMS", "… that is a team"], " ", ["=>", "it follows that"], " ", ["card(membersOf(tt))", "the number of players in team tt"], " ", ["<= 4", "is at most 4"], [")", ""], " ", ["&", "and"]],
    say: "No team ever has more than 4 players.",
    ex: ["Check red: membersOf(red) = {Alice, Dennis, Gabrielle, John}, card = 4, 4 <= 4 ✓", "The same check runs for blue and green."] },
  { line: 35, sec: "INVARIANT", viz: "matrix",
    toks: [["ran(matches)", "the set of all scheduled pairs"], " ", ["<:", "is a subset of"], " ", ["{p1, p2 |", "the set of pairs p1 ↦ p2 such that …"], " ", ["p1 : dom(teamOf) & p2 : dom(teamOf)", "both players have a team"], " ", ["&", "and"], " ", ["teamOf(p1) /= teamOf(p2)", "their teams are different"], ["}", "end of set"]],
    say: "Every scheduled match is between two players who are in different teams.",
    ex: ["Alice↦Eloise: red vs blue, different ✓", "Alice↦Dennis would be red vs red, so it could never be in ran(matches). setupMatch stops it with sameTeam."] },
  { line: 36, sec: "INVARIANT", viz: "matrix",
    toks: [["!(pp).(pp : PLAYERS =>", "for every player pp"], " ", ["gamesOf(pp)", "the number of scheduled matches involving pp"], " ", ["<= 6", "is at most 6"], [")", ""], " ", ["&", "and"]],
    say: "No player has more than 6 scheduled matches." },
  { line: 37, sec: "INVARIANT", viz: "matrix",
    toks: [["!(t1, t2) .", "for every two teams t1, t2"], " ", ["(t1 : TEAMS & t2 : TEAMS & t1 /= t2", "that are different teams"], " ", ["=>", "it follows that"], " ", ["gamesBetween(t1, t2) <= 12", "they have at most 12 matches between them"], [")", ""], " ", ["&", "and"]],
    say: "Any two different teams have at most 12 matches between them.",
    ex: ["4 red players × 4 blue players = 16 possible red-blue pairs, but only 12 may be scheduled.", "With 3 pairs of teams that gives 36 matches, 6 per player."] },
  { line: 38, sec: "INVARIANT", viz: "phases",
    toks: [["(phase /= teamSelection", "if we are past team selection"], " ", ["=>", "then"], " ", ["dom(teamOf) = PLAYERS)", "every player has a team"]],
    say: "In matchSetup and gamePlay every player is in a team.",
    ex: ["In teamSelection the left side is false, so the line is true whatever teamOf is.", "This is what makes teamOf(p1) safe to use in setupMatch and nextGame."] },
  { line: 44, sec: "INITIALISATION", viz: "functions",
    toks: [["playerScore", "every player's score"], " ", [":=", "becomes"], " ", ["PLAYERS", "all 12 players"], " ", ["*", "Cartesian product: pair each with…"], " ", ["{0}", "the set containing just 0"], " ", ["||", "at the same time as the next line"]],
    say: "Every player's score starts at 0.",
    ex: ["PLAYERS * {0} = {Alice↦0, Bob↦0, Christine↦0, …, Louis↦0}: 12 pairs.", "That set of pairs IS a total function PLAYERS --> 0..6, so the invariant holds."] },
  { line: 48, sec: "DEFINITIONS", viz: "members",
    toks: [["membersOf(tt)", "the definition's name and parameter"], " ", ["==", "is short for"], " ", ["teamOf~", "teamOf flipped: team ↦ player"], ["[{tt}]", "relational image: everything {tt} maps to"], [";", "end of this definition"]],
    say: "membersOf(tt) is the set of players whose team is tt.",
    ex: ["teamOf = {Alice↦red, Bob↦blue, Dennis↦red}", "teamOf~ = {red↦Alice, blue↦Bob, red↦Dennis}", "teamOf~[{red}] = {Alice, Dennis}"] },
  { line: 49, sec: "DEFINITIONS", viz: "sequence",
    toks: [["gamesOf(pp) ==", "gamesOf(pp) is short for"], " ", ["card(", "the number of"], ["{pos | pos : dom(matches)", "positions in the schedule"], " ", ["& matches(pos) :", "whose match is in"], " ", ["({pp} * PLAYERS)", "pp against anyone (pp on the left)"], " ", ["\\/", "or"], " ", ["(PLAYERS * {pp})", "anyone against pp (pp on the right)"], ["})", ""]],
    say: "gamesOf(pp) counts the scheduled matches where pp plays on either side.",
    ex: ["matches = [Alice↦Eloise, Dennis↦Bob, Bob↦Frank]", "gamesOf(Bob): position 2 has Bob on the right, position 3 has Bob on the left.", "{pos | …} = {2, 3}, card = 2."] },
  { line: 50, sec: "DEFINITIONS", viz: "matrix",
    toks: [["gamesBetween(t1,t2) ==", "gamesBetween is short for"], " ", ["card({pos | pos : dom(matches) &", "the number of positions whose match is in"], " ", ["(membersOf(t1) * membersOf(t2))", "a t1 player vs a t2 player"], " ", ["\\/", "or"], " ", ["(membersOf(t2) * membersOf(t1))", "a t2 player vs a t1 player"], ["})", ""]],
    say: "gamesBetween(t1, t2) counts matches between the two teams, whichever team is written first.",
    ex: ["Alice↦Eloise is red-blue. Dennis↦Bob is red-blue too. Bob↦Frank is blue-green.", "gamesBetween(red, blue) = 2, gamesBetween(blue, red) = 2 as well."] },
  { line: 53, sec: "setPlayers", viz: "guardsSet",
    toks: [["report", "the output"], " ", ["<--", "is returned by"], " ", ["setPlayers", "the operation's name"], ["(tt, members)", "its two inputs"], " ", ["=", "is defined as:"]],
    say: "setPlayers takes a team and a set of players and gives back a report." },
  { line: 55, sec: "setPlayers",
    toks: [["tt : TEAMS", "tt is a team"], " ", ["&", "and"], " ", ["members : POW(PLAYERS)", "members is a subset of the players"]],
    say: "The inputs' types: a team, and some set of players.",
    ex: ["POW(PLAYERS) contains {}, {Alice}, {Alice, Bob}, … all 4096 subsets.", "So members can be any size. The ‘exactly 4’ rule is checked with IF so it can report notFourPlayers instead of being blocked."] },
  { line: 59, sec: "setPlayers", viz: "guardsSet",
    toks: [["ELSIF", "otherwise, if"], " ", ["membersOf(tt)", "the players already in team tt"], " ", ["/=", "is not"], " ", ["{}", "the empty set"], " ", ["THEN", "then"]],
    say: "Otherwise, if team tt already has someone in it, then…" },
  { line: 63, sec: "setPlayers", viz: "guardsSet",
    toks: [["ELSIF", "otherwise, if"], " ", ["members", "the requested players"], " ", ["/\\", "intersected with"], " ", ["dom(teamOf)", "the players who already have a team"], " ", ["/= {}", "is not empty"], " ", ["THEN", "then"]],
    say: "Otherwise, if any requested player is already in a team, then…",
    ex: ["red = {Alice, Dennis, Gabrielle, John} is set.", "setPlayers(blue, {Alice, Bob, Eloise, Hugo}): {Alice, Bob, Eloise, Hugo} ∩ {Alice, Dennis, Gabrielle, John} = {Alice} ≠ {}", "→ playerAlreadyInTeam (test 7)."] },
  { line: 66, sec: "setPlayers", viz: "functions",
    toks: [["teamOf", "team membership"], " ", [":=", "becomes"], " ", ["members * {tt}", "each new member paired with tt"], " ", ["||", "at the same time as"]],
    say: "The first team: teamOf becomes exactly the four new members, each mapped to tt.",
    ex: ["{Alice, Dennis, Gabrielle, John} * {red} = {Alice↦red, Dennis↦red, Gabrielle↦red, John↦red}"] },
  { line: 69, sec: "setPlayers", viz: "third", label: "lines 69–71",
    toks: [["teamOf :=", "teamOf becomes"], " ", ["teamOf", "the team already filled"], " ", ["\\/ (members * {tt})", "plus the new members in tt"], " ", ["\\/ ((PLAYERS - (dom(teamOf) \\/ members))", "plus the players nobody has placed yet"], " ", ["*", "each paired with"], " ", ["(TEAMS - (ran(teamOf) \\/ {tt})))", "the one team nobody has used yet"]],
    say: "The second team is filled, and the four leftover players go into the leftover team, all in one assignment.",
    ex: ["Before: teamOf = red's 4. Call setPlayers(blue, {Bob, Eloise, Hugo, Kate}).", "dom(teamOf) ∪ members = 8 players, so PLAYERS - that = {Christine, Frank, Ida, Louis}", "ran(teamOf) ∪ {tt} = {red, blue}, so TEAMS - that = {green}", "{Christine, Frank, Ida, Louis} * {green} puts all four in green."] },
  { line: 83, sec: "setupMatch", viz: "guardsMatch",
    toks: [["ELSIF", "otherwise, if"], " ", ["teamOf(p1)", "p1's team"], " ", ["=", "is the same as"], " ", ["teamOf(p2)", "p2's team"], " ", ["THEN", "then"]],
    say: "Otherwise, if both players are on the same team, then…",
    ex: ["setupMatch(Alice, Dennis): teamOf(Alice) = red = teamOf(Dennis) → sameTeam (test 11).", "setupMatch(Alice, Alice) is caught here too."] },
  { line: 85, sec: "setupMatch", viz: "guardsMatch",
    toks: [["ELSIF", "otherwise, if"], " ", ["(p1 |-> p2) : ran(matches)", "the pair p1↦p2 is already scheduled"], " ", ["or", "or"], " ", ["(p2 |-> p1) : ran(matches)", "the reversed pair is"], " ", ["THEN", "then"]],
    say: "Otherwise, if these two already play each other (either way round), then…",
    ex: ["After setupMatch(Alice, Eloise), matches contains Alice↦Eloise.", "setupMatch(Eloise, Alice) checks Eloise↦Alice (not there) or Alice↦Eloise (there) → alreadyScheduled (test 13)."] },
  { line: 87, sec: "setupMatch", viz: "guardsMatch",
    toks: [["ELSIF", "otherwise, if"], " ", ["gamesOf(p1) = 6", "p1 already has 6 matches"], " ", ["or", "or"], " ", ["gamesOf(p2) = 6", "p2 does"], " ", ["THEN", "then"]],
    say: "Otherwise, if either player is already full, then…" },
  { line: 92, sec: "setupMatch", viz: "sequence",
    toks: [["matches", "the schedule"], " ", [":=", "becomes"], " ", ["matches", "the old schedule"], " ", ["<-", "with this added at the end:"], " ", ["(p1 |-> p2)", "the pair p1↦p2"], " ", ["||", "at the same time as"]],
    say: "The new match goes on the end of the schedule.",
    ex: ["[Alice↦Eloise] <- (Alice↦Hugo) = [Alice↦Eloise, Alice↦Hugo]"] },
  { line: 104, sec: "undo", viz: "sequence",
    toks: [["matches", "the schedule"], " ", [":=", "becomes"], " ", ["front(matches)", "the schedule without its last element"], " ", ["||", "at the same time as"]],
    say: "The newest match is removed.",
    ex: ["front([Alice↦Eloise, Alice↦Hugo]) = [Alice↦Eloise]", "Not tail: tail would remove the OLDEST match."] },
  { line: 113, sec: "proceed", viz: "matrix",
    toks: [["ELSIF", "otherwise, if"], " ", ["!(t1, t2).(t1 : TEAMS & t2 : TEAMS & t1 /= t2 =>", "for every two different teams"], " ", ["gamesBetween(t1, t2) = 12)", "there are exactly 12 matches between them"], " ", ["&", "and"], " ", ["!(pp).(pp : PLAYERS => gamesOf(pp) = 6)", "every player has exactly 6 matches"], " ", ["THEN", "then"]],
    say: "If the schedule is complete (12 per pair of teams, 6 per player), then…",
    ex: ["Test 19: after undo there are 35 matches; Kate and Ida have 5 → failure.", "Test 21: with all 36 → success, phase = gamePlay."] },
  { line: 127, sec: "nextGame", viz: "nextgame",
    toks: [["p1", "the local name"], " ", ["=", "is"], " ", ["prj1(PLAYERS, PLAYERS)", "the ‘take the first part’ function"], ["(first(matches))", "applied to the first scheduled pair"], " ", ["&", "and"]],
    say: "p1 is the left-hand player of the first scheduled match.",
    ex: ["first(matches) = Alice↦Eloise", "prj1(PLAYERS, PLAYERS)(Alice↦Eloise) = Alice, so p1 = Alice and (next line) p2 = Eloise."] },
  { line: 130, sec: "nextGame", viz: "nextgame",
    toks: [["IF", "if"], " ", ["ability(p1)", "p1's rank number"], " ", ["<", "is smaller than"], " ", ["ability(p2)", "p2's rank number"], " ", ["THEN", "then (p1 wins)"]],
    say: "If p1 is the stronger player (smaller rank number), then p1 wins.",
    ex: ["Dennis vs Bob: ability(Dennis) = 4, ability(Bob) = 2.", "4 < 2 is false, so the ELSE branch runs and Bob wins (test 24)."] },
  { line: 132, sec: "nextGame", viz: "nextgame",
    toks: [["teamScore", "the team scores"], ["(teamOf(p1))", "at p1's team"], " ", [":=", "becomes"], " ", ["teamScore(teamOf(p1)) + 1", "its old value plus one"]],
    say: "The winner's team gets one more point.",
    ex: ["p1 = Alice, teamOf(Alice) = red, so teamScore(red) goes up by 1."] },
  { line: 137, sec: "nextGame", viz: "sequence",
    toks: [["matches", "the schedule"], " ", [":=", "becomes"], " ", ["tail(matches)", "the schedule without its first element"], " ", ["||", "at the same time as"]],
    say: "The match just played is removed from the front of the schedule.",
    ex: ["tail([Alice↦Eloise, Alice↦Hugo, …]) = [Alice↦Hugo, …]"] },
  { line: 145, sec: "restart", viz: "phases",
    toks: [["phase = gamePlay", "we are in game play"], " ", ["&", "and"], " ", ["matches = []", "no matches are left"]],
    say: "restart can only be used during game play once every game has been played.",
    ex: ["Because this is a PRE, ProB shows restart as disabled until both parts are true.", "The brief says ‘can only be used if…’ and gives no report, which is why restart has no output and uses PRE, not IF."] },
  { line: 157, sec: "playerScores", viz: "restrict",
    toks: [["scores", "the output"], " ", [":=", "becomes"], " ", ["membersOf(tt)", "the players in team tt"], " ", ["<|", "domain restriction: keep only pairs whose player is in that set"], " ", ["playerScore", "every player's score"]],
    say: "The output is the score of each player in team tt, and nobody else.",
    ex: ["playerScore = {Alice↦6, Bob↦6, Christine↦6, Dennis↦4, …}", "membersOf(red) = {Alice, Dennis, Gabrielle, John}", "membersOf(red) <| playerScore = {Alice↦6, Dennis↦4, Gabrielle↦2, John↦0} (test 27)."] }
];

/* ---------- Viva practice ---------- */
const VIVA = [
  ["Why is teamOf a partial function (+->) and not a total one (-->)?", "During teamSelection some players have no team yet. A total function would need a team for all 12 players from INITIALISATION on. Invariant line 38 adds the ‘total from matchSetup on’ rule separately."],
  ["Why is matches a sequence and not a set of pairs?", "The brief says the order of scheduling matters: undo must remove the most recent match (front) and nextGame plays the first one (first / tail). A set has no order."],
  ["Why does setupMatch check the phase before anything else?", "teamOf(p1) is only defined once p1 has a team. In matchSetup every player has one (invariant line 38), so checking the phase first makes the later lookups safe."],
  ["Why does restart use PRE when the others use IF?", "The brief gives restart no report and says it ‘can only be used if’. A PRE means ProB doesn't offer it until the condition holds. The other operations must report an error, so they need IF branches."],
  ["How does setPlayers know which team to fill automatically?", "TEAMS - (ran(teamOf) \\/ {tt}): remove the team already used and the team being filled now, and one team is left. The players are PLAYERS - (dom(teamOf) \\/ members)."],
  ["Who wins in nextGame, and why can't it be a draw?", "The smaller ability number wins. ability is a bijection, so two different players never share a number, and sameTeam stops a player playing themself."],
  ["Why is teamScore bounded by 0..24?", "Each team has 4 players and each plays 6 games, so a team is in 24 games and can win at most 24."],
  ["Does proceed need both conditions?", "Given the invariant (at most 12 per pair of teams), 6 games for every player means 36 matches, which forces exactly 12 per pair. Both are written out because the brief lists both."]
];
