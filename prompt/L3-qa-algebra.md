## Lecture 3 · Relations

### Practice questions: Relational algebra: identity, composition, inverse

#### Q29 — topic: algebra · from L3-23 · see L3-23

parent : Person <-> Person
parent = {amy |-> carl,
          ben |-> carl,
          carl |-> dora}

Read `amy |-> carl` as "amy's parent is carl".

You have two tools:
**`R ; S`** joins two steps. If `x |-> y` is in R and `y |-> z` is in S, then `x |-> z` is in `R ; S`.
**`R~`** turns every pair round. So `parent~` has `carl |-> amy`, read as "carl's child is amy".

Using only parent, `;` and `~`, write:
**grandparent**, which must contain `amy |-> dora` (amy's grandparent is dora).
**sibling**, which must contain `amy |-> ben` (amy and ben have the same parent).

Hint: draw amy → carl → dora and ask which way each step goes.

**Answer:** `grandparent = parent ; parent`. Step 1 `amy |-> carl` (parent), step 2 `carl |-> dora` (parent), so `amy |-> dora`. On this data `grandparent = {amy |-> dora, ben |-> dora}`.
`sibling = parent ; parent~`. Step 1 `amy |-> carl` (amy's parent), step 2 `carl |-> ben` (one of carl's children, from `parent~`), so `amy |-> ben`.
Common mistakes: `parent~ ; parent~` goes child-wards twice, so it gives grandchildren (`dora |-> amy`). `parent~ ; parent` goes to a child and back up, so it pairs people who share a child. Putting both lists in one set and chaining two parent pairs (ben → carl → dora) gives a grandparent, not a sibling.
**Working out `parent ; parent~` in full.** Keep the two lists apart. Step 1 is always a pair from parent. Step 2 is **every** pair from `parent~` that starts where step 1 ended, and you keep all of them.
`parent~ = {carl |-> amy, carl |-> ben, dora |-> carl}`.
So `sibling = {amy |-> amy, amy |-> ben, ben |-> amy, ben |-> ben, carl |-> carl}`. The self-pairs appear because going up and back down can land on yourself. The lecture accepts that.

*Common wrong answers:* `grandparent = parent ; parent~` · `sibling = parent ; parent` · `grandparent = parent \/ parent` · `sibling = parent /\ parent~` · `grandparent = parent~ ; parent~` · `sibling = parent~`

#### Q30 — topic: algebra · from L3-24 · see L3-24

plaintiffs : Lawsuit <-> People
defendants : Lawsuit <-> People
attorney : People <-> People

How to read the pairs:
`case1 |-> pat` in plaintiffs: pat is suing in case1.
`case1 |-> dee` in defendants: dee is being sued in case1.
`pat |-> lee` in attorney: lee is pat's lawyer.

Rule: no lawyer may act for people on **both sides** of the same lawsuit.
This data breaks it, because lee acts for both pat and dee in case1:

plaintiffs = {case1 |-> pat}
defendants = {case1 |-> dee}
attorney = {pat |-> lee,
            dee |-> lee}

Write the rule as one equation, using `;` and `/\`.

**Answer:** `(plaintiffs ; attorney) /\ (defendants ; attorney) = {}`.
`plaintiffs ; attorney` goes lawsuit → plaintiff → their lawyer, so it gives `lawsuit |-> lawyer of the suing side`. Here that is `{case1 |-> lee}`.
`defendants ; attorney` does the same for the side being sued: `{case1 |-> lee}`.
`/\` keeps the pairs found in both: a lawyer on both sides of the same case. The rule says there must be none, so the result must be `{}`. Here it is `{case1 |-> lee}`, so the rule is broken.
Common mistake: `ran(plaintiffs ; attorney) /\ ran(defendants ; attorney) = {}` drops the lawsuit. It would also ban a lawyer who acts for a plaintiff in one case and a defendant in a different case, which is allowed.

*Common wrong answers:* `(plaintiffs ; attorney) \/ (defendants ; attorney) = {}` · `(plaintiffs /\ defendants) ; attorney /= {}` · `plaintiffs ; attorney = defendants ; attorney`

#### Q46 — topic: algebra · from T7-02 · see L3-22 *(worked here)*

A graph is stored as a relation. Each pair `x |-> y` is a one-way road from x to y.

RR = {a |-> b, b |-> c}

Write a definition `symmetric(RR) == …` that makes every road two-way: keep all of RR's pairs and also add each pair turned round.
For this RR the result should be `{a |-> b, b |-> a, b |-> c, c |-> b}`.

Which right-hand side does that?

**Answer:** `symmetric(RR) == (RR \/ RR~)`.
`RR~` turns every pair round: `{b |-> a, c |-> b}`. `\/` keeps the original pairs and adds those, giving all four.
Why the others fail on this RR: `RR /\ RR~` keeps only roads that are already two-way, so `{}`. `RR ; RR~` goes along a road and back, so `{a |-> a, b |-> b}`. `RR~` alone loses the original directions: `{b |-> a, c |-> b}`.
(`==` is how a DEFINITIONS clause names a formula.)

*Common wrong answers:* `symmetric(RR) == (RR /\ RR~)` · `symmetric(RR) == (RR ; RR~)` · `symmetric(RR) == RR~`
