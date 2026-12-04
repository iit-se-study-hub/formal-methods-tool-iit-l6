## Lecture 8 · Structuring B specifications

### Practice questions: SEES and USES: read-only access

#### Q55 — topic: sees · from L8-47 · see L8-47 *(worked here)*

What is the one difference between
M2 SEES M1 and M2 USES M1?

**Answer:** With `USES`, M1's variables may appear in M2's **INVARIANT** (M2's state may depend on M1's). With `SEES` they can't. Neither can change M1.
