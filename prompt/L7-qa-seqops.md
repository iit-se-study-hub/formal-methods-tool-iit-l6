## Lecture 7 · Sequences

### Practice questions: front, tail, insert, and a stack machine

#### Q50 — topic: seqops · from L7-16 · see L7-16

Write pop for a stack stored in a sequence,
with the back as the top.

**Answer:** `res <-- pop = PRE stack /= [] THEN stack := front(stack) || res := last(stack) END`.

*Common wrong answers:* `PRE stack /= [] THEN stack := tail(stack) || res := first(stack) END` · `PRE stack = [] THEN stack := front(stack) || res := last(stack) END` · `BEGIN stack := front(stack) || res := last(front(stack)) END`
