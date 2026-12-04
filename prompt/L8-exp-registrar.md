## Lecture 8 · Structuring B specifications

### Example: the Registrar (Life, Marriage)

**Key idea:** Life records male and female. Marriage USES Life and keeps marriage : male >+> female. Registrar EXTENDS Marriage, INCLUDES Life and PROMOTES born, and adds dies, which removes the person and ends their marriage in one step.

*Picture:* A registry office: births and deaths in one book, marriages in another, and a registrar who keeps both books in step.

**Symbols / words:** `Life`, `Marriage`, `Registrar`, `>+>`, `dies`

**Slides:** L8-49, L8-50, L8-51, L8-52, L8-53, L8-54, L8-55, L8-56, L8-57

- Three machines and three clauses: **Life** (births, deaths), **Marriage** (`USES Life`: weddings, divorce, who's married to whom), **Registrar** (`EXTENDS Marriage`, `INCLUDES Life`, `PROMOTES born`, plus its own `dies`). `[Simple/Lecture/Exam]` _(source: L8-49, L8-57)_
  - *Figure:* Registrar contains Marriage (marriage : male >+> female, with wedding, part and partner all promoted by EXTENDS) and Life (male, female <: PERSON, with born promoted and die hidden). An arrow shows Marriage USES Life. Registrar's own operation dies calls part and die. Registrar's interface: wedding, part, partner, born, dies. — Registrar EXTENDS Marriage, INCLUDES Life with PROMOTES born, and Marriage USES Life.
- **Life**: `SETS PERSON; SEX = {boy, girl}`, `male <: PERSON & female <: PERSON & male /\ female = {}` (no one is both). `born(pp, sex)` adds a new person to male or female; `die(pp)` removes them. `[Simple/Lecture/Exam]` _(source: L8-51, L8-52)_
- **Marriage** (`USES Life`): `marriage : male >+> female` (partial injection: one partner at a time). `wedding(mm, ff)` needs both unmarried; `part(mm, ff)` removes the pair; `partner(pp)` returns `marriage(pp)` for a husband or `marriage~(pp)` for a wife. The invariant mentions Life's `male` and `female`, which is why it needs **USES**, not SEES. `[Simple/Lecture/Exam]` _(source: L8-53, L8-54)_
  - *Figure:* male = {PERSON1, PERSON2}, female = {PERSON3, PERSON4}, marriage maps PERSON1 to PERSON3 and PERSON2 to PERSON4, a partial injection. Checks: wedding(PERSON1, PERSON4) cannot run because PERSON1 is already married; partner(PERSON4) gives PERSON2; part(PERSON2, PERSON4) can run; wedding(PERSON3, PERSON1) cannot because PERSON3 is not male. — marriage : male >+> female: each person has at most one partner.
- **Registrar** promotes `born` but **not** `die`. Its own `dies(pp)` does `die(pp) || IF pp : dom(marriage) THEN part(pp, marriage(pp)) ELSIF pp : ran(marriage) THEN part(marriage~(pp), pp) END`. Plain `die` would leave a dead person in `marriage` and break Marriage's invariant. `[Simple/Lecture/Exam]` _(source: L8-55)_
  - *Figure:* Before: male = {PERSON1, PERSON2}, marriage = {PERSON1 |-> PERSON3, PERSON2 |-> PERSON4}. Only Life's die(PERSON1): male = {PERSON2} but marriage still contains PERSON1 |-> PERSON3, so Marriage's invariant is broken. Registrar's dies(PERSON1) runs die(PERSON1) || part(PERSON1, PERSON3), leaving male = {PERSON2} and marriage = {PERSON2 |-> PERSON4}, and the invariant holds. — die alone would leave a dead husband married; dies ends the marriage in the same step.
- **Slide check:** Slide check: slide 54 writes `pp <-- partner(pp)`, using the same name for the output and the input. B needs different names, e.g. `res <-- partner(pp)`. `[Lecture/Exam]` _(source: L8-54)_
- **Slide check:** Slide check: slide 50 says "Safes Machine Hierarchy" but shows the Registrar's, and slide 57's diagram calls Marriage's variable `married` where the machine says `marriage`. `[Lecture/Exam]` _(source: L8-50, L8-57)_
- **Check yourself `[Simple/Lecture/Exam]`:** Why does Registrar promote born but not die?
  - **Answer:** `born` can't break Marriage's invariant (a new person is unmarried). `die` on a married person would leave them in `marriage` while gone from `male`/`female`. `dies` calls `die` and `part` together to keep it valid. _(source: L8-55)_
