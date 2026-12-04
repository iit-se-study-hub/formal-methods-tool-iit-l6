## Lecture 1 · Introduction & sets

### Practice questions: Set operations

#### Q1 — topic: setops · from L1-29 · see L1-24 *(worked here)*

A = 1..8,
B = {1,4,7,9,10},
C = {2,4,6},
D = 1..12.

Evaluate
  card(B),
  C /\ 1..5,
  B \/ C and
  A - B.

**Answer:** `card(B) = 5` · `C /\ 1..5 = {2,4}` · `B \/ C = {1,2,4,6,7,9,10}` · `A - B = {2,3,5,6,8}`.

*Common wrong answers:* 5 · `{2,4,6}` · `{1,2,4,6,7,9,10}` · `{2,3,5,6,8}` · 5 · `{2,4}` · `{4}` · `{2,3,5,6,8}` · 4 · `{2,4}` · `{1,2,4,6,7,9,10}` · `{9,10}`

#### Q3 — topic: setops · from L1-29 · see L1-25 *(worked here)*

A = 1..8,
B = {1,4,7,9,10},
C = {2,4,6},
D = 1..12.

True or false:
  5 : D,
  4 : B,
  A <: D,
  B <: A,
  C <<: B,
  {2,4} : POW(C).

**Answer:** `5 : D` **T** · `4 : B` **T** · `A <: D` **T** (1..8 inside 1..12) · `B <: A` **F** (9, 10 not in A) · `C <<: B` **F** (2 and 6 not in B) · `{2,4} : POW(C)` **T** ({2,4} is a subset of C).

*Common wrong answers:* T, T, T, F, T, T · T, F, T, F, F, T · T, T, F, T, F, F

#### Q5 — topic: setops · from Q1-01 · see L1-24

A = 1..10,
B = {2,4,6,8,10},
C = {3,4,5,6}.

Evaluate
  B /\ C and
  A - B.

**Answer:** `B /\ C = {4,6}` · `A - B = {1,3,5,7,9}`.

*Common wrong answers:* `B /\ C = {2,3,4,5,6,8,10}` · `A - B = {1,3,5,7,9}` · `B /\ C = {4,6}` · `A - B = {2,4,6,8,10}` · `B /\ C = {3,5}` · `A - B = {1,3,5,7,9}`

#### Q9 — topic: setops · from Q1-01 · see L1-24

Prime = {21,31},
Odd = {31,33,52,72,13}.

Evaluate
  Prime /\ Odd,
  Odd - Prime,
  card(Prime \/ Odd),
  card({Prime, Odd}).

**Answer:** `{31}` · `{33,52,72,13}` · **6** (`{21,31,33,52,72,13}`) · **2**.

*Common wrong answers:* `{31}` · `{33,52,72,13}` · 7 · 6 · `{21,31,33,52,72,13}` · `{33,52,72,13}` · 6 · 2 · `{31}` · `{21}` · 6 · 2

#### Q11 — topic: setops · from Q2-01 · see L1-25

M = {x | x:NAT & x<=15 & x mod 3 = 0},
N = {y | y:NAT & y<=15 & y mod 2 = 1}.

True or false:
  (a) min(M) < max(N)
  (b) inter(P) = {4} for P = {{2,4},{4,6,8},{8,10,12}}
  (c) (3 : M) & (3 /: N)

**Answer:** (a) **True**: `0 < 15`. (b) **False**: nothing is in all three sets, so `inter(P) = {}`. (c) **False**: `3 : M`, but `3 : N` too, so `3 /: N` fails.

*Common wrong answers:* (a) True · (b) True · (c) False · (a) False · (b) False · (c) True · (a) True · (b) False · (c) True

#### Q12 — topic: setops · from Q2-01 · see L1-25

M = {x | x:NAT & x<=15 & x mod 3 = 0},
N = {y | y:NAT & y<=15 & y mod 2 = 1}.

True or false:
  (d) min(M) = min(N) or 3..9 <: N \/ M
  (e) (M - N) /= (N - M)

**Answer:** (d) **False**: `0 /= 1`, and 4 and 8 are missing from `N \/ M`. (e) **True**: `M - N = {0,6,12}` and `N - M = {1,5,7,11,13}`.

*Common wrong answers:* (d) True · (e) True · (d) False · (e) False · (d) True · (e) False
