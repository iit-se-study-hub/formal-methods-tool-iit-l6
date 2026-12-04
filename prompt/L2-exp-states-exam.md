## Lecture 2 · Sets, constants & variables

### Valid states and the invariant (exam points)

**Key idea:** The invariant splits all possible states into valid and invalid. Initial states must be valid, and every operation must take a valid state to a valid state.

**Symbols / words:** `state`, `valid state`, `invariant`, `initial state`, `safety`

**Slides:** L2-14, L2-15, L2-16, L2-17, L2-18, L2-24

- The big picture on the slide: an outer ring of **invalid states** (red, break the invariant), inside it the **valid states** (green), and inside those the **initial states** (blue). Good operations hop green → green; an error operation jumps green → red. _(source: L2-14)_
- The whole goal: if **(1)** you start in a valid state and **(2)** every operation preserves validity, then the system is **always** valid. In this module there is a single initial state. _(source: L2-15, L2-17)_
- Stack with a maximum size. Invariant: `0 ≤ number of items ≤ maxSize`. The start state is the empty stack (valid). **Push** is only allowed when not full and **pop** only when not empty; otherwise you would reach an invalid state. Those conditions become the operations' preconditions. _(source: L2-16, L2-18)_
- "Always in a good state" is a safety property. Others exist: **liveness** (we *eventually* reach a goal) and **responsiveness** (whenever X happens, the system eventually reacts). Those need temporal logic. _(source: L2-24)_
- **Check yourself:** A stack of max size 3 holds 3 items. Why must push have a precondition?
  - **Answer:** Pushing would give 4 items, breaking `items ≤ maxSize` (an invalid state). The precondition "stack not full" blocks the operation in that state. _(source: L2-18)_
