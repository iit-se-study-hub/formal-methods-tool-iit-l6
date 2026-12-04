## Lecture 7 · Sequences

### Practice questions: Concatenate, split, insert, remove, filter

#### Q48 — topic: seqmore · from L7-22 · see L7-22

Insert 3 at position 3 of
s = [1,2,4,5].

**Answer:** `((s /|\ 2) <- 3) ^ (s \|/ 2) = [1,2,3,4,5]`.

*Common wrong answers:* `((s /|\ 3) <- 3) ^ (s \|/ 3)` · `(s /|\ 2) ^ (s \|/ 2) <- 3` · `s \/ {3 |-> 3}`

#### Q49 — topic: seqmore · from L7-19 · see L7-19

Why can't you join two sequences with `\/` ?

**Answer:** Sequences are sets of `position|->value` pairs. The union would map position 1 to two values, so it isn't a function and isn't a sequence.

*Common wrong answers:* `\/` only works on sets of numbers, not on sequences · The union always drops the last element of the second sequence it joins · `\/` joins the two sequences in reverse order
