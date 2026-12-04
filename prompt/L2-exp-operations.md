## Lecture 2 · Sets, constants & variables

### Writing operations: PRE, THEN, outputs, IF

**Key idea:** An operation has a name, optional inputs, optional outputs (out <-- name(in)), a precondition (PRE) that must hold, and a body (THEN) that changes state with :=.

*Picture:* An operation is a guarded switch: the safety cover is the precondition, pressing it runs the body, and the display shows the output.

**Symbols / words:** `PRE … THEN … END`, `<--`, `:=`, `||`, `IF … THEN … ELSE … END`, `SKIP`, `BEGIN … END`

**Slides:** L2-19, L2-20, L2-21, L2-22, L2-23

- Think of an operation as a button with a safety catch. The **precondition** is the catch ("only press when…"). The **body** says what happens when you press it. `[Simple/Lecture]` _(source: L2-20)_
- Questions to ask when specifying an operation. **Pre-condition side:** what are the inputs, and what must be true of them and of the state? **Post-condition side:** what part of the state changes and how, what stays the same, and what are the outputs? `[Simple/Lecture/Exam]` _(source: L2-19)_
- Shape: `out <-- name(in) = PRE condition THEN body END`. No inputs means you drop the brackets entirely. Outputs go before `<--`, and the body assigns them with `:=`. `[Simple/Lecture/Exam]` _(source: L2-20)_
- AMN has three ingredients: **predicate logic** (properties, e.g. invariants and preconditions), **expressions** (data values) and **substitutions** (state changes, like `:=`). `[Lecture/Exam]` _(source: L2-21)_
- Building blocks: multiple assignment `xx,yy,zz := yy,zz,0` (same as `xx:=yy || yy:=zz || zz:=0`), `IF-THEN-ELSE-END`, `SKIP` (do nothing), `BEGIN … END` (a block), and `||` (do in parallel). `[Simple/Lecture/Exam]` _(source: L2-22)_
- `IF C1 THEN S1 ELSIF C2 THEN S2 … ELSE S END` checks the conditions in order and runs the **first** branch whose condition is true. If none are true, it runs ELSE (if there is one). `[Lecture/Exam]` _(source: L2-23)_
  - *Figure:* Flowchart: C1 false leads to C2, C2 true leads to S2 (highlighted); S1 and ELSE: S are the other branches, and all three join at one end. — C1 is false and C2 is true, so only S2 runs.
- From PaperRound: `addNewHouse(newHouse) = PRE newHouse : NAT1 & newHouse /: houseNumbers THEN houseNumbers := houseNumbers \/ {newHouse} END`. The output-only operation is `numbHouses <-- howManyHouses = BEGIN numbHouses := card(houseNumbers) END`. `[Simple/Lecture/Exam]` _(source: PR-01)_
- **PRE vs IF:** if PRE fails, the operation simply **can't be called** (ProB greys it out). An IF inside the body lets the operation run and **report** an error instead (e.g. `report := Error_NotAFamilyMember` in Family.mch). `[Lecture/Exam]` _(source: T5-01)_
  - *Figure:* Left: a button locked under a cover (PRE fails). Right: a pressed button printing an error receipt (IF fails). — PRE false: you can't call it. IF false: it runs and reports the error.
- **Check yourself `[Simple/Lecture/Exam]`:** Write the header of an operation `pop` that returns the top item as `res`.
  - **Answer:** `res <-- pop = PRE stack /= [] THEN … END`. The output goes before `<--`, and there are no input brackets. _(source: L7-16)_
