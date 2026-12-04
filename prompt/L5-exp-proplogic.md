## Lecture 5 · Logic

### Propositional logic and truth tables

**Key idea:** Propositional logic: true/false variables joined by & (and), or, not, => (implies), <=> (iff). Truth tables give the value. P => Q is only false when P is true and Q is false.

*Picture:* Switches are true/false values; the bulb is the formula. Logic tells you when the bulb lights.

**Symbols / words:** `&  ∧`, `or  ∨`, `not  ¬`, `=>  ⇒`, `<=>  ⇔`

**Slides:** L5-02, L5-03, L5-04

- Light switches are either on or off. A proposition is a statement that is either **true** or **false**, like "it is raining". Logic lets you combine them, as in "raining **and** cold". `[Simple/Lecture]` _(source: L5-03)_
  - *Figure:* Left: proposition P "it is raining" is true, shown as a switch that is on; proposition Q "it is cold" is false, a switch that is off. Right: switches wired to a bulb. P & Q in series: the bulb stays off (F). P or Q in parallel: the bulb lights (T). not P flips it: off (F). — Each proposition is a switch: on = true, off = false. & needs both switches on, or needs just one, not flips the answer.
- Operators (maths / ASCII): ∧ `&` and · ∨ `or` or · ¬ `not` not · ⇒ `=>` implies · ⇔ `<=>` if and only if. `[Simple/Lecture/Exam]` _(source: L5-02)_
  - *Figure:* Table of the five operators with their maths symbol, ASCII spelling in B, spoken word, when each is true and when it is false: and, or, not, implies, if and only if. — One meaning, three spellings. In B you type the ASCII: &, or, not, =>, <=>.
- The truth table from the slide (P1, P2 →): **T,T** → not P1 = F, & = T, or = T, => = T, <=> = T · **T,F** → F, F, T, **F**, F · **F,T** → T, F, T, T, F · **F,F** → T, F, F, T, T. `[Simple/Lecture/Exam]` _(source: L5-04)_
  - *Figure:* Coloured truth table for P1 and P2 with columns not P1, P1 & P2, P1 or P2, P1 => P2 and P1 <=> P2. The single odd cell is ringed in the &, or and => columns. — & is T only for T,T; or is F only for F,F; => is F only for T,F; <=> is T when the two match.
- The one people get wrong is `=>`. Think of a rule a police officer checks: "if you drive, you must have a licence". It is only **broken** when you drive without a licence. If you aren't driving, the rule says nothing about you, so it can't be broken, and the result is true. `[Simple/Lecture/Exam]` _(source: L5-04)_
  - *Figure:* Truth table for the rule if you drive, you must have a licence, one cartoon per row: driving with a licence, driving without a licence (stopped by a police officer), walking with a licence, and a child walking with no licence. Only driving without a licence breaks the rule. — P => Q is only false when P is true and Q is false: driving without a licence. If you aren't driving, the rule can't be broken.
- Evaluating is recursive: evaluate the parts, then apply the operator. A single variable takes its value straight from the valuation. For `P1 op P2`, first evaluate P1 and P2, then look up op in the truth table. `A & B or C` is ambiguous: it could mean `(A & B) or C` or `A & (B or C)`. Precedence decides (`&` before `or`), so B reads it as `(A & B) or C`. The two readings can give different answers: try `A = F, B = F, C = T`. The first gives T, the second gives F. If in doubt, **use brackets**. `[Lecture/Exam]` _(source: L5-04)_
  - *Figure:* Two evaluation trees for A & B or C with A = F, B = F, C = T. Left, (A & B) or C, which precedence picks: & gives F, then or gives T. Right, A & (B or C): or gives T, then & gives F. — Evaluate bottom-up. A & B or C means (A & B) or C, because & binds before or; the other bracketing can give a different answer.
- Satisfiable: at least one valuation makes F true. Valid: every valuation makes F true. **Unsatisfiable**: no valuation makes F true. Each valuation is one row of the truth table, so look down F's column: some T means satisfiable, all T means valid, no T means unsatisfiable. For example, `A & B` is satisfiable (A = B = T) but not valid, `A or not A` is valid, and `A & not A` is unsatisfiable. Link between them: F is valid exactly when `not F` is unsatisfiable, because flipping an all-T column gives an all-F column. With n variables the table has 2ⁿ rows, which is why big formulas need a SAT solver. `[Simple/Lecture/Exam]` _(source: L5-03)_
  - *Figure:* Three truth tables: A & B has one T row (satisfiable, not valid); A or not A is T in every row (valid); A & not A is F in every row (unsatisfiable). Below: F is valid exactly when not F is unsatisfiable. — Some T in F's column: satisfiable. All T: valid. No T: unsatisfiable. F is valid exactly when not F is unsatisfiable.
- **Check yourself `[Simple/Lecture/Exam]`:** P is false, Q is false. What is P => Q?
  - **Answer:** **True.** An implication is only false when the left side is true and the right side is false. _(source: L5-04)_
