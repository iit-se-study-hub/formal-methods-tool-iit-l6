/* The Animation version of the machine, exactly as in coursework/v2/ChessTournament_CW. */
const SRC_V2 = String.raw`/* ChessTournament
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
    gamesBetween(t1,t2) == card({pos | pos : dom(matches) & matches(pos) : (membersOf(t1) * membersOf(t2)) \/ (membersOf(t2) * membersOf(t1))});
    
    playerAt(rr) == ability~(rr);
    teamRow == {red |-> 1, blue |-> 2, green |-> 3};
    teamImg == {red |->101, blue |->102, green |->103};
    isNext(aa, bb) == (matches /= [] & first(matches) : {aa |->bb, bb |->aa});
    isScheduled(aa, bb) == ((aa |-> bb) : ran(matches) or (bb |-> aa) : ran(matches));
    inSameTeam(aa, bb) == (aa : dom(teamOf) & bb : dom(teamOf) & teamOf(aa) =  teamOf(bb));

    /* ProB centres each row on its own, so the header row (2) and the player
       rows (3..14) use only fixed-width images: then every row has the same
       width and the match grid columns line up under the A..L headers.
       Image numbers: 110+k = name of the player with ability k,
                      130+n = the number n (0..12),
                      150..154 = column headers, 160+k = grid column letter k. */
    ANIMATION_FUNCTION_DEFAULT ==
        {(1|->1|->"PHASE"),(1|->4|->"MATCHES"),
          (16|->1|->"Team"),(16|->4|->"Games"),(16|->5|->"Score")};

    ANIMATION_FUNCTION1 == {(1|->2|->phase)};
    ANIMATION_FUNCTION2 ==
        {(2|->1|->150),(2|->2|->151),(2|->3|->152),(2|->4|->153),(2|->5|->154)} \/
        {r,c,v | r=2 & c:7..18 & v = 160+(c-6)} \/
        {r,c,v | r:3..14 & c=1 & v = 110+(r-2)};
    ANIMATION_FUNCTION3 == {r,c,v | r:17..19 & c=1 & v = teamRow~(r-16)};
    ANIMATION_FUNCTION4 ==
        {r,c,v | r:3..14 & c=3 & v = 130+(r-2)} \/
        {r,c,v | r:3..14 & c=4 & v = 130+gamesOf(playerAt(r-2))} \/
        {r,c,v | r:3..14 & c=5 & v = 130+playerScore(playerAt(r-2))} \/
        {r,c,v | r=1 & c=5 & v = size(matches)} \/
        {r,c,v | r:17..19 & c=4 & v = card({pos | pos : dom(matches) & matches(pos) : (membersOf(teamRow~(r-16)) * PLAYERS) \/ (PLAYERS * membersOf(teamRow~(r-16))) })} \/
        {r,c,v | r:17..19 & c=5 & v = teamScore(teamRow~(r-16))};
        
    ANIMATION_IMG100 == "images/empty.png";
    ANIMATION_IMG101 == "images/red.png";
    ANIMATION_IMG102 == "images/blue.png";
    ANIMATION_IMG103 == "images/green.png";
    ANIMATION_IMG104 == "images/unassigned.png";
    ANIMATION_IMG105 == "images/scheduled.png";
    ANIMATION_IMG106 == "images/sameteam.png";
    ANIMATION_IMG107 == "images/self.png";
    ANIMATION_IMG108 == "images/next.png";

    /* player names, by ability */
    ANIMATION_IMG111 == "images/name_alice.png";
    ANIMATION_IMG112 == "images/name_bob.png";
    ANIMATION_IMG113 == "images/name_christine.png";
    ANIMATION_IMG114 == "images/name_dennis.png";
    ANIMATION_IMG115 == "images/name_eloise.png";
    ANIMATION_IMG116 == "images/name_frank.png";
    ANIMATION_IMG117 == "images/name_gabrielle.png";
    ANIMATION_IMG118 == "images/name_hugo.png";
    ANIMATION_IMG119 == "images/name_ida.png";
    ANIMATION_IMG120 == "images/name_john.png";
    ANIMATION_IMG121 == "images/name_kate.png";
    ANIMATION_IMG122 == "images/name_louis.png";

    /* numbers 0..12 */
    ANIMATION_IMG130 == "images/num_0.png";
    ANIMATION_IMG131 == "images/num_1.png";
    ANIMATION_IMG132 == "images/num_2.png";
    ANIMATION_IMG133 == "images/num_3.png";
    ANIMATION_IMG134 == "images/num_4.png";
    ANIMATION_IMG135 == "images/num_5.png";
    ANIMATION_IMG136 == "images/num_6.png";
    ANIMATION_IMG137 == "images/num_7.png";
    ANIMATION_IMG138 == "images/num_8.png";
    ANIMATION_IMG139 == "images/num_9.png";
    ANIMATION_IMG140 == "images/num_10.png";
    ANIMATION_IMG141 == "images/num_11.png";
    ANIMATION_IMG142 == "images/num_12.png";

    /* column headers */
    ANIMATION_IMG150 == "images/hdr_player.png";
    ANIMATION_IMG151 == "images/hdr_team.png";
    ANIMATION_IMG152 == "images/hdr_ability.png";
    ANIMATION_IMG153 == "images/hdr_games.png";
    ANIMATION_IMG154 == "images/hdr_score.png";

    /* grid column letters A..L */
    ANIMATION_IMG161 == "images/col_a.png";
    ANIMATION_IMG162 == "images/col_b.png";
    ANIMATION_IMG163 == "images/col_c.png";
    ANIMATION_IMG164 == "images/col_d.png";
    ANIMATION_IMG165 == "images/col_e.png";
    ANIMATION_IMG166 == "images/col_f.png";
    ANIMATION_IMG167 == "images/col_g.png";
    ANIMATION_IMG168 == "images/col_h.png";
    ANIMATION_IMG169 == "images/col_i.png";
    ANIMATION_IMG170 == "images/col_j.png";
    ANIMATION_IMG171 == "images/col_k.png";
    ANIMATION_IMG172 == "images/col_l.png";
    
    
    ANIMATION_FUNCTION5 == 
        {r,c,v | r:3..14 & c=2 & playerAt(r-2) /: dom(teamOf) & v = 104} \/
        {r,c,v | r:3..14 & c=2 & playerAt(r-2) : dom(teamOf) & v = teamImg(teamOf(playerAt(r-2)))} \/
        {r,c,v | r:17..19 & c=2 & v = teamImg(teamRow~(r-16))};
        
    ANIMATION_FUNCTION6 ==
        {r,c,v | r:3..14 & c:7..18 & v = 100} <+
        {r,c,v | r:3..14 & c:7..18 & isScheduled(playerAt(r-2), playerAt(c-6)) & v = 105} <+
        {r,c,v | r:3..14 & c:7..18 & inSameTeam(playerAt(r-2), playerAt(c-6)) & v=106} <+
        {r,c,v | r:3..14 & c:7..18 & isNext(playerAt(r-2), playerAt(c-6)) & v=108} <+
        {r,c,v | r:3..14 & c:7..18 & r-2 = c-6 & v = 107}
    
    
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

  GRAPHICAL ANIMATION  (ProB Tcl/Tk, see the ANIMATION_ definitions)
  - Keep the images folder next to this file.
  - After INITIALISATION the "Graphical Visualisation of Current State"
    window shows (Visualize menu if it is closed): team badges, ability, games
    and score per player, team totals, and a 12x12 match grid
    (dot = scheduled, grey = same team, yellow = next game).
  - To reach game play quickly with the included trace:
      1. Preferences -> MAX_OPERATIONS = 0, then File -> Reopen
      2. History pane (right-click) -> Check Trace from Trace File
         -> ChessTournament.trace  (41 steps, ends in gamePlay)
      3. Preferences -> MAX_OPERATIONS = 10 (do not reopen)
      4. Run nextGame (if a dialog asks for values, leave it empty
         and press Execute)
 ======================================================================
*/

END`;
