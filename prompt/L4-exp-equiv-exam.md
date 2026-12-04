## Lecture 4 · More relations (functions)

### Equivalence relations and partial orders (exam points)

**Key idea:** Equivalence = reflexive + symmetric + transitive (groups alike things). Partial order = reflexive + ANTI-symmetric + transitive (lets you sort).

**Symbols / words:** `reflexive`, `symmetric`, `anti-symmetric`, `transitive`, `id(A) <: R`, `R;R <: R`, `DEFINITIONS`

**Slides:** L4-17, L4-18, L4-19, L4-20, L4-21, L4-22, L4-23, L4-24

- Each property is a test you can do by **scanning the list of pairs**. Here is what to look for in each one. _(source: L4-17, L4-19)_

| Test | Look for | It fails if |
| --- | --- | --- |
| Reflexive | a loop `(x,x)` for **every** x in the set | any x is missing its loop |
| Symmetric | every `(x,y)` has its flip `(y,x)` | some `(x,y)` has no `(y,x)` |
| Anti-symmetric | no pair has its flip, except loops | both `(x,y)` and `(y,x)` are there with x ≠ y |
| Transitive | every chain `(x,y), (y,z)` has the shortcut `(x,z)` | a chain is missing its shortcut |

- **Worked example**: A = {1,2,3} and R = {(1,1),(2,2),(3,3),(1,2),(2,1)}. Run the four tests one by one. R, S and T pass, so R is an **equivalence**, and its groups are {1, 2} and {3}. _(source: L4-17)_

| Test | What you check | Result |
| --- | --- | --- |
| Reflexive | `(1,1)`, `(2,2)`, `(3,3)` are all there | ✓ pass |
| Symmetric | `(1,2)` has `(2,1)`; loops are their own flip | ✓ pass |
| Anti-symmetric | `(1,2)` and `(2,1)` are both there, and 1 ≠ 2 | ✗ fail |
| Transitive | `(1,2), (2,1)` needs `(1,1)`: there. `(2,1), (1,2)` needs `(2,2)`: there | ✓ pass |

- **Equivalence** `R : X<->X` needs **all three** properties below. Each row is one test, and R must pass every row. When it does, the set splits into **groups** (equivalence classes): everyone in a group relates to everyone else in it, and to no one outside it. _(source: L4-17)_

| Property | Rule in B | What it means (x ~ y = same birthday month) |
| --- | --- | --- |
| Reflexive | `(x,x) : R` | everyone relates to themselves: Ann ~ Ann |
| Symmetric | `(x,y) : R => (y,x) : R` | it works both ways: Ann ~ Bob, so Bob ~ Ann |
| Transitive | `(x,y) : R & (y,z) : R => (x,z) : R` | chains carry through: Ann ~ Bob and Bob ~ Cat, so Ann ~ Cat |

- The easiest way to make an equivalence: pick a **feature** with a total function `f : A --> B`, like age bracket, colour or timestamp. Then say `x ~ y` exactly when `f(x) = f(y)`, meaning "same feature". This always passes all three tests. You share your own feature (R). If mine equals yours, yours equals mine (S). If Ann matches Bob and Bob matches Cat, then Ann matches Cat (T). _(source: L4-18)_
- **Partial order** (written ≤) also needs three properties, but the **middle one changes**: anti-symmetric instead of symmetric. In the example, x ≤ y means "x goes on before y, or x is y" when getting dressed. _(source: L4-19)_

| Property | Rule in B | What it means (getting dressed) |
| --- | --- | --- |
| Reflexive | `(x,x) : R` | every item counts as ≤ itself: socks ≤ socks |
| Anti-symmetric | `(x,y) : R & (y,x) : R => x = y` | two different items can't each go before the other: socks go before shoes, so shoes never go before socks |
| Transitive | `(x,y) : R & (y,z) : R => (x,z) : R` | underwear ≤ trousers and trousers ≤ shoes, so underwear ≤ shoes |

- **Symmetric and anti-symmetric are not opposites.** Symmetric: every arrow has its way back. Anti-symmetric: no arrow between two **different** things has its way back. Loops `(x,x)` are fine in both, so a relation can be both, or neither. _(source: L4-17, L4-19)_

| R on {1,2,3} | Symmetric? | Anti-symmetric? |
| --- | --- | --- |
| `{(1,2),(2,1)}` | ✓ every pair has its flip | ✗ 1 and 2 point both ways |
| `{(1,2)}` | ✗ `(2,1)` is missing | ✓ no two-way pair |
| `{(1,1),(2,2)}` | ✓ loops are their own flip | ✓ there are only loops |
| `{(1,2),(2,1),(2,3)}` | ✗ `(3,2)` is missing | ✗ 1 and 2 point both ways |

- Examples of partial orders. The usual ≤ on numbers: every pair can be compared (3 ≤ 7), so it is even a **total** order. "x divides y" on {1,2,3,4,6}: 2 divides 4, but 2 and 3 don't divide each other, so they can't be compared and the order is only **partial**. Dictionary (lexicographic) order on sequences: find the first place they differ. So `(1,3,2,5,7) < (1,3,3,1,8)`, because 2 < 3 in position 3. _(source: L4-20)_
- Pullback means **borrowing** a structure from another set. Tasks have times, `f : TASK --> TIME`, and times are ordered by ≤ (call it R). Then `f ; R ; f~` orders the **tasks**. Read it as a path: start at task t1, go along f to its time, along R to a time that is the same or later, then back along `f~` to a task t2 with that time. So t1 comes before t2 exactly when t1's time ≤ t2's time. _(source: L4-21)_
- In B you can also write each property **without x and y**, as one formula about the whole relation R on set A. _(source: L4-22)_

| Property | B formula | Read it as |
| --- | --- | --- |
| Reflexive | `id(A) <: R` | all the loops `(x,x)` are inside R |
| Symmetric | `R~ = R` | flip every arrow and you get R back |
| Anti-symmetric | `R /\ R~ <: id(A)` | arrows that go both ways can only be loops |
| Transitive | `(R ; R) <: R` | every two-step path already has a one-step shortcut |

- **Slide check:** Slide check: slides 22–23 print transitivity with "(y,x)" (should be (y,z)) and anti-symmetry with `R / R~` (should be `R /\ R~`). _(source: L4-22, L4-23)_
- DEFINITIONS give names to long conditions: `even(nn) == ((nn mod 2) = 0)`, then use `partialOrder(myOrder, NAT)` in an invariant. _(source: L4-24)_
- **Check yourself:** A = {1,2,3}, R = {(1,1),(2,2),(3,3),(1,2)}. Equivalence?
  - **Answer:** No. It is reflexive and transitive, but **not symmetric**: (1,2) is there without (2,1). (In fact it is a partial order.) _(source: EQ-01)_
- **Check yourself:** A = {1,2,3}, R = {(1,2),(2,1)}. Which of the four tests does it pass?
  - **Answer:** Only **symmetric**. Not reflexive: there are no loops at all. Not anti-symmetric: 1 and 2 point both ways. Not transitive: the chain (1,2), (2,1) needs the shortcut (1,1), which is missing. _(source: EQ-02)_
