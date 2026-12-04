## Lecture 5 · Logic

### Practice questions: Predicate logic and quantifiers

#### Q42 — topic: quant · from T7-01 · see L5-12 *(worked here)*

!(x,y).(x:NAT1 & y:NAT1 & (x mod y)=0 => x>=y).

Meaning? True?

**Answer:** `x mod y` is the **remainder** when x is divided by y. For example `7 mod 3 = 1`, `6 mod 3 = 0`, `2 mod 5 = 2`.
So `(x mod y) = 0` means "no remainder", i.e. **y divides x**.

Meaning: "If y divides x (both ≥ 1) then x ≥ y." **True**: a divisor of a positive number is never bigger than it. If y were bigger, e.g. `2 mod 5 = 2`, the remainder would be x itself, not 0.

*Common wrong answers:* If y divides x, then x ≥ y. False · If x divides y, then x ≥ y. True · Every x is divisible by every y. False

#### Q43 — topic: quant · from T7-01 · see L5-12 *(worked here)*

#(x,y).(x:NAT1 & y:NAT1 & (x+1) mod y = 0 & (y+1) mod x = 0).

True?

**Answer:** **True.** For example x = 1, y = 1: `2 mod 1 = 0` both ways. (x = 2, y = 3 also works: `3 mod 3 = 0` and `4 mod 2 = 0`.)

*Common wrong answers:* False: no such x and y exist · True, but only for x = 2, y = 3 · False, because x mod y can't be 0

#### Q44 — topic: quant · from L5-13 · see L5-13

Write in B:
`ff : AA +-> BB` is surjective.

**Answer:** `!(yy).(yy:BB => #(xx).(xx:AA & (xx,yy):ff))`.

*Common wrong answers:* `#(yy).(yy:BB & !(xx).(xx:AA => (xx,yy):ff))` · `!(xx).(xx:AA => #(yy).(yy:BB & (xx,yy):ff))` · `!(yy).(yy:BB => !(xx).(xx:AA => (xx,yy):ff))`

#### Q45 — topic: quant · from T7-01 · see L3-10 *(worked here)*

Minefield: define `adjacent(pp,qq)`.

The x and y coordinates both differ by at most 1.

**Answer:** `adjacent(pp,qq) == (prj1(pp) - prj1(qq) <= 1 & prj1(qq) - prj1(pp) <= 1 & prj2(pp) - prj2(qq) <= 1 & prj2(qq) - prj2(pp) <= 1)`. You might also add `pp /= qq`.

*Common wrong answers:* The prj1 values must be equal, and the prj2 values differ by ≤ 1 · Only one of the prj1 or prj2 values needs to differ by ≤ 1 · prj1 + prj2 of pp and of qq differ by at most 1
