## Tutorial machines explained

### NoughtsCrosses (Tutorials and Exercises/Week 4 - noughtsCrosses.mch)

Noughts and crosses, using pairs for squares and sets of pairs for each player's marks. _(source: T4-01)_

```b
SETS
	Players = {Noughts, Crosses};
	Results = {Success, Failure}
```

Two enumerated sets. Tutorial 4 adds an outcome set (Noughts win, Crosses win, Draw, Ongoing) and a `turn` variable. _(source: T4-01)_

```b
CONSTANTS
	Grid, winningSubsets
PROPERTIES
	Grid = (1..3)*(1..3) &
```

The board is a **Cartesian product**: 9 squares written as pairs (row, column). _(source: L2-10)_

```b
	winningSubsets <: POW(Grid) &
	winningSubsets = { {1}*(1..3), {2}*(1..3), {3}*(1..3),
			(1..3)*{1}, (1..3)*{2}, (1..3)*{3},
			id(1..3), {1|->3, 2|->2, 3|->1}}
```

Winning lines are **sets of squares**, so winningSubsets is a set of sets (inside POW(Grid)). Rows are `{r}*(1..3)`, columns are `(1..3)*{c}`, the main diagonal is `id(1..3)` and the other diagonal is listed by hand. _(source: L3-10, L1-26)_

```b
VARIABLES
	noughts, crosses
INVARIANT
	noughts <: Grid & crosses <: Grid & noughts /\ crosses = {}
```

Each player owns a set of squares, and **no square belongs to both**. _(source: L2-12)_

```b
	res <-- placeNought(pp) =
	PRE
		pp : Grid
	THEN
		IF
			pp : noughts \/ crosses
		THEN
			res := Failure
		ELSE
			noughts := noughts \/ { pp } ||
			res := Success
		END
	END;
```

PRE only checks the type. The IF **reports** Failure for a taken square instead of blocking the call. Checking "has someone won?" would be `#(w).(w : winningSubsets & w <: noughts)`. _(source: L2-23, L5-12)_
