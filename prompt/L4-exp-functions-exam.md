## Lecture 4 · More relations (functions)

### Functions: total and partial (exam points)

**Key idea:** A function is a relation where each left value has at most ONE right value. Total (-->): every element of the source has one. Partial (+->): some may have none.

**Symbols / words:** `-->`, `+->`, `f(x)`, `total`, `partial`

**Slides:** L4-02, L4-03, L4-04, L4-05, N4-01

- `f : A --> B` maps each x in A to one value `f(x)` in B. Mathematically f is a set of pairs where **each x occurs exactly once**. Example: `square = {1|->1, 2|->4, 3|->9, …}`. (That's where the `|->` notation comes from.) _(source: L4-03)_
- Total function `-->`: **every** element of A has a value. Partial function `+->`: some elements may have **no** value. Examples: `age : People --> NAT1` (everyone has an age) and `owns : People +-> Vehicle` (not everyone owns one). _(source: L4-04, N4-01)_
- Partial functions turn up naturally: division by 0 and the minimum of an empty set are undefined. The sequence 2,3,5,7,11 is the finite map `{1|->2, 2|->3, 3|->5, 4|->7, 5|->11}` from NAT1, undefined above 5. _(source: L4-04)_
- Every total function is also a partial function. "Partial" means unmapped elements are **allowed**, not **required**. So `A --> B` is inside `A +-> B`. _(source: L4-04)_
- Allowed patterns (from the notes): a function can be **one-to-one** or **many-to-one**. It can **never** be one-to-many (one input, two outputs). _(source: N4-01)_
- **Check yourself:** Is {1|->a, 2|->a, 3|->b} a function from {1,2,3,4}? Total or partial?
  - **Answer:** Yes, a function: each input has one output, and two inputs sharing `a` is fine. It is **partial**, because 4 has no value. _(source: L4-04, L4-05)_
