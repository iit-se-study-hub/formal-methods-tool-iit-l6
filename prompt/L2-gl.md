## Lecture 2 · Sets, constants & variables

### Glossary: symbols and words from Lecture 2 · Sets, constants & variables

| Word | Maths | Atelier B / ProB ASCII | Meaning | Slide |
| --- | --- | --- | --- | --- |
| enumerated set |  | `S = {a, b, c}` | A set whose elements are listed by name when declared. Like an enum. | L2-05 |
| enum |  |  | A programming type with a fixed list of named values, e.g. enum Day {MON, TUE…}. | L2-05 |
| deferred set |  | `SETS S` | A set given only a name; its elements are decided later. | L2-06 |
| derived sets |  |  | Sets built from other sets in CONSTANTS/PROPERTIES using ∪, ∩, ×, POW and so on. | L2-09 |
| constant |  | `CONSTANTS` | A named value that never changes. Its rules go in PROPERTIES. | L2-09 |
| properties |  | `PROPERTIES` | The clause that states facts about the constants, joined by &. | L2-09 |
| variable |  | `VARIABLES` | Part of the machine's state that operations can change. | L2-12 |
| state |  |  | A snapshot of all the variables' values at one moment. | L2-15 |
| invariant |  | `INVARIANT` | Rules the variables must satisfy in every valid state. It also gives each variable its type. | L2-15 |
| valid state |  |  | A state where the invariant is true. | L2-14 |
| initial state |  | `INITIALISATION` | The state the machine starts in. It must be valid. | L2-15 |
| initialisation |  | `INITIALISATION` | Gives starting values to every variable, joined with \|\|. | L2-12 |
| operation |  | `OPERATIONS` | Something you can do to the machine: query or change its state. | L2-20 |
| preconditions |  | `PRE … THEN … END` | What must be true before an operation may run. If it is false, the operation can't be called. | L2-18 |
| precondition |  | `PRE … THEN … END` | What must be true before an operation may run. If it is false, the operation can't be called. | L2-18 |
| postcondition |  |  | What is true after the operation: which state changed and what was output. | L2-19 |
| parameter |  |  | An input to an operation, written in brackets after its name. | L2-20 |
| output |  | `out <-- op` | A value an operation returns, named before <--. | L2-20 |
| parallel composition |  | `\|\|` | Do several assignments at the same time. Each one reads the old values. | L2-22 |
| skip |  | `SKIP` | The "do nothing" statement. | L2-22 |
| safety property |  |  | "Nothing bad ever happens", i.e. the system always stays in a good state. | L2-24 |
| liveness |  |  | "Something good eventually happens", i.e. a goal state is eventually reached. | L2-24 |
| temporal logic |  |  | Logic with operators about time, like "eventually" and "always". | L2-24 |
