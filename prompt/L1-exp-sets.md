## Lecture 1 · Introduction & sets

### Sets: bags of values

**Key idea:** A set is an unordered collection with no duplicates. {1,2} = {2,1} = {1,1,2,1,2}. In B every element of a set must have the same type.

*Picture:* A set is a bag of marbles: order doesn't matter, and having the same marble twice doesn't count.

**Symbols / words:** `{ }`, `∈  :`, `∉  /:`, `∅  {}`

**Slides:** L1-22, L1-23

- A set is a bag of things. If you tip the bag out, the order you see doesn't matter, and putting the same marble in twice doesn't give you two of it. A thing is either **in** the bag or **not**. `[Simple/Lecture]` _(source: L1-22)_
- So `{1,2} = {2,1} = {1,1,2,1,2}`. All three are the same set with two elements. `[Simple/Lecture/Exam]` _(source: L1-22)_
- Sets are the foundation of all maths. Orderings, functions and so on can all be defined as sets. B still gives you ready-made number sets so you don't have to build numbers from scratch. `[Lecture/Exam]` _(source: L1-22)_
- Sets can contain other sets: `Multiples = {{2,4,6,8}, {3,6,9}, {5}, {7}}`. And `2`, `{2}`, `{{2}}` are **all different things**: a number, a set holding that number, and a set holding that set. `[Simple/Lecture/Exam]` _(source: L1-23)_
  - *Figure:* A block marked 2, a glass box holding it, a bigger box holding that box, and a Multiples box holding four smaller boxes of number tiles. — 2, {2} and {{2}} are three different things; Multiples is a set of sets.
- **B rule:** a set cannot mix types. `{green, 8, {}}` is fine in general maths but **not allowed in B**. This restriction makes sets easier to reason about and type-check. `[Simple/Lecture/Exam]` _(source: L1-23)_
  - *Figure:* A tray of three paint pots marked allowed in B, and a tray holding a paint pot, a number block and an empty box marked not allowed. — One type per set: {red, green, blue} is fine, {green, 8, {}} is not.
- Membership: `x : A` means x ∈ A ("x is in A"); `x /: A` means x ∉ A. The empty set is `{}` (also written ∅). `[Simple/Lecture/Exam]` _(source: L1-25, L1-26)_
  - *Figure:* Whiteboard sketch: bag A holding balls 1, 2, 3; ball 7 outside the bag; an empty bag labelled the empty set. — 3 : A (3 is in A), 7 /: A (7 is not in A), {} is the empty set.
- **Check yourself `[Simple/Lecture/Exam]`:** Is `{3, 3, 1} = {1, 3}` true?
  - **Answer:** Yes. Order doesn't matter and duplicates don't count, so both are the set containing 1 and 3. _(source: L1-22)_
