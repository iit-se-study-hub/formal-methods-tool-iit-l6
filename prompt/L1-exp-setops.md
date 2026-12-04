## Lecture 1 · Introduction & sets

### Set operations

**Key idea:** Union \/ joins, intersection /\ keeps what's shared, difference - removes, card counts. <: is subset, <<: is strict subset.

*Picture:* Two friend groups on two rugs: union is everyone on either rug, intersection is the people in the overlap, and A - B is those only on A's rug.

**Symbols / words:** `∪  \/`, `∩  /\`, `−  -`, `card`, `⊆  <:`, `⊂  <<:`

**Slides:** L1-24, L1-25

- Two friend groups, A and B. **Union** `A \/ B` (∪) is everyone from either group. **Intersection** `A /\ B` (∩) is the people in both. **Difference** `A - B` is A's people who are *not* in B. `[Simple/Lecture]` _(source: L1-24)_
- With `A = {1,2,3,4,5}` and `B = {1,4,9}`: `A \/ B = {1,2,3,4,5,9}`, `A /\ B = {1,4}`, `A - B = {2,3,5}`, `B - A = {9}`, `card(A) = 5`, `card(B) = 3`. `[Simple/Lecture/Exam]` _(source: L1-24)_
  - *Figure:* Four Venn diagrams of A = {1,2,3,4,5} and B = {1,4,9}, shading union, intersection, A minus B and B minus A. — The shaded part is the answer: A \/ B, A /\ B, A - B, B - A.
- Memory trick: `\/` looks like a cup (∪) that holds **everything**. `/\` is the cup upside-down (∩), so only the shared part fits under it. `[Simple/Lecture]` _(source: L1-24)_
- Subset `A <: B` (⊆): every element of A is also in B. Strict subset `A <<: B` (⊂): a subset **and** not equal. Negated forms: `A /<: B` (⊈): A is not a subset of B, so at least one element of A is not in B · `A /<<: B` (⊄): A is not a strict subset of B; this is true if A is not a subset of B at all, or if A equals B. `[Simple/Lecture/Exam]` _(source: L1-25)_
  - *Figure:* Three circle diagrams: B = {1,4} inside A = {1,2,3,4,5}; A on top of itself; A beside B. — B <<: A; A <: A but not A <<: A; A /<: B.
- With `A = {1,2,3,4,5}`, `B = {1,4}`: `3 : A` but `3 /: B`; `B <<: A` (so also `B <: A`); `A /<: B`; `A <: A` is true but `A <<: A` is false. `[Lecture/Exam]` _(source: L1-25)_
- Exam trap: `A - B` and `B - A` are usually different. And `card` counts **distinct** elements only. `[Exam]` _(source: L1-24)_
- **Check yourself `[Simple/Lecture/Exam]`:** B = {1,4,7,9,10}, C = {2,4,6}. What is B \/ C?
  - **Answer:** `{1,2,4,6,7,9,10}`. List every element from either set once. _(source: L1-29)_
