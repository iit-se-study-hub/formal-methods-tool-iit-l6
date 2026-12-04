## Lecture 5 · Logic

### Satisfiability: SAT, DPLL and SMT (exam points)

**Key idea:** Brute force tries 2^n combinations. SAT solvers like DPLL work on CNF: set forced values (unit clauses, pure literals), simplify, and only guess as a last resort. SMT adds theory solvers for maths like x<y.

**Symbols / words:** `SAT`, `CNF`, `DPLL`, `SMT`

**Slides:** L5-05, L5-06, L5-09, L5-10

- CNF (conjunctive normal form) is a big AND of small ORs: `(A or not B or C) & (not A or D) & B & (C or not D)`. _(source: L5-05)_
- DPLL steps on that formula: **B** stands alone, so B = true → `(A or C) & (not A or D) & (C or not D)`. **C** only appears un-negated, so C = true → `(not A or D)`. **D** only appears un-negated, so D = true → nothing left. **Satisfied!** _(source: L5-06)_
- If neither rule applies, DPLL **guesses** a value and may have to **backtrack** if the guess fails. _(source: L5-05)_
- Predicate formulas like `(x<y or x<z) & (y<x or y<z) & (z<x or z<y)` can be turned into Booleans P1…P6, but the atoms aren't independent (x<y and y<x can't both hold). _(source: L5-09)_
- SMT solvers (Satisfiability Modulo Theories) combine a SAT solver with **theory solvers** (arithmetic, sets). When a theory says "impossible", they add a clause such as `(not P1 or not P3)` and retry. _(source: L5-10)_
- **Check yourself:** In DPLL, why can we set a variable that appears only un-negated to true?
  - **Answer:** Setting it true can only make clauses true, never false, so it never hurts. This is the "pure literal" rule. _(source: L5-06)_
