## Lecture 3 · Relations

### Picking pairs: restriction and image

**Key idea:** A <| R keeps pairs whose LEFT is in A. R |> B keeps pairs whose RIGHT is in B. <<| and |>> do the opposite (remove). R[A] gives just the right-hand values reached from A.

*Picture:* Restriction is a gate on a belt of pairs: only the pairs that match go through, and R[A] then keeps just the right-hand values.

**Symbols / words:** `<|`, `|>`, `<<|`, `|>>`, `R[A]`, `prj1`, `prj2`, `id`

**Slides:** L3-08, L3-09, L3-10, L3-11, L3-12, L3-13, L3-14, L3-15

- Think of a spreadsheet with two columns (animal, feature). **Restriction** is a filter. Filter on the left column, or filter on the right column. **Anti-restriction** is the same filter set to "is NOT". `[Simple/Lecture]` _(source: L3-12)_
  - *Figure:* A funnel letting only some cards through, next to the features sheet filtered two ways: animal is Crocodile keeps the two Crocodile rows; feature is Wings keeps Bat and Moth. Anti-restriction is the same filter set to is NOT. — Restriction filters on one column and keeps whole rows; anti-restriction (<<|, |>>) removes the matches instead.
- Memory trick from the study notes: the **arrow points at the side the set sits on**. In `A <| R` the set A sits on the left, so you filter by the left value. In `R |> B` the set B sits on the right, so you filter by the right value. A double bar `<<|` / `|>>` means "remove". `[Simple/Lecture]` _(source: L3-12, L3-13)_
  - *Figure:* Four cards: A <| R and A <<| R test the left value x (set on the left); R |> B and R |>> B test the right value y (set on the right). A double bar means remove. — The set sits on the side of the pair you test; a double bar turns keep into remove.
- Domain restriction `A <| R`: keep pairs x|->y where **x ∈ A**. `{Crocodile} <| features = {Crocodile|->Teeth, Crocodile|->Scales}`. `[Simple/Lecture/Exam]` _(source: L3-12)_
  - *Figure:* The features table filtered by {Crocodile} <| features: the two Crocodile rows are kept and the Lion, Bat and Moth rows are struck out, giving {Crocodile |-> Teeth, Crocodile |-> Scales}. — Keep each pair whose left value is in A.
- Range restriction `R |> B`: keep pairs where **y ∈ B**. `features |> {Wings} = {Bat|->Wings, Moth|->Wings}`. `[Simple/Lecture/Exam]` _(source: L3-13)_
  - *Figure:* The features table filtered by features |> {Wings}: only the Bat and Moth rows are kept, giving {Bat |-> Wings, Moth |-> Wings}. — Keep each pair whose right value is in B.
- Domain anti-restriction `A <<| R`: keep pairs where x is **NOT** in A. `{Crocodile, Bat} <<| features = {Lion|->Teeth, Moth|->Wings}`. `[Simple/Lecture/Exam]` _(source: L3-14)_
  - *Figure:* The features table filtered by {Crocodile, Bat} <<| features: the Crocodile and Bat rows are struck out, leaving {Lion |-> Teeth, Moth |-> Wings}. — Drop each pair whose left value is in A; keep the rest.
- Range anti-restriction `R |>> B`: keep pairs where y is **NOT** in B. `features |>> {Teeth, Wings} = {Crocodile|->Scales}`. `[Simple/Lecture/Exam]` _(source: L3-15)_
  - *Figure:* Four copies of the features arrow diagram, each keeping different arrows in green for <|, |>, <<| and |>>. — Green arrows are the pairs each operator keeps.
- Relational image `R[A]` gives **only the y values** reached from A, not pairs. `features[{Crocodile}] = {Teeth, Scales}`, `features[{Lion, Moth}] = {Teeth, Wings}`. `[Simple/Lecture/Exam]` _(source: L3-11)_
  - *Figure:* Notebook sketch: {Lion, Moth} <| features gives two pair cards; features[{Lion, Moth}] gives a bag holding Teeth and Wings. — <| keeps pairs; R[A] keeps only the right-hand values.
- Under the hood, with projections `prj1(p)` (left part) and `prj2(p)` (right part): `A <| R = {p | p:R & prj1(p):A}` and `R |> B = {p | p:R & prj2(p):B}`. Grid example: `Row1 = {1} <| Grid`, `Column3 = Grid |> {3}`. `[Lecture/Exam]` _(source: L3-08, L3-09)_
  - *Figure:* prj1(France |-> French) = France and prj2 = French. An 8 × 8 grid with Row1 = {1} <| Grid shaded along row 1 and Column3 = Grid |> {3} shaded down column 3, meeting at cell (1, 3). — prj1 takes the left part and prj2 the right part; restriction is just “keep p when prj1(p) (or prj2(p)) is in the set”.
- Identity `id(A)` is every pair `x|->x` for x in A, e.g. the main diagonal of a grid: `MainDiag = id(1..8)`. `[Lecture/Exam]` _(source: L3-10)_
  - *Figure:* An 8 by 8 grid numbered 1 to 8 on both axes, with only the diagonal cells from (1,1) to (8,8) filled amber, labelled id(1..8). — id(1..8) is the main diagonal: every pair x |-> x.
- Exam trap: `<|` and `<<|` return **pairs** (a relation). `R[A]` returns a **set of values**. Using `f({x})` instead of `f[{x}]` is a common bug; your own Favourites.mch has it (see Machines). `[Exam]` _(source: L3-11)_
  - *Figure:* Left: {Crocodile} <| features returns the pairs Crocodile |-> Teeth and Crocodile |-> Scales. Right: features[{Crocodile}] returns the set of values {Teeth, Scales}. Below: f({x}) is wrong, f[{x}] takes the image. — Restriction keeps pairs; the image R[A] keeps only the right-hand values. Use square brackets for a set of inputs.
- **Check yourself `[Simple/Lecture/Exam]`:** What is {Lion, Bat} <<| features?
  - **Answer:** Remove every Lion and Bat pair: `{Crocodile|->Teeth, Crocodile|->Scales, Moth|->Wings}`. _(source: L3-14)_
