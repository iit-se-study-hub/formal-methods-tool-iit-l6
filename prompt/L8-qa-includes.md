## Lecture 8 · Structuring B specifications

### Practice questions: INCLUDES, PROMOTES and EXTENDS

#### Q51 — topic: includes · from L8-10 · see L8-10 *(worked here)*

M2 INCLUDES M1, and M1 has operations op1, op2, op3.
Which of them can a user of M2 call when M2 has
  (a) no PROMOTES,
  (b) PROMOTES op1,
  (c) EXTENDS M1 instead?

**Answer:** (a) none, (b) only `op1`, (c) all three. In every case M2's own operations may call any of them.

#### Q52 — topic: includes · from L8-13 · see L8-13 *(worked here)*

Inside an M2 operation (M2 INCLUDES M1) you write
  M1_var := M2_var + 10
Is it allowed? What should you do instead?

**Answer:** Not allowed: M2 may only **read** M1's variables. Change M1_var by calling one of M1's own operations.
