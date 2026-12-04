## Lecture 4 · More relations (functions)

### Equivalence relations and partial orders

**Key idea:** Equivalence = reflexive + symmetric + transitive (groups alike things). Partial order = reflexive + ANTI-symmetric + transitive (lets you sort).

*Picture:* Sorting socks by colour: socks in the same pile are 'equivalent'. That's what an equivalence relation does.

**Symbols / words:** `reflexive`, `symmetric`, `anti-symmetric`, `transitive`, `id(A) <: R`, `R;R <: R`, `DEFINITIONS`

**Slides:** L4-17, L4-18, L4-19, L4-20, L4-21, L4-22, L4-23, L4-24

- This topic is about relations from a set to **itself**, `R : X<->X`, like "is friends with" on PERSON. We test R with a few yes/no **properties**, and two combinations have names. An equivalence relation **groups** alike things, like socks sorted into colour piles. A partial order **sorts** things into before/after, like **getting dressed**: socks before shoes, trousers before shoes, a shirt before a jacket. It is only **partial** because some pairs have no order: socks and shirt can go on either way round. `[Simple/Lecture]` _(source: L4-17, L4-19)_
  - *Figure:* Left: socks sorted into piles by colour, an equivalence (same pile = equivalent). Right: getting dressed as a partial order: underwear before trousers before shoes, socks before shoes, shirt before jacket, and no order between socks and shirt. — An equivalence groups alike things (R S T); a partial order says what comes before what (R A T), and some pairs, like socks and shirt, have no order.
- Each property is a test you can do by **scanning the list of pairs**. Here is what to look for in each one. `[Simple/Lecture/Exam]` _(source: L4-17, L4-19)_

| Test | Look for | It fails if |
| --- | --- | --- |
| Reflexive | a loop `(x,x)` for **every** x in the set | any x is missing its loop |
| Symmetric | every `(x,y)` has its flip `(y,x)` | some `(x,y)` has no `(y,x)` |
| Anti-symmetric | no pair has its flip, except loops | both `(x,y)` and `(y,x)` are there with x ≠ y |
| Transitive | every chain `(x,y), (y,z)` has the shortcut `(x,z)` | a chain is missing its shortcut |

- **Worked example**: A = {1,2,3} and R = {(1,1),(2,2),(3,3),(1,2),(2,1)}. Run the four tests one by one. R, S and T pass, so R is an **equivalence**, and its groups are {1, 2} and {3}. `[Simple/Lecture/Exam]` _(source: L4-17)_

| Test | What you check | Result |
| --- | --- | --- |
| Reflexive | `(1,1)`, `(2,2)`, `(3,3)` are all there | ✓ pass |
| Symmetric | `(1,2)` has `(2,1)`; loops are their own flip | ✓ pass |
| Anti-symmetric | `(1,2)` and `(2,1)` are both there, and 1 ≠ 2 | ✗ fail |
| Transitive | `(1,2), (2,1)` needs `(1,1)`: there. `(2,1), (1,2)` needs `(2,2)`: there | ✓ pass |

- **Equivalence** `R : X<->X` needs **all three** properties below. Each row is one test, and R must pass every row. When it does, the set splits into **groups** (equivalence classes): everyone in a group relates to everyone else in it, and to no one outside it. `[Simple/Lecture/Exam]` _(source: L4-17)_
  - *Figure:* Four panels: self-loops (reflexive), arrows both ways (symmetric), a to b to c with a dashed a to c (transitive), and socks sorted into colour piles. — Reflexive, symmetric and transitive together sort a set into groups.

| Property | Rule in B | What it means (x ~ y = same birthday month) |
| --- | --- | --- |
| Reflexive | `(x,x) : R` | everyone relates to themselves: Ann ~ Ann |
| Symmetric | `(x,y) : R => (y,x) : R` | it works both ways: Ann ~ Bob, so Bob ~ Ann |
| Transitive | `(x,y) : R & (y,z) : R => (x,z) : R` | chains carry through: Ann ~ Bob and Bob ~ Cat, so Ann ~ Cat |

- The easiest way to make an equivalence: pick a **feature** with a total function `f : A --> B`, like age bracket, colour or timestamp. Then say `x ~ y` exactly when `f(x) = f(y)`, meaning "same feature". This always passes all three tests. You share your own feature (R). If mine equals yours, yours equals mine (S). If Ann matches Bob and Bob matches Cat, then Ann matches Cat (T). `[Lecture/Exam]` _(source: L4-18)_
  - *Figure:* f maps people to age brackets: Ann (19) and Cat (17) to teens, Bob (23) and Eve (21) to 20s, Dan (34) to 30s. The equivalence groups are Ann ~ Cat, Bob ~ Eve, and Dan alone. — x ~ y exactly when f(x) = f(y): people with the same age bracket land in the same group.
- **Partial order** (written ≤) also needs three properties, but the **middle one changes**: anti-symmetric instead of symmetric. In the example, x ≤ y means "x goes on before y, or x is y" when getting dressed. `[Simple/Lecture/Exam]` _(source: L4-19)_
  - *Figure:* Left: getting dressed as a partial order (underwear before trousers before shoes, socks before shoes, shirt before jacket, socks and shirt unordered) with the three rules Reflexive, Antisymmetric and Transitive. Right: the subsets of {1, 2} ordered by <:, where {1} and {2} can't be compared. Bottom: equivalence is R S T, partial order is R A T. — A partial order sorts things: check R, A and T. It's partial because some pairs, like socks and shirt or {1} and {2}, can't be compared. Equivalence differs only in the middle rule (Symmetric instead of Antisymmetric).

| Property | Rule in B | What it means (getting dressed) |
| --- | --- | --- |
| Reflexive | `(x,x) : R` | every item counts as ≤ itself: socks ≤ socks |
| Anti-symmetric | `(x,y) : R & (y,x) : R => x = y` | two different items can't each go before the other: socks go before shoes, so shoes never go before socks |
| Transitive | `(x,y) : R & (y,z) : R => (x,z) : R` | underwear ≤ trousers and trousers ≤ shoes, so underwear ≤ shoes |

- **Symmetric and anti-symmetric are not opposites.** Symmetric: every arrow has its way back. Anti-symmetric: no arrow between two **different** things has its way back. Loops `(x,x)` are fine in both, so a relation can be both, or neither. `[Simple/Lecture/Exam]` _(source: L4-17, L4-19)_

| R on {1,2,3} | Symmetric? | Anti-symmetric? |
| --- | --- | --- |
| `{(1,2),(2,1)}` | ✓ every pair has its flip | ✗ 1 and 2 point both ways |
| `{(1,2)}` | ✗ `(2,1)` is missing | ✓ no two-way pair |
| `{(1,1),(2,2)}` | ✓ loops are their own flip | ✓ there are only loops |
| `{(1,2),(2,1),(2,3)}` | ✗ `(3,2)` is missing | ✗ 1 and 2 point both ways |

- Examples of partial orders. The usual ≤ on numbers: every pair can be compared (3 ≤ 7), so it is even a **total** order. "x divides y" on {1,2,3,4,6}: 2 divides 4, but 2 and 3 don't divide each other, so they can't be compared and the order is only **partial**. Dictionary (lexicographic) order on sequences: find the first place they differ. So `(1,3,2,5,7) < (1,3,3,1,8)`, because 2 < 3 in position 3. `[Lecture/Exam]` _(source: L4-20)_
  - *Figure:* Diagram of 1, 2, 3, 4, 6 ordered by divides: 1 at the bottom, 2 and 3 above it, 4 above 2, 6 above 2 and 3. — x ≤ y means x divides y; 2 and 3 can't be compared, so the order is partial.
- Pullback means **borrowing** a structure from another set. Tasks have times, `f : TASK --> TIME`, and times are ordered by ≤ (call it R). Then `f ; R ; f~` orders the **tasks**. Read it as a path: start at task t1, go along f to its time, along R to a time that is the same or later, then back along `f~` to a task t2 with that time. So t1 comes before t2 exactly when t1's time ≤ t2's time. `[Lecture/Exam]` _(source: L4-21)_
  - *Figure:* Tasks t1, t2, t3 map by f to times 09:00, 10:30, 09:00, ordered by ≤. The pullback f ; R ; f~ on tasks gives t1 |-> t2 and t3 |-> t2 (09:00 ≤ 10:30), t1 |-> t3 and t3 |-> t1 (same time), and each task to itself. — Go along f, compare with R, come back with f~: tasks inherit the order of their times.
- In B you can also write each property **without x and y**, as one formula about the whole relation R on set A. `[Simple/Lecture/Exam]` _(source: L4-22)_
  - *Figure:* Four cards: reflexive id(A) <: R (every x has a loop), symmetric R~ = R (every arrow has its way back), anti-symmetric R /\ R~ <: id(A) (no two-way arrow between different x, y), transitive (R ; R) <: R (x→y→z gives a shortcut x→z). — Each property is one short formula; equivalence is R S T, partial order is R A T.

| Property | B formula | Read it as |
| --- | --- | --- |
| Reflexive | `id(A) <: R` | all the loops `(x,x)` are inside R |
| Symmetric | `R~ = R` | flip every arrow and you get R back |
| Anti-symmetric | `R /\ R~ <: id(A)` | arrows that go both ways can only be loops |
| Transitive | `(R ; R) <: R` | every two-step path already has a one-step shortcut |

- **Slide check:** Slide check: slides 22–23 print transitivity with "(y,x)" (should be (y,z)) and anti-symmetry with `R / R~` (should be `R /\ R~`). `[Lecture/Exam]` _(source: L4-22, L4-23)_
- DEFINITIONS give names to long conditions: `even(nn) == ((nn mod 2) = 0)`, then use `partialOrder(myOrder, NAT)` in an invariant. `[Lecture/Exam]` _(source: L4-24)_
  - *Figure:* A DEFINITIONS block with even(nn) == ((nn mod 2) = 0) and partialOrder(RR, AA) defined by four conditions. It is used as INVARIANT partialOrder(myOrder, NAT) and PRE even(n). A note: the slide's last line uses R instead of the parameter RR. — == gives a long condition a short name, used in PRE, INVARIANT or PROPERTIES; the slide's (R ; R) <: R should read (RR ; RR) <: RR.
- **Check yourself `[Simple/Lecture/Exam]`:** A = {1,2,3}, R = {(1,1),(2,2),(3,3),(1,2)}. Equivalence?
  - **Answer:** No. It is reflexive and transitive, but **not symmetric**: (1,2) is there without (2,1). (In fact it is a partial order.) _(source: EQ-01)_
- **Check yourself `[Simple/Lecture/Exam]`:** A = {1,2,3}, R = {(1,2),(2,1)}. Which of the four tests does it pass?
  - **Answer:** Only **symmetric**. Not reflexive: there are no loops at all. Not anti-symmetric: 1 and 2 point both ways. Not transitive: the chain (1,2), (2,1) needs the shortcut (1,1), which is missing. _(source: EQ-02)_
