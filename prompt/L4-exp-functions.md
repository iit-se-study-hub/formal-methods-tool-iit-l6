## Lecture 4 · More relations (functions)

### Functions: total and partial

**Key idea:** A function is a relation where each left value has at most ONE right value. Total (-->): every element of the source has one. Partial (+->): some may have none.

*Picture:* A cloakroom: each hook holds exactly one coat. A function gives each input at most one output.

**Symbols / words:** `-->`, `+->`, `f(x)`, `total`, `partial`

**Slides:** L4-02, L4-03, L4-04, L4-05, N4-01

- A function is a relation with a strict rule: **each input gets at most one output**. Your age is a function of you; "favourite colours" is not, because one person may have two. `[Simple/Lecture]` _(source: L4-03, N4-01)_
  - *Figure:* Left: age maps Ann to 19, Bob to 23, Cat to 19, one arrow out of every person, so it is a function. Right: favourite colours maps Ann to both Black and Green, so it is not a function. — Look at the left side: if any input has two outputs, it's a relation but not a function. Sharing an output is fine.
- `f : A --> B` maps each x in A to one value `f(x)` in B. Mathematically f is a set of pairs where **each x occurs exactly once**. Example: `square = {1|->1, 2|->4, 3|->9, …}`. (That's where the `|->` notation comes from.) `[Simple/Lecture/Exam]` _(source: L4-03)_
  - *Figure:* square drawn as arrows 1 → 1, 2 → 4, 3 → 9, 4 → 16, each labelled as a maplet. Beside it: read as a rule f(3) = 9 or as a set 3 |-> 9 : f; each x appears on the left exactly once. — f(3) = 9 and 3 |-> 9 : f say the same thing; in a total function every x appears on the left exactly once.
- Total function `-->`: **every** element of A has a value. Partial function `+->`: some elements may have **no** value. Examples: `age : People --> NAT1` (everyone has an age) and `owns : People +-> Vehicle` (not everyone owns one). `[Simple/Lecture/Exam]` _(source: L4-04, N4-01)_
  - *Figure:* Blueprint panels: 1 with two arrows (not a function), 4 with no arrow (partial), every input with one arrow (total). — Not a function, partial (+->) and total (-->) side by side.
- Partial functions turn up naturally: division by 0 and the minimum of an empty set are undefined. The sequence 2,3,5,7,11 is the finite map `{1|->2, 2|->3, 3|->5, 4|->7, 5|->11}` from NAT1, undefined above 5. `[Lecture/Exam]` _(source: L4-04)_
  - *Figure:* Three cards: x / y works for 10 / 2 but not 10 / 0; min works for {4, 7} but not {}; s(i) for s = 2, 3, 5, 7, 11 works for s(3) but not s(6). Below, the sequence is the finite map {1|->2, …, 5|->11}, a partial function NAT1 +-> NAT. — Division by 0, min of the empty set and positions past the end have no output, so these are partial functions.
- Every total function is also a partial function. "Partial" means unmapped elements are **allowed**, not **required**. So `A --> B` is inside `A +-> B`. `[Simple/Lecture/Exam]` _(source: L4-04)_
  - *Figure:* Nested boxes: A --> B (total functions) inside A +-> B (partial functions) inside A <-> B (relations). With A = {1, 2, 3}: {1|->a, 2|->b, 3|->a} is total, {1|->a, 3|->a} is partial only, {1|->a, 1|->b} is only a relation. — A --> B <: A +-> B <: A <-> B. Partial allows missing inputs; it doesn't require them.
- Allowed patterns (from the notes): a function can be **one-to-one** or **many-to-one**. It can **never** be one-to-many (one input, two outputs). `[Simple/Lecture/Exam]` _(source: N4-01)_
  - *Figure:* Three arrow patterns: one-to-one (1 → a, 2 → b) allowed; many-to-one (1 → a, 2 → a) allowed; one-to-many (1 → a and 1 → b) never allowed. — Many inputs may share an output; one input may never split into two outputs.
- **Check yourself `[Simple/Lecture/Exam]`:** Is {1|->a, 2|->a, 3|->b} a function from {1,2,3,4}? Total or partial?
  - **Answer:** Yes, a function: each input has one output, and two inputs sharing `a` is fine. It is **partial**, because 4 has no value. _(source: L4-04, L4-05)_
