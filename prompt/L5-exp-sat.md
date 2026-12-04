## Lecture 5 · Logic

### Satisfiability: SAT, DPLL and SMT

**Key idea:** Brute force tries 2^n combinations. SAT solvers like DPLL work on CNF: set forced values (unit clauses, pure literals), simplify, and only guess as a last resort. SMT adds theory solvers for maths like x<y.

*Picture:* SAT solving is cracking a combination lock: you could try every combination, or reason cleverly to rule most out.

**Symbols / words:** `SAT`, `CNF`, `DPLL`, `SMT`

**Slides:** L5-05, L5-06, L5-09, L5-10

- Is there **any** way to make this formula true? With n switches there are 2ⁿ combinations, which is fine for 3 but impossible for the thousands of variables in a real CPU model. So tools reason cleverly instead. `[Simple/Lecture]` _(source: L5-05)_
  - *Figure:* A small robot faces a giant wall of light switches. Table: 3 variables give 8 rows, 10 give 1,024, 20 give about a million, 100 give about 10^30, thousands give about 10^301. — Rows double with every variable (2ⁿ), so trying them all is hopeless for real systems. SAT tools reason instead.
- CNF (conjunctive normal form) is a big AND of small ORs: `(A or not B or C) & (not A or D) & B & (C or not D)`. `[Lecture/Exam]` _(source: L5-05)_
  - *Figure:* The formula (A or not B or C) & (not A or D) & B & (C or not D) drawn as four blue clause boxes joined by &. Panels define literal, clause and CNF, and say every clause must be true, each needing one true literal. — Each blue box is a clause (literals joined by or); the boxes are joined by &. The formula is true when every box has at least one true literal.
- DPLL steps on that formula: **B** stands alone, so B = true → `(A or C) & (not A or D) & (C or not D)`. **C** only appears un-negated, so C = true → `(not A or D)`. **D** only appears un-negated, so D = true → nothing left. **Satisfied!** `[Simple/Lecture/Exam]` _(source: L5-06)_
  - *Figure:* Flowchart from the full formula: B = T, then C = T, then D = T, ending in satisfied. — DPLL: set forced values, simplify, repeat.
- If neither rule applies, DPLL **guesses** a value and may have to **backtrack** if the guess fails. `[Lecture/Exam]` _(source: L5-05)_
  - *Figure:* DPLL on (A or B) & (not B or C) & (not A or not C) & (not A or C). Guess A = T: C is forced to be both F and T, a conflict. Backtrack to A = F: B = T and C = T are forced, a solution. — Guess A = T and the clauses force C both ways, so backtrack; A = F leads to the solution A = F, B = T, C = T.
- Predicate formulas like `(x<y or x<z) & (y<x or y<z) & (z<x or z<y)` can be turned into Booleans P1…P6, but the atoms aren't independent (x<y and y<x can't both hold). `[Lecture/Exam]` _(source: L5-09)_
  - *Figure:* Atoms x<y, x<z, y<x, y<z, z<x, z<y become P1 to P6. A SAT solver alone might pick P1 = T and P3 = T, meaning x<y and y<x, which is impossible. The fix is the extra clause (not P1 or not P3). — Turning atoms into P1…P6 loses the link between them: x<y and y<x can't both be true, so a clause like (not P1 or not P3) must be added.
- SMT solvers (Satisfiability Modulo Theories) combine a SAT solver with **theory solvers** (arithmetic, sets). When a theory says "impossible", they add a clause such as `(not P1 or not P3)` and retry. `[Lecture/Exam]` _(source: L5-10)_
  - *Figure:* Loop: the SAT solver proposes P1 = T, P3 = T, P5 = T; the theory solver asks whether x<y and y<x can both be true; it says no, so the clause (not P1 or not P3) is added and the SAT solver retries, until the theory says yes. — The SAT solver proposes, the theory solver checks it against real maths; each “impossible” becomes a new clause.
- **Check yourself `[Simple/Lecture/Exam]`:** In DPLL, why can we set a variable that appears only un-negated to true?
  - **Answer:** Setting it true can only make clauses true, never false, so it never hurts. This is the "pure literal" rule. _(source: L5-06)_
