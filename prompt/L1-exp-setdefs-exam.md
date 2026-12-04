## Lecture 1 · Introduction & sets

### Building sets: ranges, powersets, pairs, rules (exam points)

**Key idea:** Ways to make sets: list them {1,2,5}, a range 2..7, a power set POW(A) (all subsets), a product A*B (all pairs), or a rule {x | x:A & condition}.

**Symbols / words:** `..`, `POW`, `*  ×`, `{x | ...}`, `NAT`, `NAT1`, `INTEGER`

**Slides:** L1-26, L1-27, L1-28

- **Ranges:** `2..7` means `{2,3,4,5,6,7}`, both ends included. _(source: L1-26)_
- Power set `POW(A)` is the set of **all subsets** of A, including `{}` and A itself. For `A = {1,2,4}`: `POW(A) = {{},{1},{2},{4},{1,2},{1,4},{2,4},{1,2,4}}`. A set with n elements has 2ⁿ subsets. _(source: L1-26)_
- Cartesian product `A*B` is the set of **all pairs** (one from A, one from B). For `A = {red, green}`, `B = {1,2,3}` it has 2 × 3 = 6 pairs: (red,1), (red,2), (red,3), (green,1), (green,2), (green,3). _(source: L1-26)_
- Set comprehension `{x | x:A & condition}` reads "all x from A that pass the condition". Example: `{x | x:NAT & x < 4}`. _(source: L1-26)_
- **Slide check:** Slide check: the slide gives `{x | x : NAT & x < 4} = {1,2,3}`. Because `NAT` includes 0, the correct answer is `{0,1,2,3}`. _(source: L1-26)_
- Number sets: `INTEGER` (ℤ, all whole numbers), `NAT` (ℕ, 0,1,2,…), `NAT1` (ℕ₁, 1,2,3,…). Arithmetic: `+ - * / mod **` (division `/` rounds down for naturals). `pred(x)` and `succ(x)` are x−1 and x+1; `/=` means ≠. _(source: L1-27, L1-28)_
- **Check yourself:** Write the even numbers below 20 as a set comprehension.
  - **Answer:** `{x | x : NAT & x < 20 & x mod 2 = 0}`, which gives `{0,2,4,…,18}`. _(source: L1-29)_
