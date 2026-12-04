## Lecture 8 · Structuring B specifications

### Practice questions: Example: the bank safes (4 machines)

#### Q54 — topic: safes · from L8-35 · see L8-36 *(worked here)*

Safes: unlocks(k2) = d2, keys_in = {k2},
d2 is closed and unlocked.
Can extract(k2, d2) run? Why does the rule exist?

**Answer:** No: `extract` needs `lock_status(d2) = locked`. Otherwise d2 would be unlocked with its key out, breaking `lock_status~[{unlocked}] <: unlocks[keys_in]`.
