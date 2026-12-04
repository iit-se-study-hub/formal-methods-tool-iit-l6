## Lecture 1 · Introduction & sets

### Practice questions: Building sets: ranges, powersets, pairs, rules

#### Q2 — topic: setdefs · from L1-29 · see L1-26 *(worked here)*

C = {2,4,6}.

List `POW(C)`.

**Answer:** 2³ = 8 subsets: `{}, {2}, {4}, {6}, {2,4}, {2,6}, {4,6}, {2,4,6}`.

*Common wrong answers:* 7 subsets: `{2}, {4}, {6}, {2,4}, {2,6}, {4,6}, {2,4,6}` (no empty set) · 3 subsets: `{2}, {4}, {6}` · 9 subsets: every pair `x |-> y` with x and y in C

#### Q4 — topic: setdefs · from L1-29 · see L1-26 *(worked here)*

Using set comprehension, define the even numbers less than 20.

**Answer:** `{x | x : NAT & x < 20 & x mod 2 = 0}`.

*Common wrong answers:* `{x | x : NAT & x < 20 & x mod 2 = 1}` · `{x | x : NAT & x <= 20 & x / 2 = 0}` · `{x | x : NAT & x < 20 or x mod 2 = 0}`

#### Q6 — topic: setdefs · from Q1-01 · see L1-26

B = {2,4,6,8,10},
C = {3,4,5,6}.

What is `card(B * C)`?

**Answer:** 5 × 4 = **20** pairs. The size of a product is the product of the sizes.

*Common wrong answers:* 9 · 5 · 4

#### Q8 — topic: setdefs · from Q1-02 · see L1-26

C = {3,4,5,6}.

How many elements does `POW(C)` have?
List a few.

**Answer:** 2⁴ = **16**: `{}, {3}, {4}, {5}, {6}, {3,4}, …, {3,4,5,6}`.

*Common wrong answers:* 8 · 4 · 15

#### Q10 — topic: setdefs · from Q2-01 · see L1-26

M = {x | x:NAT & x<=15 & x mod 3 = 0},
N = {y | y:NAT & y<=15 & y mod 2 = 1}.

List M and N.

**Answer:** `M = {0,3,6,9,12,15}` (0 counts, NAT starts at 0) · `N = {1,3,5,7,9,11,13,15}`.

*Common wrong answers:* `M = {3,6,9,12,15}` · `N = {1,3,5,7,9,11,13,15}` · `M = {0,3,6,9,12,15}` · `N = {0,2,4,6,8,10,12,14}` · `M = {0,3,6,9,12}` · `N = {1,3,5,7,9,11,13}`
