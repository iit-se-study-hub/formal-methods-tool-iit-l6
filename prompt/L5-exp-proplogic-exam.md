## Lecture 5 · Logic

### Propositional logic and truth tables (exam points)

**Key idea:** Propositional logic: true/false variables joined by & (and), or, not, => (implies), <=> (iff). Truth tables give the value. P => Q is only false when P is true and Q is false.

**Symbols / words:** `&  ∧`, `or  ∨`, `not  ¬`, `=>  ⇒`, `<=>  ⇔`

**Slides:** L5-02, L5-03, L5-04

- Operators (maths / ASCII): ∧ `&` and · ∨ `or` or · ¬ `not` not · ⇒ `=>` implies · ⇔ `<=>` if and only if. _(source: L5-02)_
- The truth table from the slide (P1, P2 →): **T,T** → not P1 = F, & = T, or = T, => = T, <=> = T · **T,F** → F, F, T, **F**, F · **F,T** → T, F, T, T, F · **F,F** → T, F, F, T, T. _(source: L5-04)_
- The one people get wrong is `=>`. Think of a rule a police officer checks: "if you drive, you must have a licence". It is only **broken** when you drive without a licence. If you aren't driving, the rule says nothing about you, so it can't be broken, and the result is true. _(source: L5-04)_
- Evaluating is recursive: evaluate the parts, then apply the operator. A single variable takes its value straight from the valuation. For `P1 op P2`, first evaluate P1 and P2, then look up op in the truth table. `A & B or C` is ambiguous: it could mean `(A & B) or C` or `A & (B or C)`. Precedence decides (`&` before `or`), so B reads it as `(A & B) or C`. The two readings can give different answers: try `A = F, B = F, C = T`. The first gives T, the second gives F. If in doubt, **use brackets**. _(source: L5-04)_
- Satisfiable: at least one valuation makes F true. Valid: every valuation makes F true. **Unsatisfiable**: no valuation makes F true. Each valuation is one row of the truth table, so look down F's column: some T means satisfiable, all T means valid, no T means unsatisfiable. For example, `A & B` is satisfiable (A = B = T) but not valid, `A or not A` is valid, and `A & not A` is unsatisfiable. Link between them: F is valid exactly when `not F` is unsatisfiable, because flipping an all-T column gives an all-F column. With n variables the table has 2ⁿ rows, which is why big formulas need a SAT solver. _(source: L5-03)_
- **Check yourself:** P is false, Q is false. What is P => Q?
  - **Answer:** **True.** An implication is only false when the left side is true and the right side is false. _(source: L5-04)_
