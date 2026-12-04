## Lecture 4 · More relations (functions)

### Injective, surjective, bijective

**Key idea:** Injective (>->): no two inputs share an output. Surjective (-->>): every target value is used. Bijective (>->>): both, a perfect one-to-one pairing.

*Picture:* Two letters, three mailboxes: each letter has its own box (injective), but one box stays empty (not surjective).

**Symbols / words:** `>->`, `-->>`, `>->>`, `>+->`, `+->>`

**Slides:** L4-06, L4-07, L4-08, L4-09, N4-02, N4-03

- Think of **letters** and **mailboxes**. Each letter is an input, each mailbox is an output, and the function drops every letter into one box. Only two things can go wrong: **two letters land in the same box** (a shared box), or **a box gets no letter at all** (an empty box). **Injective** = no shared box. **Surjective** = no empty box. **Bijective** = neither problem, so it is exactly one letter per box. `[Simple/Lecture/Exam]` _(source: L4-06)_
  - *Figure:* Four panels of numbered letters in lettered mailboxes. Injective: 3 letters in 5 boxes, no box has two, two boxes empty. Surjective: 4 letters in 3 boxes, box b has two, none empty. Bijective: 4 letters in 4 boxes, one each. Neither: 3 letters in 3 boxes, box a has two and box c is empty. — Letters = inputs, mailboxes = outputs. Injective: no box gets two letters. Surjective: no box is empty. Bijective: both. Neither: both go wrong.
- In plain words. **Injective:** different inputs always give different outputs, so nobody has to share. **Surjective:** every value in the target is hit by at least one input, so nothing is left over. **Bijective:** both at once, so inputs and outputs pair up perfectly and the two sets have the same size. Quick size trick for finite sets: more letters than boxes means it **can't** be injective; more boxes than letters means it **can't** be surjective. `[Simple/Lecture/Exam]` _(source: L4-06)_
  - *Figure:* Three arrow diagrams: injective (1 → a, 2 → b, c unused: nobody shares), surjective (1 and 2 → a, 3 → b: nothing left over), bijective (1 → a, 2 → b, 3 → c: perfect pairs). Below: the size trick for finite sets. — Injective: nobody shares. Surjective: nothing left over. Bijective: perfect pairs, so the sets are the same size.
- Injective and surjective are two **separate** tests. Bijective is not a third kind that is neither: it means passing **both** tests at once. Failing both is called **neither**. Every function lands in exactly one row. `[Simple/Lecture/Exam]` _(source: L4-06)_
  - *Figure:* A 2 × 2 grid: injective yes/no against surjective yes/no. The four boxes are bijective (>->>), only injective (>->), only surjective (-->>) and neither (-->), each with a small arrow example. — Two yes/no tests give four boxes, and every function lands in exactly one.

|  | Injective? (no output has 2+ inputs) | Surjective? (no output has 0 inputs) |
| --- | --- | --- |
| **Bijective** | ✓ yes | ✓ yes |
| **Only injective** | ✓ yes | ✗ no |
| **Only surjective** | ✗ no | ✓ yes |
| **Neither** | ✗ no | ✗ no |

- **The 3-step test.** Take `f = {1 |-> a, 2 |-> a, 3 |-> b}` into the target `{a, b, c}`. **Step 1:** list the outputs: a, a, b. **Step 2 (injective?):** is any output repeated? Yes, `a` appears twice, so **not injective**. **Step 3 (surjective?):** is any target value missing from the list? Yes, `c` never appears, so **not surjective**. This f is neither (the bottom-right panel). This f fails both checks. A function that passes both would be **bijective**. `[Simple/Lecture/Exam]` _(source: L4-06)_
  - *Figure:* The 3-step test on f = {1 to a, 2 to a, 3 to b} with target {a, b, c}. Step 1 lists the outputs a, a, b. Step 2 marks the repeated a: not injective. Step 3 marks c as missing: not surjective. Result: neither, shown as mailbox a with two letters, b with one, c empty. — Step 1: list the outputs. Step 2: a repeated output means not injective. Step 3: a missing target value means not surjective.
- **Check yourself `[Simple/Lecture/Exam]`:** Run the 3-step test on `g = {1 |-> c, 2 |-> a, 3 |-> c, 4 |-> b}` into `{a, b, c}`. Injective? Surjective?
  - **Answer:** Outputs: c, a, c, b. `c` is repeated, so **not injective** (1 and 3 share box c). Every target value a, b, c appears, so **surjective**. So g is a total surjection `-->>`, but not a bijection. _(source: L4-06)_
- **Quick check for a set of pairs.** Look only at the **right-hand sides** (the outputs). **Any output repeated?** Then not injective. **Any target value missing?** Then not surjective. Example: `{1 |-> a, 2 |-> a, 3 |-> b}` into `{a, b, c}` has outputs a, a, b: `a` repeats and `c` is missing, so it is neither. Read the answer off the table. `[Simple/Lecture/Exam]` _(source: L4-06)_
  - *Figure:* {1 |-> a, 2 |-> a, 3 |-> b} into {a, b, c}: the outputs a, a, b have a repeated a, and the target value c never appears, so the answer is neither. — Repeated output: not injective. Missing target value: not surjective. Here both, so neither.

| Repeat? | Missing? | Answer |
| --- | --- | --- |
| no | no | **bijective** |
| no | yes | **injective** only |
| yes | no | **surjective** only |
| yes | yes | **neither** |

- **Even faster: count.** n = number of pairs, d = number of **different** outputs, t = size of the target. `n = d` means no repeats, so injective. `d = t` means nothing missing, so surjective. `n = d = t` means bijective. Example: `{1 |-> c, 2 |-> a, 3 |-> c, 4 |-> b}` into `{a, b, c}` gives n = 4, d = 3, t = 3, so not injective but surjective. **Size shortcut:** more inputs than outputs means it **can't** be injective; fewer inputs than outputs means it **can't** be surjective. **Trap 1:** if the same input appears twice on the **left** with different outputs (e.g. `1 |-> a, 1 |-> b`), it is not a function at all, so none of the three words apply. **Trap 2:** surjective depends on the target: the same pairs can be surjective into `{a, b}` but not into `{a, b, c}`. In `f : A --> B`, B is the target. `[Simple/Lecture/Exam]` _(source: L4-06)_
  - *Figure:* {1 |-> c, 2 |-> a, 3 |-> c, 4 |-> b} into {a, b, c}: n = 4 pairs, d = 3 different outputs, t = 3 target values. n ≠ d so not injective; d = t so surjective. Trap 1: an input twice on the left means not a function. Trap 2: surjective depends on the target. — n = d means injective, d = t means surjective, n = d = t means bijective. Watch the two traps.
- Injective: no function value occurs more than once. For every y there is **at most one** x with f(x)=y. Surjective: every possible value occurs. For every y there is **at least one** x. Bijective: **exactly one**. `[Simple/Lecture/Exam]` _(source: L4-06)_
  - *Figure:* Three diagrams with a count of arrows arriving at each output: injective has 0 or 1 at each (at most one x per y), surjective has 1 or more at each (at least one), bijective has exactly 1 at each. — Count arrows arriving at each y: at most one is injective, at least one is surjective, exactly one is bijective.
- Reading the arrows: a `>` **before** the arrow (tail) means injective, a `>` **after** the arrow (double head) means surjective, and a bar `+` in the middle means partial. So `>+->` = injective partial, `-->>` = surjective total, `>->>` = bijective. `[Simple/Lecture/Exam]` _(source: L4-06, L4-07)_
  - *Figure:* Cheat sheet: the arrow >+->> with its tail, bar and double head explained, and a table of all eight arrows. — Tail > = injective, bar + = partial, double head >> = surjective.
- **Memory trick: build every arrow from `-->`**. The plain arrow is a total function: every input goes to exactly one output. Then add up to three pieces, one per spot. **Start:** a tail `>` means injective (**IN**jective goes at the **IN**put end). **Middle:** a bar `+` means partial (the + cuts across the line like a broken road, so some inputs don't get through). **End:** a double head `>>` means surjective ("onto": the extra head hits **every** target). A bijection is injective + surjective, so **both** ends are marked: `>->>`. `<->` (arrows both ways) is a plain relation with no function rules. To read one, check the three spots. For example, all three are marked in `>+->>`, so it is injective, partial and surjective. Say it: **IN at the start, ONTO at the end, + means some are skipped.** `[Simple/Lecture/Exam]` _(source: L4-06, L4-07)_
  - *Figure:* The arrow >+->> coloured by spot: > at the start means injective, + in the middle means partial, >> at the end means surjective. Below: -->, +->, >->, -->>, >->> and <-> with their names. — IN at the start, ONTO at the end, + means some are skipped.

| You want | Start | Middle | End | Arrow |
| --- | --- | --- | --- | --- |
| total function |  | `-` | `->` | `-->` |
| partial function |  | `+` | `->` | `+->` |
| total injection | `>` | `-` | `->` | `>->` |
| partial injection | `>` | `+` | `->` | `>+->` |
| total surjection |  | `-` | `->>` | `-->>` |
| partial surjection |  | `+` | `->>` | `+->>` |
| **bijection** | `>` | `-` | `->>` | `>->>` |

- Full ASCII list: `<->` relation · `+->` partial · `-->` total · `>+->` partial injection · `>->` total injection · `+->>` partial surjection · `-->>` total surjection · `>->>` bijection. `[Simple/Lecture/Exam]` _(source: L4-07, AMN-10)_
  - *Figure:* Table of all eight arrows (<->, +->, -->, >+->, >->, +->>, -->>, >->>) with their names and whether each is a function, total, injective and surjective. — Each arrow promises a set of properties; a blank means not promised, not forbidden.
- From the slide: `f(x)=2*x` is total, injective, **not** surjective (you never get 1). `f(x)=x/2` (rounding down) is total, **not** injective (f(2)=f(3)=1), surjective. `min(S)` is **not** total (empty S), not injective, surjective. `[Lecture/Exam]` _(source: L4-08)_
  - *Figure:* Three arrow diagrams. f(x) = 2 * x: 0, 1, 2, 3 go to 0, 2, 4, 6, and the odd outputs 1, 3, 5 are never hit, so total and injective but not surjective. f(x) = x / 2 rounded down: 0 and 1 go to 0, 2 and 3 go to 1, 4 and 5 go to 2, so total and surjective but not injective. min(S): the empty set has no output, and the sets {1, 2} and {1, 3} both go to 1, so not total, not injective, but surjective. — Red marks what breaks a rule: odd numbers never hit (2 * x), two inputs landing on 1 (x / 2), and the empty set with no output (min).
- Using dom and ran: two quick checks. Here `dom(f)` = the inputs that have an arrow, and `ran(f)` = the outputs that get hit. **Total** means no input is left out (every input of the source is in `dom(f)`). **Surjective** means no output is left out (every output of the target is in `ran(f)`). Now throw away the unused inputs and the outputs that are never hit. Nothing is left out on either side, so any f becomes a total surjection `dom(f) -->> ran(f)`. `[Lecture/Exam]` _(source: L4-09)_
  - *Figure:* Left: f from A = {1, 2, 3, 4} to B = {a, b, c, d} with 1 and 2 going to a and 3 going to b. dom(f) = {1, 2, 3} is highlighted inside A, and 4 has no output, so f is not total. ran(f) = {a, b} is highlighted inside B, and c and d are never hit, so f is not surjective. Right: the same arrows drawn from dom(f) to ran(f) only, where every input has an output and every output is hit, so it is a total surjection. — dom(f) = the inputs f actually uses, ran(f) = the outputs f actually hits. Shrink both sides to them and nothing is left out, so f is a total surjection dom(f) -->> ran(f).

| Question | Check | In the picture |
| --- | --- | --- |
| Total? | `dom(f)` = whole source? | ✗ {1, 2, 3} ≠ {1, 2, 3, 4} |
| Surjective? | `ran(f)` = whole target? | ✗ {a, b} ≠ {a, b, c, d} |
| After shrinking | `dom(f) -->> ran(f)` | ✓ total and surjective |

- **Check yourself `[Simple/Lecture/Exam]`:** Is PassportNo : PERSON <-> NAT1 a function? Which kind?
  - **Answer:** Usually a **partial injective** function `PERSON >+-> NAT1`. Not everyone has a passport (partial); no two people share a number (injective); most numbers are unused (not surjective). (This is my own reading of the L4 exercise; the slides give no answer.) _(source: L4-16)_
