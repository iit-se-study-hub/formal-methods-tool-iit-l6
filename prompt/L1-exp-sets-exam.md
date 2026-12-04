## Lecture 1 · Introduction & sets

### Sets: bags of values (exam points)

**Key idea:** A set is an unordered collection with no duplicates. {1,2} = {2,1} = {1,1,2,1,2}. In B every element of a set must have the same type.

**Symbols / words:** `{ }`, `∈  :`, `∉  /:`, `∅  {}`

**Slides:** L1-22, L1-23

- So `{1,2} = {2,1} = {1,1,2,1,2}`. All three are the same set with two elements. _(source: L1-22)_
- Sets are the foundation of all maths. Orderings, functions and so on can all be defined as sets. B still gives you ready-made number sets so you don't have to build numbers from scratch. _(source: L1-22)_
- Sets can contain other sets: `Multiples = {{2,4,6,8}, {3,6,9}, {5}, {7}}`. And `2`, `{2}`, `{{2}}` are **all different things**: a number, a set holding that number, and a set holding that set. _(source: L1-23)_
- **B rule:** a set cannot mix types. `{green, 8, {}}` is fine in general maths but **not allowed in B**. This restriction makes sets easier to reason about and type-check. _(source: L1-23)_
- Membership: `x : A` means x ∈ A ("x is in A"); `x /: A` means x ∉ A. The empty set is `{}` (also written ∅). _(source: L1-25, L1-26)_
- **Check yourself:** Is `{3, 3, 1} = {1, 3}` true?
  - **Answer:** Yes. Order doesn't matter and duplicates don't count, so both are the set containing 1 and 3. _(source: L1-22)_
