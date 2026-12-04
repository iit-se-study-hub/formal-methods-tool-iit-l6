## Lecture 4 · More relations (functions)

### Injective, surjective, bijective (exam points)

**Key idea:** Injective (>->): no two inputs share an output. Surjective (-->>): every target value is used. Bijective (>->>): both, a perfect one-to-one pairing.

**Symbols / words:** `>->`, `-->>`, `>->>`, `>+->`, `+->>`

**Slides:** L4-06, L4-07, L4-08, L4-09, N4-02, N4-03

- Think of **letters** and **mailboxes**. Each letter is an input, each mailbox is an output, and the function drops every letter into one box. Only two things can go wrong: **two letters land in the same box** (a shared box), or **a box gets no letter at all** (an empty box). **Injective** = no shared box. **Surjective** = no empty box. **Bijective** = neither problem, so it is exactly one letter per box. _(source: L4-06)_
- In plain words. **Injective:** different inputs always give different outputs, so nobody has to share. **Surjective:** every value in the target is hit by at least one input, so nothing is left over. **Bijective:** both at once, so inputs and outputs pair up perfectly and the two sets have the same size. Quick size trick for finite sets: more letters than boxes means it **can't** be injective; more boxes than letters means it **can't** be surjective. _(source: L4-06)_
- Injective and surjective are two **separate** tests. Bijective is not a third kind that is neither: it means passing **both** tests at once. Failing both is called **neither**. Every function lands in exactly one row. _(source: L4-06)_

|  | Injective? (no output has 2+ inputs) | Surjective? (no output has 0 inputs) |
| --- | --- | --- |
| **Bijective** | ✓ yes | ✓ yes |
| **Only injective** | ✓ yes | ✗ no |
| **Only surjective** | ✗ no | ✓ yes |
| **Neither** | ✗ no | ✗ no |

- **The 3-step test.** Take `f = {1 |-> a, 2 |-> a, 3 |-> b}` into the target `{a, b, c}`. **Step 1:** list the outputs: a, a, b. **Step 2 (injective?):** is any output repeated? Yes, `a` appears twice, so **not injective**. **Step 3 (surjective?):** is any target value missing from the list? Yes, `c` never appears, so **not surjective**. This f is neither (the bottom-right panel). This f fails both checks. A function that passes both would be **bijective**. _(source: L4-06)_
- **Check yourself:** Run the 3-step test on `g = {1 |-> c, 2 |-> a, 3 |-> c, 4 |-> b}` into `{a, b, c}`. Injective? Surjective?
  - **Answer:** Outputs: c, a, c, b. `c` is repeated, so **not injective** (1 and 3 share box c). Every target value a, b, c appears, so **surjective**. So g is a total surjection `-->>`, but not a bijection. _(source: L4-06)_
- **Quick check for a set of pairs.** Look only at the **right-hand sides** (the outputs). **Any output repeated?** Then not injective. **Any target value missing?** Then not surjective. Example: `{1 |-> a, 2 |-> a, 3 |-> b}` into `{a, b, c}` has outputs a, a, b: `a` repeats and `c` is missing, so it is neither. Read the answer off the table. _(source: L4-06)_

| Repeat? | Missing? | Answer |
| --- | --- | --- |
| no | no | **bijective** |
| no | yes | **injective** only |
| yes | no | **surjective** only |
| yes | yes | **neither** |

- **Even faster: count.** n = number of pairs, d = number of **different** outputs, t = size of the target. `n = d` means no repeats, so injective. `d = t` means nothing missing, so surjective. `n = d = t` means bijective. Example: `{1 |-> c, 2 |-> a, 3 |-> c, 4 |-> b}` into `{a, b, c}` gives n = 4, d = 3, t = 3, so not injective but surjective. **Size shortcut:** more inputs than outputs means it **can't** be injective; fewer inputs than outputs means it **can't** be surjective. **Trap 1:** if the same input appears twice on the **left** with different outputs (e.g. `1 |-> a, 1 |-> b`), it is not a function at all, so none of the three words apply. **Trap 2:** surjective depends on the target: the same pairs can be surjective into `{a, b}` but not into `{a, b, c}`. In `f : A --> B`, B is the target. _(source: L4-06)_
- Injective: no function value occurs more than once. For every y there is **at most one** x with f(x)=y. Surjective: every possible value occurs. For every y there is **at least one** x. Bijective: **exactly one**. _(source: L4-06)_
- Reading the arrows: a `>` **before** the arrow (tail) means injective, a `>` **after** the arrow (double head) means surjective, and a bar `+` in the middle means partial. So `>+->` = injective partial, `-->>` = surjective total, `>->>` = bijective. _(source: L4-06, L4-07)_
- **Memory trick: build every arrow from `-->`**. The plain arrow is a total function: every input goes to exactly one output. Then add up to three pieces, one per spot. **Start:** a tail `>` means injective (**IN**jective goes at the **IN**put end). **Middle:** a bar `+` means partial (the + cuts across the line like a broken road, so some inputs don't get through). **End:** a double head `>>` means surjective ("onto": the extra head hits **every** target). A bijection is injective + surjective, so **both** ends are marked: `>->>`. `<->` (arrows both ways) is a plain relation with no function rules. To read one, check the three spots. For example, all three are marked in `>+->>`, so it is injective, partial and surjective. Say it: **IN at the start, ONTO at the end, + means some are skipped.** _(source: L4-06, L4-07)_

| You want | Start | Middle | End | Arrow |
| --- | --- | --- | --- | --- |
| total function |  | `-` | `->` | `-->` |
| partial function |  | `+` | `->` | `+->` |
| total injection | `>` | `-` | `->` | `>->` |
| partial injection | `>` | `+` | `->` | `>+->` |
| total surjection |  | `-` | `->>` | `-->>` |
| partial surjection |  | `+` | `->>` | `+->>` |
| **bijection** | `>` | `-` | `->>` | `>->>` |

- Full ASCII list: `<->` relation · `+->` partial · `-->` total · `>+->` partial injection · `>->` total injection · `+->>` partial surjection · `-->>` total surjection · `>->>` bijection. _(source: L4-07, AMN-10)_
- From the slide: `f(x)=2*x` is total, injective, **not** surjective (you never get 1). `f(x)=x/2` (rounding down) is total, **not** injective (f(2)=f(3)=1), surjective. `min(S)` is **not** total (empty S), not injective, surjective. _(source: L4-08)_
- Using dom and ran: two quick checks. Here `dom(f)` = the inputs that have an arrow, and `ran(f)` = the outputs that get hit. **Total** means no input is left out (every input of the source is in `dom(f)`). **Surjective** means no output is left out (every output of the target is in `ran(f)`). Now throw away the unused inputs and the outputs that are never hit. Nothing is left out on either side, so any f becomes a total surjection `dom(f) -->> ran(f)`. _(source: L4-09)_

| Question | Check | In the picture |
| --- | --- | --- |
| Total? | `dom(f)` = whole source? | ✗ {1, 2, 3} ≠ {1, 2, 3, 4} |
| Surjective? | `ran(f)` = whole target? | ✗ {a, b} ≠ {a, b, c, d} |
| After shrinking | `dom(f) -->> ran(f)` | ✓ total and surjective |

- **Check yourself:** Is PassportNo : PERSON <-> NAT1 a function? Which kind?
  - **Answer:** Usually a **partial injective** function `PERSON >+-> NAT1`. Not everyone has a passport (partial); no two people share a number (injective); most numbers are unused (not surjective). (This is my own reading of the L4 exercise; the slides give no answer.) _(source: L4-16)_
