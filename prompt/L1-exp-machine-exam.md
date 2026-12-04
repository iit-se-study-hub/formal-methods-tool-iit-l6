## Lecture 1 · Introduction & sets

### Abstract machines: the shape of a B spec (exam points)

**Key idea:** A B specification is a set of abstract machines. Each has a name, a state (VARIABLES), rules the state must always obey (INVARIANT), a starting state (INITIALISATION) and OPERATIONS.

**Symbols / words:** `MACHINE`, `SETS`, `VARIABLES`, `INVARIANT`, `INITIALISATION`, `OPERATIONS`

**Slides:** L1-15, L1-16, L1-17, L1-18, L1-19, L1-20

- An abstract machine is similar to a **class** in programming: it encapsulates some data plus the operations on it. It has a **name**, a **local state** (its variables) and an **interface** (its operations). _(source: L1-15)_
- The main parts (not all are always present): `SETS` — new types · `CONSTANTS` / `PROPERTIES` — fixed values and their rules · `VARIABLES` — the state · `INVARIANT` — rules the state must always satisfy · `INITIALISATION` — starting values · `OPERATIONS` — what you can do. _(source: L1-17, L1-18)_
- Example from the slide: `INVARIANT spend : NAT & budget : NAT & spend <= budget` with `INITIALISATION spend := 0 || budget := 1000`. The invariant is the rule "never spend more than the budget". _(source: L1-18)_
- **FamilyMeeting** keeps a set `Invited`. The invariant `Invited <: Family` says only family members can be invited. It starts empty (`Invited := {}`), and `addInvite(new)` adds one person with `Invited := Invited \/ {new}`. _(source: L1-19)_
- **Slide check:** Slide check: this example spells the set `Family` in SETS but `FAMILY` in the precondition. B is case-sensitive, so the two must match. _(source: L1-19)_
- **Check yourself:** Which clause holds the rule "the number of parked cars never exceeds the number of spaces"?
  - **Answer:** The `INVARIANT`. It lists properties the variables must satisfy in every valid state. _(source: L1-18)_
