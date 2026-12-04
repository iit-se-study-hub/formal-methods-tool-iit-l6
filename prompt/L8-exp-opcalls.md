## Lecture 8 · Structuring B specifications

### Calling included operations safely

**Key idea:** Calling an included operation replaces its formal parameters with the actual ones, and its precondition must then be true. A promoted operation must keep the including machine's invariant; if it might not, wrap it in your own operation with an IF.

*Picture:* Pressing a part's button is fine, as long as you meet that part's precondition and your own rules still hold afterwards.

**Symbols / words:** `formal/actual parameter`, `PRE`, `INVARIANT`, `IF`

**Slides:** L8-19, L8-20, L8-21, L8-22

- When an operation of the including machine calls an included one, the **formal** parameters are replaced by the **actual** ones. `opendoor(dd1)` calls `opening(dd1)`, so `dd1` replaces `dd0` in `opening`'s body. `[Simple/Lecture/Exam]` _(source: L8-19)_
  - *Figure:* Locks' opendoor(dd1) calls opening(dd1). Doors defines opening(dd0) with PRE dd0 : DOOR THEN door_position(dd0) := open. An arrow shows dd1 replacing dd0, so the call means PRE dd1 : DOOR THEN door_position(dd1) := open END. opendoor's own PRE already says dd1 : DOOR, so the call is safe. — The actual parameter dd1 replaces the formal dd0, and the caller must make the copied precondition true.
- The included operation's **precondition comes with it**. The caller must guarantee it is true at the call: `opening`'s `dd0 : DOOR` becomes `dd1 : DOOR`, which `opendoor`'s own PRE already ensures. `[Simple/Lecture/Exam]` _(source: L8-20)_
- A promoted operation can **break the including machine's invariant**. In the tutorial, M2 includes M0 with `INVARIANT M0_var <= M2_var`, and M0's `M0_modify_M0_var` does `M0_var := M0_var + 100`, which can push M0_var above M2_var. `[Simple/Lecture/Exam]` _(source: L8-21)_
  - *Figure:* M2's invariant is M0_var <= M2_var. Before: M0_var = 50, M2_var = 120, which holds. Promoting M0_modify_M0_var, which adds 100, gives 150 <= 120, which is false. The wrapper M2_SAFE checks IF M0_var + 100 <= M2_var first; 150 <= 120 is false, so the ELSE branch only sets report and M0_var stays 50. — A promoted operation can break the includer's invariant; a wrapper with an IF checks first.
- Fix: **don't promote it**. Call it inside an M2 operation guarded by the invariant: `report <-- M2_SAFE_M0_modify_M0_var = BEGIN IF M0_var + 100 <= M2_var THEN M0_modify_M0_var || report := M2_INVARIANT_MAINTAINED ELSE report := WOULD_INVALIDATE_M2_INVARIANT END END`. `[Simple/Lecture/Exam]` _(source: L8-22)_
- **Slide check:** Slide check: slide 19 writes the operations with `status(dd1)` and `position(dd0)`. In the Safes machines the variables are `lock_status` and `door_position`. `[Lecture/Exam]` _(source: L8-19)_
- **Check yourself `[Simple/Lecture/Exam]`:** Locks' opendoor(dd1) calls Doors' opening(dd1). Whose job is it to make sure dd1 : DOOR is true?
  - **Answer:** The **caller**, Locks. The included precondition is copied in with `dd1` for `dd0`, and opendoor's own PRE `dd1 : DOOR & lock_status(dd1) = unlocked` guarantees it. _(source: L8-20)_
