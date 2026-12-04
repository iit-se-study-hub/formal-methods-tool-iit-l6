## Lecture 8 · Structuring B specifications

### Practice questions: Example: the Registrar (Life, Marriage)

#### Q56 — topic: registrar · from L8-55 · see L8-55 *(worked here)*

marriage = {P1 |-> P3}. Registrar runs dies(P3).
Which branch of dies runs, and what is marriage afterwards?

**Answer:** P3 is a wife, so `P3 : ran(marriage)`: the ELSIF branch runs `part(marriage~(P3), P3) = part(P1, P3)`. marriage becomes `{}`, and `die(P3)` removes P3 from female.
