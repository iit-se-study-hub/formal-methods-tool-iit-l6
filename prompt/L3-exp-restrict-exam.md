## Lecture 3 · Relations

### Picking pairs: restriction and image (exam points)

**Key idea:** A <| R keeps pairs whose LEFT is in A. R |> B keeps pairs whose RIGHT is in B. <<| and |>> do the opposite (remove). R[A] gives just the right-hand values reached from A.

**Symbols / words:** `<|`, `|>`, `<<|`, `|>>`, `R[A]`, `prj1`, `prj2`, `id`

**Slides:** L3-08, L3-09, L3-10, L3-11, L3-12, L3-13, L3-14, L3-15

- Domain restriction `A <| R`: keep pairs x|->y where **x ∈ A**. `{Crocodile} <| features = {Crocodile|->Teeth, Crocodile|->Scales}`. _(source: L3-12)_
- Range restriction `R |> B`: keep pairs where **y ∈ B**. `features |> {Wings} = {Bat|->Wings, Moth|->Wings}`. _(source: L3-13)_
- Domain anti-restriction `A <<| R`: keep pairs where x is **NOT** in A. `{Crocodile, Bat} <<| features = {Lion|->Teeth, Moth|->Wings}`. _(source: L3-14)_
- Range anti-restriction `R |>> B`: keep pairs where y is **NOT** in B. `features |>> {Teeth, Wings} = {Crocodile|->Scales}`. _(source: L3-15)_
- Relational image `R[A]` gives **only the y values** reached from A, not pairs. `features[{Crocodile}] = {Teeth, Scales}`, `features[{Lion, Moth}] = {Teeth, Wings}`. _(source: L3-11)_
- Under the hood, with projections `prj1(p)` (left part) and `prj2(p)` (right part): `A <| R = {p | p:R & prj1(p):A}` and `R |> B = {p | p:R & prj2(p):B}`. Grid example: `Row1 = {1} <| Grid`, `Column3 = Grid |> {3}`. _(source: L3-08, L3-09)_
- Identity `id(A)` is every pair `x|->x` for x in A, e.g. the main diagonal of a grid: `MainDiag = id(1..8)`. _(source: L3-10)_
- Exam trap: `<|` and `<<|` return **pairs** (a relation). `R[A]` returns a **set of values**. Using `f({x})` instead of `f[{x}]` is a common bug; your own Favourites.mch has it (see Machines). _(source: L3-11)_
- **Check yourself:** What is {Lion, Bat} <<| features?
  - **Answer:** Remove every Lion and Bat pair: `{Crocodile|->Teeth, Crocodile|->Scales, Moth|->Wings}`. _(source: L3-14)_
