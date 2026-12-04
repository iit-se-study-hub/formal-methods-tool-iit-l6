## Lecture 5 · Logic

### Practice questions: Satisfiability: SAT, DPLL and SMT

#### Q41 — topic: sat · from L5-06 · see L5-06

Run DPLL on
  (A or not B or C) &
  (not A or D) &
  B &
  (C or not D).

**Answer:** B is a unit clause, so B = T. C is pure, so C = T. D is pure, so D = T. Nothing is left, so the formula is **satisfiable** (A can be anything).

*Common wrong answers:* Unsatisfiable, because setting B = T forces a contradiction · Satisfiable, but only with A = T and B = F · Satisfiable, but only when every variable is false
