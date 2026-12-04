## Lecture 4 · More relations (functions)

### Functions in action: inverse, composition, override (exam points)

**Key idea:** f~ is a function only if f is injective. f;g of functions is a function. f <+ {x |-> v} updates one value. The birthday operation: age := age <+ {fm |-> age(fm)+1}.

**Symbols / words:** `f~`, `f;g`, `<+`, `age(fm)`

**Slides:** L4-10, L4-11, L4-12, L4-13, L4-14, L4-15, L4-16

- The inverse `f~` is usually **not** a function. If f(x)=x/2, then `f~` has both (1,2) and (1,3). It **is** a function when f is injective. _(source: L4-10)_
- Composing functions `f;g` always gives a function. If both are total, injective or surjective, so is `f;g`. The reverse is **not** guaranteed: f;g may be total even if g isn't. _(source: L4-10)_
- Slide example: f = {1→a, 2→e, 3→b, 4→c}, g = {a→6, b→5, c→7, d→7, e→8}. So `f;g` = {1→6, 2→8, 3→5, 4→7}. It is total, injective (although g isn't, since c and d both go to 7) and surjective onto {5,6,7,8} (although f isn't, since d is unused). _(source: L4-11)_
- Override works on functions too. In `f <+ g`, values in dom(g) come from g and all others come from f. **`g <+ f` is different**, because now f wins wherever they overlap. _(source: L4-12, L4-13)_
- Birthday operation: `age := age <+ {fm |-> (age(fm) + 1)}`. Starting from `{Alice|->21, Bob|->22, Cindy|->23}`, `birthday(Cindy)` gives `{Alice|->21, Bob|->22, Cindy|->24}`. _(source: L4-14, L4-15)_
- Family.mch's `HadBirthday` uses exactly this line, wrapped in `IF person : family THEN … ELSE report := Error_NotAFamilyMember END`. _(source: T5-01)_
- **Decoding update lines**: every update is `var := var OP thing`. Read three spots. The variable left of `:=` is **what changes** (nothing else does). The operator in the middle is **what kind of change**. The item inside `{ }` is **which one**. Then find the operator in this table (row colour = variable type). _(source: L4-15)_

| Op | Line shape → what it does | PRE that goes with it |
| --- | --- | --- |
| `\/` | `s := s \/ {x}` → **add** x | `x /: s` |
| `-` | `s := s - {x}` → **remove** x | `x : s` |
| `\/` | `f := f \/ {x \|-> y}` → **add a new** key x with value y | `x /: dom(f)` |
| `<+` | `f := f <+ {x \|-> y}` → **set or change** x's value to y | `x : dom(f)` (when changing) |
| `<+` | `f := f <+ {x \|-> f(x) + 1}` → **change using the old value** (the birthday line) | `x : dom(f)` |
| `<<\|` | `f := {x} <<\| f` → **delete** key x | `x : dom(f)` |
| `\|>>` | `f := f \|>> {y}` → **delete every key** whose value is y | none needed |
| `+` | `n := n + 1` → **count up** | often `n < limit` |

- **Building a machine: pick the line with two questions**. First, what type is the variable? Its invariant tells you: `s <: THING` is a set, `f : A +-> B` is a function, `n : NAT` is a number. Second, does the operation add, remove or change? Take that cell and write its PRE with it. For example, registering a new person is “function, adds”, so `PRE p : PERSON & p /: dom(age) THEN age := age \/ {p |-> 0} END`. _(source: L4-15)_

| The operation… | Set `s <: THING` | Function `f : A +-> B` |
| --- | --- | --- |
| adds something new | `s := s \/ {x}` with PRE `x /: s` | `f := f \/ {x \|-> y}` with PRE `x /: dom(f)` |
| removes something | `s := s - {x}` with PRE `x : s` | `f := {x} <<\| f` with PRE `x : dom(f)` |
| changes an existing thing | not used | `f := f <+ {x \|-> y}` with PRE `x : dom(f)` |

- **Check yourself:** Why is age <+ {Cindy |-> 24} better than age \/ {Cindy |-> 24}?
  - **Answer:** Union would **keep** `Cindy|->23` as well, so Cindy would have two ages and age would no longer be a function, breaking the invariant. Override replaces it. _(source: L4-15)_
