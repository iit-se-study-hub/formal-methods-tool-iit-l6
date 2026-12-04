## Lecture 2 · Sets, constants & variables

### Valid states and the invariant

**Key idea:** The invariant splits all possible states into valid and invalid. Initial states must be valid, and every operation must take a valid state to a valid state.

*Picture:* A plane's invariant: if altitude > 0, every door is closed. Any state that breaks that rule is invalid.

**Symbols / words:** `state`, `valid state`, `invariant`, `initial state`, `safety`

**Slides:** L2-14, L2-15, L2-16, L2-17, L2-18, L2-24

- A system's state is a snapshot of all its variables. For a plane: altitude, cabin pressure, which doors are open. The invariant is the rule that must always hold, e.g. "if altitude > 0 then every door is closed". `[Simple/Lecture]` _(source: L2-15)_
- The big picture on the slide: an outer ring of **invalid states** (red, break the invariant), inside it the **valid states** (green), and inside those the **initial states** (blue). Good operations hop green → green; an error operation jumps green → red. `[Simple/Lecture/Exam]` _(source: L2-14)_
  - *Figure:* Target diagram: red outer ring of invalid states, green valid states, blue initial state, green arrows between valid states and a dashed red arrow out to an invalid one. — Good operations keep you inside the green; an error operation jumps into the red.
- The whole goal: if **(1)** you start in a valid state and **(2)** every operation preserves validity, then the system is **always** valid. In this module there is a single initial state. `[Simple/Lecture/Exam]` _(source: L2-15, L2-17)_
- Stack with a maximum size. Invariant: `0 ≤ number of items ≤ maxSize`. The start state is the empty stack (valid). **Push** is only allowed when not full and **pop** only when not empty; otherwise you would reach an invalid state. Those conditions become the operations' preconditions. `[Simple/Lecture/Exam]` _(source: L2-16, L2-18)_
  - *Figure:* Comic: a tube taking a third block (allowed), a full tube refusing a fourth (blocked), an empty tube with nothing to take (blocked). — With max size 3, push needs room and pop needs at least one item.
- "Always in a good state" is a safety property. Others exist: **liveness** (we *eventually* reach a goal) and **responsiveness** (whenever X happens, the system eventually reacts). Those need temporal logic. `[Lecture/Exam]` _(source: L2-24)_
- **Check yourself `[Simple/Lecture/Exam]`:** A stack of max size 3 holds 3 items. Why must push have a precondition?
  - **Answer:** Pushing would give 4 items, breaking `items ≤ maxSize` (an invalid state). The precondition "stack not full" blocks the operation in that state. _(source: L2-18)_
