## Lecture 8 · Structuring B specifications

### Example: the Registrar (Life, Marriage) (exam points)

**Key idea:** Life records male and female. Marriage USES Life and keeps marriage : male >+> female. Registrar EXTENDS Marriage, INCLUDES Life and PROMOTES born, and adds dies, which removes the person and ends their marriage in one step.

**Symbols / words:** `Life`, `Marriage`, `Registrar`, `>+>`, `dies`

**Slides:** L8-49, L8-50, L8-51, L8-52, L8-53, L8-54, L8-55, L8-56, L8-57

- Three machines and three clauses: **Life** (births, deaths), **Marriage** (`USES Life`: weddings, divorce, who's married to whom), **Registrar** (`EXTENDS Marriage`, `INCLUDES Life`, `PROMOTES born`, plus its own `dies`). _(source: L8-49, L8-57)_
- **Life**: `SETS PERSON; SEX = {boy, girl}`, `male <: PERSON & female <: PERSON & male /\ female = {}` (no one is both). `born(pp, sex)` adds a new person to male or female; `die(pp)` removes them. _(source: L8-51, L8-52)_
- **Marriage** (`USES Life`): `marriage : male >+> female` (partial injection: one partner at a time). `wedding(mm, ff)` needs both unmarried; `part(mm, ff)` removes the pair; `partner(pp)` returns `marriage(pp)` for a husband or `marriage~(pp)` for a wife. The invariant mentions Life's `male` and `female`, which is why it needs **USES**, not SEES. _(source: L8-53, L8-54)_
- **Registrar** promotes `born` but **not** `die`. Its own `dies(pp)` does `die(pp) || IF pp : dom(marriage) THEN part(pp, marriage(pp)) ELSIF pp : ran(marriage) THEN part(marriage~(pp), pp) END`. Plain `die` would leave a dead person in `marriage` and break Marriage's invariant. _(source: L8-55)_
- **Slide check:** Slide check: slide 54 writes `pp <-- partner(pp)`, using the same name for the output and the input. B needs different names, e.g. `res <-- partner(pp)`. _(source: L8-54)_
- **Slide check:** Slide check: slide 50 says "Safes Machine Hierarchy" but shows the Registrar's, and slide 57's diagram calls Marriage's variable `married` where the machine says `marriage`. _(source: L8-50, L8-57)_
- **Check yourself:** Why does Registrar promote born but not die?
  - **Answer:** `born` can't break Marriage's invariant (a new person is unmarried). `die` on a married person would leave them in `marriage` while gone from `male`/`female`. `dies` calls `die` and `part` together to keep it valid. _(source: L8-55)_
