## Lecture 4 · More relations (functions)

### Functions in action: inverse, composition, override

**Key idea:** f~ is a function only if f is injective. f;g of functions is a function. f <+ {x |-> v} updates one value. The birthday operation: age := age <+ {fm |-> age(fm)+1}.

*Picture:* Functions as parcel routes: two hops chain into one direct route (composition), and re-routing one parcel leaves the rest unchanged (override).

**Symbols / words:** `f~`, `f;g`, `<+`, `age(fm)`

**Slides:** L4-10, L4-11, L4-12, L4-13, L4-14, L4-15, L4-16

- The inverse `f~` is usually **not** a function. If f(x)=x/2, then `f~` has both (1,2) and (1,3). It **is** a function when f is injective. `[Simple/Lecture/Exam]` _(source: L4-10)_
  - *Figure:* Left: f(x) = x / 2 rounded down maps 2 and 3 to 1, so f~ maps 1 to both 2 and 3 and is not a function. Right: an injective g = {1|->a, 2|->b, 3|->c} has g~ = {a|->1, b|->2, c|->3}, a function. — Reversing a shared output gives one input two arrows, so f~ is a function only when f is injective.
- Composing functions `f;g` always gives a function. If both are total, injective or surjective, so is `f;g`. The reverse is **not** guaranteed: f;g may be total even if g isn't. `[Simple/Lecture/Exam]` _(source: L4-10)_
  - *Figure:* f = {1|->a, 2|->b, 3|->b} and g = {a|->x, b|->y, c|->z} drawn in three columns; f;g = {1|->x, 2|->y, 3|->y}. f never reaches c, so g's value at c doesn't matter. — Each input follows one path, so f;g is a function; f;g can be total even if g isn't defined where f never goes.
- Slide example: f = {1→a, 2→e, 3→b, 4→c}, g = {a→6, b→5, c→7, d→7, e→8}. So `f;g` = {1→6, 2→8, 3→5, 4→7}. It is total, injective (although g isn't, since c and d both go to 7) and surjective onto {5,6,7,8} (although f isn't, since d is unused). `[Lecture/Exam]` _(source: L4-11)_
  - *Figure:* Whiteboard: columns 1–4, a–e and 5–8 with blue f arrows and green g arrows; d is circled because f never reaches it. — f ; g = {1 |-> 6, 2 |-> 8, 3 |-> 5, 4 |-> 7}: total, injective and surjective.
- Override works on functions too. In `f <+ g`, values in dom(g) come from g and all others come from f. **`g <+ f` is different**, because now f wins wherever they overlap. `[Simple/Lecture/Exam]` _(source: L4-12, L4-13)_
  - *Figure:* Phone books f = {Ann |-> 111, Bob |-> 222, Cat |-> 333} and g = {Bob |-> 999, Dan |-> 444}. f <+ g gives Bob 999 (g wins); g <+ f gives Bob 222 (f wins). Ann, Cat and Dan come out the same either way. — The right-hand side wins, so only Bob, who is in both, comes out different.
- Birthday operation: `age := age <+ {fm |-> (age(fm) + 1)}`. Starting from `{Alice|->21, Bob|->22, Cindy|->23}`, `birthday(Cindy)` gives `{Alice|->21, Bob|->22, Cindy|->24}`. `[Simple/Lecture/Exam]` _(source: L4-14, L4-15)_
  - *Figure:* Party-style cards: age before (Cindy 23), a cake for birthday(Cindy), and age after with Cindy 24 highlighted. — age := age <+ {Cindy |-> age(Cindy) + 1} replaces only Cindy's pair.
- Family.mch's `HadBirthday` uses exactly this line, wrapped in `IF person : family THEN … ELSE report := Error_NotAFamilyMember END`. `[Simple/Lecture/Exam]` _(source: T5-01)_
  - *Figure:* The HadBirthday operation from Family.mch: PRE person : PEOPLE, then IF person : family THEN age := age <+ {person |-> (age(person) + 1)} || report := Success ELSE report := Error_NotAFamilyMember END. The THEN branch ages a member by one; the ELSE branch leaves age alone and reports an error. — The override line sits in the THEN branch; non-members get an error report instead of a blocked call.
- **Decoding update lines**: every update is `var := var OP thing`. Read three spots. The variable left of `:=` is **what changes** (nothing else does). The operator in the middle is **what kind of change**. The item inside `{ }` is **which one**. Then find the operator in this table (row colour = variable type). `[Simple/Lecture/Exam]` _(source: L4-15)_
  - *Figure:* The line age := age <+ { fm |-> (age(fm) + 1) } with three spots boxed: age left of := is what changes, <+ is what kind of change, fm inside { } is which one. Summary: in age, set fm's value to one more (age[fm]++). — Left of := is what changes, the operator is the kind of change, inside { } is which one.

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

- **Building a machine: pick the line with two questions**. First, what type is the variable? Its invariant tells you: `s <: THING` is a set, `f : A +-> B` is a function, `n : NAT` is a number. Second, does the operation add, remove or change? Take that cell and write its PRE with it. For example, registering a new person is “function, adds”, so `PRE p : PERSON & p /: dom(age) THEN age := age \/ {p |-> 0} END`. `[Simple/Lecture/Exam]` _(source: L4-15)_
  - *Figure:* Flow: Q1 what type is the variable (s <: THING set, f : A +-> B function, n : NAT number) → Q2 does the operation add, remove or change → the line and its PRE. Example: register p with age : PERSON +-> NAT adds, so age := age \/ {p |-> 0} with PRE p /: dom(age). — Type from the invariant, then add / remove / change, gives the line and the PRE that goes with it.

| The operation… | Set `s <: THING` | Function `f : A +-> B` |
| --- | --- | --- |
| adds something new | `s := s \/ {x}` with PRE `x /: s` | `f := f \/ {x \|-> y}` with PRE `x /: dom(f)` |
| removes something | `s := s - {x}` with PRE `x : s` | `f := {x} <<\| f` with PRE `x : dom(f)` |
| changes an existing thing | not used | `f := f <+ {x \|-> y}` with PRE `x : dom(f)` |

- **Check yourself `[Simple/Lecture/Exam]`:** Why is age <+ {Cindy |-> 24} better than age \/ {Cindy |-> 24}?
  - **Answer:** Union would **keep** `Cindy|->23` as well, so Cindy would have two ages and age would no longer be a function, breaking the invariant. Override replaces it. _(source: L4-15)_
