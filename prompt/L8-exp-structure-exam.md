## Lecture 8 · Structuring B specifications

### Why split a spec into several machines (exam points)

**Key idea:** A real system's state has many parts. Give each part its own machine, then join them with structuring clauses. INCLUDES, PROMOTES and EXTENDS give **control**; SEES and USES give **read-only** access.

**Symbols / words:** `INCLUDES`, `PROMOTES`, `EXTENDS`, `SEES`, `USES`

**Slides:** L8-02, L8-04, L8-05, L8-06, L8-07, L8-08, L8-10, L8-11

- Most systems have a state made of many parts (sub-states, sub-sub-states…). Good practice is **modularisation**: model each part with its own B machine, and let one machine join them. The bank safes split into `Doors`, `Locks`, `Keys` and `Safes`. _(source: L8-04, L8-05, L8-26)_
- Why bother? **Modularity** gives separation of concerns, separate proof obligations, easier understanding and reuse. **Abstraction** gives information hiding and keeps specification apart from implementation. _(source: L8-06)_
- Two families. **Control** (M2 may change M1's state, but only through M1's operations): INCLUDES, PROMOTES, EXTENDS. **Read only** (M2 may look and call enquiry operations, never change M1): USES, SEES. _(source: L8-08, L8-10, L8-11)_
- **Check yourself:** Which structuring clauses let M2 change M1's state?
  - **Answer:** `INCLUDES` (with or without `PROMOTES`) and `EXTENDS`. `SEES` and `USES` are read only. _(source: L8-08)_
