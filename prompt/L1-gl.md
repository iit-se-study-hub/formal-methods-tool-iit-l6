## Lecture 1 · Introduction & sets

### Glossary: symbols and words from Lecture 1 · Introduction & sets

| Word | Maths | Atelier B / ProB ASCII | Meaning | Slide |
| --- | --- | --- | --- | --- |
| formal methods |  |  | Using maths and logic to describe software exactly, so you can check it is correct before or instead of only testing it. | L1-14 |
| formal specification |  |  | An exact, maths-based description of what a system must do (not how). More abstract than code, more precise than UML. | L1-14 |
| specification |  |  | A description of what the system should do. In B it is written as abstract machines. | L1-14 |
| b-method |  |  | The formal method used on this module. Specs are built from abstract machines written in AMN. | L1-15 |
| atelier b |  |  | The editor and type checker for B machines. Ctrl+T forces a type check. | L1-21 |
| prob |  |  | The B simulator ("animator"). It lets you run operations step by step and only offers operations whose precondition holds. | L1-21 |
| ambiguous |  |  | Can be read in more than one way. Natural-language requirements often are. | L1-10 |
| abstract |  |  | Leaving out implementation details and keeping only what matters. | L1-14 |
| encapsulates |  |  | Bundles data together with the operations that use it, hiding the inside from everyone else. Like a class. | L1-15 |
| abstract machine |  |  | A B "module" with a name, a hidden state (variables) and operations. Similar to a class. | L1-15 |
| sil |  |  | Safety Integrity Level (SIL1–SIL4), a safety rating for railways, cars and similar. SIL4 is about 100,000 years mean time to failure. | L1-13 |
| eal |  |  | Evaluation Assurance Level (EAL1–EAL7), a security rating, e.g. for banking systems. | L1-13 |
| set | { } | `{ }` | An unordered bag of values with no duplicates. In B all elements must have the same type. | L1-22 |
| elements |  |  | The things inside a set. Also called members. | L1-22 |
| empty set | ∅ | `{}` | The set with nothing in it. | L1-26 |
| membership | ∈ / ∉ | `x : A   x /: A` | Whether x is in A (or not). | L1-25 |
| union | ∪ | `A \/ B` | Everything in A or B (or both). | L1-24 |
| intersection | ∩ | `A /\ B` | Only what is in both A and B. | L1-24 |
| difference | ∖ | `A - B` | What is in A but not in B. | L1-24 |
| cardinality | \|A\| | `card(A)` | How many elements a set has. | L1-24 |
| subset | ⊆ | `A <: B` | Everything in A is also in B. A can equal B. | L1-25 |
| strict subset | ⊂ | `A <<: B` | A subset that is smaller than B (not equal). | L1-25 |
| power set | ℙ(A) | `POW(A)` | The set of all subsets of A. If A has n elements it has 2ⁿ. | L1-26 |
| cartesian product | A × B | `A * B` | The set of all pairs (a,b) with a from A and b from B. | L1-26 |
| set comprehension |  | `{x \| x:A & P}` | A set described by a rule: all x in A for which P is true. | L1-26 |
| range interval |  | `m..n` | All whole numbers from m to n, both ends included. | L1-26 |
| nat | ℕ | `NAT` | Natural numbers starting at 0: 0, 1, 2, … | L1-27 |
| nat1 | ℕ₁ | `NAT1` | Natural numbers starting at 1: 1, 2, 3, … | L1-27 |
| integer | ℤ | `INTEGER` | All whole numbers, negatives included. | L1-27 |
