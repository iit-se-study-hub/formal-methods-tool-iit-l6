## Animation guide (ProB ANIMATION_FUNCTION)

### Animation guide

ProB can draw a machine's state as a grid. Put these definitions in the machine's `DEFINITIONS` clause. Example for the chess-tournament coursework machine:

**Text-only grid:**

```b
    /* ---------- ProB graphical animation (text only, no image files) ---------- */
    rk(nn) == ability~(nn);                  /* rank 1..12 -> player: rk(1) = Alice */
    ANIMATION_FUNCTION_DEFAULT == {r,c,i | r : 1..17 & c : 1..17 & i = " "};
    ANIMATION_FUNCTION  == {(1,1,"Player"), (1,2,"Team"), (1,3,"Games"), (1,4,"Score"),
                            (15,1,"Phase"), (16,1,"Teams"), (17,1,"Wins")};
    ANIMATION_FUNCTION1 == {r,c,i | r : 2..13 & c = 1 & i = rk(r-1)}
                        \/ {r,c,i | r = 1 & c : 6..17 & i = rk(c-5)};
    ANIMATION_FUNCTION2 == {r,c,i | r : 2..13 & c = 2 & rk(r-1) : dom(teamOf) & i = teamOf(rk(r-1))}
                        \/ {r,c,i | r = 16 & c : 2..4 & i = {2 |-> red, 3 |-> blue, 4 |-> green}(c)};
    ANIMATION_FUNCTION3 == {r,c,i | r : 2..13 & c = 3 & i = gamesOf(rk(r-1))}
                        \/ {r,c,i | r : 2..13 & c = 4 & i = playerScore(rk(r-1))}
                        \/ {r,c,i | r = 17 & c : 2..4 & i = teamScore({2 |-> red, 3 |-> blue, 4 |-> green}(c))};
    ANIMATION_FUNCTION4 == {r,c,i | r = 15 & c = 2 & i = phase};
    ANIMATION_FUNCTION5 == {r,c,i | r : 2..13 & c : 6..17 & i = "."}
        <+ {r,c,i | r : 2..13 & c : 6..17 & rk(r-1) : dom(teamOf) & rk(c-5) : dom(teamOf)
                    & teamOf(rk(r-1)) = teamOf(rk(c-5)) & i = "#"}
        <+ {r,c,i | r : 2..13 & c : 6..17 & ((rk(r-1) |-> rk(c-5)) : ran(matches)
                    or (rk(c-5) |-> rk(r-1)) : ran(matches)) & i = "X"}
```

- `rk(nn) == ability~(nn)` — A helper. ability is a bijection, so its inverse is a function: rk(1) = Alice … rk(12) = Louis. Row r of the table shows player rk(r-1).
- `ANIMATION_FUNCTION_DEFAULT` — The background: a blank string in every cell of a 17 × 17 grid. ProB uses it wherever no other function gives a value.
- `ANIMATION_FUNCTION` — Fixed labels, written as a set of literal triples (row, column, text).
- `ANIMATION_FUNCTION1` — PLAYERS values: player names down column 1 (rows 2–13) and across row 1 above the grid (columns 6–17).
- `ANIMATION_FUNCTION2` — TEAMS values: each player's team in column 2. The guard rk(r-1) : dom(teamOf) leaves the cell blank for players without a team, so teamOf is never applied outside its domain.
- `ANIMATION_FUNCTION3` — Integers: gamesOf in column 3, playerScore in column 4, teamScore in row 17.
- `ANIMATION_FUNCTION4` — A PHASES value: the current phase in row 15.
- `ANIMATION_FUNCTION5` — Strings for the 12 × 12 schedule grid, built in three layers with <+ : '.' everywhere, '#' for same-team pairs, 'X' for scheduled pairs. Later layers win.

**Image tiles version:**

```b
    rk(nn) == ability~(nn);
    ANIMATION_FUNCTION == {r,c,i | r : 1..12 & c : 1..12 & i = 0}
        <+ {r,c,i | r : 1..12 & c : 1..12 & rk(r) : dom(teamOf) & rk(c) : dom(teamOf)
                    & teamOf(rk(r)) = teamOf(rk(c)) & i = 1}
        <+ {r,c,i | r : 1..12 & c : 1..12 & (rk(r) |-> rk(c)) : ran(matches) & i = 2}
        <+ {r,c,i | r : 1..12 & c : 1..12 & (rk(c) |-> rk(r)) : ran(matches) & i = 3};
    ANIMATION_IMG0 == "images/free.png";       /* different teams, not scheduled */
    ANIMATION_IMG1 == "images/sameteam.png";   /* same team (and the diagonal)  */
    ANIMATION_IMG2 == "images/rowfirst.png";   /* scheduled as row |-> column   */
    ANIMATION_IMG3 == "images/colfirst.png"    /* scheduled as column |-> row   */
```

**Graph version:**

```b
    CUSTOM_GRAPH_NODES == {pp, col | pp : dom(teamOf) &
                           col = {red |-> "red", blue |-> "blue", green |-> "green"}(teamOf(pp))};
    CUSTOM_GRAPH_EDGES == ran(matches)
```
