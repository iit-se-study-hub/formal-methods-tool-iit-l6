## Lecture 2 · Sets, constants & variables

### Variables, invariant, initialisation (exam points)

**Key idea:** VARIABLES are the state, the INVARIANT says which states are valid, INITIALISATION gives the start state. Separators: ; between declarations, commas in lists, & in predicates, || in initialisation.

**Symbols / words:** `VARIABLES`, `INVARIANT`, `INITIALISATION`, `;`, `,`, `&`, `||`

**Slides:** L2-02, L2-12, L2-13

- Three clauses describe the state. **VARIABLES** give the current state, the **INVARIANT** defines the valid states, and **INITIALISATION** defines the starting state. _(source: L2-02)_
- ColourText example: `VARIABLES foreground, background`, `INVARIANT foreground : Colours & background : Colours`, `INITIALISATION foreground := black || background := white`. _(source: L2-12)_
- **Slide check:** Slide check: on this slide PROPERTIES ends with a stray `&`, and `black/white` should be `Black/White` to match the SETS clause. _(source: L2-12)_
- **Which separator goes where** (a classic syntax-error source): • `SETS` and `OPERATIONS`: full declarations separated by `;` • `CONSTANTS` and `VARIABLES`: plain lists separated by `,` • `PROPERTIES` and `INVARIANT`: statements joined by `&` • `INITIALISATION`: assignments joined by `||` (parallel composition) _(source: L2-13)_
- Every variable needs a **type** in the INVARIANT (e.g. `x : NAT`, `S <: PEOPLE`, `r : A <-> B`). Without one, Atelier B's type checker complains. _(source: L2-12)_
- **Check yourself:** Which separator joins the predicates in an INVARIANT?
  - **Answer:** `&` (logical and). Every line must be true at once. _(source: L2-13)_
