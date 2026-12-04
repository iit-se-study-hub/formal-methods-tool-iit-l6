## Lecture 2 · Sets, constants & variables

### Variables, invariant, initialisation

**Key idea:** VARIABLES are the state, the INVARIANT says which states are valid, INITIALISATION gives the start state. Separators: ; between declarations, commas in lists, & in predicates, || in initialisation.

*Picture:* A cockpit before take-off: the gauges are the variables, the red zones are the invariant's limits, and every needle at zero is the initialisation.

**Symbols / words:** `VARIABLES`, `INVARIANT`, `INITIALISATION`, `;`, `,`, `&`, `||`

**Slides:** L2-02, L2-12, L2-13

- Three clauses describe the state. **VARIABLES** give the current state, the **INVARIANT** defines the valid states, and **INITIALISATION** defines the starting state. `[Simple/Lecture/Exam]` _(source: L2-02)_
- ColourText example: `VARIABLES foreground, background`, `INVARIANT foreground : Colours & background : Colours`, `INITIALISATION foreground := black || background := white`. `[Simple/Lecture/Exam]` _(source: L2-12)_
- **Slide check:** Slide check: on this slide PROPERTIES ends with a stray `&`, and `black/white` should be `Black/White` to match the SETS clause. `[Lecture/Exam]` _(source: L2-12)_
- **Which separator goes where** (a classic syntax-error source): • `SETS` and `OPERATIONS`: full declarations separated by `;` • `CONSTANTS` and `VARIABLES`: plain lists separated by `,` • `PROPERTIES` and `INVARIANT`: statements joined by `&` • `INITIALISATION`: assignments joined by `||` (parallel composition) `[Simple/Lecture/Exam]` _(source: L2-13)_
  - *Figure:* A code editor showing a machine's clauses with each separator highlighted: semicolons yellow, commas green, ampersands pink, double bars cyan. — ; between declarations, , in lists, & between conditions, || between initial assignments.
- Every variable needs a **type** in the INVARIANT (e.g. `x : NAT`, `S <: PEOPLE`, `r : A <-> B`). Without one, Atelier B's type checker complains. `[Exam]` _(source: L2-12)_
- **Check yourself `[Simple/Lecture/Exam]`:** Which separator joins the predicates in an INVARIANT?
  - **Answer:** `&` (logical and). Every line must be true at once. _(source: L2-13)_
