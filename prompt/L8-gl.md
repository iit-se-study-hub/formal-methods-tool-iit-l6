## Lecture 8 · Structuring B specifications

### Glossary: symbols and words from Lecture 8 · Structuring B specifications

| Word | Maths | Atelier B / ProB ASCII | Meaning | Slide |
| --- | --- | --- | --- | --- |
| includes |  | `M2 INCLUDES M1` | M2 takes in M1's data and can call M1's operations inside its own, but M1's operations are not on M2's interface. M1 may have at most one includer. | L8-10 |
| promotes |  | `PROMOTES op1, op2` | After INCLUDES: puts the listed operations of the included machine on the including machine's interface. They must keep its invariant. | L8-15 |
| extends |  | `M2 EXTENDS M1` | INCLUDES with every operation of M1 promoted. M1's invariant becomes part of M2's. | L8-17 |
| sees |  | `M2 SEES M1` | Read-only access: M2 may read M1's sets, constants and variables (not in its INVARIANT) and call its enquiry operations. M2 can't change M1. | L8-42 |
| uses |  | `M2 USES M1` | Like SEES, but M2's INVARIANT may also mention M1's variables, so M2's state can depend on M1's. | L8-44 |
| enquiry operation |  |  | An operation that only reports something and does not change the machine's state. SEES and USES may call only these. | L8-42 |
| interface |  |  | The operations of a machine that the outside world can call: its own, plus any it promotes or gets through EXTENDS. | L8-10 |
| bijection |  | `>->>` | A total function that is both injective and surjective: every element on each side is paired with exactly one on the other. | L8-35 |
