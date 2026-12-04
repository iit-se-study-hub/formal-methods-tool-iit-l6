## Lecture 5 · Logic

### Practice questions: Propositional logic and truth tables

#### Q40 — topic: proplogic · from L5-04 · see L5-04 *(worked here)*

`P => Q` means "if P then Q". P and Q can each be true (T) or false (F), so there are four cases. Fill in the last column:

  P   Q   P => Q
  T   T   ?
  T   F   ?
  F   T   ?
  F   F   ?

Think of P = "it rains" and Q = "I take an umbrella". The promise "if it rains, I take an umbrella" is broken in only one case.

**Answer:** P true, Q true → **T**
P true, Q false → **F**
P false, Q true → **T**
P false, Q false → **T**

It is false **only** when P is true and Q is false: it rained and there was no umbrella, so the promise was broken.
When P is false (no rain) the promise was never tested, so `P => Q` counts as true whatever Q is.
Shortcut: `P => Q` is the same as `not P or Q`.

*Common wrong answers:* T,T → T · T,F → F · F,T → F · F,F → F · T,T → T · T,F → F · F,T → F · F,F → T · T,T → T · T,F → T · F,T → T · F,F → F
