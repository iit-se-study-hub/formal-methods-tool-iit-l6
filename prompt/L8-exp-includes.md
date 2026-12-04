## Lecture 8 · Structuring B specifications

### INCLUDES, PROMOTES and EXTENDS

**Key idea:** M2 INCLUDES M1: M2 gets M1's data and can call M1's operations, but none of them appear on M2's interface. PROMOTES lists the ones that should. EXTENDS promotes them all. A machine can be included or extended by at most one machine.

*Picture:* M1 sits inside M2. The clause decides which of M1's buttons are wired to M2's outside.

**Symbols / words:** `INCLUDES`, `PROMOTES`, `EXTENDS`, `interface`

**Slides:** L8-10, L8-12, L8-13, L8-14, L8-15, L8-16, L8-17, L8-18, L8-23, L8-24

- M1 is a part built into M2. With `INCLUDES`, M1's operations are buttons **inside the case**: M2 can press them, users can't. `PROMOTES` wires chosen buttons to the outside. `EXTENDS` wires **all** of them out. `[Simple/Lecture/Exam]` _(source: L8-10, L8-12, L8-16, L8-18)_
  - *Figure:* Three panels, each with M1 inside M2 and M1 operations M1_Op1 to M1_Op4. INCLUDES: none of them reach M2's edge, so M2's interface is just M2_op. INCLUDES with PROMOTES M1_Op1, M1_Op2: those two are wired out. EXTENDS: all four are wired out. — M2 can call every M1 operation inside its own; the clause only decides which ones outsiders can call.
- `M2 INCLUDES M1`: M1 is written **independently** and can't mention anything in M2. M2's invariant and operations can **read** M1's state and **call** M1's operations. M1's sets, constants and variables become the **included** ones of M2; M2's own are its **native** ones. `[Simple/Lecture/Exam]` _(source: L8-13, L8-14)_
- M2 **can't assign** to M1's variables. `M1_var := M2_var + 10` inside an M2 operation is **illegal**. In the Safes example, Locks can't write `door_position(dd1) := open`; it calls Doors' operation `opening(dd1)`. `[Simple/Lecture/Exam]` _(source: L8-13, L8-34)_
  - *Figure:* Code editor for Locks, which includes Doors. The line door_position(dd1) := open is crossed out as not allowed. The line opening(dd1) is marked allowed: it calls Doors' own operation, so Doors checks its own precondition. — M2 may read M1's variables but changes them only by calling M1's operations.
- `PROMOTES op1, op2` (after `INCLUDES`) adds just those included operations to M2's interface. Because they are now **M2's** operations, they must be shown to **preserve M2's invariant** too. `[Simple/Lecture/Exam]` _(source: L8-15, L8-16)_
- `EXTENDS` is a special case of `INCLUDES` where **every** operation of M1 is promoted. M1's invariant becomes part of M2's, M2 can read M1's variables directly, and still updates them only through M1's operations. `[Simple/Lecture/Exam]` _(source: L8-17, L8-18)_
- **Rule:** a machine may be included (or extended) by **at most one** machine, so two controllers can't break each other's invariant. In slide 23, nobody else may INCLUDE or EXTEND `Machine_One`, `Machine_Two` or `Machine_Three`, but `TopLevel` itself may be included elsewhere. `[Simple/Lecture/Exam]` _(source: L8-13, L8-23, L8-24)_
  - *Figure:* TopLevel extends Machine_One and includes Machine_Two and Machine_Three. A machine called Other trying to include Machine_Three is crossed out, because Machine_Three already has an includer. A machine called Bigger may include TopLevel. — Each machine has at most one includer or extender, but the top machine can itself be included.
- One machine can use several clauses at once: `TopLevel EXTENDS Machine_One INCLUDES Machine_Two, Machine_Three PROMOTES M_Two_Op_1, M_Three_Op_3, M_Three_Op_4`. Its interface is its own operations, all of Machine_One's, and the three promoted ones. `[Exam]` _(source: L8-23)_
- **Check yourself `[Simple/Lecture/Exam]`:** M2 INCLUDES M1 but has no PROMOTES. Can a user of M2 call M1's operations directly?
  - **Answer:** No. M2's own operations can call them, but they are not on M2's interface. Use `PROMOTES` (some) or `EXTENDS` (all) to expose them. _(source: L8-10)_
