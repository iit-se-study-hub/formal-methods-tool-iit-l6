## Lecture 1 · Introduction & sets

### Abstract machines: the shape of a B spec

**Key idea:** A B specification is a set of abstract machines. Each has a name, a state (VARIABLES), rules the state must always obey (INVARIANT), a starting state (INITIALISATION) and OPERATIONS.

*Picture:* An abstract machine is like a vending machine: it has a name, a hidden state inside, and buttons (operations) that read or change that state.

**Symbols / words:** `MACHINE`, `SETS`, `VARIABLES`, `INVARIANT`, `INITIALISATION`, `OPERATIONS`

**Slides:** L1-15, L1-16, L1-17, L1-18, L1-19, L1-20

- Think of a vending machine. You can't see the wiring, but it has a **state** (which snacks are left, how much money it holds) and **buttons** that read or change that state. An abstract machine is the same idea written in maths. `[Simple/Lecture]` _(source: L1-15)_
- An abstract machine is similar to a **class** in programming: it encapsulates some data plus the operations on it. It has a **name**, a **local state** (its variables) and an **interface** (its operations). `[Simple/Lecture/Exam]` _(source: L1-15)_
- The main parts (not all are always present): `SETS` — new types · `CONSTANTS` / `PROPERTIES` — fixed values and their rules · `VARIABLES` — the state · `INVARIANT` — rules the state must always satisfy · `INITIALISATION` — starting values · `OPERATIONS` — what you can do. `[Simple/Lecture/Exam]` _(source: L1-17, L1-18)_
  - *Figure:* A cabinet of six drawers, top to bottom: SETS, CONSTANTS / PROPERTIES, VARIABLES, INVARIANT (highlighted), INITIALISATION, OPERATIONS. — The main clauses in order: types, fixed values, state, rules, start values, actions.
- Example from the slide: `INVARIANT spend : NAT & budget : NAT & spend <= budget` with `INITIALISATION spend := 0 || budget := 1000`. The invariant is the rule "never spend more than the budget". `[Lecture/Exam]` _(source: L1-18)_
  - *Figure:* Three gauges with a wall at budget = 1000: spend = 0 and spend = 600 are ticked, spend = 1200 breaks through the wall and is crossed. — spend <= budget: 0 and 600 are valid states, 1200 breaks the invariant.
- **FamilyMeeting** keeps a set `Invited`. The invariant `Invited <: Family` says only family members can be invited. It starts empty (`Invited := {}`), and `addInvite(new)` adds one person with `Invited := Invited \/ {new}`. `[Simple/Lecture/Exam]` _(source: L1-19)_
- **Slide check:** Slide check: this example spells the set `Family` in SETS but `FAMILY` in the precondition. B is case-sensitive, so the two must match. `[Lecture/Exam]` _(source: L1-19)_
- **Check yourself `[Simple/Lecture/Exam]`:** Which clause holds the rule "the number of parked cars never exceeds the number of spaces"?
  - **Answer:** The `INVARIANT`. It lists properties the variables must satisfy in every valid state. _(source: L1-18)_
