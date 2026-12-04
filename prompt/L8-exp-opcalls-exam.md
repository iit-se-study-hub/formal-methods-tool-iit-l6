## Lecture 8 · Structuring B specifications

### Calling included operations safely (exam points)

**Key idea:** Calling an included operation replaces its formal parameters with the actual ones, and its precondition must then be true. A promoted operation must keep the including machine's invariant; if it might not, wrap it in your own operation with an IF.

**Symbols / words:** `formal/actual parameter`, `PRE`, `INVARIANT`, `IF`

**Slides:** L8-19, L8-20, L8-21, L8-22

- When an operation of the including machine calls an included one, the **formal** parameters are replaced by the **actual** ones. `opendoor(dd1)` calls `opening(dd1)`, so `dd1` replaces `dd0` in `opening`'s body. _(source: L8-19)_
- The included operation's **precondition comes with it**. The caller must guarantee it is true at the call: `opening`'s `dd0 : DOOR` becomes `dd1 : DOOR`, which `opendoor`'s own PRE already ensures. _(source: L8-20)_
- A promoted operation can **break the including machine's invariant**. In the tutorial, M2 includes M0 with `INVARIANT M0_var <= M2_var`, and M0's `M0_modify_M0_var` does `M0_var := M0_var + 100`, which can push M0_var above M2_var. _(source: L8-21)_
- Fix: **don't promote it**. Call it inside an M2 operation guarded by the invariant: `report <-- M2_SAFE_M0_modify_M0_var = BEGIN IF M0_var + 100 <= M2_var THEN M0_modify_M0_var || report := M2_INVARIANT_MAINTAINED ELSE report := WOULD_INVALIDATE_M2_INVARIANT END END`. _(source: L8-22)_
- **Slide check:** Slide check: slide 19 writes the operations with `status(dd1)` and `position(dd0)`. In the Safes machines the variables are `lock_status` and `door_position`. _(source: L8-19)_
- **Check yourself:** Locks' opendoor(dd1) calls Doors' opening(dd1). Whose job is it to make sure dd1 : DOOR is true?
  - **Answer:** The **caller**, Locks. The included precondition is copied in with `dd1` for `dd0`, and opendoor's own PRE `dd1 : DOOR & lock_status(dd1) = unlocked` guarantees it. _(source: L8-20)_
