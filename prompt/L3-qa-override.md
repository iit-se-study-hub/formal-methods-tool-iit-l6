## Lecture 3 · Relations

### Practice questions: Changing a relation: override <+

#### Q26 — topic: override · from A4-01 · see L3-16 *(worked here)*

favColor : PEOPLE <-> COLOR.

Favourites:
write `updateFavourites(person, color)`, replacing their existing colours.

**Answer:** `updateFavourites(person, color) = PRE person : PEOPLE & color : COLOR THEN favColor := favColor <+ {person |-> color} END`. Override drops their old colours.

*Common wrong answers:* `favColor := {person |-> color} <+ favColor` · `favColor := favColor \/ {person |-> color}` · `favColor := {person} <<| {person |-> color}`
