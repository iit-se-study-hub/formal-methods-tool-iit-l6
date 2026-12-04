## Lecture 8 · Structuring B specifications

### Why split a spec into several machines

**Key idea:** A real system's state has many parts. Give each part its own machine, then join them with structuring clauses. INCLUDES, PROMOTES and EXTENDS give **control**; SEES and USES give **read-only** access.

*Picture:* One big state, cut into parts: each part gets its own machine, and a top machine joins them.

**Symbols / words:** `INCLUDES`, `PROMOTES`, `EXTENDS`, `SEES`, `USES`

**Slides:** L8-02, L8-04, L8-05, L8-06, L8-07, L8-08, L8-10, L8-11

- Most systems have a state made of many parts (sub-states, sub-sub-states…). Good practice is **modularisation**: model each part with its own B machine, and let one machine join them. The bank safes split into `Doors`, `Locks`, `Keys` and `Safes`. `[Simple/Lecture/Exam]` _(source: L8-04, L8-05, L8-26)_
  - *Figure:* Left: the bank safes' state has three parts: whether each door is open (door_position), whether it is locked (lock_status), and which keys are in a door (keys_in). Right: a tree where Safes includes Locks and Keys, and Locks includes Doors. — One machine per part of the state; Safes joins them.
- Think of Java classes: a big program is a set of classes linked together. A B specification is a set of **abstract machines** linked by structuring clauses. `[Simple/Lecture]` _(source: L8-06, L8-07)_
- Why bother? **Modularity** gives separation of concerns, separate proof obligations, easier understanding and reuse. **Abstraction** gives information hiding and keeps specification apart from implementation. `[Lecture/Exam]` _(source: L8-06)_
- Two families. **Control** (M2 may change M1's state, but only through M1's operations): INCLUDES, PROMOTES, EXTENDS. **Read only** (M2 may look and call enquiry operations, never change M1): USES, SEES. `[Simple/Lecture/Exam]` _(source: L8-08, L8-10, L8-11)_
  - *Figure:* A table with rows INCLUDES, INCLUDES + PROMOTES, EXTENDS, USES and SEES. All five can read M1's variables. Only the first three can change M1's state, through M1's own operations. M1's operations on M2's interface: none, the listed ones, all of them, none, none. M1's variables in M2's invariant: yes for all except SEES. How many machines may do this to M1: one for the first three, many for USES and SEES. — INCLUDES has the most access and control; SEES has the least.
- **Check yourself `[Simple/Lecture/Exam]`:** Which structuring clauses let M2 change M1's state?
  - **Answer:** `INCLUDES` (with or without `PROMOTES`) and `EXTENDS`. `SEES` and `USES` are read only. _(source: L8-08)_
