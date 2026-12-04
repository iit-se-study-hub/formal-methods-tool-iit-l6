## Lecture 4 · More relations (functions)

### Practice questions: Functions in action: inverse, composition, override

#### Q35 — topic: funcalg · from L4-11 · see L4-11

f : {1,2,3} --> {a,b,c,d},
f = {1|->a, 2|->b, 3|->c},
g : {a,b,c,d} --> {5,6,7},
g = {a|->5, b|->6, c|->7, d|->7}.

`f;g` is total, injective and surjective
even though g isn't injective and f isn't surjective.

What happens if you remove `(d,7)` from g?

**Answer:** `f;g = {1|->5, 2|->6, 3|->7}` is **still total** even though g is no longer total (d has no arrow now), because f never reaches d.

*Common wrong answers:* `f;g` stops being total, because g no longer is · `f;g` becomes injective but stops being surjective · `f;g` is no longer a function at all

#### Q36 — topic: funcalg · from L4-12 · see L4-12 *(worked here)*

Why is `f <+ g` different from `g <+ f`?

**Answer:** Where `dom(f)` and `dom(g)` overlap, the **right-hand** function wins. Swapping them swaps whose values survive.

*Common wrong answers:* Where the domains overlap, the left-hand function wins · They're always equal, because override is symmetric · `f <+ g` only keeps the pairs that are in both f and g
