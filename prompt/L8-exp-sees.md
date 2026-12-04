## Lecture 8 · Structuring B specifications

### SEES and USES: read-only access

**Key idea:** M2 SEES M1 and M2 USES M1 both let M2 read M1's sets, constants and variables and call its enquiry operations, but never change M1. The difference: only USES lets M2's INVARIANT mention M1's variables, so M2's state may depend on M1's.

*Picture:* A shared noticeboard: many people can read it and act on what it says, but none of them can rewrite it.

**Symbols / words:** `SEES`, `USES`, `enquiry operation`, `INVARIANT`

**Slides:** L8-41, L8-42, L8-43, L8-44, L8-45, L8-46, L8-47

- `MACHINE M2 SEES M1` and `MACHINE M2 USES M1`: M2 has **read access** to M1's sets, constants and variables, can call M1's **enquiry** operations (ones that don't change its state), and **can't** change M1. M1 is not under M2's control. `[Simple/Lecture/Exam]` _(source: L8-41, L8-42, L8-46)_
  - *Figure:* Two panels with M2 above M1. In both, M2's operations can read M1's variables and call query_op, but not change_op. In M2 SEES M1, there is no link from M2's INVARIANT to M1's variables, so M2's state cannot depend on M1. In M2 USES M1, a red arrow links M2's INVARIANT to M1's VARIABLES, so M2's state can depend on M1. — SEES and USES give the same read access; only USES links M2's invariant to M1's variables.
- SEES: M1's variables may be read in M2's `INITIALISATION` and operations, but **not in M2's INVARIANT**. So M2's state can't depend on M1's. SEES is often used so that **many** machines can share one component. `[Simple/Lecture/Exam]` _(source: L8-42, L8-43)_
- USES: everything SEES gives, **plus** M1's variables may appear in M2's **INVARIANT** (and on the right of assignments). It captures a relationship between the two machines' states. A machine may appear in several USES clauses. `[Simple/Lecture/Exam]` _(source: L8-44, L8-45, L8-46)_
- With USES, part of M1's invariant has to be **"passed up"** to M2, because M2's invariant now depends on M1's variables. With SEES nothing needs passing up. `[Lecture/Exam]` _(source: L8-47)_
- **Check yourself `[Simple/Lecture/Exam]`:** M2's invariant needs to say `M2_var <= M1_var`, and M2 must not change M1. SEES or USES?
  - **Answer:** `USES`. Only USES lets M2's INVARIANT mention M1's variables. Both forbid changing M1. _(source: L8-47)_
