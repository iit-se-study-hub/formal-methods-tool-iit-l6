## Lecture 4 · More relations (functions)

### Study guide: Relations, Functions and Logic (Lectures 3–5)

Covers Lectures 3, 4, 5 plus the AMN summary sheet. Lectures 1 and 2 were not readable here, so this guide leans on the ones that were.

##### 0. The big picture in 5 lines

1. A **relation** is just a set of pairs (maplets): `x |-> y`.
2. A **function** is a relation where each source element appears **at most once** on the left.
3. Special relations (equivalence, partial order) are relations with extra **properties**.
4. **Logic** is the language you use to write those properties (invariants, preconditions).
5. Everything is **sets**, so set operators work on relations too.

##### 1. Symbol cheat sheet (exam favourites first)

###### 1.1 Relation operators (Lecture 3, the big one)

Remember the trick: **the angle bracket points at the side that has the set A or B**, and the bar sits next to the relation R.

- **Data for the examples below:**&#32;

R = { 1 |-> a, 2 |-> a, 2 |-> b, 3 |-> c }&#32;

S = { a |-> x, b |-> y, c |-> z }

- `A <| R`: **domain restriction**. KEEP maplets whose FIRST part is in A.&#32;
- Example: `{1,2} <| R` = { 1 |-> a, 2 |-> a, 2 |-> b }.

* `R |> B`: **range restriction**. KEEP maplets whose SECOND part is in B.&#32;
* Example: `R |> {a}` = { 1 |-> a, 2 |-> a }.

- `A <<| R`: **domain anti-restriction** (subtraction). REMOVE maplets whose first part is in A.&#32;
- Example: `{1,2} <<| R` = { 3 |-> c }.

* `R |>> B`: **range anti-restriction**. REMOVE maplets whose second part is in B.&#32;
* Example: `R |>> {a}` = { 2 |-> b, 3 |-> c }.

- `R[A]`: **relational image**. Returns just the SECOND parts (a set of values, not maplets) for firsts in A.&#32;
- Example: `R[{2}]` = {a, b} and `R[{1,3}]` = {a, c}.

* `R1 <+ R2`: **override**. R2 wins; anything in dom(R2) is replaced, the rest of R1 stays. Order matters: `f <+ g` is not `g <+ f`.&#32;
* Example: `R <+ {2 |-> c}` = { 1 |-> a, 2 |-> c, 3 |-> c } (both old pairs for 2 are replaced).

- `R ; Q`: **composition**, left to right. `x |-> z` is in it if there is some y with `x |-> y` in R and `y |-> z` in Q.&#32;
- Example: `R ; S` = { 1 |-> x, 2 |-> x, 2 |-> y, 3 |-> z }.

* `R~`: **inverse**. Swap every maplet.&#32;
* Example: `R~` = { a |-> 1, a |-> 2, b |-> 2, c |-> 3 }.

- `id(A)`: **identity**. All pairs `x |-> x` for x in A.&#32;
- Example: `id({1,2})` = { 1 |-> 1, 2 |-> 2 }.

* `dom(R)`, `ran(R)`: the first parts / second parts that **actually occur** (not the whole source/target set).&#32;
* Example: `dom(R)` = {1, 2, 3} and `ran(R)` = {a, b, c}.

- `prj1(p)`, `prj2(p)`: first / second part of one pair.&#32;
- Example: `prj1(2 |-> b)` = 2 and `prj2(2 |-> b)` = b.

* `X <-> Y`: the **type** (set) of all relations from X to Y.&#32;
* Example: `R : {1,2,3} <-> {a,b,c}` is true.

- `x |-> y`: a maplet (ordered pair). Atelier B does not accept `(x,y)` but ProB does.&#32;
- Example: `2 |-> b` is one pair of R.

Quick way to remember keep vs remove: **one angle bracket = keep, two = remove**. Quick way to remember domain vs range: **`<|` has the set on the LEFT (domain side); `|>` has it on the RIGHT (range side)**.

###### 1.2 Function arrows (Lecture 4)

Read the arrow as three independent switches:

- **`+` in the middle = partial** (some source elements may be missing). No `+` = **total** (every source element used). Example: { 1 |-> a, 2 |-> b } is partial on source {1,2,3} because 3 has no value; { 1 |-> a, 2 |-> b, 3 |-> b } is total.
- **`>` at the tail (left) = injective** (no value hit twice, "one-to-one"). Example: { 1 |-> a, 2 |-> b, 3 |-> c } is injective; { 1 |-> a, 2 |-> a } is not, because a is used twice.
- **`>` at the head (right), written `>>` = surjective** (every target element hit, "onto"). Example: with target {a,b}, { 1 |-> a, 2 |-> b, 3 |-> b } is surjective; { 1 |-> a, 2 |-> a } is not, because b is never hit.
- Both = **bijective**. Example: { 1 |-> a, 2 |-> b, 3 |-> c } onto {a,b,c}.

The full family, using the ASCII from the AMN summary sheet:

- `X +-> Y` partial function. Example: `{1,2,3} +-> {a,b,c}` contains { 1 |-> a, 2 |-> b }.
- `X --> Y` total function. Example: `{1,2,3} --> {a,b}` contains { 1 |-> a, 2 |-> a, 3 |-> b }.
- `X >+> Y` partial injection. Example: `{1,2,3} >+> {a,b,c}` contains { 1 |-> a, 2 |-> b }.
- `X >-> Y` total injection. Example: `{1,2,3} >-> {a,b,c,d}` contains { 1 |-> a, 2 |-> b, 3 |-> c }.
- `X +->> Y` partial surjection. Example: `{1,2,3} +->> {a,b}` contains { 1 |-> a, 2 |-> b }.
- `X -->> Y` total surjection. Example: `{1,2,3} -->> {a,b}` contains { 1 |-> a, 2 |-> a, 3 |-> b }.
- `X >->> Y` total bijection. Example: `{1,2,3} >->> {a,b,c}` contains { 1 |-> a, 2 |-> b, 3 |-> c }.

Watch out: Lecture 4 slides write partial injection as `>+->`. The summary sheet (and the tools) use `>+>`. Use the summary sheet version.

###### 1.3 Logic (Lecture 5)

- `&` and, `or` or, `not` negation, `=>` implies, `<=>` if and only if
- `!(x).(x:S => P)`: **for all** x in S, P holds
- `#(x).(x:S & P)`: **there exists** an x in S with P
- `!(x,y).(...)` and `#(x,y).(...)`: several variables at once
- `/=` not equal, `<=` and `>=` as usual
- `:` is in, `/:` is not in, `<:` subset, `<<:` strict subset, `/\` intersection, `\/` union

**The one rule to memorise:** `!` goes with `=>`, `#` goes with `&`. Why: "for all x in S, P" means "if x is in S then P". "There is an x in S with P" means "x is in S and P". Swapping them gives nonsense.

###### 1.4 Other symbols you will see

- `<=` etc: numbers; `mod` remainder; `..` range (`1..8`); `POW(A)` power set; `card(A)` size
- `==` inside DEFINITIONS means "is shorthand for"
- `:=` assignment, `||` parallel substitution

###### 1.5 Every symbol with a worked example

Use this data for the first block: R = { 1 |-> a, 2 |-> a, 2 |-> b, 3 |-> c }, S = { a |-> x, b |-> y, c |-> z }.

**Relation operators**

- `dom(R)` = {1, 2, 3} and `ran(R)` = {a, b, c}
- `prj1(2 |-> b)` = 2 and `prj2(2 |-> b)` = b
- `{1,2} <| R` = { 1 |-> a, 2 |-> a, 2 |-> b } (keep pairs whose first part is 1 or 2)
- `R |> {a}` = { 1 |-> a, 2 |-> a } (keep pairs ending in a)
- `{1,2} <<| R` = { 3 |-> c } (remove pairs starting with 1 or 2)
- `R |>> {a}` = { 2 |-> b, 3 |-> c } (remove pairs ending in a)
- `R[{2}]` = {a, b} and `R[{1,3}]` = {a, c} (image: values, not pairs)
- `R <+ {2 |-> c}` = { 1 |-> a, 2 |-> c, 3 |-> c } (both old pairs for 2 are replaced)
- `R ; S` = { 1 |-> x, 2 |-> x, 2 |-> y, 3 |-> z } (follow R, then S)
- `R~` = { a |-> 1, a |-> 2, b |-> 2, c |-> 3 } (swap every pair)
- `id({1,2})` = { 1 |-> 1, 2 |-> 2 }
- `X <-> Y` example: `R : {1,2,3} <-> {a,b,c}` is true

**Function arrows (each line gives a function that belongs to that type, and one that does not)**

- `{1,2,3} --> {a,b}`: { 1 |-> a, 2 |-> a, 3 |-> b } is total. Dropping 3 |-> b makes it partial only.
- `{1,2,3} +-> {a,b,c}`: { 1 |-> a, 2 |-> b } is partial (3 has no value).
- `{1,2,3} >-> {a,b,c,d}`: { 1 |-> a, 2 |-> b, 3 |-> c } is a total injection. { 1 |-> a, 2 |-> a, 3 |-> b } is not, because a is used twice.
- `{1,2,3} >+> {a,b,c}`: { 1 |-> a, 2 |-> b } is a partial injection.
- `{1,2,3} -->> {a,b}`: { 1 |-> a, 2 |-> a, 3 |-> b } is a total surjection (a and b both hit, so every target element is used).
- `{1,2,3} +->> {a,b}`: { 1 |-> a, 2 |-> b } is a partial surjection.
- `{1,2,3} >->> {a,b,c}`: { 1 |-> a, 2 |-> b, 3 |-> c } is a bijection.
- Override on functions: with f = { 1 |-> a, 3 |-> d } and g = { 1 |-> b, 2 |-> c }, `f <+ g` = { 1 |-> b, 2 |-> c, 3 |-> d } but `g <+ f` = { 1 |-> a, 2 |-> c, 3 |-> d }.

**Sets and numbers**

- `3 : {1,2,3}` is true; `4 /: {1,2,3}` is true
- `{1,2} <: {1,2,3}` is true; `{1,2,3} <<: {1,2,3}` is false (strict subset needs something missing)
- `{1,2,3} \/ {2,3,4}` = {1,2,3,4}; `{1,2,3} /\ {2,3,4}` = {2,3}; `{1,2,3} - {2}` = {1,3}
- `1..4` = {1,2,3,4}; `card({a,b})` = 2; `POW({1,2})` = { {}, {1}, {2}, {1,2} }
- `7 mod 3` = 1; `2 ** 3` = 8; `min({4,2,9})` = 2; `max({4,2,9})` = 9
- `NAT` is 0, 1, 2, ...; `NAT1` is 1, 2, 3, ...

**Logic symbols**

- `not (1 > 2)` is true
- `(1 < 2) & (3 < 4)` is true; `(1 > 2) or (3 < 4)` is true
- `(1 > 2) => (3 > 4)` is **true** (false implies anything)
- `(1 < 2) <=> (3 < 4)` is true (both true)
- `!(x).(x:{2,4,6} => x mod 2 = 0)` is true: every element is even
- `#(x).(x:{2,4,6} & x > 5)` is true: x = 6 works
- `!(x).(x:NAT => x > 3)` is false: x = 0 is a counterexample
- `#(x).(x:{2,4,6} & x > 9)` is false: no element works
- `!(x,y).(x:{1,2} & y:{1,2} => x + y < 5)` is true: the largest sum is 4

**Assignment and definitions**

- `age := age <+ { Cindy |-> 24 }` changes only Cindy's entry in age
- `even(nn) == (nn mod 2 = 0)`: then `even(6)` is true and `even(7)` is false
- `a := 1 || b := 2` does both assignments at the same time

**Special relation types**

- Equivalence: on {1,...,6} let x \~ y exactly when `x mod 3 = y mod 3`. The groups are {1,4}, {2,5}, {3,6}.
- Partial order: on {1,2,3,6} let x <= y mean "x divides y". 2 <= 6 holds, but 2 and 3 are incomparable, so it is only partial.
- Reflexive check: `id({1,2,3}) <: R` is true for R = { 1|->1, 2|->2, 3|->3, 1|->2 }.
- Transitive check: R = { 1|->2, 2|->3 } fails `(R ; R) <: R`, because R ; R = { 1|->3 } and that is not in R.
- Pullback: with f = { p1 |-> 20, p2 |-> 30 } and <= on numbers, `f ; <= ; f~` gives p1 <= p2 because 20 <= 30.

##### 2. Lecture 3: Relations

###### 2.1 Vocabulary

- **Source / target sets**: the declared types. `Favourites : People <-> Colours`, so source is People, target is Colours.
- **Domain / range**: only the values that **really occur** in the pairs. Always a subset of source / target.
- A relation can be one-to-one, one-to-many, many-to-one or many-to-many.

###### 2.2 One running example (use it to test every operator)

let `features` = { Lion |-> Teeth, Crocodile |-> Teeth, Crocodile |-> Scales, Bat |-> Teeth, Bat |-> Wings, Moth |-> Wings }

- `dom(features)` = {Lion, Crocodile, Bat, Moth}
- `features[{Crocodile}]` = {Teeth, Scales} (a SET of values)
- `{Crocodile} <| features` = { Crocodile |-> Teeth, Crocodile |-> Scales } (MAPLETS)
- `features |> {Wings}` = { Bat |-> Wings, Moth |-> Wings }
- `{Crocodile, Bat} <<| features` = { Lion |-> Teeth, Moth |-> Wings }
- `features |>> {Teeth}` = { Crocodile |-> Scales, Bat |-> Wings, Moth |-> Wings }
- `features~` = { Teeth |-> Lion, Teeth |-> Crocodile, Scales |-> Crocodile, Teeth |-> Bat, Wings |-> Bat, Wings |-> Moth }

**Image vs restriction** is a classic mix-up: restriction returns **pairs**, image returns **values**.

###### 2.3 Override

If favourites = { Alice |-> black, Alice |-> green, Bob |-> red, Carl |-> blue, Ellen |-> green }, then `favourites <+ { Bob |-> green, Dina |-> red }` gives Bob green (replaced), Dina red (added), everyone else unchanged.

Note that Alice keeps BOTH colours: override replaces by the **domain element** of the right side, so only Bob and Dina are touched.

To actually change a variable you need an assignment: `favourites := favourites <+ {...}`.

Birthday example from Lecture 4: `age := age <+ { fm |-> (age(fm) + 1) }`. This is the standard "update one entry" pattern. Expect it.

###### 2.4 Composition and inverse (relational algebra)

- `parent ; parent` = grandparent (follow the arrows twice).
- `parent ; parent~` = siblings. Read it as: a has parent c, and c is a parent of b (via `parent~`). Includes a with themselves, and half-siblings.
- It is like an **inner join** in SQL.
- Set operators work too: `(plaintiffs ; attorney) /\ (defendants ; attorney) = {}` says no attorney represents both sides in the same lawsuit.
- Notes example: `relationship ; favColor` composes Boys -> Girls with Girls -> Colours, giving Boys -> Colours.

Technique for composition questions: write down the arrows, follow them, list every start-to-end pair, then check you did not miss a branch (one start can give several ends).

###### 2.5 Identity

`id(A)` = { x |-> x | x in A }. It is called identity because `id(A)[B] = B` for B <: A. Used for the main diagonal in the grid example and in property definitions.

##### 3. Lecture 4: Functions, equivalences, orders

###### 3.1 Function = restricted relation

Each x in the source appears **at most once** on the left. The notes put it as: a relation that is not one-to-many or many-to-many.

- **Total**: dom(f) is the whole source set.
- **Partial**: dom(f) may be smaller. Note that `+->` **includes** the total functions.
- **Injective**: no value used twice (for each y at most one x).
- **Surjective**: ran(f) is the whole target (for each y at least one x).
- **Bijective**: exactly one x for every y.

###### 3.2 Examples to remember

- `f(x) = 2*x` on naturals: total, injective, **not** surjective (never gives 1).
- `f(x) = x/2` (rounded down): total, **not** injective (f(2) = f(3) = 1), surjective.
- `min(S)`: **not** total (empty set), **not** injective, surjective.
- `age : FAMILY --> NAT1`: total (everyone has an age).
- `owns : People +-> Vehicle`: partial (not everyone owns).
- `hasEmployeeID : Employee >-> ID`: total injection.
- `hasNIC : People >+> NIC`: partial injection.
- `worksIn : Employee -->> Department`: total surjection.
- `hasStudentID : Student >->> ID`: bijection.

###### 3.3 Functions and relational algebra

- Inverse `f~` is usually **not** a function; it is one if f is injective.
- Composition `f ; g` is always a function. If both are total / injective / surjective then so is `f ; g`, but **not "exactly if"**: `f ; g` can be total or injective even when g is not (see the a-b-c-d-e example).
- `id` is a total bijective function.
- Override on functions works the same way: for x in dom(g) use g, otherwise use f. So `f <+ g` differs from `g <+ f`.

###### 3.4 Equivalence relation (grouping things that are "alike")

R : X <-> X with three properties:

1. **Reflexive**: x \~ x
2. **Symmetric**: x \~ y implies y \~ x
3. **Transitive**: x \~ y and y \~ z implies x \~ z

How to build one: take a total function f : A --> B and define x \~ y exactly if f(x) = f(y). Example: same age bracket.

Mnemonic: **R**eflexive, **S**ymmetric, **T**ransitive = "RST".

###### 3.5 Partial order

Same shape but **anti-symmetric** replaces symmetric:

1. **Reflexive**: x <= x
2. **Anti-symmetric**: x <= y and y <= x implies x = y
3. **Transitive**: x <= y and y <= z implies x <= z

Examples: normal <= on numbers; "x divides y" (2 and 3 are **incomparable**, that is why it is *partial*); lexicographic order on tuples.

Trap: symmetric and anti-symmetric are not opposites. Equality is both.

###### 3.6 Pullback

Given structure R on B and a total function f : A --> B, `f ; R ; f~` is the same kind of structure "pulled back" onto A. Read it left to right: go from a to f(a), then follow R, then come back with `f~`.

###### 3.7 Properties in relational algebra (very likely exam material)

- Reflexive: `id(A) <: R`
- Transitive: `(R ; R) <: R`
- Anti-symmetric: `(R /\ R~) <: id(A)` (the slide writes `= id(A)`, which is right when R is also reflexive)
- Symmetric (not on the slides, standard): `R~ <: R`

###### 3.8 DEFINITIONS clause

Shorthand so you can write `partialOrder(myOrder, NAT)` in a precondition or invariant. Syntax: `name(args) == ( predicate );`. Pieces are joined with `&`.

##### 4. Lecture 5: Logic

###### 4.1 Propositional logic

- Variables are true / false. Operators: `not`, `&`, `or`, `=>`, `<=>`.
- Truth table to memorise:
  - `P1 & P2` is true only when both are true.
  - `P1 or P2` is false only when both are false.
  - `P1 => P2` is **false only when P1 is true and P2 is false** (so false => anything is true).
  - `P1 <=> P2` is true when both have the same value.
- **Precedence**: `&` binds tighter than `or`; when in doubt use brackets. `A & B or C` is ambiguous on its face.
- A **valuation** assigns true/false to each variable. A formula is **satisfied** by a valuation if it evaluates to true.
- **Satisfiable**: at least one valuation works. **Valid**: every valuation works. F is valid exactly when `not F` is unsatisfiable.

###### 4.2 SAT and DPLL

Trying all combinations costs 2^n for n variables, so real tools convert to **CNF** (an AND of ORs) and run DPLL:

1. **Unit clause**: a variable on its own is forced (B alone means B = true).
2. **Pure literal**: a variable that only appears un-negated (or only negated) can be set to make those clauses true.
3. Simplify, repeat.
4. Only if stuck, **guess** and **backtrack** if wrong.

Worked example: (A or not B or C) & (not A or D) & B & (C or not D)

- B alone, so B = true. Left: (A or C) & (not A or D) & (C or not D).
- C only appears un-negated, so C = true. Left: (not A or D).
- D only appears un-negated, so D = true. Nothing left, **satisfied**.

###### 4.3 Predicate logic and SMT

- Atoms are now real statements: `s = t`, `s < t`, `s : A`.
- You cannot just treat each atom as an independent Boolean, because they interact (x\<y and y\<x can never both hold).
- **SMT solvers** combine a SAT solver with theory solvers (arithmetic, sets). Loop: SAT finds an assignment, the theory solver checks if it is realisable, if not a conflict clause such as `(not P1 or not P3)` is added and it retries.

###### 4.4 Quantifiers

- `#(yy).(yy:NAT & xx = yy*yy)`: xx is a square.
- `!(xx).(xx:NAT => xx >= 0)`: all naturals are at least 0.
- Always the pattern: `#(x).(x:S & P)` and `!(x).(x:S => P)`.

**Order of quantifiers matters.** With AA = {4,6,10}, BB = {2,3,5}:

- `!(xx).(xx:AA => #(yy).(yy:BB & xx mod yy = 0))` is **true** (each xx gets its own yy: 4 and 6 and 10 are all divisible by 2).
- `#(yy).(yy:BB & !(xx).(xx:AA => xx mod yy = 0))` asks for one yy dividing all of them. 2 divides 4, 6, 10, so this is also true here. Careful: the slide calls this second version false, but 2 divides every element of AA, so it is true here too. Always test with the concrete numbers. The order still matters in general (for example, with AA = {4,6,9} the second version fails while the first holds). Slide note: "second is false" without checking (the slide also mixes up AA and BB in its English reading).

###### 4.5 Quantifier recipes to memorise

For `ff : AA +-> BB`:

- **Total**: `!(xx).(xx:AA => #(yy).(yy:BB & (xx,yy):ff))`
- **Surjective**: `!(yy).(yy:BB => #(xx).(xx:AA & (xx,yy):ff))`
- **Injective**: `!(xx,yy).(xx:AA & yy:AA => (xx /= yy => ff(xx) /= ff(yy)))`
- **Sum of two squares**: `#(xx,yy).(xx:NAT & yy:NAT & xx*xx + yy*yy = 221)`

Pattern: total = every source has a partner; surjective = every target has a partner (swap the roles).

##### 5. Textbook-style practice (with answers)

**Q1.** Using `features` above, evaluate `features[{Lion, Moth}]`. A: {Teeth, Wings}

**Q2.** Evaluate `{Lion, Bat} <<| features`. A: { Crocodile |-> Teeth, Crocodile |-> Scales, Moth |-> Wings }

**Q3.** `{1|->a, 2|->b, 3|->a} ; {a|->x, b|->y}` = ? A: { 1|->x, 2|->y, 3|->x }

**Q4.** `{1|->a, 2|->b} <+ {2|->c, 3|->d}` = ? A: { 1|->a, 2|->c, 3|->d }

**Q5.** Which is a function and what kind? For each: owner : CAR <-> PERSON, child : PERSON <-> PERSON, child\~, mother, birthday : PERSON <-> DATE, PassportNo : PERSON <-> NAT1 (Lecture 4 exercise). A (reasonable reading):

- `owner`: a function if every car has one owner (total); not injective (one person owns many cars).
- `child`: **not** a function (a parent can have several children).
- `child~`: maps a person to their parents, so **not** a function (two parents).
- `mother`: a function (one mother each), total if everyone has one recorded; not injective (siblings share a mother).
- `birthday`: total function; not injective; not surjective.
- `PassportNo`: partial function (not everyone has a passport), injective if numbers are unique.

**Q6.** Write "R is reflexive and transitive on A" in relational algebra. A: `id(A) <: R & (R ; R) <: R`

**Q7.** Is `(x<y or x<z) & (y<x or y<z) & (z<x or z<y)` satisfiable over the integers? A: The Boolean skeleton looks satisfiable, which is exactly why a theory solver is needed. With real arithmetic, the largest of x, y, z cannot be less than either of the others, so over integers it is **unsatisfiable**.

**Q8.** Write: "every person has a mother" given `mother : PERSON <-> PERSON`. A: `!(p).(p:PERSON => #(m).(m:PERSON & p |-> m : mother))`

##### 6. Mistakes in the slides (do not memorise these wrong)

- Lecture 3: `dom(Favourites) = {Alice, Bob, Ellen}` should be {Alice, Bob, Diane} for that example.
- Lecture 3: "prj1(p) and prj1(p)" should end with `prj2(p)`.
- Lecture 3: the second grid diagonal is called MainDiag again; it is the **off-diagonal**.
- Lecture 4: partial injection written `>+->`; use `>+>`.
- Lecture 4: transitivity restated as "(x,y) and (y,x)"; it should be (x,y) and (y,z).
- Lecture 4: `partialOrder` definition mixes R and RR; anti-symmetry is the intersection with the inverse, `RR /\ RR~ <: id(AA)`.
- Lecture 5: `isOdd(nn) == (nn : NAT & nn mod 2 = 0)` actually defines **even**. Odd is `nn mod 2 = 1`.
- Lecture 5: quantification order slide says "yy:AA" in the second reading; it should be BB.
- Notes: some typos (Janeeta vs Jeneeta); the maplet writing `(Alex, Susan)` is OK in ProB but Atelier B needs `Alex |-> Susan`.

##### 7. Memory tricks

- **Angle points to the set, bar sits against R.** `A <| R`, `R |> B`.
- **Single = keep, double = remove.**
- **Image = values, restriction = pairs.**
- **Arrow switches**: `+` partial, tail `>` injective, head `>>` surjective.
- **`!` with `=>`, `#` with `&`.**
- **RST** for equivalence; swap S for anti-symmetric to get partial order.
- **Inverse = swap; composition = chain; override = right wins.**
- Restate any property as "for each ... there is at most / at least / exactly one ..." and you can decode any function type.

##### 8. Suggested revision plan

1. Day 1: symbol cheat sheet only, then redo the `features` examples from memory.
2. Day 2: function arrows. Draw each type as two boxes with lines.
3. Day 3: logic. Rewrite all property definitions (reflexive, total, injective...) as quantified formulas, then as relational algebra.
4. Day 4: do Section 5 cold, then check against the answers.
5. Day 5: past paper questions, focusing on `<+`, restrictions and the arrow types.
