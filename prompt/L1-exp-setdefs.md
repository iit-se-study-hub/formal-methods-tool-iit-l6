## Lecture 1 · Introduction & sets

### Building sets: ranges, powersets, pairs, rules

**Key idea:** Ways to make sets: list them {1,2,5}, a range 2..7, a power set POW(A) (all subsets), a product A*B (all pairs), or a rule {x | x:A & condition}.

*Picture:* Building a set is like a sorting line: list the items yourself, take a consecutive range, or let a rule-checking gate decide what goes in.

**Symbols / words:** `..`, `POW`, `*  ×`, `{x | ...}`, `NAT`, `NAT1`, `INTEGER`

**Slides:** L1-26, L1-27, L1-28

- **Ranges:** `2..7` means `{2,3,4,5,6,7}`, both ends included. `[Simple/Lecture/Exam]` _(source: L1-26)_
- Power set `POW(A)` is the set of **all subsets** of A, including `{}` and A itself. For `A = {1,2,4}`: `POW(A) = {{},{1},{2},{4},{1,2},{1,4},{2,4},{1,2,4}}`. A set with n elements has 2ⁿ subsets. `[Simple/Lecture/Exam]` _(source: L1-26)_
  - *Figure:* Chalkboard diagram of all eight subsets of {1, 2, 4}, from the empty set up to {1, 2, 4}, joined by lines. — POW({1,2,4}) has 2³ = 8 subsets, including {} and the set itself.
- Cartesian product `A*B` is the set of **all pairs** (one from A, one from B). For `A = {red, green}`, `B = {1,2,3}` it has 2 × 3 = 6 pairs: (red,1), (red,2), (red,3), (green,1), (green,2), (green,3). `[Simple/Lecture/Exam]` _(source: L1-26)_
  - *Figure:* A grid with rows red and green and columns 1, 2, 3, each cell holding one pair such as (red, 1). — A * B pairs every element of A with every element of B: 2 × 3 = 6 pairs.
- Set comprehension `{x | x:A & condition}` reads "all x from A that pass the condition". Example: `{x | x:NAT & x < 4}`. `[Simple/Lecture/Exam]` _(source: L1-26)_
  - *Figure:* A conveyor carries numbered cubes from a NAT hopper through an x < 4 gate; 0 to 3 drop into a bin, 4 to 6 are rejected. — {x | x : NAT & x < 4} = {0, 1, 2, 3}, because NAT starts at 0 (the slide says {1,2,3}).
- **Slide check:** Slide check: the slide gives `{x | x : NAT & x < 4} = {1,2,3}`. Because `NAT` includes 0, the correct answer is `{0,1,2,3}`. `[Simple/Lecture/Exam]` _(source: L1-26)_
- Number sets: `INTEGER` (ℤ, all whole numbers), `NAT` (ℕ, 0,1,2,…), `NAT1` (ℕ₁, 1,2,3,…). Arithmetic: `+ - * / mod **` (division `/` rounds down for naturals). `pred(x)` and `succ(x)` are x−1 and x+1; `/=` means ≠. `[Simple/Lecture/Exam]` _(source: L1-27, L1-28)_
  - *Figure:* A number line from -3 to 5 with brackets for INTEGER, NAT from 0 and NAT1 from 1, plus pred and succ hops at 3. — INTEGER, NAT (from 0) and NAT1 (from 1); pred and succ step one left or right.
- **Check yourself `[Simple/Lecture/Exam]`:** Write the even numbers below 20 as a set comprehension.
  - **Answer:** `{x | x : NAT & x < 20 & x mod 2 = 0}`, which gives `{0,2,4,…,18}`. _(source: L1-29)_
