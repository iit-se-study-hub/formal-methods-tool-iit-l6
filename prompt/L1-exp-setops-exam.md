## Lecture 1 · Introduction & sets

### Set operations (exam points)

**Key idea:** Union \/ joins, intersection /\ keeps what's shared, difference - removes, card counts. <: is subset, <<: is strict subset.

**Symbols / words:** `∪  \/`, `∩  /\`, `−  -`, `card`, `⊆  <:`, `⊂  <<:`

**Slides:** L1-24, L1-25

- With `A = {1,2,3,4,5}` and `B = {1,4,9}`: `A \/ B = {1,2,3,4,5,9}`, `A /\ B = {1,4}`, `A - B = {2,3,5}`, `B - A = {9}`, `card(A) = 5`, `card(B) = 3`. _(source: L1-24)_
- Subset `A <: B` (⊆): every element of A is also in B. Strict subset `A <<: B` (⊂): a subset **and** not equal. Negated forms: `A /<: B` (⊈): A is not a subset of B, so at least one element of A is not in B · `A /<<: B` (⊄): A is not a strict subset of B; this is true if A is not a subset of B at all, or if A equals B. _(source: L1-25)_
- With `A = {1,2,3,4,5}`, `B = {1,4}`: `3 : A` but `3 /: B`; `B <<: A` (so also `B <: A`); `A /<: B`; `A <: A` is true but `A <<: A` is false. _(source: L1-25)_
- Exam trap: `A - B` and `B - A` are usually different. And `card` counts **distinct** elements only. _(source: L1-24)_
- **Check yourself:** B = {1,4,7,9,10}, C = {2,4,6}. What is B \/ C?
  - **Answer:** `{1,2,4,6,7,9,10}`. List every element from either set once. _(source: L1-29)_
