## Lecture 8 · Structuring B specifications

### Practice questions: Calling included operations safely

#### Q53 — topic: opcalls · from L8-21 · see L8-22 *(worked here)*

M2 INCLUDES M0 with INVARIANT M0_var <= M2_var.
M0_var = 30, M2_var = 100. M0's op adds 100 to M0_var.
Why shouldn't M2 promote it, and what is the fix?

**Answer:** It would make M0_var = 130 > 100 and break M2's invariant. Wrap it: `IF M0_var + 100 <= M2_var THEN M0_modify_M0_var || report := … ELSE report := … END`.
