## Lecture 5 · Logic

### Glossary: symbols and words from Lecture 5 · Logic

| Word | Maths | Atelier B / ProB ASCII | Meaning | Slide |
| --- | --- | --- | --- | --- |
| proposition |  |  | A statement that is either true or false. | L5-03 |
| predicate logic |  |  | Logic whose basic statements are about data (x < y, x : S) instead of plain true/false variables. | L5-07 |
| truth table |  |  | A table giving a formula's value for every combination of true/false inputs. | L5-04 |
| implies | ⇒ | `=>` | "If P then Q". Only false when P is true and Q is false. | L5-04 |
| precedence |  |  | Which operator is applied first when there are no brackets (like × before + in arithmetic). | L5-04 |
| valuation |  |  | A choice of true or false for every variable. | L5-03 |
| satisfiable |  |  | True for at least one valuation. | L5-03 |
| valid |  |  | True for every valuation. (Also: a "valid state" is one that satisfies the invariant.) | L5-03 |
| cnf |  |  | Conjunctive normal form: an AND of clauses, where each clause is an OR of variables or their negations. | L5-05 |
| dpll |  |  | A SAT algorithm: set forced values (unit clauses, pure variables), simplify, and guess and backtrack only when stuck. | L5-05 |
| sat |  |  | The Boolean satisfiability problem: can this formula be made true? | L5-05 |
| smt |  |  | Satisfiability Modulo Theories: a SAT solver plus theory solvers for arithmetic, sets and so on. | L5-10 |
| quantifier |  |  | "For all" (∀) or "there exists" (∃). | L5-11 |
| universal | ∀ | `!(x).(x:S => P)` | "For all": P holds for every x in S. | L5-11 |
| existential | ∃ | `#(x).(x:S & P)` | "There exists": P holds for at least one x in S. | L5-11 |
