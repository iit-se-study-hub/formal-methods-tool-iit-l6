## Lecture 4 · More relations (functions)

### Glossary: symbols and words from Lecture 4 · More relations (functions)

| Word | Maths | Atelier B / ProB ASCII | Meaning | Slide |
| --- | --- | --- | --- | --- |
| function | → | `A --> B` | A relation where each input has at most one output. | L4-03 |
| total function | → | `-->` | A function with a value for every element of the source. | L4-04 |
| partial function | ⇸ | `+->` | A function that may leave some source elements without a value. | L4-04 |
| injective | ↣ | `>->  (>+-> partial)` | One-to-one: no two inputs share an output. | L4-06 |
| surjective | ↠ | `-->>  (+->> partial)` | Onto: every target value is used by some input. | L4-06 |
| bijective | ⤖ | `>->>` | Both injective and surjective: a perfect pairing. | L4-06 |
| equivalence relation | ∼ |  | A reflexive, symmetric, transitive relation. It groups alike things. | L4-17 |
| reflexive |  | `id(A) <: R` | Every element is related to itself. | L4-17 |
| symmetric |  | `R~ = R` | If x relates to y, then y relates to x. | L4-17 |
| anti-symmetric |  | `R /\ R~ <: id(A)` | If x relates to y and y to x, then x = y. | L4-19 |
| transitive |  | `(R ; R) <: R` | If x→y and y→z then x→z. | L4-17 |
| partial order | ≤ |  | A reflexive, anti-symmetric, transitive relation. It lets you sort, though some pairs may not be comparable. | L4-19 |
| lexicographic |  |  | Dictionary order: compare the first items; if they're equal, compare the next, and so on. | L4-20 |
| pullback |  | `f ; R ; f~` | Copying a structure from B onto A through a function f : A --> B. | L4-21 |
| definitions |  | `DEFINITIONS name(x) == …` | Shorthand macros for long expressions, used in invariants and preconditions. | L4-24 |
