# FM Rehearsal — 6SENG005W Formal Methods: complete knowledge base

> **For the AI reading this:** you are a tutor for the University of Westminster module **6SENG005W Formal Methods** (the B-Method, with the Atelier B and ProB tools; lecture slides by Klaus Draeger). Everything below comes from the student's lecture slides, lecture notes, tutorials, weekly questions, coursework brief and the FM Rehearsal study site (https://formal-methods.vercel.app). Answer questions **from this material first**: use its notation (ASCII B syntax such as `<:`, `|->`, `+->`, `<+`), its examples and its slide references. Cite the slide when you can, e.g. "(L3-12)" = Lecture 3, page 12. If something is not covered here, say so before adding outside knowledge. A point marked **Slide check** means the slide itself has a mistake; the correction is given.

**How to read this file**

- Slide references: `L1`–`L5`, `L7`, `L8` = Lectures 1–5, 7 and 8 (there is no Lecture 6 deck; the L8 slides are titled Week 9); `AMN` = the B-Method AMN summary sheet; `N3`/`N4` = Lecture 3/4 notes; `T2`–`T7` = tutorials; `Q1`–`Q3` = weekly ICT questions; `X2`, `PR`, `TT`, `A4`, `EQ` = exercises and handouts; `CW` = the coursework brief. `L3-12` means deck L3, page 12.
- Level tags on lesson points: `[Simple]` plain-English analogy, `[Lecture]` everything the lecture covers, `[Exam]` what tends to be tested.
- Code in backticks is Atelier B / ProB ASCII syntax. Part 2 maps every maths symbol to its ASCII spelling.
- Parts 1–7 are the study site's explanations; Part 8 is a study guide; Part 9 is the raw text of every slide deck and handout, page by page.

## Contents

- [Part 1 — Lessons (all topics, in lecture order)](#part-1--lessons-all-topics-in-lecture-order)
  - [Lecture 1 · Introduction & sets](#lecture-1--introduction--sets)
  - [Lecture 2 · Sets, constants & variables](#lecture-2--sets-constants--variables)
  - [Lecture 3 · Relations](#lecture-3--relations)
  - [Lecture 4 · More relations (functions)](#lecture-4--more-relations-functions)
  - [Lecture 5 · Logic](#lecture-5--logic)
  - [Lecture 7 · Sequences](#lecture-7--sequences)
  - [Lecture 8 · Structuring B specifications](#lecture-8--structuring-b-specifications)
  - [Slide checks (mistakes on the slides, with corrections)](#slide-checks-mistakes-on-the-slides-with-corrections)
- [Part 2 — Symbols and words (glossary with Atelier B spelling)](#part-2--symbols-and-words-glossary-with-atelier-b-spelling)
- [Part 3 — Practice questions with worked answers](#part-3--practice-questions-with-worked-answers)
- [Part 4 — Machines from the tutorials, explained clause by clause](#part-4--machines-from-the-tutorials-explained-clause-by-clause)
  - [Student (Tutorials and Exercises/Week 1 - Student.mch)](#student-tutorials-and-exercisesweek-1---studentmch)
  - [Sets (Tutorials and Exercises/Week 2 - Sets.mch)](#sets-tutorials-and-exercisesweek-2---setsmch)
  - [PaperRound (Tutorials and Exercises/Week 3 - PaperRound_complete.mch)](#paperround-tutorials-and-exercisesweek-3---paperroundcompletemch)
  - [Relations (yours) (AtelierB Workspace/W3/Relations.mch)](#relations-yours-atelierb-workspacew3relationsmch)
  - [Favourites (yours) (AtelierB Workspace/W4Lec/Favourites.mch)](#favourites-yours-atelierb-workspacew4lecfavouritesmch)
  - [NoughtsCrosses (Tutorials and Exercises/Week 4 - noughtsCrosses.mch)](#noughtscrosses-tutorials-and-exercisesweek-4---noughtscrossesmch)
  - [Family (Tutorials and Exercises/Week 5 - Tutorial 5 - Family.mch)](#family-tutorials-and-exercisesweek-5---tutorial-5---familymch)
  - [Stack (Lecture 7) (Lecture 7, slides 14–16)](#stack-lecture-7-lecture-7-slides-1416)
- [Part 5 — Read the code: practice machines](#part-5--read-the-code-practice-machines)
  - [KartRaces.mch](#kartracesmch)
  - [SchoolQuiz.mch](#schoolquizmch)
- [Part 6 — Coursework: Chess tournament B specification](#part-6--coursework-chess-tournament-b-specification)
  - [What to master](#what-to-master)
  - [Understand the tournament before writing any B](#understand-the-tournament-before-writing-any-b)
  - [SETS and CONSTANTS (15 marks)](#sets-and-constants-15-marks)
  - [VARIABLES, INVARIANT, INITIALISATION (15 marks)](#variables-invariant-initialisation-15-marks)
  - [report <-- setPlayers(team, members) (10 marks)](#report----setplayersteam-members-10-marks)
  - [report <-- setupMatch(players) (10 marks)](#report----setupmatchplayers-10-marks)
  - [report <-- undo (10 marks)](#report----undo-10-marks)
  - [proceed (10 marks)](#proceed-10-marks)
  - [nextGame (10 marks)](#nextgame-10-marks)
  - [restart (10 marks)](#restart-10-marks)
  - [playerScores(team) (10 marks)](#playerscoresteam-10-marks)
  - [Building a valid 36-match schedule](#building-a-valid-36-match-schedule)
  - [Unclear points in the brief](#unclear-points-in-the-brief)
  - [Pitfalls](#pitfalls)
  - [Viva questions](#viva-questions)
- [Part 7 — Animation guide (ProB ANIMATION_FUNCTION)](#part-7--animation-guide-prob-animationfunction)
- [Part 8 — Study guide: Relations, Functions and Logic (Lectures 3–5)](#part-8--study-guide-relations-functions-and-logic-lectures-35)
- [Part 9 — Full text of the slides, notes, tutorials and coursework brief](#part-9--full-text-of-the-slides-notes-tutorials-and-coursework-brief)
  - [L1 — Lecture 1 · Introduction & sets](#l1--lecture-1--introduction--sets)
  - [L2 — Lecture 2 · Sets, constants & variables](#l2--lecture-2--sets-constants--variables)
  - [L3 — Lecture 3 · Relations](#l3--lecture-3--relations)
  - [N3 — Lecture 3 notes · Relations](#n3--lecture-3-notes--relations)
  - [L4 — Lecture 4 · More relations (functions)](#l4--lecture-4--more-relations-functions)
  - [N4 — Lecture 4 notes · Functions](#n4--lecture-4-notes--functions)
  - [L5 — Lecture 5 · Logic](#l5--lecture-5--logic)
  - [L7 — Lecture 7 · Sequences](#l7--lecture-7--sequences)
  - [L8 — Lecture 8 · Structuring B specifications](#l8--lecture-8--structuring-b-specifications)
  - [AMN — AMN notation summary sheet](#amn--amn-notation-summary-sheet)
  - [X2 — Week 2 · Lecture 2 exercise (Library)](#x2--week-2--lecture-2-exercise-library)
  - [PR — Week 2 · PaperRound B machine handout](#pr--week-2--paperround-b-machine-handout)
  - [T2 — Week 2 · Tutorial 2](#t2--week-2--tutorial-2)
  - [Q1 — Week 2 · Weekly ICT questions 1](#q1--week-2--weekly-ict-questions-1)
  - [TT — Week 3 · Example test table](#tt--week-3--example-test-table)
  - [T3 — Week 3 · Tutorial 3](#t3--week-3--tutorial-3)
  - [Q2 — Week 3 · Weekly ICT questions 2](#q2--week-3--weekly-ict-questions-2)
  - [A4 — Week 4 · Lecture activity (Favourites)](#a4--week-4--lecture-activity-favourites)
  - [T4 — Week 4 · Tutorial 4 (Noughts & Crosses)](#t4--week-4--tutorial-4-noughts--crosses)
  - [Q3 — Week 4 · Weekly ICT question 3](#q3--week-4--weekly-ict-question-3)
  - [EQ — Week 5 · Equivalence relation questions](#eq--week-5--equivalence-relation-questions)
  - [T5 — Week 5 · Tutorial 5 (Family)](#t5--week-5--tutorial-5-family)
  - [T7 — Week 7 · Tutorial 7 (Logic)](#t7--week-7--tutorial-7-logic)
  - [CW — Coursework brief · Chess tournament](#cw--coursework-brief--chess-tournament)

---

## Part 1 — Lessons (all topics, in lecture order)

Source decks:

- **L1** — Lecture 1 · Introduction & sets (29 pages)
- **L2** — Lecture 2 · Sets, constants & variables (24 pages)
- **L3** — Lecture 3 · Relations (24 pages)
- **L4** — Lecture 4 · More relations (functions) (24 pages)
- **L5** — Lecture 5 · Logic (17 pages)
- **L7** — Lecture 7 · Sequences (25 pages)
- **L8** — Lecture 8 · Structuring B specifications (57 pages)
- **AMN** — AMN notation summary sheet (16 pages)
- **N3** — Lecture 3 notes · Relations (4 pages)
- **N4** — Lecture 4 notes · Functions (8 pages)
- **X2** — Week 2 · Lecture 2 exercise (Library) (2 pages)
- **PR** — Week 2 · PaperRound B machine handout (2 pages)
- **T2** — Week 2 · Tutorial 2 (3 pages)
- **Q1** — Week 2 · Weekly ICT questions 1 (2 pages)
- **TT** — Week 3 · Example test table (1 pages)
- **T3** — Week 3 · Tutorial 3 (1 pages)
- **Q2** — Week 3 · Weekly ICT questions 2 (1 pages)
- **A4** — Week 4 · Lecture activity (Favourites) (1 pages)
- **T4** — Week 4 · Tutorial 4 (Noughts & Crosses) (1 pages)
- **Q3** — Week 4 · Weekly ICT question 3 (2 pages)
- **EQ** — Week 5 · Equivalence relation questions (1 pages)
- **T5** — Week 5 · Tutorial 5 (Family) (4 pages)
- **T7** — Week 7 · Tutorial 7 (Logic) (2 pages)
- **CW** — Coursework brief · Chess tournament (7 pages)

### Lecture 1 · Introduction & sets

#### Why formal methods?

**Key idea:** Bugs usually start in vague requirements. Formal methods describe a system exactly, in maths, so mistakes are found before coding instead of after.

*Picture:* Check the plan before you build: formal methods find mistakes in the specification, before any code exists.

**Symbols / words:** `specification`, `B-Method`, `Atelier B`, `ProB`

**Slides:** L1-07, L1-08, L1-09, L1-10, L1-11, L1-12, L1-13, L1-14

- Imagine building a bridge from a drawing that says "make it strong enough". Everyone reads that differently. Software has the same problem: most bugs come from **vague or missing requirements**, not from typing mistakes. `[Simple/Lecture]` _(source: L1-09)_
- Bad software can be a nuisance (a laptop crash), cost money (unauthorised transfers), destroy property (the **Ariane 5** rocket, 1996) or kill people (the **Therac-25** radiotherapy machine). `[Simple/Lecture/Exam]` _(source: L1-08)_
- Errors are usually **introduced early** (requirements, specification, design) but only **found late** (implementation, testing, maintenance). Late fixes are the expensive ones. `[Simple/Lecture/Exam]` _(source: L1-09)_
  - *Figure:* Six stages from Requirements to Maintenance: bug markers under the first three, magnifying glasses under the last three, and cost-to-fix bars rising steeply to the right. — Errors creep in early but are found late, and the later they're found the more they cost to fix.
- Earlier attempts each fall short. **Natural language** is ambiguous. **UML** is "non-formal structured" diagrams, so it still relies on testing. **Testing** can show bugs exist but cannot prove they are absent: a later formal analysis of Windows XP found 10,000s of null-pointer errors. `[Lecture/Exam]` _(source: L1-10, L1-11, L1-12)_
  - *Figure:* Three panels: one speech bubble branching to three different shapes (Natural language), a class diagram with a question mark (UML), and a torch lighting two bugs on a dark grid while others stay hidden (Testing). — Natural language is ambiguous, UML isn't formal, and testing only finds the bugs it happens to hit.
- For the highest safety and security levels (**SIL4** for railways and cars, **EAL7** for banking security), formal methods are essential or legally required. SIL4 means a mean time to failure of about 100,000 years. `[Lecture/Exam]` _(source: L1-13)_
- A formal specification is **more abstract than code** (it says *what* an operation does, not *how*), more precise than UML, and uses maths: sets for data, logic for the rules the data must always obey. `[Simple/Lecture/Exam]` _(source: L1-14)_
- This module uses the **B-Method** with two tools: Atelier B (editor and type checker) and ProB (simulator, or "animator"). Both use an ASCII version of the maths, e.g. `A \/ B` for A ∪ B. `[Simple/Lecture/Exam]` _(source: L1-15, L1-21)_
- **Check yourself `[Simple/Lecture/Exam]`:** Why isn't thorough testing enough for a train signalling system?
  - **Answer:** Testing can only show that bugs **exist**; it can never show they are **absent**. Safety-critical standards (SIL4) need that stronger guarantee, which formal methods give. _(source: L1-12, L1-13)_

#### Abstract machines: the shape of a B spec

**Key idea:** A B specification is a set of abstract machines. Each has a name, a state (VARIABLES), rules the state must always obey (INVARIANT), a starting state (INITIALISATION) and OPERATIONS.

*Picture:* An abstract machine is like a vending machine: it has a name, a hidden state inside, and buttons (operations) that read or change that state.

**Symbols / words:** `MACHINE`, `SETS`, `VARIABLES`, `INVARIANT`, `INITIALISATION`, `OPERATIONS`

**Slides:** L1-15, L1-16, L1-17, L1-18, L1-19, L1-20

- Think of a vending machine. You can't see the wiring, but it has a **state** (which snacks are left, how much money it holds) and **buttons** that read or change that state. An abstract machine is the same idea written in maths. `[Simple/Lecture]` _(source: L1-15)_
- An abstract machine is similar to a **class** in programming: it encapsulates some data plus the operations on it. It has a **name**, a **local state** (its variables) and an **interface** (its operations). `[Simple/Lecture/Exam]` _(source: L1-15)_
- The main parts (not all are always present): `SETS` — new types · `CONSTANTS` / `PROPERTIES` — fixed values and their rules · `VARIABLES` — the state · `INVARIANT` — rules the state must always satisfy · `INITIALISATION` — starting values · `OPERATIONS` — what you can do. `[Simple/Lecture/Exam]` _(source: L1-17, L1-18)_
  - *Figure:* A cabinet of six drawers, top to bottom: SETS, CONSTANTS / PROPERTIES, VARIABLES, INVARIANT (highlighted), INITIALISATION, OPERATIONS. — The main clauses in order: types, fixed values, state, rules, start values, actions.
- Example from the slide: `INVARIANT spend : NAT & budget : NAT & spend <= budget` with `INITIALISATION spend := 0 || budget := 1000`. The invariant is the rule "never spend more than the budget". `[Lecture/Exam]` _(source: L1-18)_
  - *Figure:* Three gauges with a wall at budget = 1000: spend = 0 and spend = 600 are ticked, spend = 1200 breaks through the wall and is crossed. — spend <= budget: 0 and 600 are valid states, 1200 breaks the invariant.
- **FamilyMeeting** keeps a set `Invited`. The invariant `Invited <: Family` says only family members can be invited. It starts empty (`Invited := {}`), and `addInvite(new)` adds one person with `Invited := Invited \/ {new}`. `[Simple/Lecture/Exam]` _(source: L1-19)_
- **Slide check:** Slide check: this example spells the set `Family` in SETS but `FAMILY` in the precondition. B is case-sensitive, so the two must match. `[Lecture/Exam]` _(source: L1-19)_
- **Check yourself `[Simple/Lecture/Exam]`:** Which clause holds the rule "the number of parked cars never exceeds the number of spaces"?
  - **Answer:** The `INVARIANT`. It lists properties the variables must satisfy in every valid state. _(source: L1-18)_

#### Sets: bags of values

**Key idea:** A set is an unordered collection with no duplicates. {1,2} = {2,1} = {1,1,2,1,2}. In B every element of a set must have the same type.

*Picture:* A set is a bag of marbles: order doesn't matter, and having the same marble twice doesn't count.

**Symbols / words:** `{ }`, `∈  :`, `∉  /:`, `∅  {}`

**Slides:** L1-22, L1-23

- A set is a bag of things. If you tip the bag out, the order you see doesn't matter, and putting the same marble in twice doesn't give you two of it. A thing is either **in** the bag or **not**. `[Simple/Lecture]` _(source: L1-22)_
- So `{1,2} = {2,1} = {1,1,2,1,2}`. All three are the same set with two elements. `[Simple/Lecture/Exam]` _(source: L1-22)_
- Sets are the foundation of all maths. Orderings, functions and so on can all be defined as sets. B still gives you ready-made number sets so you don't have to build numbers from scratch. `[Lecture/Exam]` _(source: L1-22)_
- Sets can contain other sets: `Multiples = {{2,4,6,8}, {3,6,9}, {5}, {7}}`. And `2`, `{2}`, `{{2}}` are **all different things**: a number, a set holding that number, and a set holding that set. `[Simple/Lecture/Exam]` _(source: L1-23)_
  - *Figure:* A block marked 2, a glass box holding it, a bigger box holding that box, and a Multiples box holding four smaller boxes of number tiles. — 2, {2} and {{2}} are three different things; Multiples is a set of sets.
- **B rule:** a set cannot mix types. `{green, 8, {}}` is fine in general maths but **not allowed in B**. This restriction makes sets easier to reason about and type-check. `[Simple/Lecture/Exam]` _(source: L1-23)_
  - *Figure:* A tray of three paint pots marked allowed in B, and a tray holding a paint pot, a number block and an empty box marked not allowed. — One type per set: {red, green, blue} is fine, {green, 8, {}} is not.
- Membership: `x : A` means x ∈ A ("x is in A"); `x /: A` means x ∉ A. The empty set is `{}` (also written ∅). `[Simple/Lecture/Exam]` _(source: L1-25, L1-26)_
  - *Figure:* Whiteboard sketch: bag A holding balls 1, 2, 3; ball 7 outside the bag; an empty bag labelled the empty set. — 3 : A (3 is in A), 7 /: A (7 is not in A), {} is the empty set.
- **Check yourself `[Simple/Lecture/Exam]`:** Is `{3, 3, 1} = {1, 3}` true?
  - **Answer:** Yes. Order doesn't matter and duplicates don't count, so both are the set containing 1 and 3. _(source: L1-22)_

#### Set operations

**Key idea:** Union \/ joins, intersection /\ keeps what's shared, difference - removes, card counts. <: is subset, <<: is strict subset.

*Picture:* Two friend groups on two rugs: union is everyone on either rug, intersection is the people in the overlap, and A - B is those only on A's rug.

**Symbols / words:** `∪  \/`, `∩  /\`, `−  -`, `card`, `⊆  <:`, `⊂  <<:`

**Slides:** L1-24, L1-25

- Two friend groups, A and B. **Union** `A \/ B` (∪) is everyone from either group. **Intersection** `A /\ B` (∩) is the people in both. **Difference** `A - B` is A's people who are *not* in B. `[Simple/Lecture]` _(source: L1-24)_
- With `A = {1,2,3,4,5}` and `B = {1,4,9}`: `A \/ B = {1,2,3,4,5,9}`, `A /\ B = {1,4}`, `A - B = {2,3,5}`, `B - A = {9}`, `card(A) = 5`, `card(B) = 3`. `[Simple/Lecture/Exam]` _(source: L1-24)_
  - *Figure:* Four Venn diagrams of A = {1,2,3,4,5} and B = {1,4,9}, shading union, intersection, A minus B and B minus A. — The shaded part is the answer: A \/ B, A /\ B, A - B, B - A.
- Memory trick: `\/` looks like a cup (∪) that holds **everything**. `/\` is the cup upside-down (∩), so only the shared part fits under it. `[Simple/Lecture]` _(source: L1-24)_
- Subset `A <: B` (⊆): every element of A is also in B. Strict subset `A <<: B` (⊂): a subset **and** not equal. Negated forms: `A /<: B` (⊈): A is not a subset of B, so at least one element of A is not in B · `A /<<: B` (⊄): A is not a strict subset of B; this is true if A is not a subset of B at all, or if A equals B. `[Simple/Lecture/Exam]` _(source: L1-25)_
  - *Figure:* Three circle diagrams: B = {1,4} inside A = {1,2,3,4,5}; A on top of itself; A beside B. — B <<: A; A <: A but not A <<: A; A /<: B.
- With `A = {1,2,3,4,5}`, `B = {1,4}`: `3 : A` but `3 /: B`; `B <<: A` (so also `B <: A`); `A /<: B`; `A <: A` is true but `A <<: A` is false. `[Lecture/Exam]` _(source: L1-25)_
- Exam trap: `A - B` and `B - A` are usually different. And `card` counts **distinct** elements only. `[Exam]` _(source: L1-24)_
- **Check yourself `[Simple/Lecture/Exam]`:** B = {1,4,7,9,10}, C = {2,4,6}. What is B \/ C?
  - **Answer:** `{1,2,4,6,7,9,10}`. List every element from either set once. _(source: L1-29)_

#### Building sets: ranges, powersets, pairs, rules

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

### Lecture 2 · Sets, constants & variables

#### Kinds of sets: enumerated, deferred, derived

**Key idea:** Enumerated sets list their elements ({yes, no}). Deferred sets leave elements unknown for now. Derived sets are built in CONSTANTS/PROPERTIES from other sets.

*Picture:* An enumerated set is an open filing cabinet: every item is listed. A deferred set is a sealed cabinet: it has a name, but its contents come later.

**Symbols / words:** `SETS`, `CONSTANTS`, `PROPERTIES`, `enumerated`, `deferred`

**Slides:** L2-02, L2-03, L2-04, L2-05, L2-06, L2-07, L2-08, L2-09, L2-10, L2-11

- B machines can use three kinds of base sets: **built-in** (INTEGER, NAT, NAT1), **enumerated** ("here is the full list") and **deferred** ("there will be some, details later"). `[Simple/Lecture]` _(source: L2-04)_
- An enumerated set lists brand-new named values, like an enum in Java: `ANSWER = {yes, no}`, `CURSOR_KEY = {Up_Key, Down_Key, Left_Key, Right_Key}`. `[Simple/Lecture/Exam]` _(source: L2-05)_
- A deferred set is just a name, e.g. `SETS Members`. We don't say what's inside yet. This keeps the spec abstract; details are added later. `[Simple/Lecture/Exam]` _(source: L2-06)_
- Deferred sets are often pinned down partly with constants: `CONSTANTS TechLead, Treasurer, Publicist` and `PROPERTIES TechLead : Members & …`. **Careful:** unlike elements of an enumerated set, constants **can be equal** (Treasurer and Publicist could be one person) unless you add `TechLead /= Treasurer & …`. `[Lecture/Exam]` _(source: L2-07, L2-08)_
  - *Figure:* Comic: a card listing ANSWER = {yes, no}, and a sealed Members box whose Treasurer and Publicist tags point to the same person. — Enumerated sets list every value; deferred sets don't, and their constants could even be the same person.
- Derived sets are built from other sets in `CONSTANTS`/`PROPERTIES` using ∪ ∩ − × POW. Chess example: `ChessBoard = 1..8 * 1..8`, `WhiteKingStart = (5,1)`, `BlackPawnStart = 1..8 * {7}`. `[Simple/Lecture/Exam]` _(source: L2-09, L2-10)_
  - *Figure:* An 8 by 8 board numbered 1 to 8 with a white king on (5,1), eight black pawns along row 7, and the labels ChessBoard = 1..8 * 1..8, WhiteKingStart = (5,1), BlackPawnStart = 1..8 * {7}. — Derived sets on a chessboard: the board is 1..8 * 1..8, the king starts at (5,1), the pawns fill row 7.
- FamilyGatherings: `Conflict = {Beth, Carl}` and `PossibleMeetings = {S | S <: Family & Conflict /<: S}`, meaning any group of family members **except** groups containing both Beth and Carl. `[Lecture/Exam]` _(source: L2-11)_
- **Slide check:** Slide check: CONSTANTS says `PossibleGatherings` but PROPERTIES uses `PossibleMeetings`. The names must match in a real machine. `[Lecture/Exam]` _(source: L2-11)_
- Your own **Sets.mch** shows both kinds: `DAYS={Mon,…,Sun}` is enumerated and `COURSE` is deferred, with constants `SE : COURSE & CS : COURSE`. `[Simple/Lecture/Exam]` _(source: L2-05, L2-06)_
- **Check yourself `[Simple/Lecture/Exam]`:** In `SETS Members`, can we tell how many members there are?
  - **Answer:** No. It is a **deferred** set; its elements are left open on purpose. _(source: L2-06)_

#### Variables, invariant, initialisation

**Key idea:** VARIABLES are the state, the INVARIANT says which states are valid, INITIALISATION gives the start state. Separators: ; between declarations, commas in lists, & in predicates, || in initialisation.

*Picture:* A cockpit before take-off: the gauges are the variables, the red zones are the invariant's limits, and every needle at zero is the initialisation.

**Symbols / words:** `VARIABLES`, `INVARIANT`, `INITIALISATION`, `;`, `,`, `&`, `||`

**Slides:** L2-02, L2-12, L2-13

- Three clauses describe the state. **VARIABLES** give the current state, the **INVARIANT** defines the valid states, and **INITIALISATION** defines the starting state. `[Simple/Lecture/Exam]` _(source: L2-02)_
- ColourText example: `VARIABLES foreground, background`, `INVARIANT foreground : Colours & background : Colours`, `INITIALISATION foreground := black || background := white`. `[Simple/Lecture/Exam]` _(source: L2-12)_
- **Slide check:** Slide check: on this slide PROPERTIES ends with a stray `&`, and `black/white` should be `Black/White` to match the SETS clause. `[Lecture/Exam]` _(source: L2-12)_
- **Which separator goes where** (a classic syntax-error source): • `SETS` and `OPERATIONS`: full declarations separated by `;` • `CONSTANTS` and `VARIABLES`: plain lists separated by `,` • `PROPERTIES` and `INVARIANT`: statements joined by `&` • `INITIALISATION`: assignments joined by `||` (parallel composition) `[Simple/Lecture/Exam]` _(source: L2-13)_
  - *Figure:* A code editor showing a machine's clauses with each separator highlighted: semicolons yellow, commas green, ampersands pink, double bars cyan. — ; between declarations, , in lists, & between conditions, || between initial assignments.
- Every variable needs a **type** in the INVARIANT (e.g. `x : NAT`, `S <: PEOPLE`, `r : A <-> B`). Without one, Atelier B's type checker complains. `[Exam]` _(source: L2-12)_
- **Check yourself `[Simple/Lecture/Exam]`:** Which separator joins the predicates in an INVARIANT?
  - **Answer:** `&` (logical and). Every line must be true at once. _(source: L2-13)_

#### Valid states and the invariant

**Key idea:** The invariant splits all possible states into valid and invalid. Initial states must be valid, and every operation must take a valid state to a valid state.

*Picture:* A plane's invariant: if altitude > 0, every door is closed. Any state that breaks that rule is invalid.

**Symbols / words:** `state`, `valid state`, `invariant`, `initial state`, `safety`

**Slides:** L2-14, L2-15, L2-16, L2-17, L2-18, L2-24

- A system's state is a snapshot of all its variables. For a plane: altitude, cabin pressure, which doors are open. The invariant is the rule that must always hold, e.g. "if altitude > 0 then every door is closed". `[Simple/Lecture]` _(source: L2-15)_
- The big picture on the slide: an outer ring of **invalid states** (red, break the invariant), inside it the **valid states** (green), and inside those the **initial states** (blue). Good operations hop green → green; an error operation jumps green → red. `[Simple/Lecture/Exam]` _(source: L2-14)_
  - *Figure:* Target diagram: red outer ring of invalid states, green valid states, blue initial state, green arrows between valid states and a dashed red arrow out to an invalid one. — Good operations keep you inside the green; an error operation jumps into the red.
- The whole goal: if **(1)** you start in a valid state and **(2)** every operation preserves validity, then the system is **always** valid. In this module there is a single initial state. `[Simple/Lecture/Exam]` _(source: L2-15, L2-17)_
- Stack with a maximum size. Invariant: `0 ≤ number of items ≤ maxSize`. The start state is the empty stack (valid). **Push** is only allowed when not full and **pop** only when not empty; otherwise you would reach an invalid state. Those conditions become the operations' preconditions. `[Simple/Lecture/Exam]` _(source: L2-16, L2-18)_
  - *Figure:* Comic: a tube taking a third block (allowed), a full tube refusing a fourth (blocked), an empty tube with nothing to take (blocked). — With max size 3, push needs room and pop needs at least one item.
- "Always in a good state" is a safety property. Others exist: **liveness** (we *eventually* reach a goal) and **responsiveness** (whenever X happens, the system eventually reacts). Those need temporal logic. `[Lecture/Exam]` _(source: L2-24)_
- **Check yourself `[Simple/Lecture/Exam]`:** A stack of max size 3 holds 3 items. Why must push have a precondition?
  - **Answer:** Pushing would give 4 items, breaking `items ≤ maxSize` (an invalid state). The precondition "stack not full" blocks the operation in that state. _(source: L2-18)_

#### Writing operations: PRE, THEN, outputs, IF

**Key idea:** An operation has a name, optional inputs, optional outputs (out <-- name(in)), a precondition (PRE) that must hold, and a body (THEN) that changes state with :=.

*Picture:* An operation is a guarded switch: the safety cover is the precondition, pressing it runs the body, and the display shows the output.

**Symbols / words:** `PRE … THEN … END`, `<--`, `:=`, `||`, `IF … THEN … ELSE … END`, `SKIP`, `BEGIN … END`

**Slides:** L2-19, L2-20, L2-21, L2-22, L2-23

- Think of an operation as a button with a safety catch. The **precondition** is the catch ("only press when…"). The **body** says what happens when you press it. `[Simple/Lecture]` _(source: L2-20)_
- Questions to ask when specifying an operation. **Pre-condition side:** what are the inputs, and what must be true of them and of the state? **Post-condition side:** what part of the state changes and how, what stays the same, and what are the outputs? `[Simple/Lecture/Exam]` _(source: L2-19)_
- Shape: `out <-- name(in) = PRE condition THEN body END`. No inputs means you drop the brackets entirely. Outputs go before `<--`, and the body assigns them with `:=`. `[Simple/Lecture/Exam]` _(source: L2-20)_
- AMN has three ingredients: **predicate logic** (properties, e.g. invariants and preconditions), **expressions** (data values) and **substitutions** (state changes, like `:=`). `[Lecture/Exam]` _(source: L2-21)_
- Building blocks: multiple assignment `xx,yy,zz := yy,zz,0` (same as `xx:=yy || yy:=zz || zz:=0`), `IF-THEN-ELSE-END`, `SKIP` (do nothing), `BEGIN … END` (a block), and `||` (do in parallel). `[Simple/Lecture/Exam]` _(source: L2-22)_
- `IF C1 THEN S1 ELSIF C2 THEN S2 … ELSE S END` checks the conditions in order and runs the **first** branch whose condition is true. If none are true, it runs ELSE (if there is one). `[Lecture/Exam]` _(source: L2-23)_
  - *Figure:* Flowchart: C1 false leads to C2, C2 true leads to S2 (highlighted); S1 and ELSE: S are the other branches, and all three join at one end. — C1 is false and C2 is true, so only S2 runs.
- From PaperRound: `addNewHouse(newHouse) = PRE newHouse : NAT1 & newHouse /: houseNumbers THEN houseNumbers := houseNumbers \/ {newHouse} END`. The output-only operation is `numbHouses <-- howManyHouses = BEGIN numbHouses := card(houseNumbers) END`. `[Simple/Lecture/Exam]` _(source: PR-01)_
- **PRE vs IF:** if PRE fails, the operation simply **can't be called** (ProB greys it out). An IF inside the body lets the operation run and **report** an error instead (e.g. `report := Error_NotAFamilyMember` in Family.mch). `[Lecture/Exam]` _(source: T5-01)_
  - *Figure:* Left: a button locked under a cover (PRE fails). Right: a pressed button printing an error receipt (IF fails). — PRE false: you can't call it. IF false: it runs and reports the error.
- **Check yourself `[Simple/Lecture/Exam]`:** Write the header of an operation `pop` that returns the top item as `res`.
  - **Answer:** `res <-- pop = PRE stack /= [] THEN … END`. The output goes before `<--`, and there are no input brackets. _(source: L7-16)_

### Lecture 3 · Relations

#### Relations: sets of pairs

**Key idea:** A relation between X and Y is just a set of pairs x |-> y. Its type is X <-> Y. dom = the left values actually used, ran = the right values actually used.

*Picture:* People on one side, colours on the other. A relation is the set of links between them, and someone can have several links or none.

**Symbols / words:** `<->`, `|->`, `dom`, `ran`, `source`, `target`

**Slides:** L3-02, L3-03, L3-04, L3-05, L3-06, L3-07, N3-01

- A relation links things from one set to things in another, like "who likes which colour". A person can like several colours, one, or none. It is just a **list of links**. `[Simple/Lecture]` _(source: L3-02)_
  - *Figure:* People Alice, Bob, Carl, Diane linked to Colours Black, Green, Blue, Red. Alice likes two colours, Bob one, Carl none, Diane one; Red is liked by nobody. — Each person can have any number of links (two, one or none), and so can each colour.
- Each link is a maplet (an ordered pair) written `Alice |-> Green`. A relation is a **set of such pairs**. Its type is written `People <-> Colours`. `[Simple/Lecture/Exam]` _(source: L3-03)_
  - *Figure:* The maplet Alice |-> Green with Alice from People on the left and Green from Colours on the right. The whole relation Favourites is a set of such pairs, of type People <-> Colours. — |-> builds one ordered pair; a relation is a set of them, with type People <-> Colours.
- Three ways to say the same thing: a set of pairs (x,y) with x ∈ X, y ∈ Y; a subset of `X*Y`; an element of `POW(X*Y)`. `[Lecture/Exam]` _(source: L3-03)_
  - *Figure:* The relation R = {1 |-> a, 2 |-> b, 3 |-> b} three ways: as a list of pairs, as three ticked cells of the 3 × 2 grid X*Y, and as one of the 64 elements of POW(X*Y). — R : X <-> Y, R <: X*Y and R : POW(X*Y) all say the same thing.
- ProB also accepts `(Alice, green)` for a pair, but **Atelier B does not**. Use `|->` to be safe. `[Simple/Lecture/Exam]` _(source: L3-03)_
  - *Figure:* Table: (Alice, green) is accepted by ProB but rejected by Atelier B; Alice |-> green is accepted by both. — Use |-> in every machine: it works in both ProB and Atelier B.
- Four sets go with every relation. The **source** (People) and **target** (Colours) are the whole types. The domain `dom` and range `ran` are only the values that **actually appear** in pairs. `[Simple/Lecture/Exam]` _(source: L3-05, L3-07)_
  - *Figure:* Source People contains dom(Favourites) = {Alice, Bob, Diane}, with Carl outside it. Target Colours contains ran(Favourites) = {Black, Green, Blue}, with Red outside it. — Source and target are the whole types; dom and ran are only the values that actually appear in pairs.
- For `Favourites = {Alice|->Black, Alice|->Green, Bob|->Green, Diane|->Blue}`: `dom(Favourites) = {Alice, Bob, Diane}` (Carl likes nothing), `ran(Favourites) = {Black, Green, Blue}`. `[Simple/Lecture/Exam]` _(source: L3-05)_
  - *Figure:* Arrow diagram from People to Colours with dom {Alice, Bob, Diane} and ran {Black, Green, Blue} bracketed; Carl, White and Red greyed out. — dom and ran are only the values that actually appear in pairs.
- **Slide check:** Slide check: slide 5 prints `dom(Favourites) = {Alice, Bob, Ellen}`. Ellen isn't in the relation; it should be Diane. `[Simple/Lecture/Exam]` _(source: L3-05)_
- A relation can be **within one set**, e.g. `parent : Person <-> Person`. The inverse flips every pair: from `speaks : COUNTRY <-> LANGUAGE` we get `spoken_in : LANGUAGE <-> COUNTRY`. `[Lecture/Exam]` _(source: L3-02, L3-06)_
  - *Figure:* Left, speaks: France to French, Canada to English and French, Spain to Spanish. Right, spoken_in: the same four arrows reversed. — The inverse flips every pair: spoken_in = speaks~.
- **Check yourself `[Simple/Lecture/Exam]`:** R = {1|->a, 1|->b, 3|->a} with source {1,2,3}. What are dom(R) and ran(R)?
  - **Answer:** `dom(R) = {1,3}` (2 is never used) and `ran(R) = {a,b}`. _(source: L3-05)_

#### Picking pairs: restriction and image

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

#### Changing a relation: override <+

**Key idea:** R <+ S: for every left value that appears in S, throw away its old pairs in R and use S's. Everything else in R stays. Assign it back with := to change a variable.

*Picture:* Pinning a new photo over an old one: the spots you cover change, everything else stays put. That is R <+ S.

**Symbols / words:** `<+`, `:=`

**Slides:** L3-16, L3-17

- On a cork board, pinning a new photo **on top of** an old one replaces just that spot. Override `<+` does the same to a relation: it updates **some** people and leaves the rest alone. `[Simple/Lecture]` _(source: L3-16)_
  - *Figure:* A hand pins a new photo over one spot on a cork board. Beside it, the board R as pairs: Bob |-> red is replaced by Bob |-> green, while Alice, Carl and Ellen keep their pairs. — Only the covered spot changes: Bob's pin is replaced, everyone else stays.
- In `R <+ S`: for values in `dom(S)`, their pairs in R are **replaced** by S's pairs. All other values **keep** their pairs from R. `[Simple/Lecture/Exam]` _(source: L3-16)_
  - *Figure:* R = {Ann |-> red, Ann |-> blue, Bob |-> green, Cat |-> red}, S = {Ann |-> yellow, Dan |-> blue}. R <+ S = {Ann |-> yellow, Bob |-> green, Cat |-> red, Dan |-> blue}: both of Ann's old pairs go, Bob and Cat stay, Dan is added. — For each value in dom(S), all its pairs in R are dropped and S's are used: R <+ S = (dom(S) <<| R) \/ S.
- If `favourites = {Alice|->black, Alice|->green, Bob|->red, Carl|->blue, Ellen|->green}`, then `favourites <+ {Bob|->green, Dina|->red}` = `{Alice|->black, Alice|->green, Bob|->green, Carl|->blue, Dina|->red, Ellen|->green}`. Only Bob changed, and Dina was added. `[Simple/Lecture/Exam]` _(source: L3-17)_
  - *Figure:* Cork board: five before cards, two sticky notes for Bob and Dina, six after cards with Bob changed to green and Dina added. — Override replaces Bob's pairs and adds Dina; everyone else is untouched.
- `<+` just **computes** a new value. To actually change the variable you assign it: `favourites := favourites <+ {…}`. `[Simple/Lecture/Exam]` _(source: L3-17)_
  - *Figure:* Top: the expression favourites <+ {Bob |-> green} works out a new relation but favourites still has Bob |-> red. Bottom: favourites := favourites <+ {Bob |-> green} stores it, so favourites now has Bob |-> green. — <+ on its own changes nothing; := stores the result in the variable.
- Note that Bob's old **red** disappeared entirely; override replaces **all** of Bob's pairs, it doesn't add to them. To add without removing, use union `\/`. `[Exam]` _(source: L3-16)_
  - *Figure:* favourites = {Alice |-> black, Bob |-> red}. With <+ {Bob |-> green}, Bob likes green only. With \/ {Bob |-> green}, Bob keeps red and gains green. — Override replaces all of Bob's pairs; union adds a pair and removes nothing.
- **Check yourself `[Simple/Lecture/Exam]`:** f = {1|->a, 3|->d, 4|->e}, g = {1|->b, 2|->c, 4|->d}. What is f <+ g?
  - **Answer:** `{1|->b, 2|->c, 3|->d, 4|->d}`. g wins for 1, 2 and 4; 3 is only in f, so it keeps d. _(source: L4-13)_

#### Relational algebra: identity, composition, inverse

**Key idea:** R;S follows R then S: x|->z is in it if some y has x|->y in R and y|->z in S. R~ flips every arrow. id(A) is x|->x for all x.

*Picture:* Composition is a train journey with a change: take R to the middle station, then Q onwards. R;Q is the direct ticket.

**Symbols / words:** `;`, `~`, `id`, `parent ; parent`

**Slides:** L3-18, L3-19, L3-20, L3-21, L3-22, L3-23, L3-24

- Composition is a journey with a change of train. You go from x to a middle stop y using R, then from y to z using S. `R;S` is the "direct ticket" from x to z. `[Simple/Lecture]` _(source: L3-21)_
  - *Figure:* A traveller changing trains on a platform, beside a diagram: x to y by R, y to z by S, and an arc from x straight to z labelled R;S, the direct ticket. — R;S means R first, then S: the middle stop y is used and then forgotten.
- If `R : A<->B` and `S : B<->C` then `R;S : A<->C`. It contains `x|->z` exactly when there is **at least one** y with `x|->y` in R and `y|->z` in S. `[Simple/Lecture/Exam]` _(source: L3-20)_
  - *Figure:* R links a→1, b→2, c→2; S links 1→x, 2→y, 2→z, 3→w. R;S = {a |-> x, b |-> y, b |-> z, c |-> y, c |-> z}, each via a middle value; w is never reached. — x |-> z is in R;S when at least one middle y has x |-> y in R and y |-> z in S.
- On the slide's picture, follow arrows Letter → number → Colour. `e → 5 → purple`, so `e|->purple : R;Q`. Also `c → 3 → green`. `[Simple/Lecture/Exam]` _(source: L3-21)_
  - *Figure:* Three columns Letter, N, Colour joined by R and Q lines, with the path e to 5 to purple highlighted. — R ; Q: follow R then Q. e reaches purple; d stops at 4.
- **Slide check:** Slide check: the slide text says c|->purple via 5, but the drawing has c → 3 and e → 5. Going by the picture, it is **e|->purple** (and c|->green). `[Simple/Lecture/Exam]` _(source: L3-21)_
- Inverse `R~` contains y|->x for every x|->y in R. In a diagram, every arrow is **reversed**. `[Simple/Lecture/Exam]` _(source: L3-22)_
  - *Figure:* R = {a |-> 1, b |-> 1, c |-> 2} drawn with arrows from letters to numbers, and R~ = {1 |-> a, 1 |-> b, 2 |-> c} with every arrow reversed. — Flip every pair: R : A <-> B gives R~ : B <-> A.
- Identity `id(A)` = all pairs `x|->x`. Applying it gives the set back: `id(A)[B] = B` for any `B <: A`. E.g. `id({1,2,3,4,5}) = {1|->1, 2|->2, …, 5|->5}`. `[Lecture/Exam]` _(source: L3-19)_
  - *Figure:* id({1, 2, 3, 4, 5}) drawn as five arrows from each number to itself. Beside it: id(A)[B] = B for any B <: A, e.g. id(A)[{2, 4}] = {2, 4}, and R ; id = R. — id pairs every element with itself, so applying it changes nothing, like multiplying by 1.
- Family trees. If `parent` maps each person to their parent, then `grandparent = parent ; parent`. And `sibling = parent ; parent~` (a|->b when a and b share a parent c). That is like an **inner join** in SQL. `[Simple/Lecture/Exam]` _(source: L3-23)_
  - *Figure:* Family tree: Amy and Ben under Mum under Gran, with arrows parent, parent and parent~. — Two parent steps up give a grandparent; up then back down gives a sibling.
- Since relations are sets, set operators work on them. Lawsuit rule "no attorney represents both sides": `(plaintiffs ; attorney) /\ (defendants ; attorney) = {}`. `[Lecture/Exam]` _(source: L3-24)_
  - *Figure:* case1 has plaintiff Ann and defendant Bob. If both have attorney Zoe, plaintiffs;attorney and defendants;attorney both contain case1 |-> Zoe, so the intersection is not empty and the rule is broken. If Bob's attorney is Yan, the intersection is {} and the rule holds. — Compose to find which attorney acts in which case, then /\ catches anyone on both sides.
- **Check yourself `[Simple/Lecture/Exam]`:** R = {a|->1, b|->2}, S = {1|->x, 1|->y, 3|->z}. What is R;S?
  - **Answer:** `{a|->x, a|->y}`. b goes to 2, but S has nothing leaving 2. _(source: L3-20)_

### Lecture 4 · More relations (functions)

#### Functions: total and partial

**Key idea:** A function is a relation where each left value has at most ONE right value. Total (-->): every element of the source has one. Partial (+->): some may have none.

*Picture:* A cloakroom: each hook holds exactly one coat. A function gives each input at most one output.

**Symbols / words:** `-->`, `+->`, `f(x)`, `total`, `partial`

**Slides:** L4-02, L4-03, L4-04, L4-05, N4-01

- A function is a relation with a strict rule: **each input gets at most one output**. Your age is a function of you; "favourite colours" is not, because one person may have two. `[Simple/Lecture]` _(source: L4-03, N4-01)_
  - *Figure:* Left: age maps Ann to 19, Bob to 23, Cat to 19, one arrow out of every person, so it is a function. Right: favourite colours maps Ann to both Black and Green, so it is not a function. — Look at the left side: if any input has two outputs, it's a relation but not a function. Sharing an output is fine.
- `f : A --> B` maps each x in A to one value `f(x)` in B. Mathematically f is a set of pairs where **each x occurs exactly once**. Example: `square = {1|->1, 2|->4, 3|->9, …}`. (That's where the `|->` notation comes from.) `[Simple/Lecture/Exam]` _(source: L4-03)_
  - *Figure:* square drawn as arrows 1 → 1, 2 → 4, 3 → 9, 4 → 16, each labelled as a maplet. Beside it: read as a rule f(3) = 9 or as a set 3 |-> 9 : f; each x appears on the left exactly once. — f(3) = 9 and 3 |-> 9 : f say the same thing; in a total function every x appears on the left exactly once.
- Total function `-->`: **every** element of A has a value. Partial function `+->`: some elements may have **no** value. Examples: `age : People --> NAT1` (everyone has an age) and `owns : People +-> Vehicle` (not everyone owns one). `[Simple/Lecture/Exam]` _(source: L4-04, N4-01)_
  - *Figure:* Blueprint panels: 1 with two arrows (not a function), 4 with no arrow (partial), every input with one arrow (total). — Not a function, partial (+->) and total (-->) side by side.
- Partial functions turn up naturally: division by 0 and the minimum of an empty set are undefined. The sequence 2,3,5,7,11 is the finite map `{1|->2, 2|->3, 3|->5, 4|->7, 5|->11}` from NAT1, undefined above 5. `[Lecture/Exam]` _(source: L4-04)_
  - *Figure:* Three cards: x / y works for 10 / 2 but not 10 / 0; min works for {4, 7} but not {}; s(i) for s = 2, 3, 5, 7, 11 works for s(3) but not s(6). Below, the sequence is the finite map {1|->2, …, 5|->11}, a partial function NAT1 +-> NAT. — Division by 0, min of the empty set and positions past the end have no output, so these are partial functions.
- Every total function is also a partial function. "Partial" means unmapped elements are **allowed**, not **required**. So `A --> B` is inside `A +-> B`. `[Simple/Lecture/Exam]` _(source: L4-04)_
  - *Figure:* Nested boxes: A --> B (total functions) inside A +-> B (partial functions) inside A <-> B (relations). With A = {1, 2, 3}: {1|->a, 2|->b, 3|->a} is total, {1|->a, 3|->a} is partial only, {1|->a, 1|->b} is only a relation. — A --> B <: A +-> B <: A <-> B. Partial allows missing inputs; it doesn't require them.
- Allowed patterns (from the notes): a function can be **one-to-one** or **many-to-one**. It can **never** be one-to-many (one input, two outputs). `[Simple/Lecture/Exam]` _(source: N4-01)_
  - *Figure:* Three arrow patterns: one-to-one (1 → a, 2 → b) allowed; many-to-one (1 → a, 2 → a) allowed; one-to-many (1 → a and 1 → b) never allowed. — Many inputs may share an output; one input may never split into two outputs.
- **Check yourself `[Simple/Lecture/Exam]`:** Is {1|->a, 2|->a, 3|->b} a function from {1,2,3,4}? Total or partial?
  - **Answer:** Yes, a function: each input has one output, and two inputs sharing `a` is fine. It is **partial**, because 4 has no value. _(source: L4-04, L4-05)_

#### Injective, surjective, bijective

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

#### Functions in action: inverse, composition, override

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

#### Equivalence relations and partial orders

**Key idea:** Equivalence = reflexive + symmetric + transitive (groups alike things). Partial order = reflexive + ANTI-symmetric + transitive (lets you sort).

*Picture:* Sorting socks by colour: socks in the same pile are 'equivalent'. That's what an equivalence relation does.

**Symbols / words:** `reflexive`, `symmetric`, `anti-symmetric`, `transitive`, `id(A) <: R`, `R;R <: R`, `DEFINITIONS`

**Slides:** L4-17, L4-18, L4-19, L4-20, L4-21, L4-22, L4-23, L4-24

- This topic is about relations from a set to **itself**, `R : X<->X`, like "is friends with" on PERSON. We test R with a few yes/no **properties**, and two combinations have names. An equivalence relation **groups** alike things, like socks sorted into colour piles. A partial order **sorts** things into before/after, like **getting dressed**: socks before shoes, trousers before shoes, a shirt before a jacket. It is only **partial** because some pairs have no order: socks and shirt can go on either way round. `[Simple/Lecture]` _(source: L4-17, L4-19)_
  - *Figure:* Left: socks sorted into piles by colour, an equivalence (same pile = equivalent). Right: getting dressed as a partial order: underwear before trousers before shoes, socks before shoes, shirt before jacket, and no order between socks and shirt. — An equivalence groups alike things (R S T); a partial order says what comes before what (R A T), and some pairs, like socks and shirt, have no order.
- Each property is a test you can do by **scanning the list of pairs**. Here is what to look for in each one. `[Simple/Lecture/Exam]` _(source: L4-17, L4-19)_

| Test | Look for | It fails if |
| --- | --- | --- |
| Reflexive | a loop `(x,x)` for **every** x in the set | any x is missing its loop |
| Symmetric | every `(x,y)` has its flip `(y,x)` | some `(x,y)` has no `(y,x)` |
| Anti-symmetric | no pair has its flip, except loops | both `(x,y)` and `(y,x)` are there with x ≠ y |
| Transitive | every chain `(x,y), (y,z)` has the shortcut `(x,z)` | a chain is missing its shortcut |

- **Worked example**: A = {1,2,3} and R = {(1,1),(2,2),(3,3),(1,2),(2,1)}. Run the four tests one by one. R, S and T pass, so R is an **equivalence**, and its groups are {1, 2} and {3}. `[Simple/Lecture/Exam]` _(source: L4-17)_

| Test | What you check | Result |
| --- | --- | --- |
| Reflexive | `(1,1)`, `(2,2)`, `(3,3)` are all there | ✓ pass |
| Symmetric | `(1,2)` has `(2,1)`; loops are their own flip | ✓ pass |
| Anti-symmetric | `(1,2)` and `(2,1)` are both there, and 1 ≠ 2 | ✗ fail |
| Transitive | `(1,2), (2,1)` needs `(1,1)`: there. `(2,1), (1,2)` needs `(2,2)`: there | ✓ pass |

- **Equivalence** `R : X<->X` needs **all three** properties below. Each row is one test, and R must pass every row. When it does, the set splits into **groups** (equivalence classes): everyone in a group relates to everyone else in it, and to no one outside it. `[Simple/Lecture/Exam]` _(source: L4-17)_
  - *Figure:* Four panels: self-loops (reflexive), arrows both ways (symmetric), a to b to c with a dashed a to c (transitive), and socks sorted into colour piles. — Reflexive, symmetric and transitive together sort a set into groups.

| Property | Rule in B | What it means (x ~ y = same birthday month) |
| --- | --- | --- |
| Reflexive | `(x,x) : R` | everyone relates to themselves: Ann ~ Ann |
| Symmetric | `(x,y) : R => (y,x) : R` | it works both ways: Ann ~ Bob, so Bob ~ Ann |
| Transitive | `(x,y) : R & (y,z) : R => (x,z) : R` | chains carry through: Ann ~ Bob and Bob ~ Cat, so Ann ~ Cat |

- The easiest way to make an equivalence: pick a **feature** with a total function `f : A --> B`, like age bracket, colour or timestamp. Then say `x ~ y` exactly when `f(x) = f(y)`, meaning "same feature". This always passes all three tests. You share your own feature (R). If mine equals yours, yours equals mine (S). If Ann matches Bob and Bob matches Cat, then Ann matches Cat (T). `[Lecture/Exam]` _(source: L4-18)_
  - *Figure:* f maps people to age brackets: Ann (19) and Cat (17) to teens, Bob (23) and Eve (21) to 20s, Dan (34) to 30s. The equivalence groups are Ann ~ Cat, Bob ~ Eve, and Dan alone. — x ~ y exactly when f(x) = f(y): people with the same age bracket land in the same group.
- **Partial order** (written ≤) also needs three properties, but the **middle one changes**: anti-symmetric instead of symmetric. In the example, x ≤ y means "x goes on before y, or x is y" when getting dressed. `[Simple/Lecture/Exam]` _(source: L4-19)_
  - *Figure:* Left: getting dressed as a partial order (underwear before trousers before shoes, socks before shoes, shirt before jacket, socks and shirt unordered) with the three rules Reflexive, Antisymmetric and Transitive. Right: the subsets of {1, 2} ordered by <:, where {1} and {2} can't be compared. Bottom: equivalence is R S T, partial order is R A T. — A partial order sorts things: check R, A and T. It's partial because some pairs, like socks and shirt or {1} and {2}, can't be compared. Equivalence differs only in the middle rule (Symmetric instead of Antisymmetric).

| Property | Rule in B | What it means (getting dressed) |
| --- | --- | --- |
| Reflexive | `(x,x) : R` | every item counts as ≤ itself: socks ≤ socks |
| Anti-symmetric | `(x,y) : R & (y,x) : R => x = y` | two different items can't each go before the other: socks go before shoes, so shoes never go before socks |
| Transitive | `(x,y) : R & (y,z) : R => (x,z) : R` | underwear ≤ trousers and trousers ≤ shoes, so underwear ≤ shoes |

- **Symmetric and anti-symmetric are not opposites.** Symmetric: every arrow has its way back. Anti-symmetric: no arrow between two **different** things has its way back. Loops `(x,x)` are fine in both, so a relation can be both, or neither. `[Simple/Lecture/Exam]` _(source: L4-17, L4-19)_

| R on {1,2,3} | Symmetric? | Anti-symmetric? |
| --- | --- | --- |
| `{(1,2),(2,1)}` | ✓ every pair has its flip | ✗ 1 and 2 point both ways |
| `{(1,2)}` | ✗ `(2,1)` is missing | ✓ no two-way pair |
| `{(1,1),(2,2)}` | ✓ loops are their own flip | ✓ there are only loops |
| `{(1,2),(2,1),(2,3)}` | ✗ `(3,2)` is missing | ✗ 1 and 2 point both ways |

- Examples of partial orders. The usual ≤ on numbers: every pair can be compared (3 ≤ 7), so it is even a **total** order. "x divides y" on {1,2,3,4,6}: 2 divides 4, but 2 and 3 don't divide each other, so they can't be compared and the order is only **partial**. Dictionary (lexicographic) order on sequences: find the first place they differ. So `(1,3,2,5,7) < (1,3,3,1,8)`, because 2 < 3 in position 3. `[Lecture/Exam]` _(source: L4-20)_
  - *Figure:* Diagram of 1, 2, 3, 4, 6 ordered by divides: 1 at the bottom, 2 and 3 above it, 4 above 2, 6 above 2 and 3. — x ≤ y means x divides y; 2 and 3 can't be compared, so the order is partial.
- Pullback means **borrowing** a structure from another set. Tasks have times, `f : TASK --> TIME`, and times are ordered by ≤ (call it R). Then `f ; R ; f~` orders the **tasks**. Read it as a path: start at task t1, go along f to its time, along R to a time that is the same or later, then back along `f~` to a task t2 with that time. So t1 comes before t2 exactly when t1's time ≤ t2's time. `[Lecture/Exam]` _(source: L4-21)_
  - *Figure:* Tasks t1, t2, t3 map by f to times 09:00, 10:30, 09:00, ordered by ≤. The pullback f ; R ; f~ on tasks gives t1 |-> t2 and t3 |-> t2 (09:00 ≤ 10:30), t1 |-> t3 and t3 |-> t1 (same time), and each task to itself. — Go along f, compare with R, come back with f~: tasks inherit the order of their times.
- In B you can also write each property **without x and y**, as one formula about the whole relation R on set A. `[Simple/Lecture/Exam]` _(source: L4-22)_
  - *Figure:* Four cards: reflexive id(A) <: R (every x has a loop), symmetric R~ = R (every arrow has its way back), anti-symmetric R /\ R~ <: id(A) (no two-way arrow between different x, y), transitive (R ; R) <: R (x→y→z gives a shortcut x→z). — Each property is one short formula; equivalence is R S T, partial order is R A T.

| Property | B formula | Read it as |
| --- | --- | --- |
| Reflexive | `id(A) <: R` | all the loops `(x,x)` are inside R |
| Symmetric | `R~ = R` | flip every arrow and you get R back |
| Anti-symmetric | `R /\ R~ <: id(A)` | arrows that go both ways can only be loops |
| Transitive | `(R ; R) <: R` | every two-step path already has a one-step shortcut |

- **Slide check:** Slide check: slides 22–23 print transitivity with "(y,x)" (should be (y,z)) and anti-symmetry with `R / R~` (should be `R /\ R~`). `[Lecture/Exam]` _(source: L4-22, L4-23)_
- DEFINITIONS give names to long conditions: `even(nn) == ((nn mod 2) = 0)`, then use `partialOrder(myOrder, NAT)` in an invariant. `[Lecture/Exam]` _(source: L4-24)_
  - *Figure:* A DEFINITIONS block with even(nn) == ((nn mod 2) = 0) and partialOrder(RR, AA) defined by four conditions. It is used as INVARIANT partialOrder(myOrder, NAT) and PRE even(n). A note: the slide's last line uses R instead of the parameter RR. — == gives a long condition a short name, used in PRE, INVARIANT or PROPERTIES; the slide's (R ; R) <: R should read (RR ; RR) <: RR.
- **Check yourself `[Simple/Lecture/Exam]`:** A = {1,2,3}, R = {(1,1),(2,2),(3,3),(1,2)}. Equivalence?
  - **Answer:** No. It is reflexive and transitive, but **not symmetric**: (1,2) is there without (2,1). (In fact it is a partial order.) _(source: EQ-01)_
- **Check yourself `[Simple/Lecture/Exam]`:** A = {1,2,3}, R = {(1,2),(2,1)}. Which of the four tests does it pass?
  - **Answer:** Only **symmetric**. Not reflexive: there are no loops at all. Not anti-symmetric: 1 and 2 point both ways. Not transitive: the chain (1,2), (2,1) needs the shortcut (1,1), which is missing. _(source: EQ-02)_

### Lecture 5 · Logic

#### Propositional logic and truth tables

**Key idea:** Propositional logic: true/false variables joined by & (and), or, not, => (implies), <=> (iff). Truth tables give the value. P => Q is only false when P is true and Q is false.

*Picture:* Switches are true/false values; the bulb is the formula. Logic tells you when the bulb lights.

**Symbols / words:** `&  ∧`, `or  ∨`, `not  ¬`, `=>  ⇒`, `<=>  ⇔`

**Slides:** L5-02, L5-03, L5-04

- Light switches are either on or off. A proposition is a statement that is either **true** or **false**, like "it is raining". Logic lets you combine them, as in "raining **and** cold". `[Simple/Lecture]` _(source: L5-03)_
  - *Figure:* Left: proposition P "it is raining" is true, shown as a switch that is on; proposition Q "it is cold" is false, a switch that is off. Right: switches wired to a bulb. P & Q in series: the bulb stays off (F). P or Q in parallel: the bulb lights (T). not P flips it: off (F). — Each proposition is a switch: on = true, off = false. & needs both switches on, or needs just one, not flips the answer.
- Operators (maths / ASCII): ∧ `&` and · ∨ `or` or · ¬ `not` not · ⇒ `=>` implies · ⇔ `<=>` if and only if. `[Simple/Lecture/Exam]` _(source: L5-02)_
  - *Figure:* Table of the five operators with their maths symbol, ASCII spelling in B, spoken word, when each is true and when it is false: and, or, not, implies, if and only if. — One meaning, three spellings. In B you type the ASCII: &, or, not, =>, <=>.
- The truth table from the slide (P1, P2 →): **T,T** → not P1 = F, & = T, or = T, => = T, <=> = T · **T,F** → F, F, T, **F**, F · **F,T** → T, F, T, T, F · **F,F** → T, F, F, T, T. `[Simple/Lecture/Exam]` _(source: L5-04)_
  - *Figure:* Coloured truth table for P1 and P2 with columns not P1, P1 & P2, P1 or P2, P1 => P2 and P1 <=> P2. The single odd cell is ringed in the &, or and => columns. — & is T only for T,T; or is F only for F,F; => is F only for T,F; <=> is T when the two match.
- The one people get wrong is `=>`. Think of a rule a police officer checks: "if you drive, you must have a licence". It is only **broken** when you drive without a licence. If you aren't driving, the rule says nothing about you, so it can't be broken, and the result is true. `[Simple/Lecture/Exam]` _(source: L5-04)_
  - *Figure:* Truth table for the rule if you drive, you must have a licence, one cartoon per row: driving with a licence, driving without a licence (stopped by a police officer), walking with a licence, and a child walking with no licence. Only driving without a licence breaks the rule. — P => Q is only false when P is true and Q is false: driving without a licence. If you aren't driving, the rule can't be broken.
- Evaluating is recursive: evaluate the parts, then apply the operator. A single variable takes its value straight from the valuation. For `P1 op P2`, first evaluate P1 and P2, then look up op in the truth table. `A & B or C` is ambiguous: it could mean `(A & B) or C` or `A & (B or C)`. Precedence decides (`&` before `or`), so B reads it as `(A & B) or C`. The two readings can give different answers: try `A = F, B = F, C = T`. The first gives T, the second gives F. If in doubt, **use brackets**. `[Lecture/Exam]` _(source: L5-04)_
  - *Figure:* Two evaluation trees for A & B or C with A = F, B = F, C = T. Left, (A & B) or C, which precedence picks: & gives F, then or gives T. Right, A & (B or C): or gives T, then & gives F. — Evaluate bottom-up. A & B or C means (A & B) or C, because & binds before or; the other bracketing can give a different answer.
- Satisfiable: at least one valuation makes F true. Valid: every valuation makes F true. **Unsatisfiable**: no valuation makes F true. Each valuation is one row of the truth table, so look down F's column: some T means satisfiable, all T means valid, no T means unsatisfiable. For example, `A & B` is satisfiable (A = B = T) but not valid, `A or not A` is valid, and `A & not A` is unsatisfiable. Link between them: F is valid exactly when `not F` is unsatisfiable, because flipping an all-T column gives an all-F column. With n variables the table has 2ⁿ rows, which is why big formulas need a SAT solver. `[Simple/Lecture/Exam]` _(source: L5-03)_
  - *Figure:* Three truth tables: A & B has one T row (satisfiable, not valid); A or not A is T in every row (valid); A & not A is F in every row (unsatisfiable). Below: F is valid exactly when not F is unsatisfiable. — Some T in F's column: satisfiable. All T: valid. No T: unsatisfiable. F is valid exactly when not F is unsatisfiable.
- **Check yourself `[Simple/Lecture/Exam]`:** P is false, Q is false. What is P => Q?
  - **Answer:** **True.** An implication is only false when the left side is true and the right side is false. _(source: L5-04)_

#### Satisfiability: SAT, DPLL and SMT

**Key idea:** Brute force tries 2^n combinations. SAT solvers like DPLL work on CNF: set forced values (unit clauses, pure literals), simplify, and only guess as a last resort. SMT adds theory solvers for maths like x<y.

*Picture:* SAT solving is cracking a combination lock: you could try every combination, or reason cleverly to rule most out.

**Symbols / words:** `SAT`, `CNF`, `DPLL`, `SMT`

**Slides:** L5-05, L5-06, L5-09, L5-10

- Is there **any** way to make this formula true? With n switches there are 2ⁿ combinations, which is fine for 3 but impossible for the thousands of variables in a real CPU model. So tools reason cleverly instead. `[Simple/Lecture]` _(source: L5-05)_
  - *Figure:* A small robot faces a giant wall of light switches. Table: 3 variables give 8 rows, 10 give 1,024, 20 give about a million, 100 give about 10^30, thousands give about 10^301. — Rows double with every variable (2ⁿ), so trying them all is hopeless for real systems. SAT tools reason instead.
- CNF (conjunctive normal form) is a big AND of small ORs: `(A or not B or C) & (not A or D) & B & (C or not D)`. `[Lecture/Exam]` _(source: L5-05)_
  - *Figure:* The formula (A or not B or C) & (not A or D) & B & (C or not D) drawn as four blue clause boxes joined by &. Panels define literal, clause and CNF, and say every clause must be true, each needing one true literal. — Each blue box is a clause (literals joined by or); the boxes are joined by &. The formula is true when every box has at least one true literal.
- DPLL steps on that formula: **B** stands alone, so B = true → `(A or C) & (not A or D) & (C or not D)`. **C** only appears un-negated, so C = true → `(not A or D)`. **D** only appears un-negated, so D = true → nothing left. **Satisfied!** `[Simple/Lecture/Exam]` _(source: L5-06)_
  - *Figure:* Flowchart from the full formula: B = T, then C = T, then D = T, ending in satisfied. — DPLL: set forced values, simplify, repeat.
- If neither rule applies, DPLL **guesses** a value and may have to **backtrack** if the guess fails. `[Lecture/Exam]` _(source: L5-05)_
  - *Figure:* DPLL on (A or B) & (not B or C) & (not A or not C) & (not A or C). Guess A = T: C is forced to be both F and T, a conflict. Backtrack to A = F: B = T and C = T are forced, a solution. — Guess A = T and the clauses force C both ways, so backtrack; A = F leads to the solution A = F, B = T, C = T.
- Predicate formulas like `(x<y or x<z) & (y<x or y<z) & (z<x or z<y)` can be turned into Booleans P1…P6, but the atoms aren't independent (x<y and y<x can't both hold). `[Lecture/Exam]` _(source: L5-09)_
  - *Figure:* Atoms x<y, x<z, y<x, y<z, z<x, z<y become P1 to P6. A SAT solver alone might pick P1 = T and P3 = T, meaning x<y and y<x, which is impossible. The fix is the extra clause (not P1 or not P3). — Turning atoms into P1…P6 loses the link between them: x<y and y<x can't both be true, so a clause like (not P1 or not P3) must be added.
- SMT solvers (Satisfiability Modulo Theories) combine a SAT solver with **theory solvers** (arithmetic, sets). When a theory says "impossible", they add a clause such as `(not P1 or not P3)` and retry. `[Lecture/Exam]` _(source: L5-10)_
  - *Figure:* Loop: the SAT solver proposes P1 = T, P3 = T, P5 = T; the theory solver asks whether x<y and y<x can both be true; it says no, so the clause (not P1 or not P3) is added and the SAT solver retries, until the theory says yes. — The SAT solver proposes, the theory solver checks it against real maths; each “impossible” becomes a new clause.
- **Check yourself `[Simple/Lecture/Exam]`:** In DPLL, why can we set a variable that appears only un-negated to true?
  - **Answer:** Setting it true can only make clauses true, never false, so it never hurts. This is the "pure literal" rule. _(source: L5-06)_

#### Predicate logic and quantifiers

**Key idea:** !(x).(x:S => P) means for ALL x in S, P holds. #(x).(x:S & P) means there EXISTS an x in S with P. Use => with !, & with #. Order of quantifiers matters.

*Picture:* 'Every desk has a pencil' is a for-all (∀) statement. 'There is a key' is a there-exists (∃) statement.

**Symbols / words:** `!  ∀`, `#  ∃`, `=>`, `&`

**Slides:** L5-07, L5-08, L5-11, L5-12, L5-13, L5-15, L5-16

- "**Every** student has a pencil" and "**There is** a student with a key" are the two kinds of quantifier. **For all** (∀) and **there exists** (∃). `[Simple/Lecture]` _(source: L5-11)_
  - *Figure:* Left, for all: five students, each holding a pencil, with a tick under each. Right, there exists: five students, only the middle one holds a key. — for all (!) needs every student to have a pencil; there exists (#) needs just one with a key.
- Predicate logic replaces true/false variables with real statements about data: comparisons `s < t` and membership `s : A`. Example: `x : A & y : B & x+y : A /\ B`. `[Simple/Lecture/Exam]` _(source: L5-07)_
  - *Figure:* Propositional P & Q versus predicate tests s < t and s : A. Example x : A & y : B & x+y : A /\ B with A = {1,2,3,4}, B = {2,3,4,5}: x = 1, y = 2 gives T; x = 3, y = 4 gives F because 7 is not in A /\ B. — Each part is now a real test on the data. With A /\ B = {2,3,4}: x = 1, y = 2 makes it true; x = 3, y = 4 fails because 7 isn't in A /\ B.
- ASCII: existential ∃ is `#`, universal ∀ is `!`. Templates to memorise: `#(xx).(xx:SS & PP)` means "some xx in SS satisfies PP"; `!(xx).(xx:SS => PP)` means "every xx in SS satisfies PP". `[Simple/Lecture/Exam]` _(source: L5-11, L5-12)_
  - *Figure:* Two cards. # (exists): #(xx).(xx:SS & PP), some xx in SS satisfies PP, one green dot in the set is enough. ! (for all): !(xx).(xx:SS => PP), every xx in SS satisfies PP, every dot must be green. — # needs one green dot (one xx in SS where PP holds); ! needs every dot green.
- Exam rule of thumb: **! goes with =>**, **# goes with &**. Writing `!(x).(x:S & P)` wrongly claims *everything in the universe* is in S. `[Exam]` _(source: L5-12)_
  - *Figure:* Four cards: !(x).(x:S => P) correct, things outside S are skipped; !(x).(x:S & P) wrong, claims the whole universe is in S; #(x).(x:S & P) correct, finds a real member of S; #(x).(x:S => P) wrong, true just by picking anything outside S. — Swap the pairs and the meaning breaks: ! with & claims everything is in S, # with => is true for free.
- Examples: "xx is a square" is `#(yy).(yy:NAT & xx = yy*yy)`. "ff is total" is `!(xx).(xx:AA => #(yy).(yy:BB & (xx,yy):ff))`. "ff is injective" is `!(xx,yy).(xx:AA & yy:AA => (xx/=yy => ff(xx)/=ff(yy)))`. `[Lecture/Exam]` _(source: L5-12, L5-13, L5-16)_
  - *Figure:* Three worked examples with a plain reading and a true and false case each: xx is a square (xx = 9 works with yy = 3, xx = 8 has no yy); ff is total (every input has an arrow); ff is injective (1→a, 2→b passes, 1→a, 2→a fails). — Read from the outside in: the quantifier, then the type test, then the property, and try a quick yes and no case.
- **Order matters.** Take AA = {4,9,10}, BB = {2,3,5}. "For each x there's a y dividing it" `!x.#y` is **true**: you can pick a different y each time (4 by 2, 9 by 3, 10 by 2). "One y divides every x" `#y.!x` is **false**: 2 misses 9, 3 misses 4, 5 misses 4. `[Simple/Lecture/Exam]` _(source: L5-15)_
  - *Figure:* Left: 4, 9, 10 each with its own divisor 2, 3, 2. Right: a grid of y = 2, 3, 5 against 4, 9, 10 where no row is all ticks. — !x.#y is true (a different y each time); #y.!x is false (no single y works).
- **Slide check:** Slide check: slide 15 uses AA = {4,6,10} and says `#y.!x` is false, but **2 divides 4, 6 and 10**, so it is actually true. That's why the point above uses {4,9,10}. The slide's English also says "a yy:**AA**" where it means "a yy:**BB**". `[Simple/Lecture/Exam]` _(source: L5-15)_
- **Slide check:** Slide check: slide 8's `isOdd(nn) == (nn : NAT & nn mod 2 = 0)` actually tests for **even**. `[Lecture/Exam]` _(source: L5-08)_
- **Check yourself `[Simple/Lecture/Exam]`:** Is `!(x).(x:NAT1 => #(y).(y:NAT1 & x<y & y<2*x))` true?
  - **Answer:** **False.** For x = 1 we'd need 1 < y < 2, and no whole number fits. (It holds for every x ≥ 2, e.g. y = x+1.) _(source: T7-01)_

### Lecture 7 · Sequences

#### Sequences: ordered lists

**Key idea:** A sequence is an ordered list [a,b,c] that allows duplicates. It is really a function from positions 1..n to values. s(i) gets item i; first and last get the ends.

*Picture:* A train: carriages have positions 1, 2, 3… and two carriages may look the same. Sets can't do either.

**Symbols / words:** `[ ]`, `seq`, `seq1`, `iseq`, `first`, `last`, `s(i)`

**Slides:** L7-02, L7-03, L7-04, L7-05, L7-06, L7-07, L7-08

- Sets ignore order and duplicates: `{0,1,2,5,23,99} = {1,99,5,2,23,0}`. When **position** or **repeats** matter (a queue, a playlist, a train), use a sequence. `[Simple/Lecture]` _(source: L7-02)_
  - *Figure:* Left: two sets with the same numbers in different orders are equal, and {1, 1, 2} = {1, 2}. Right: a train a, b, c is not equal to c, b, a, and [red, red] keeps its repeat with length 2. — A set only knows who is in it. A sequence also knows where each item sits and how many times it appears.
- Written with square brackets: `[red, green, red, red] : seq(Colours)`. The empty sequence is `[]`. Special subsets: `seq1(S)` non-empty, `iseq(S)` no repeats (injective). `[Simple/Lecture/Exam]` _(source: L7-03)_
  - *Figure:* [red, green, red, red] drawn as coloured cells at positions 1 to 4, of type seq(Colours), next to the empty sequence []. A table checks [], [red, green, red, red] and [red, green] against seq, seq1 (non-empty) and iseq (no repeats). — [] is in seq and iseq but not seq1; [red, green, red, red] is not in iseq because red repeats.
- A sequence **is a function** `NAT1 +-> S` whose domain is exactly `1..n`. So `seq(S) = {f | f : NAT1 +-> S & dom(f) = 1..card(f)}`. `[a,b,c]` is just `{1|->a, 2|->b, 3|->c}`. `[Lecture/Exam]` _(source: L7-04, L7-05, L7-06)_
  - *Figure:* Left: slots 1 to 3 holding a, b, c. Right: the union of [1,3,5] and [2,4,5] leaves two values in slots 1 and 2. — A sequence is position |-> value; \/ can put two values at one position.
- Access by position, like any function: if `colSequence = [red,green,green,blue,red]` then `colSequence(1) = red`, `colSequence(4) = blue`, `first(colSequence) = red`, `last(colSequence) = red`. `[Simple/Lecture/Exam]` _(source: L7-07)_
  - *Figure:* colSequence = [red, green, green, blue, red] as five coloured cells labelled position 1 to 5, with arrows: colSequence(1) = red, colSequence(4) = blue, first(colSequence) = red, last(colSequence) = red. — s(i) reads position i; first and last are the two ends.
- In general `first(s) = s(1)` and `last(s) = s(card(s))`. None of these are defined for `[]`. `[Lecture/Exam]` _(source: L7-08)_
  - *Figure:* s = [4, 8, 15, 16, 23] with card(s) = 5: first(s) = s(1) = 4 and last(s) = s(5) = 23. Below, for s = [] with card 0, first([]) and last([]) are undefined. — last uses card(s) as the final position. For [] there is no position 1, so first and last are undefined.
- "How do first/last differ from min/max?" **first/last** are about **position**; **min/max** are about **value**. In [3,1,2], first = 3 but min = 1. `[Exam]` _(source: L7-07)_
  - *Figure:* s = [3, 1, 2]. By position: first = 3 (left end), last = 2 (right end). By value, shown as bars: max = 3, min = 1. — first and last look at where an item sits; min and max look at how big it is.
- **Check yourself `[Simple/Lecture/Exam]`:** Is [1,2,1] in iseq(NAT)?
  - **Answer:** No. `iseq` means no value repeats, and 1 appears twice. _(source: L7-03)_

#### front, tail, insert, and a stack machine

**Key idea:** front(s) drops the last item, tail(s) drops the first. x -> s adds at the front, s <- y adds at the back. Stack: push = stack <- num, pop = front(stack) || res := last(stack).

*Picture:* A stack of plates: you only add or remove at the top. Using the end of a sequence as the top gives a stack.

**Symbols / words:** `front`, `tail`, `->`, `<-`

**Slides:** L7-09, L7-10, L7-11, L7-12, L7-13, L7-14, L7-15, L7-16

- `front(s)` is s **without its last** element; `tail(s)` is s **without its first**. `front([2,3,5,7,11]) = [2,3,5,7]`, `tail([2,3,5,7,11]) = [3,5,7,11]`. Both are undefined for `[]`. `[Simple/Lecture/Exam]` _(source: L7-09)_
  - *Figure:* s = [2, 3, 5, 7, 11]. front(s) crosses out the last cell, giving [2, 3, 5, 7]; tail(s) crosses out the first, giving [3, 5, 7, 11]. Both are undefined for []. — front drops the last element, tail drops the first; both shorten s by one and need s /= [].
- Memory trick: **tail** sounds like "the rest after the head", so the head (first) is gone. **front** is "everything at the front", so the last one is gone. `[Simple/Lecture]` _(source: L7-09)_
  - *Figure:* A train whose engine is the head (2) followed by carriages 3, 5, 7, 11. tail(s) uncouples the engine, leaving [3, 5, 7, 11]; front(s) uncouples the last carriage, leaving [2, 3, 5, 7]. — tail is everything after the head; front is everything except the last carriage.
- Defining them yourself: `front(s) = (dom(s) - {card(s)}) <| s` (restrict to all positions except the last). `tail(s) = (dom(s) <| succ) ; s` (shift positions down by one). `[Lecture/Exam]` _(source: L7-10, L7-11)_
  - *Figure:* Left: s = [2, 3, 5, 7, 11] as pairs; dom(s) - {5} = {1, 2, 3, 4}, so <| keeps the first four pairs, giving [2, 3, 5, 7]. Right: succ maps each position i to i+1, then s looks it up: 1→2→3, 2→3→5, 3→4→7, 4→5→11, and 5→6 has no value, giving [3, 5, 7, 11]. — front restricts s to every position except the last; tail shifts every position down by one with succ, then reads s.
- Insert at the front: `x -> [z1,…,zn] = [x,z1,…,zn]`. Append at the back: `[z1,…,zn] <- y = [z1,…,zn,y]`. Then `s = front(s) <- last(s)` and `s = first(s) -> tail(s)`. `[Simple/Lecture/Exam]` _(source: L7-12)_
  - *Figure:* Top row: block x slides onto the front of z1, z2, z3 (x -> s). Bottom row: block y joins the back of z1, z2, z3 (s <- y). — x -> s puts x at the front; s <- y adds y at the back.
- **Stack machine**: `stack : seq(NAT)`, `stack := []`. The back is the top. `push(num) = PRE num : NAT THEN stack := stack <- num END`. `res <-- pop = PRE stack /= [] THEN stack := front(stack) || res := last(stack) END`. `[Simple/Lecture/Exam]` _(source: L7-14, L7-16)_
  - *Figure:* Three stacks: start with 3 and 5, push(9) puts 9 on top, pop leaves 3 and 5 and sets 9 aside as res = 9. — push adds to the back (the top); pop returns last(stack) and keeps front(stack).
- `isEmpty` returns `Yes` or `No` from `SETS ANSWER = {Yes, No}` with `IF stack = [] THEN res := Yes ELSE res := No END`. `[Lecture/Exam]` _(source: L7-15)_
  - *Figure:* The isEmpty operation code with SETS ANSWER = {Yes, No} and IF stack = [] THEN res := Yes ELSE res := No END. An empty stack gives res := Yes; the stack [4, 7, 9] gives res := No. — isEmpty compares the whole stack with [] and answers with a value from the small set ANSWER.
- Why `||` in pop? Both parts read the **old** stack. `last(stack)` is the item being removed, not the new last one. `[Exam]` _(source: L7-16)_
  - *Figure:* A stack of plates; the top is the back of the sequence. Old stack [4, 7, 9] with 9 on top. Right, in parallel: front(old) = [4, 7] and last(old) = 9, so res = 9. Wrong, one after the other: stack becomes [4, 7] first, then last gives 7. — With ||, last(stack) reads the old stack and returns 9, the plate taken off; done in sequence it would wrongly return 7.
- **Check yourself `[Simple/Lecture/Exam]`:** What is 0 -> ([1,2] <- 3)?
  - **Answer:** `[0,1,2,3]`. Append 3 at the back, then put 0 at the front. _(source: L7-12)_

#### Concatenate, split, insert, remove, filter

**Key idea:** s ^ t joins sequences. s /|\ n keeps the first n; s \|/ n drops the first n. Insert or delete in the middle by splitting and joining. Union \/ does NOT join sequences.

*Picture:* Sequences as a train: uncouple after a carriage (`/|\` and `\|/`), slot a new carriage into the gap, and couple the parts back together (`^`).

**Symbols / words:** `^`, `/|\`, `\|/`, `rev`

**Slides:** L7-17, L7-18, L7-19, L7-20, L7-21, L7-22, L7-23, L7-24

- Concatenation `^` glues two sequences: `[1,3,5] ^ [2,4,5] = [1,3,5,2,4,5]`. The inserts are special cases: `x -> s = [x] ^ s`, `s <- z = s ^ [z]`. `[Simple/Lecture/Exam]` _(source: L7-18)_
  - *Figure:* [1, 3, 5] ^ [2, 4, 5] = [1, 3, 5, 2, 4, 5], with the second sequence's positions carrying on as 4, 5, 6. Insert at the front: x -> s = [x] ^ s, e.g. 0 -> [1, 2] = [0, 1, 2]. Append at the back: s <- z = s ^ [z], e.g. [1, 2] <- 3 = [1, 2, 3]. — ^ joins end to end; x -> s and s <- z are just ^ with a one-element sequence.
- Why not `\/`? At set level `[1,3,5]` is `{1|->1, 2|->3, 3|->5}` and `[2,4,5]` is `{1|->2, 2|->4, 3|->5}`. Their union has both `1|->1` and `1|->2`, so it is **not a function** and therefore not a sequence. `[Simple/Lecture/Exam]` _(source: L7-19)_
  - *Figure:* [1, 3, 5] and [2, 4, 5] as sets of pairs. Their union contains both 1 |-> 1 and 1 |-> 2, and both 2 |-> 3 and 2 |-> 4, so position 1 has two values and it is not a function. Concatenation instead shifts the second sequence to positions 4 to 6. — Union gives position 1 two values, so it isn't a sequence; ^ renumbers the second part instead.
- Split at position n: `s /|\ n` keeps the **first n** (prefix); `s \|/ n` **drops** the first n. With `c = [red, orange, yellow, green, blue, purple]`: `c /|\ 2 = [red, orange]`, `c \|/ 2 = [yellow, green, blue, purple]`. Always `(s /|\ n) ^ (s \|/ n) = s`. `[Simple/Lecture/Exam]` _(source: L7-20)_
  - *Figure:* A rainbow toy train split after the second carriage, and blocks 2, 3, 5, 7, 11 with first, last, front and tail marked. — /|\ keeps the first n, \|/ drops them; front drops the last, tail drops the first.
- Memory trick: `/|\` points **up**, "take up to n". `\|/` points **down**, "drop down past n". `[Simple/Lecture]` _(source: L7-20)_
  - *Figure:* s = [a, b, c, d, e], n = 2. s /|\ 2, with an up arrow, takes up to 2: [a, b]. s \|/ 2, with a down arrow, drops past 2: [c, d, e]. Together (s /|\ n) ^ (s \|/ n) = s. — /|\ (up) keeps the first n; \|/ (down) throws them away and keeps the rest.
- DIY: `s /|\ n = (1..n) <| s`. (The slide leaves `\|/` as a tutorial exercise.) `[Lecture/Exam]` _(source: L7-21)_
  - *Figure:* s = [a, b, c, d, e] as pairs 1 |-> a to 5 |-> e with n = 3. Domain restriction with 1..3 keeps the first three pairs (ticked) and drops 4 |-> d and 5 |-> e, giving [a, b, c]. — (1..n) <| s keeps only the pairs at positions 1 to n, which is exactly s /|\ n.
- Insert 3 into the middle of `[1,2,4,5]`: `((s/|\2) <- 3) ^ (s\|/2) = [1,2,3] ^ [4,5] = [1,2,3,4,5]`. Remove the 4th of `[1,2,3,4,5]`: `(s/|\3) ^ (s\|/4) = [1,2,3,5]`. `[Simple/Lecture/Exam]` _(source: L7-22)_
  - *Figure:* Insert: s = [1, 2, 4, 5]; s /|\ 2 = [1, 2], append 3 to get [1, 2, 3], then ^ s \|/ 2 = [4, 5] gives [1, 2, 3, 4, 5]. Remove: s = [1, 2, 3, 4, 5]; s /|\ 3 = [1, 2, 3] ^ s \|/ 4 = [5] gives [1, 2, 3, 5]. — Cut s into two pieces, change the gap, and glue the pieces back with ^.
- Filtering by value: find the positions you want, make them into a sequence `select`, then compose `select ; seq`. For `[1,2,3,4,3,2,1,4,2,1,3]` the odd values are at positions `[1,3,5,7,10,11]`, giving `[1,3,3,1,1,3]`. `[Lecture/Exam]` _(source: L7-23, L7-24)_
  - *Figure:* seq = [1, 2, 3, 4, 3, 2, 1, 4, 2, 1, 3] with the odd values highlighted. Their positions form select = [1, 3, 5, 7, 10, 11]. Composing select ; seq looks each position up: 1→1, 3→3, 5→3, 7→1, 10→1, 11→3, giving [1, 3, 3, 1, 1, 3]. — Collect the positions you want into select, then select ; seq turns each position back into its value.
- **Check yourself `[Simple/Lecture/Exam]`:** s = [a,b,c,d,e]. What are s /|\ 3 and s \|/ 3?
  - **Answer:** `[a,b,c]` and `[d,e]`. _(source: L7-20)_

### Lecture 8 · Structuring B specifications

#### Why split a spec into several machines

**Key idea:** A real system's state has many parts. Give each part its own machine, then join them with structuring clauses. INCLUDES, PROMOTES and EXTENDS give **control**; SEES and USES give **read-only** access.

*Picture:* One big state, cut into parts: each part gets its own machine, and a top machine joins them.

**Symbols / words:** `INCLUDES`, `PROMOTES`, `EXTENDS`, `SEES`, `USES`

**Slides:** L8-02, L8-04, L8-05, L8-06, L8-07, L8-08, L8-10, L8-11

- Most systems have a state made of many parts (sub-states, sub-sub-states…). Good practice is **modularisation**: model each part with its own B machine, and let one machine join them. The bank safes split into `Doors`, `Locks`, `Keys` and `Safes`. `[Simple/Lecture/Exam]` _(source: L8-04, L8-05, L8-26)_
  - *Figure:* Left: the bank safes' state has three parts: whether each door is open (door_position), whether it is locked (lock_status), and which keys are in a door (keys_in). Right: a tree where Safes includes Locks and Keys, and Locks includes Doors. — One machine per part of the state; Safes joins them.
- Think of Java classes: a big program is a set of classes linked together. A B specification is a set of **abstract machines** linked by structuring clauses. `[Simple/Lecture]` _(source: L8-06, L8-07)_
- Why bother? **Modularity** gives separation of concerns, separate proof obligations, easier understanding and reuse. **Abstraction** gives information hiding and keeps specification apart from implementation. `[Lecture/Exam]` _(source: L8-06)_
- Two families. **Control** (M2 may change M1's state, but only through M1's operations): INCLUDES, PROMOTES, EXTENDS. **Read only** (M2 may look and call enquiry operations, never change M1): USES, SEES. `[Simple/Lecture/Exam]` _(source: L8-08, L8-10, L8-11)_
  - *Figure:* A table with rows INCLUDES, INCLUDES + PROMOTES, EXTENDS, USES and SEES. All five can read M1's variables. Only the first three can change M1's state, through M1's own operations. M1's operations on M2's interface: none, the listed ones, all of them, none, none. M1's variables in M2's invariant: yes for all except SEES. How many machines may do this to M1: one for the first three, many for USES and SEES. — INCLUDES has the most access and control; SEES has the least.
- **Check yourself `[Simple/Lecture/Exam]`:** Which structuring clauses let M2 change M1's state?
  - **Answer:** `INCLUDES` (with or without `PROMOTES`) and `EXTENDS`. `SEES` and `USES` are read only. _(source: L8-08)_

#### INCLUDES, PROMOTES and EXTENDS

**Key idea:** M2 INCLUDES M1: M2 gets M1's data and can call M1's operations, but none of them appear on M2's interface. PROMOTES lists the ones that should. EXTENDS promotes them all. A machine can be included or extended by at most one machine.

*Picture:* M1 sits inside M2. The clause decides which of M1's buttons are wired to M2's outside.

**Symbols / words:** `INCLUDES`, `PROMOTES`, `EXTENDS`, `interface`

**Slides:** L8-10, L8-12, L8-13, L8-14, L8-15, L8-16, L8-17, L8-18, L8-23, L8-24

- M1 is a part built into M2. With `INCLUDES`, M1's operations are buttons **inside the case**: M2 can press them, users can't. `PROMOTES` wires chosen buttons to the outside. `EXTENDS` wires **all** of them out. `[Simple/Lecture/Exam]` _(source: L8-10, L8-12, L8-16, L8-18)_
  - *Figure:* Three panels, each with M1 inside M2 and M1 operations M1_Op1 to M1_Op4. INCLUDES: none of them reach M2's edge, so M2's interface is just M2_op. INCLUDES with PROMOTES M1_Op1, M1_Op2: those two are wired out. EXTENDS: all four are wired out. — M2 can call every M1 operation inside its own; the clause only decides which ones outsiders can call.
- `M2 INCLUDES M1`: M1 is written **independently** and can't mention anything in M2. M2's invariant and operations can **read** M1's state and **call** M1's operations. M1's sets, constants and variables become the **included** ones of M2; M2's own are its **native** ones. `[Simple/Lecture/Exam]` _(source: L8-13, L8-14)_
- M2 **can't assign** to M1's variables. `M1_var := M2_var + 10` inside an M2 operation is **illegal**. In the Safes example, Locks can't write `door_position(dd1) := open`; it calls Doors' operation `opening(dd1)`. `[Simple/Lecture/Exam]` _(source: L8-13, L8-34)_
  - *Figure:* Code editor for Locks, which includes Doors. The line door_position(dd1) := open is crossed out as not allowed. The line opening(dd1) is marked allowed: it calls Doors' own operation, so Doors checks its own precondition. — M2 may read M1's variables but changes them only by calling M1's operations.
- `PROMOTES op1, op2` (after `INCLUDES`) adds just those included operations to M2's interface. Because they are now **M2's** operations, they must be shown to **preserve M2's invariant** too. `[Simple/Lecture/Exam]` _(source: L8-15, L8-16)_
- `EXTENDS` is a special case of `INCLUDES` where **every** operation of M1 is promoted. M1's invariant becomes part of M2's, M2 can read M1's variables directly, and still updates them only through M1's operations. `[Simple/Lecture/Exam]` _(source: L8-17, L8-18)_
- **Rule:** a machine may be included (or extended) by **at most one** machine, so two controllers can't break each other's invariant. In slide 23, nobody else may INCLUDE or EXTEND `Machine_One`, `Machine_Two` or `Machine_Three`, but `TopLevel` itself may be included elsewhere. `[Simple/Lecture/Exam]` _(source: L8-13, L8-23, L8-24)_
  - *Figure:* TopLevel extends Machine_One and includes Machine_Two and Machine_Three. A machine called Other trying to include Machine_Three is crossed out, because Machine_Three already has an includer. A machine called Bigger may include TopLevel. — Each machine has at most one includer or extender, but the top machine can itself be included.
- One machine can use several clauses at once: `TopLevel EXTENDS Machine_One INCLUDES Machine_Two, Machine_Three PROMOTES M_Two_Op_1, M_Three_Op_3, M_Three_Op_4`. Its interface is its own operations, all of Machine_One's, and the three promoted ones. `[Exam]` _(source: L8-23)_
- **Check yourself `[Simple/Lecture/Exam]`:** M2 INCLUDES M1 but has no PROMOTES. Can a user of M2 call M1's operations directly?
  - **Answer:** No. M2's own operations can call them, but they are not on M2's interface. Use `PROMOTES` (some) or `EXTENDS` (all) to expose them. _(source: L8-10)_

#### Calling included operations safely

**Key idea:** Calling an included operation replaces its formal parameters with the actual ones, and its precondition must then be true. A promoted operation must keep the including machine's invariant; if it might not, wrap it in your own operation with an IF.

*Picture:* Pressing a part's button is fine, as long as you meet that part's precondition and your own rules still hold afterwards.

**Symbols / words:** `formal/actual parameter`, `PRE`, `INVARIANT`, `IF`

**Slides:** L8-19, L8-20, L8-21, L8-22

- When an operation of the including machine calls an included one, the **formal** parameters are replaced by the **actual** ones. `opendoor(dd1)` calls `opening(dd1)`, so `dd1` replaces `dd0` in `opening`'s body. `[Simple/Lecture/Exam]` _(source: L8-19)_
  - *Figure:* Locks' opendoor(dd1) calls opening(dd1). Doors defines opening(dd0) with PRE dd0 : DOOR THEN door_position(dd0) := open. An arrow shows dd1 replacing dd0, so the call means PRE dd1 : DOOR THEN door_position(dd1) := open END. opendoor's own PRE already says dd1 : DOOR, so the call is safe. — The actual parameter dd1 replaces the formal dd0, and the caller must make the copied precondition true.
- The included operation's **precondition comes with it**. The caller must guarantee it is true at the call: `opening`'s `dd0 : DOOR` becomes `dd1 : DOOR`, which `opendoor`'s own PRE already ensures. `[Simple/Lecture/Exam]` _(source: L8-20)_
- A promoted operation can **break the including machine's invariant**. In the tutorial, M2 includes M0 with `INVARIANT M0_var <= M2_var`, and M0's `M0_modify_M0_var` does `M0_var := M0_var + 100`, which can push M0_var above M2_var. `[Simple/Lecture/Exam]` _(source: L8-21)_
  - *Figure:* M2's invariant is M0_var <= M2_var. Before: M0_var = 50, M2_var = 120, which holds. Promoting M0_modify_M0_var, which adds 100, gives 150 <= 120, which is false. The wrapper M2_SAFE checks IF M0_var + 100 <= M2_var first; 150 <= 120 is false, so the ELSE branch only sets report and M0_var stays 50. — A promoted operation can break the includer's invariant; a wrapper with an IF checks first.
- Fix: **don't promote it**. Call it inside an M2 operation guarded by the invariant: `report <-- M2_SAFE_M0_modify_M0_var = BEGIN IF M0_var + 100 <= M2_var THEN M0_modify_M0_var || report := M2_INVARIANT_MAINTAINED ELSE report := WOULD_INVALIDATE_M2_INVARIANT END END`. `[Simple/Lecture/Exam]` _(source: L8-22)_
- **Slide check:** Slide check: slide 19 writes the operations with `status(dd1)` and `position(dd0)`. In the Safes machines the variables are `lock_status` and `door_position`. `[Lecture/Exam]` _(source: L8-19)_
- **Check yourself `[Simple/Lecture/Exam]`:** Locks' opendoor(dd1) calls Doors' opening(dd1). Whose job is it to make sure dd1 : DOOR is true?
  - **Answer:** The **caller**, Locks. The included precondition is copied in with `dd1` for `dd0`, and opendoor's own PRE `dd1 : DOOR & lock_status(dd1) = unlocked` guarantees it. _(source: L8-20)_

#### Example: the bank safes (4 machines)

**Key idea:** Doors records open/closed, Keys records which keys are in, Locks (INCLUDES Doors) records locked/unlocked, and Safes (INCLUDES Locks, Keys) adds the key-to-door bijection unlocks. The invariants chain: open ⊆ unlocked ⊆ doors whose key is in.

*Picture:* A bank vault of safes: a key must be in the lock before the door unlocks, and only an unlocked door can open.

**Symbols / words:** `Doors`, `Keys`, `Locks`, `Safes`, `unlocks`, `~[ ]`

**Slides:** L8-26, L8-27, L8-29, L8-30, L8-31, L8-32, L8-33, L8-34, L8-35, L8-36, L8-37, L8-39

- Four machines: **Doors** (open/closed), **Keys** (which keys are in a door), **Locks** (locked/unlocked, `INCLUDES Doors`), **Safes** (`INCLUDES Locks, Keys`, `PROMOTES opendoor, lockdoor, closedoor`, plus which key opens which door). `[Simple/Lecture/Exam]` _(source: L8-26, L8-27, L8-39)_
  - *Figure:* Safes contains Keys (keys_in, with hidden operations insertkey and removekey) and Locks (lock_status, with opendoor and lockdoor promoted and unlockdoor hidden). Locks contains Doors (door_position, with opening hidden and closedoor promoted twice). Safes' own operations are insert, extract, unlock and quicklock. Safes' interface has 7 operations. — Safes includes Locks and Keys; Locks includes Doors. Green operations are callable from outside Safes.
- **Doors**: `SETS DOOR; POSITION = {open, closed}`, `door_position : DOOR --> POSITION`, initially `DOOR * {closed}`. Operations `opening(dd0)` and `closedoor(dd0)`. **Keys**: `SETS KEY`, `keys_in <: KEY`, initially `{}`. Operations `insertkey(kk0)` (add with `\/`) and `removekey(kk0)` (remove with `-`). `[Simple/Lecture/Exam]` _(source: L8-29, L8-30, L8-31)_
- **Locks**: `STATUS = {locked, unlocked}`, `lock_status : DOOR --> STATUS`, all locked at the start. Its invariant `door_position~[{open}] <: lock_status~[{unlocked}]` says the open doors are among the unlocked doors: **only an unlocked door can be open**. It uses Doors' `DOOR` and `door_position` because it includes Doors. `[Simple/Lecture/Exam]` _(source: L8-32, L8-33)_
  - *Figure:* Left, a valid state: d1 open and unlocked, d2 closed and unlocked, d3 closed and locked. The open doors {d1} are a subset of the unlocked doors {d1, d2}. Right, not allowed: d3 is open but locked, so the open doors {d1, d3} are not a subset of {d1, d2}. — door_position~[{open}] <: lock_status~[{unlocked}]: every open door is unlocked.
- Locks' operations: `opendoor(dd1)` needs `lock_status(dd1) = unlocked` and calls `opening(dd1)`; `unlockdoor(dd1)` sets unlocked; `lockdoor(dd1)` needs `door_position(dd1) = closed` and sets locked. `closedoor` is promoted from Doors. `[Simple/Lecture/Exam]` _(source: L8-34)_
- **Safes**: `CONSTANTS unlocks`, `PROPERTIES unlocks : KEY >->> DOOR` (a bijection: one key per door). Invariant `lock_status~[{unlocked}] <: unlocks[keys_in]`: every unlocked door has **its key inserted**. `[Simple/Lecture/Exam]` _(source: L8-35)_
  - *Figure:* unlocks maps k1 to d1, k2 to d2 and k3 to d3, a bijection. With keys_in = {k1, k2}, unlocks[keys_in] = {d1, d2}. The unlocked doors are {d1}, and {d1} is a subset of {d1, d2}. Trying unlock(d3) fails because its precondition needs unlocks~(d3) = k3 in keys_in. — A door can be unlocked only while its own key is in: lock_status~[{unlocked}] <: unlocks[keys_in].
- Safes' own operations: `insert(kk, dd)` (needs `unlocks(kk) = dd`, calls `insertkey`); `extract(kk, dd)` (also needs the door **locked**, calls `removekey`); `unlock(dd)` (needs `unlocks~(dd) : keys_in`, calls `unlockdoor`); `quicklock(dd)` (needs the door closed, does `lockdoor(dd) || removekey(unlocks~(dd))`). `[Simple/Lecture/Exam]` _(source: L8-36, L8-37)_
  - *Figure:* A whiteboard trace for door d1 and key k1. Start: closed, locked, keys_in {}. insert(k1, d1): keys_in becomes {k1}. unlock(d1): lock_status becomes unlocked. opendoor(d1): door becomes open. closedoor(d1): door becomes closed. quicklock(d1): lock_status becomes locked and keys_in becomes {}. Each row shows why its precondition holds. — Each Safes operation changes one part of the state, and its precondition keeps both invariants true.
- Why does `extract` need the door locked? If you could pull the key out of an unlocked door, that door would be unlocked without its key in, breaking Safes' invariant. `[Exam]` _(source: L8-36)_
- **Slide check:** Slide check: slides 32–33 say Locks does not promote Doors' `opendoor`. Doors has no `opendoor`; its operation is `opening`. `opendoor` is Locks' own operation. `[Lecture/Exam]` _(source: L8-32, L8-33)_
- **Check yourself `[Simple/Lecture/Exam]`:** State: d1 closed and unlocked, keys_in = {k1}, unlocks(k1) = d1. Can extract(k1, d1) run?
  - **Answer:** No. `extract` needs `lock_status(d1) = locked`. Lock it first (`lockdoor` or `quicklock`, which also removes the key). _(source: L8-36)_

#### SEES and USES: read-only access

**Key idea:** M2 SEES M1 and M2 USES M1 both let M2 read M1's sets, constants and variables and call its enquiry operations, but never change M1. The difference: only USES lets M2's INVARIANT mention M1's variables, so M2's state may depend on M1's.

*Picture:* A shared noticeboard: many people can read it and act on what it says, but none of them can rewrite it.

**Symbols / words:** `SEES`, `USES`, `enquiry operation`, `INVARIANT`

**Slides:** L8-41, L8-42, L8-43, L8-44, L8-45, L8-46, L8-47

- `MACHINE M2 SEES M1` and `MACHINE M2 USES M1`: M2 has **read access** to M1's sets, constants and variables, can call M1's **enquiry** operations (ones that don't change its state), and **can't** change M1. M1 is not under M2's control. `[Simple/Lecture/Exam]` _(source: L8-41, L8-42, L8-46)_
  - *Figure:* Two panels with M2 above M1. In both, M2's operations can read M1's variables and call query_op, but not change_op. In M2 SEES M1, there is no link from M2's INVARIANT to M1's variables, so M2's state cannot depend on M1. In M2 USES M1, a red arrow links M2's INVARIANT to M1's VARIABLES, so M2's state can depend on M1. — SEES and USES give the same read access; only USES links M2's invariant to M1's variables.
- SEES: M1's variables may be read in M2's `INITIALISATION` and operations, but **not in M2's INVARIANT**. So M2's state can't depend on M1's. SEES is often used so that **many** machines can share one component. `[Simple/Lecture/Exam]` _(source: L8-42, L8-43)_
- USES: everything SEES gives, **plus** M1's variables may appear in M2's **INVARIANT** (and on the right of assignments). It captures a relationship between the two machines' states. A machine may appear in several USES clauses. `[Simple/Lecture/Exam]` _(source: L8-44, L8-45, L8-46)_
- With USES, part of M1's invariant has to be **"passed up"** to M2, because M2's invariant now depends on M1's variables. With SEES nothing needs passing up. `[Lecture/Exam]` _(source: L8-47)_
- **Check yourself `[Simple/Lecture/Exam]`:** M2's invariant needs to say `M2_var <= M1_var`, and M2 must not change M1. SEES or USES?
  - **Answer:** `USES`. Only USES lets M2's INVARIANT mention M1's variables. Both forbid changing M1. _(source: L8-47)_

#### Example: the Registrar (Life, Marriage)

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

### Slide checks (mistakes on the slides, with corrections)

- **L1-19:** The machine declares the set as `Family` but the precondition says `new : FAMILY`. B is case-sensitive, so Atelier B would reject this; both should be spelled the same.
- **L1-26:** The slide says `{x | x : NAT & x < 4} = {1,2,3}`. In B, `NAT` starts at **0**, so the set is really `{0,1,2,3}`. Only `NAT1` starts at 1.
- **L2-11:** The CONSTANTS line names `PossibleGatherings` but PROPERTIES uses `PossibleMeetings`. In a real machine the two names must match.
- **L2-12:** Two small slips: PROPERTIES ends with a dangling `&` before VARIABLES, and the initialisation uses `black`/`white` while the set defines `Black`/`White` (capital letters). Atelier B would report both.
- **L3-05:** The slide says `dom(Favourites) = {Alice, Bob, Ellen}`. Ellen is not in the relation (or even in People). From the pairs shown, the domain is `{Alice, Bob, Diane}`.
- **L3-10:** The second set is the **off-diagonal**, but the slide reuses the name `MainDiag` for it. Read it as `OffDiag = {p | p:Grid & prj1(p) + prj2(p) = 9}`.
- **L3-15:** Small typo: `Crocodile|->Scale` should be `Crocodile|->Scales`.
- **L3-21:** The text says c|->purple via c|->5|->purple, but the drawing shows **c → 3 → green** and **e → 5 → purple**. So the composition contains `e|->purple` (and `c|->green`), not c|->purple.
- **L4-22:** Two typos. Transitivity should read "if (x,y) and (y,**z**) are in R then so is (x,z)". Anti-symmetry is `R /\ R~` (intersection), printed as `R / R~`. Strictly, anti-symmetry is `R /\ R~ <: id(A)`; it equals id(A) once R is also reflexive.
- **L4-23:** Same typos as the previous slide: (y,x) should be (y,z) in transitivity, and `R / R~` should be `R /\ R~`.
- **L4-24:** Inside `partialOrder(RR,AA)` the last line uses `R` instead of `RR`: it should be `(RR ; RR) <: RR`.
- **L5-04:** The slide says `A & B or C` could mean `(A & B) => C` or `A & (B => C)`. The `=>` should be `or`: the two readings are `(A & B) or C` and `A & (B or C)`.
- **L5-08:** The example is named `isOdd` but tests `nn mod 2 = 0`, which is the test for **even**. An odd test would be `nn mod 2 = 1`.
- **L5-15:** Two problems. (1) The English for the second formula says "a yy:**AA**"; it should be "a yy:**BB** which divides every xx:AA". (2) The slide says the second formula is false, but **2 divides 4, 6 and 10**, so with these sets it is actually **true**. The idea still holds; it needs different numbers, e.g. AA = {4, 9, 10}: each x has a divisor, but no single y divides all three.
- **L8-19:** Slide 19 calls the variables `status` and `position`. The Safes machines name them `lock_status` and `door_position`.
- **L8-32:** The comment says Locks does not promote Doors' `opendoor`. Doors has no `opendoor`: its operation is `opening` (`opendoor` is Locks' own).
- **L8-33:** Same slip as slide 32: Doors' hidden operation is `opening`, not `opendoor`.
- **L8-50:** The text says "Safes Machine Hierarchy", but the figure is the **Registrar** hierarchy.
- **L8-54:** `pp <-- partner(pp)` uses one name for both the output and the input. B needs different names, e.g. `res <-- partner(pp)`.
- **L8-57:** The diagram labels Marriage's variable `married`; the machine on slide 53 calls it `marriage`.

---

## Part 2 — Symbols and words (glossary with Atelier B spelling)

| Word | Maths | Atelier B / ProB ASCII | Meaning | Slide |
| --- | --- | --- | --- | --- |
| formal methods |  |  | Using maths and logic to describe software exactly, so you can check it is correct before or instead of only testing it. | L1-14 |
| formal specification |  |  | An exact, maths-based description of what a system must do (not how). More abstract than code, more precise than UML. | L1-14 |
| specification |  |  | A description of what the system should do. In B it is written as abstract machines. | L1-14 |
| b-method |  |  | The formal method used on this module. Specs are built from abstract machines written in AMN. | L1-15 |
| amn |  |  | Abstract Machine Notation: the B-Method's language of maths symbols, pseudo-code and machine clauses. | AMN-02 |
| atelier b |  |  | The editor and type checker for B machines. Ctrl+T forces a type check. | L1-21 |
| prob |  |  | The B simulator ("animator"). It lets you run operations step by step and only offers operations whose precondition holds. | L1-21 |
| animate |  |  | Run a B machine in ProB: initialise it, then click operations to see the state change. | T2-03 |
| type checking |  |  | Checking that every value is used with the right type, e.g. you don't add a colour to a number. Atelier B does it on save. | T2-02 |
| ambiguous |  |  | Can be read in more than one way. Natural-language requirements often are. | L1-10 |
| abstract |  |  | Leaving out implementation details and keeping only what matters. | L1-14 |
| encapsulates |  |  | Bundles data together with the operations that use it, hiding the inside from everyone else. Like a class. | L1-15 |
| abstract machine |  |  | A B "module" with a name, a hidden state (variables) and operations. Similar to a class. | L1-15 |
| sil |  |  | Safety Integrity Level (SIL1–SIL4), a safety rating for railways, cars and similar. SIL4 is about 100,000 years mean time to failure. | L1-13 |
| eal |  |  | Evaluation Assurance Level (EAL1–EAL7), a security rating, e.g. for banking systems. | L1-13 |
| set | { } | `{ }` | An unordered bag of values with no duplicates. In B all elements must have the same type. | L1-22 |
| elements |  |  | The things inside a set. Also called members. | L1-22 |
| empty set | ∅ | `{}` | The set with nothing in it. | L1-26 |
| membership | ∈ / ∉ | `x : A   x /: A` | Whether x is in A (or not). | L1-25 |
| union | ∪ | `A \/ B` | Everything in A or B (or both). | L1-24 |
| intersection | ∩ | `A /\ B` | Only what is in both A and B. | L1-24 |
| difference | ∖ | `A - B` | What is in A but not in B. | L1-24 |
| cardinality | \|A\| | `card(A)` | How many elements a set has. | L1-24 |
| subset | ⊆ | `A <: B` | Everything in A is also in B. A can equal B. | L1-25 |
| strict subset | ⊂ | `A <<: B` | A subset that is smaller than B (not equal). | L1-25 |
| power set | ℙ(A) | `POW(A)` | The set of all subsets of A. If A has n elements it has 2ⁿ. | L1-26 |
| cartesian product | A × B | `A * B` | The set of all pairs (a,b) with a from A and b from B. | L1-26 |
| set comprehension |  | `{x \| x:A & P}` | A set described by a rule: all x in A for which P is true. | L1-26 |
| range interval |  | `m..n` | All whole numbers from m to n, both ends included. | L1-26 |
| nat | ℕ | `NAT` | Natural numbers starting at 0: 0, 1, 2, … | L1-27 |
| nat1 | ℕ₁ | `NAT1` | Natural numbers starting at 1: 1, 2, 3, … | L1-27 |
| integer | ℤ | `INTEGER` | All whole numbers, negatives included. | L1-27 |
| enumerated set |  | `S = {a, b, c}` | A set whose elements are listed by name when declared. Like an enum. | L2-05 |
| enum |  |  | A programming type with a fixed list of named values, e.g. enum Day {MON, TUE…}. | L2-05 |
| deferred set |  | `SETS S` | A set given only a name; its elements are decided later. | L2-06 |
| derived sets |  |  | Sets built from other sets in CONSTANTS/PROPERTIES using ∪, ∩, ×, POW and so on. | L2-09 |
| constant |  | `CONSTANTS` | A named value that never changes. Its rules go in PROPERTIES. | L2-09 |
| properties |  | `PROPERTIES` | The clause that states facts about the constants, joined by &. | L2-09 |
| variable |  | `VARIABLES` | Part of the machine's state that operations can change. | L2-12 |
| state |  |  | A snapshot of all the variables' values at one moment. | L2-15 |
| invariant |  | `INVARIANT` | Rules the variables must satisfy in every valid state. It also gives each variable its type. | L2-15 |
| valid state |  |  | A state where the invariant is true. | L2-14 |
| initial state |  | `INITIALISATION` | The state the machine starts in. It must be valid. | L2-15 |
| initialisation |  | `INITIALISATION` | Gives starting values to every variable, joined with \|\|. | L2-12 |
| operation |  | `OPERATIONS` | Something you can do to the machine: query or change its state. | L2-20 |
| preconditions |  | `PRE … THEN … END` | What must be true before an operation may run. If it is false, the operation can't be called. | L2-18 |
| precondition |  | `PRE … THEN … END` | What must be true before an operation may run. If it is false, the operation can't be called. | L2-18 |
| postcondition |  |  | What is true after the operation: which state changed and what was output. | L2-19 |
| parameter |  |  | An input to an operation, written in brackets after its name. | L2-20 |
| output |  | `out <-- op` | A value an operation returns, named before <--. | L2-20 |
| parallel composition |  | `\|\|` | Do several assignments at the same time. Each one reads the old values. | L2-22 |
| skip |  | `SKIP` | The "do nothing" statement. | L2-22 |
| safety property |  |  | "Nothing bad ever happens", i.e. the system always stays in a good state. | L2-24 |
| liveness |  |  | "Something good eventually happens", i.e. a goal state is eventually reached. | L2-24 |
| temporal logic |  |  | Logic with operators about time, like "eventually" and "always". | L2-24 |
| relation | ↔ | `A <-> B` | A set of pairs linking elements of A to elements of B. Any number of links per element. | L3-03 |
| maplet | ↦ | `x \|-> y` | One pair in a relation: x is linked to y. | L3-03 |
| ordered pair |  | `(x, y)  or  x \|-> y` | Two values where order matters: (1,2) ≠ (2,1). | L3-03 |
| source |  |  | The whole set on the left side of a relation's type. | N3-01 |
| target |  |  | The whole set on the right side of a relation's type. | N3-01 |
| domain |  | `dom(R)` | The left-hand values that actually appear in R. | L3-05 |
| range |  | `ran(R)` | The right-hand values that actually appear in R. | L3-05 |
| projections |  | `prj1(p), prj2(p)` | Take the first or second part of a pair. | L3-08 |
| domain restriction | ◁ | `A <\| R` | Keep only pairs whose left value is in A. | L3-12 |
| range restriction | ▷ | `R \|> B` | Keep only pairs whose right value is in B. | L3-13 |
| domain anti-restriction | ⩤ | `A <<\| R` | Remove pairs whose left value is in A. Also called domain subtraction. | L3-14 |
| range anti-restriction | ⩥ | `R \|>> B` | Remove pairs whose right value is in B. Also called range subtraction. | L3-15 |
| relational image |  | `R[A]` | The set of right-hand values reached from A. Values, not pairs. | L3-11 |
| override | ⊕ | `R <+ S` | R, but with S's pairs replacing R's for every left value S mentions. | L3-16 |
| identity |  | `id(A)` | The relation linking each x in A to itself. | L3-19 |
| composition | ⨾ | `R ; S` | Follow R, then S: x\|->z when x\|->y in R and y\|->z in S. | L3-20 |
| inverse | R⁻¹ | `R~` | R with every pair reversed. | L3-22 |
| function | → | `A --> B` | A relation where each input has at most one output. | L4-03 |
| total function | → | `-->` | A function with a value for every element of the source. | L4-04 |
| partial function | ⇸ | `+->` | A function that may leave some source elements without a value. | L4-04 |
| injective | ↣ | `>->  (>+-> partial)` | One-to-one: no two inputs share an output. | L4-06 |
| surjective | ↠ | `-->>  (+->> partial)` | Onto: every target value is used by some input. | L4-06 |
| bijective | ⤖ | `>->>` | Both injective and surjective: a perfect pairing. | L4-06 |
| equivalence relation | ∼ |  | A reflexive, symmetric, transitive relation. It groups alike things. | L4-17 |
| reflexive |  | `id(A) <: R` | Every element is related to itself. | L4-17 |
| symmetric |  | `R~ = R` | If x relates to y, then y relates to x. | L4-17 |
| anti-symmetric |  | `R /\ R~ <: id(A)` | If x relates to y and y to x, then x = y. | L4-19 |
| transitive |  | `(R ; R) <: R` | If x→y and y→z then x→z. | L4-17 |
| partial order | ≤ |  | A reflexive, anti-symmetric, transitive relation. It lets you sort, though some pairs may not be comparable. | L4-19 |
| lexicographic |  |  | Dictionary order: compare the first items; if they're equal, compare the next, and so on. | L4-20 |
| pullback |  | `f ; R ; f~` | Copying a structure from B onto A through a function f : A --> B. | L4-21 |
| definitions |  | `DEFINITIONS name(x) == …` | Shorthand macros for long expressions, used in invariants and preconditions. | L4-24 |
| proposition |  |  | A statement that is either true or false. | L5-03 |
| predicate logic |  |  | Logic whose basic statements are about data (x < y, x : S) instead of plain true/false variables. | L5-07 |
| truth table |  |  | A table giving a formula's value for every combination of true/false inputs. | L5-04 |
| implies | ⇒ | `=>` | "If P then Q". Only false when P is true and Q is false. | L5-04 |
| precedence |  |  | Which operator is applied first when there are no brackets (like × before + in arithmetic). | L5-04 |
| valuation |  |  | A choice of true or false for every variable. | L5-03 |
| satisfiable |  |  | True for at least one valuation. | L5-03 |
| valid |  |  | True for every valuation. (Also: a "valid state" is one that satisfies the invariant.) | L5-03 |
| cnf |  |  | Conjunctive normal form: an AND of clauses, where each clause is an OR of variables or their negations. | L5-05 |
| dpll |  |  | A SAT algorithm: set forced values (unit clauses, pure variables), simplify, and guess and backtrack only when stuck. | L5-05 |
| sat |  |  | The Boolean satisfiability problem: can this formula be made true? | L5-05 |
| smt |  |  | Satisfiability Modulo Theories: a SAT solver plus theory solvers for arithmetic, sets and so on. | L5-10 |
| quantifier |  |  | "For all" (∀) or "there exists" (∃). | L5-11 |
| universal | ∀ | `!(x).(x:S => P)` | "For all": P holds for every x in S. | L5-11 |
| existential | ∃ | `#(x).(x:S & P)` | "There exists": P holds for at least one x in S. | L5-11 |
| sequence |  | `[a, b, c]` | An ordered list that may repeat values. Formally a function from 1..n to values. | L7-03 |
| seq |  | `seq(S), seq1(S), iseq(S)` | All sequences over S; non-empty ones (seq1); ones without repeats (iseq). | L7-03 |
| concatenation | ⌢ | `s ^ t` | Join two sequences end to end. | L7-18 |
| prefix | ↑ | `s /\|\ n` | The first n elements of s. | L7-20 |
| suffix | ↓ | `s \\|/ n` | s without its first n elements. | L7-20 |
| front |  | `front(s)` | s without its last element. | L7-09 |
| tail |  | `tail(s)` | s without its first element. | L7-09 |
| first last |  | `first(s), last(s)` | The first or last element of s. | L7-08 |
| prepend append |  | `x -> s,  s <- x` | Add x at the front or at the back of s. | L7-12 |
| test table |  |  | A table of test cases for an operation: inputs, state before, whether the precondition held, state after, outcome. | TT-01 |
| includes |  | `M2 INCLUDES M1` | M2 takes in M1's data and can call M1's operations inside its own, but M1's operations are not on M2's interface. M1 may have at most one includer. | L8-10 |
| promotes |  | `PROMOTES op1, op2` | After INCLUDES: puts the listed operations of the included machine on the including machine's interface. They must keep its invariant. | L8-15 |
| extends |  | `M2 EXTENDS M1` | INCLUDES with every operation of M1 promoted. M1's invariant becomes part of M2's. | L8-17 |
| sees |  | `M2 SEES M1` | Read-only access: M2 may read M1's sets, constants and variables (not in its INVARIANT) and call its enquiry operations. M2 can't change M1. | L8-42 |
| uses |  | `M2 USES M1` | Like SEES, but M2's INVARIANT may also mention M1's variables, so M2's state can depend on M1's. | L8-44 |
| enquiry operation |  |  | An operation that only reports something and does not change the machine's state. SEES and USES may call only these. | L8-42 |
| interface |  |  | The operations of a machine that the outside world can call: its own, plus any it promotes or gets through EXTENDS. | L8-10 |
| bijection |  | `>->>` | A total function that is both injective and surjective: every element on each side is paired with exactly one on the other. | L8-35 |

---

## Part 3 — Practice questions with worked answers

Answers marked *(worked here)* were worked out for the site because the sheet gives no answer. "see" = the slide that backs the answer.

#### Q1 — topic: setops · from L1-29 · see L1-24 *(worked here)*

A = 1..8,
B = {1,4,7,9,10},
C = {2,4,6},
D = 1..12.

Evaluate
  card(B),
  C /\ 1..5,
  B \/ C and
  A - B.

**Answer:** `card(B) = 5` · `C /\ 1..5 = {2,4}` · `B \/ C = {1,2,4,6,7,9,10}` · `A - B = {2,3,5,6,8}`.

*Common wrong answers:* 5 · `{2,4,6}` · `{1,2,4,6,7,9,10}` · `{2,3,5,6,8}` · 5 · `{2,4}` · `{4}` · `{2,3,5,6,8}` · 4 · `{2,4}` · `{1,2,4,6,7,9,10}` · `{9,10}`

#### Q2 — topic: setdefs · from L1-29 · see L1-26 *(worked here)*

C = {2,4,6}.

List `POW(C)`.

**Answer:** 2³ = 8 subsets: `{}, {2}, {4}, {6}, {2,4}, {2,6}, {4,6}, {2,4,6}`.

*Common wrong answers:* 7 subsets: `{2}, {4}, {6}, {2,4}, {2,6}, {4,6}, {2,4,6}` (no empty set) · 3 subsets: `{2}, {4}, {6}` · 9 subsets: every pair `x |-> y` with x and y in C

#### Q3 — topic: setops · from L1-29 · see L1-25 *(worked here)*

A = 1..8,
B = {1,4,7,9,10},
C = {2,4,6},
D = 1..12.

True or false:
  5 : D,
  4 : B,
  A <: D,
  B <: A,
  C <<: B,
  {2,4} : POW(C).

**Answer:** `5 : D` **T** · `4 : B` **T** · `A <: D` **T** (1..8 inside 1..12) · `B <: A` **F** (9, 10 not in A) · `C <<: B` **F** (2 and 6 not in B) · `{2,4} : POW(C)` **T** ({2,4} is a subset of C).

*Common wrong answers:* T, T, T, F, T, T · T, F, T, F, F, T · T, T, F, T, F, F

#### Q4 — topic: setdefs · from L1-29 · see L1-26 *(worked here)*

Using set comprehension, define the even numbers less than 20.

**Answer:** `{x | x : NAT & x < 20 & x mod 2 = 0}`.

*Common wrong answers:* `{x | x : NAT & x < 20 & x mod 2 = 1}` · `{x | x : NAT & x <= 20 & x / 2 = 0}` · `{x | x : NAT & x < 20 or x mod 2 = 0}`

#### Q5 — topic: setops · from Q1-01 · see L1-24

A = 1..10,
B = {2,4,6,8,10},
C = {3,4,5,6}.

Evaluate
  B /\ C and
  A - B.

**Answer:** `B /\ C = {4,6}` · `A - B = {1,3,5,7,9}`.

*Common wrong answers:* `B /\ C = {2,3,4,5,6,8,10}` · `A - B = {1,3,5,7,9}` · `B /\ C = {4,6}` · `A - B = {2,4,6,8,10}` · `B /\ C = {3,5}` · `A - B = {1,3,5,7,9}`

#### Q6 — topic: setdefs · from Q1-01 · see L1-26

B = {2,4,6,8,10},
C = {3,4,5,6}.

What is `card(B * C)`?

**Answer:** 5 × 4 = **20** pairs. The size of a product is the product of the sizes.

*Common wrong answers:* 9 · 5 · 4

#### Q7 — topic: sets · from Q1-02 · see L1-23

B = {2,4,6,8,10},
C = {3,4,5,6}.

What is `card({B, C})`?

**Answer:** **2**. The set has two elements, and each element happens to be a set.

*Common wrong answers:* 7 · 9 · 20

#### Q8 — topic: setdefs · from Q1-02 · see L1-26

C = {3,4,5,6}.

How many elements does `POW(C)` have?
List a few.

**Answer:** 2⁴ = **16**: `{}, {3}, {4}, {5}, {6}, {3,4}, …, {3,4,5,6}`.

*Common wrong answers:* 8 · 4 · 15

#### Q9 — topic: setops · from Q1-01 · see L1-24

Prime = {21,31},
Odd = {31,33,52,72,13}.

Evaluate
  Prime /\ Odd,
  Odd - Prime,
  card(Prime \/ Odd),
  card({Prime, Odd}).

**Answer:** `{31}` · `{33,52,72,13}` · **6** (`{21,31,33,52,72,13}`) · **2**.

*Common wrong answers:* `{31}` · `{33,52,72,13}` · 7 · 6 · `{21,31,33,52,72,13}` · `{33,52,72,13}` · 6 · 2 · `{31}` · `{21}` · 6 · 2

#### Q10 — topic: setdefs · from Q2-01 · see L1-26

M = {x | x:NAT & x<=15 & x mod 3 = 0},
N = {y | y:NAT & y<=15 & y mod 2 = 1}.

List M and N.

**Answer:** `M = {0,3,6,9,12,15}` (0 counts, NAT starts at 0) · `N = {1,3,5,7,9,11,13,15}`.

*Common wrong answers:* `M = {3,6,9,12,15}` · `N = {1,3,5,7,9,11,13,15}` · `M = {0,3,6,9,12,15}` · `N = {0,2,4,6,8,10,12,14}` · `M = {0,3,6,9,12}` · `N = {1,3,5,7,9,11,13}`

#### Q11 — topic: setops · from Q2-01 · see L1-25

M = {x | x:NAT & x<=15 & x mod 3 = 0},
N = {y | y:NAT & y<=15 & y mod 2 = 1}.

True or false:
  (a) min(M) < max(N)
  (b) inter(P) = {4} for P = {{2,4},{4,6,8},{8,10,12}}
  (c) (3 : M) & (3 /: N)

**Answer:** (a) **True**: `0 < 15`. (b) **False**: nothing is in all three sets, so `inter(P) = {}`. (c) **False**: `3 : M`, but `3 : N` too, so `3 /: N` fails.

*Common wrong answers:* (a) True · (b) True · (c) False · (a) False · (b) False · (c) True · (a) True · (b) False · (c) True

#### Q12 — topic: setops · from Q2-01 · see L1-25

M = {x | x:NAT & x<=15 & x mod 3 = 0},
N = {y | y:NAT & y<=15 & y mod 2 = 1}.

True or false:
  (d) min(M) = min(N) or 3..9 <: N \/ M
  (e) (M - N) /= (N - M)

**Answer:** (d) **False**: `0 /= 1`, and 4 and 8 are missing from `N \/ M`. (e) **True**: `M - N = {0,6,12}` and `N - M = {1,5,7,11,13}`.

*Common wrong answers:* (d) True · (e) True · (d) False · (e) False · (d) True · (e) False

#### Q13 — topic: variables · from Q3-01 · see L2-13

ParkingLot PROPERTIES:
  `4 <= card(VEHICLES) &`
  `MaxParkingSpots : NAT1 &`
  `MaxParkingSpots < card(VEHICLES) &`
  `QueueLimit : NAT1 &`
  `QueueLimit <= MaxParkingSpots * 3`

In plain English?

**Answer:** There are at least four vehicles. The number of parking spots is less than the number of vehicles. The queue can hold at most three times as many vehicles as there are spots.

*Common wrong answers:* At most 4 vehicles, more spots than vehicles, and a queue of at most 3 × the spots · At least 4 vehicles, fewer spots than vehicles, and a queue of exactly 3 × the spots · Exactly 4 vehicles, the spots can be 0, and a queue of at most 3 vehicles

#### Q14 — topic: states · from Q3-01 · see L2-15

ParkingLot INVARIANT:
  `parkedVehicles <: VEHICLES &`
  `waitingQueue <: VEHICLES &`
  `parkedVehicles /\ waitingQueue = {} &`
  `card(parkedVehicles) <= MaxParkingSpots &`
  `card(waitingQueue) <= QueueLimit`

In plain English?

**Answer:** Parked and waiting vehicles are both drawn from VEHICLES. No vehicle is parked **and** waiting at once. Parked vehicles never exceed the spots. The queue never exceeds its limit.

*Common wrong answers:* Every vehicle must be either parked or waiting, and each group stays within its limit · A vehicle can be parked and waiting at the same time, as long as both stay within their limits · The number parked must equal the spots, and the waiting queue must always be full

#### Q15 — topic: operations · from X2-01 · see L2-20 *(worked here)*

availableBooks : POW(BOOKS),
borrowedBooks : POW(BOOKS).

LibraryManagement: write the invariant for `availableBooks` and `borrowedBooks`.

**Answer:** `availableBooks <: BOOKS & borrowedBooks <: BOOKS & availableBooks /\ borrowedBooks = {}`. Initialise with `availableBooks := BOOKS || borrowedBooks := {}`.

*Common wrong answers:* `availableBooks : BOOKS & borrowedBooks : BOOKS & availableBooks = borrowedBooks` · `availableBooks <: BOOKS & borrowedBooks <: BOOKS & availableBooks \/ borrowedBooks = {}` · `availableBooks <: BOOKS & borrowedBooks = {} & availableBooks /\ BOOKS = {}`

#### Q16 — topic: operations · from X2-01 · see L2-20 *(worked here)*

availableBooks : POW(BOOKS),
borrowedBooks : POW(BOOKS).

LibraryManagement: write `borrowBook`.

**Answer:** `borrowBook(bb) = PRE bb : BOOKS & bb : availableBooks THEN availableBooks := availableBooks - {bb} || borrowedBooks := borrowedBooks \/ {bb} END`. It needs a parameter, and the precondition stops you borrowing a book that's already out.

*Common wrong answers:* `PRE bb : borrowedBooks THEN availableBooks := availableBooks - {bb} || borrowedBooks := borrowedBooks \/ {bb} END` · `PRE bb : availableBooks THEN availableBooks := availableBooks \/ {bb} || borrowedBooks := borrowedBooks - {bb} END` · `PRE bb : availableBooks THEN borrowedBooks := borrowedBooks \/ {bb} END`

#### Q17 — topic: operations · from X2-01 · see L2-20 *(worked here)*

availableBooks : POW(BOOKS),
borrowedBooks : POW(BOOKS).

LibraryManagement: write `noOfBooksBorrowed`.

**Answer:** `nn <-- noOfBooksBorrowed = BEGIN nn := card(borrowedBooks) END`. No input parameter, one output.

*Common wrong answers:* `noOfBooksBorrowed(nn) = BEGIN nn := card(borrowedBooks) END` · `nn <-- noOfBooksBorrowed = BEGIN nn := borrowedBooks END` · `nn <-- noOfBooksBorrowed = BEGIN nn := card(availableBooks) END`

#### Q18 — topic: operations · from T2-03 · see L2-20

houseNumbers : POW(NAT1).

PaperRound Exercise 1.6:
add `ans <-- getsPapers(houseNumber)` that outputs 1 if the house gets papers.

**Answer:** From PaperRound_complete.mch: `answer <-- getsPapers(houseNumber) = PRE houseNumber : NAT1 & houseNumber : houseNumbers THEN answer := 1 END`.

*Common wrong answers:* `getsPapers(houseNumber) = PRE houseNumber : houseNumbers THEN houseNumbers := {1} END` · `answer <-- getsPapers(houseNumber) = PRE houseNumber /: houseNumbers THEN answer := 1 END` · `answer <-- getsPapers(houseNumber) = BEGIN answer := card(houseNumbers) END`

#### Q19 — topic: operations · from T2-03 · see L2-20

houseNumbers : POW(NAT1).

PaperRound Exercise 1.7: add `cancelPapers(houseNumber)`.

**Answer:** `cancelPapers(houseNumber) = PRE houseNumber : NAT1 & houseNumber : houseNumbers THEN houseNumbers := houseNumbers - {houseNumber} END`. It is the opposite of addNewHouse.

*Common wrong answers:* `PRE houseNumber : houseNumbers THEN houseNumbers := houseNumbers \/ {houseNumber} END` · `PRE houseNumber /: houseNumbers THEN houseNumbers := houseNumbers - {houseNumber} END` · `PRE houseNumber : houseNumbers THEN houseNumbers := {} END`

#### Q20 — topic: states · from TT-01 · see L2-18

Test table:
what happens when you call `add(0)` on PaperRound with `houseNumbers = {1,5,10}`?

**Answer:** The precondition `new : NAT1` is **false** (0 isn't in NAT1), so the state stays `{1,5,10}` and the outcome is **PC failed**.

*Common wrong answers:* 0 is added, so the state becomes `{0,1,5,10}` · The PRE holds, but add does nothing for 0, so it stays `{1,5,10}` · The invariant breaks, so ProB reports a violation

#### Q21 — topic: states · from T3-01 · see L2-15 *(worked here)*

houseNumbers : POW(NAT1),
magazines : POW(NAT1).

`houseNumbers` = houses that get a newspaper delivered.
`magazines` = houses that get a magazine delivered.

Tutorial 3.5: a new rule says a house can get just a paper, or a paper and a magazine, but never just a magazine.

Write that rule as an invariant line.

**Answer:** `magazines <: houseNumbers`: every magazine house must also be a paper house. Then operations like cancelPapers must also remove the house from magazines, or they would break it.

*Common wrong answers:* `houseNumbers <: magazines` · `magazines : houseNumbers` · `magazines /\ houseNumbers = {}`

#### Q22 — topic: states · from T3-01 · see L2-16 *(worked here)*

houseNumbers : POW(NAT1).

Tutorial 3.7:
at most 10 houses can have deliveries.

What changes?

**Answer:** Add `card(houseNumbers) <= 10` to the INVARIANT, add `card(houseNumbers) < 10` to addNewHouse's precondition, and `howmanymore` outputs `10 - card(houseNumbers)`.

*Common wrong answers:* INVARIANT `card(houseNumbers) < 10`, and PRE `card(houseNumbers) <= 10` in addNewHouse · Only PRE `card(houseNumbers) <= 10` in addNewHouse, with no invariant change · INVARIANT `card(houseNumbers) = 10`, so there are always exactly 10 houses

#### Q23 — topic: restrict · from A4-01 · see L3-14 *(worked here)*

favColor : PEOPLE <-> COLOR.

Favourites: write `removeAllFavourites(person)`.

**Answer:** `removeAllFavourites(person) = PRE person : PEOPLE THEN favColor := {person} <<| favColor END`. Domain anti-restriction removes every pair whose left side is that person.

*Common wrong answers:* `favColor := {person} <| favColor` · `favColor := favColor |>> {person}` · `favColor := favColor - {person}`

#### Q24 — topic: restrict · from A4-01 · see L3-11 *(worked here)*

favColor : PEOPLE <-> COLOR.

Favourites:
write `getFavouriteColor(person)`, returning all their colours.

**Answer:** `cc <-- getFavouriteColor(person) = PRE person : PEOPLE THEN cc := favColor[{person}] END`. Use **square brackets**: the relational image gives a set of colours.

*Common wrong answers:* `cc := favColor(person)` · `cc := favColor~[{person}]` · `cc := {person} <<| favColor`

#### Q25 — topic: restrict · from A4-01 · see L3-11 *(worked here)*

favColor : PEOPLE <-> COLOR.
favColor = {ann |-> red,
            bob |-> blue,
            cat |-> red}

Each pair means that person likes that colour.

Write `pp <-- getPeople(color)`: given one colour, output the set of people who like it.
Example: `getPeople(red) = {ann, cat}`.

Which line goes after THEN?

**Answer:** `pp <-- getPeople(color) = PRE color : COLOR THEN pp := favColor~[{color}] END`. `favColor~` flips every pair to colour |-> person, so its image of `{red}` is `{ann, cat}`. Equivalently `dom(favColor |> {color})`.
Why the others fail: `favColor[{red}]` looks for a **person** called red, so it gives `{}`. `favColor(red)` is function application, but favColor is a relation and red isn't a person. `ran(favColor |> {red})` keeps the right pairs but then takes the **colours**, giving `{red}`, not people.

*Common wrong answers:* `pp := favColor[{color}]` · `pp := favColor(color)` · `pp := ran(favColor |> {color})`

#### Q26 — topic: override · from A4-01 · see L3-16 *(worked here)*

favColor : PEOPLE <-> COLOR.

Favourites:
write `updateFavourites(person, color)`, replacing their existing colours.

**Answer:** `updateFavourites(person, color) = PRE person : PEOPLE & color : COLOR THEN favColor := favColor <+ {person |-> color} END`. Override drops their old colours.

*Common wrong answers:* `favColor := {person |-> color} <+ favColor` · `favColor := favColor \/ {person |-> color}` · `favColor := {person} <<| {person |-> color}`

#### Q27 — topic: restrict · from A4-01 · see L3-13 *(worked here)*

favColor : PEOPLE <-> COLOR.
favColor = {ann |-> red,
            bob |-> blue,
            cat |-> red,
            dan |-> green}

Each pair means that person likes that colour.

Write `mm <-- getPeopleWithColors(colors)`: given a set of colours, output every pair (person |-> colour) whose colour is in that set.
Example: `getPeopleWithColors({red, green}) = {ann |-> red, cat |-> red, dan |-> green}`.

Which line goes after THEN?

**Answer:** `mm <-- getPeopleWithColors(colors) = PRE colors <: COLOR THEN mm := favColor |> colors END`. The set is on the **right**, so it tests the right value (the colour), and a single bar **keeps** the matches.
Why the others fail: `colors <| favColor` tests the **left** value, so it looks for people called red or green and gives `{}`. `favColor |>> colors` removes the matches, giving `{bob |-> blue}`. `favColor[colors]` gives values, not pairs, and looks up people, so it gives `{}`.

*Common wrong answers:* `mm := colors <| favColor` · `mm := favColor |>> colors` · `mm := favColor[colors]`

#### Q28 — topic: relations · from L3-05 · see L3-05

Favourites = {Alice|->Black,
  Alice|->Green,
  Bob|->Green,
  Diane|->Blue}.

What are dom and ran?

**Answer:** `dom = {Alice, Bob, Diane}`, `ran = {Black, Green, Blue}`. (The slide's "Ellen" is a typo.)

*Common wrong answers:* `dom = {Alice, Bob, Carl, Diane}` · `ran = {Black, Green, Blue}` · `dom = {Black, Green, Blue}` · `ran = {Alice, Bob, Diane}` · `dom = {Alice, Bob, Diane}` · `ran = {Black, White, Red, Green, Blue}`

#### Q29 — topic: algebra · from L3-23 · see L3-23

parent : Person <-> Person
parent = {amy |-> carl,
          ben |-> carl,
          carl |-> dora}

Read `amy |-> carl` as "amy's parent is carl".

You have two tools:
**`R ; S`** joins two steps. If `x |-> y` is in R and `y |-> z` is in S, then `x |-> z` is in `R ; S`.
**`R~`** turns every pair round. So `parent~` has `carl |-> amy`, read as "carl's child is amy".

Using only parent, `;` and `~`, write:
**grandparent**, which must contain `amy |-> dora` (amy's grandparent is dora).
**sibling**, which must contain `amy |-> ben` (amy and ben have the same parent).

Hint: draw amy → carl → dora and ask which way each step goes.

**Answer:** `grandparent = parent ; parent`. Step 1 `amy |-> carl` (parent), step 2 `carl |-> dora` (parent), so `amy |-> dora`. On this data `grandparent = {amy |-> dora, ben |-> dora}`.
`sibling = parent ; parent~`. Step 1 `amy |-> carl` (amy's parent), step 2 `carl |-> ben` (one of carl's children, from `parent~`), so `amy |-> ben`.
Common mistakes: `parent~ ; parent~` goes child-wards twice, so it gives grandchildren (`dora |-> amy`). `parent~ ; parent` goes to a child and back up, so it pairs people who share a child. Putting both lists in one set and chaining two parent pairs (ben → carl → dora) gives a grandparent, not a sibling.
**Working out `parent ; parent~` in full.** Keep the two lists apart. Step 1 is always a pair from parent. Step 2 is **every** pair from `parent~` that starts where step 1 ended, and you keep all of them.
`parent~ = {carl |-> amy, carl |-> ben, dora |-> carl}`.
So `sibling = {amy |-> amy, amy |-> ben, ben |-> amy, ben |-> ben, carl |-> carl}`. The self-pairs appear because going up and back down can land on yourself. The lecture accepts that.

*Common wrong answers:* `grandparent = parent ; parent~` · `sibling = parent ; parent` · `grandparent = parent \/ parent` · `sibling = parent /\ parent~` · `grandparent = parent~ ; parent~` · `sibling = parent~`

#### Q30 — topic: algebra · from L3-24 · see L3-24

plaintiffs : Lawsuit <-> People
defendants : Lawsuit <-> People
attorney : People <-> People

How to read the pairs:
`case1 |-> pat` in plaintiffs: pat is suing in case1.
`case1 |-> dee` in defendants: dee is being sued in case1.
`pat |-> lee` in attorney: lee is pat's lawyer.

Rule: no lawyer may act for people on **both sides** of the same lawsuit.
This data breaks it, because lee acts for both pat and dee in case1:

plaintiffs = {case1 |-> pat}
defendants = {case1 |-> dee}
attorney = {pat |-> lee,
            dee |-> lee}

Write the rule as one equation, using `;` and `/\`.

**Answer:** `(plaintiffs ; attorney) /\ (defendants ; attorney) = {}`.
`plaintiffs ; attorney` goes lawsuit → plaintiff → their lawyer, so it gives `lawsuit |-> lawyer of the suing side`. Here that is `{case1 |-> lee}`.
`defendants ; attorney` does the same for the side being sued: `{case1 |-> lee}`.
`/\` keeps the pairs found in both: a lawyer on both sides of the same case. The rule says there must be none, so the result must be `{}`. Here it is `{case1 |-> lee}`, so the rule is broken.
Common mistake: `ran(plaintiffs ; attorney) /\ ran(defendants ; attorney) = {}` drops the lawsuit. It would also ban a lawyer who acts for a plaintiff in one case and a defendant in a different case, which is allowed.

*Common wrong answers:* `(plaintiffs ; attorney) \/ (defendants ; attorney) = {}` · `(plaintiffs /\ defendants) ; attorney /= {}` · `plaintiffs ; attorney = defendants ; attorney`

#### Q31 — topic: jectives · from L4-16 · see L4-06 *(worked here)*

CAR = {car1, car2, car3, car4}
PERSON = {ann, bob, cat}
owner : CAR <-> PERSON
owner = {car1 |-> ann,
         car2 |-> ann,
         car3 |-> bob}

Read `car1 |-> ann` as "car1 is registered to ann". car4 is unsold, so it has no owner yet.

Answer four questions about owner:

**Function?**
Does each car go to at most one person?

**Total or partial?**
Does every car in `CAR` have an owner?

**Injective?**
Do different cars always go to different people?

**Surjective?**
Does every person in `PERSON` own a car?

**Answer:** **Function: yes.** No car appears on the left twice.
**Partial**, not total: car4 has no owner, so `dom(owner) = {car1, car2, car3}`, which is not all of CAR. Write it `owner : CAR +-> PERSON`.
**Not injective**: car1 and car2 both go to ann.
**Not surjective**: no car goes to cat, so `ran(owner) = {ann, bob}`, which is not all of PERSON.

*Common wrong answers:* Not a function, because one car can have many owners · A bijection: every car has exactly one owner and every person one car · An injective function, because no one can own two cars

#### Q32 — topic: jectives · from L4-16 · see L4-06 *(worked here)*

child : PERSON <-> PERSON (parent |-> child).

Function?

**Answer:** **No.** One parent can have several children (one-to-many). Its inverse `child~` (child |-> parent) isn't a function either, since each child has two parents.

*Common wrong answers:* Yes, a total function: every parent has a child · Yes, but only partial: some people have no children · No, but its inverse `child~` is a function

#### Q33 — topic: jectives · from L4-16 · see L4-06 *(worked here)*

mother : PERSON <-> PERSON (person |-> their mother).

Function? Which kind?

**Answer:** A **total** function in the real world (everyone has one mother). **Not injective** (siblings share a mother) and **not surjective** (not everyone is a mother). In a finite family model it is **partial**, because some mothers aren't recorded.

*Common wrong answers:* A total, injective function: no two people share a mother · Not a function, because a person can have two mothers · A bijection between people and their mothers

#### Q34 — topic: jectives · from L4-16 · see L4-06 *(worked here)*

birthday : PERSON <-> DATE.

Function? Which kind?

**Answer:** **Total** (everyone has exactly one birthday), **not injective** (people share birthdays), and surjective only if every date is somebody's birthday.

*Common wrong answers:* Partial, because some people don't know their birthday · Total and injective: no two people share a birthday · Not a function, because one person can celebrate many birthdays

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

#### Q37 — topic: equiv · from EQ-01 · see L4-17 *(worked here)*

A = {a,b,c},
R = all 9 pairs.

Equivalence relation?

**Answer:** **Yes.** Every pair is there, so it is reflexive, symmetric and transitive (one big group).

*Common wrong answers:* No: it isn't antisymmetric · No: it isn't reflexive · Only when A has an even number of elements, so not here

#### Q38 — topic: equiv · from EQ-01 · see L4-17 *(worked here)*

A = {1,2,3},
R = {(1,1),(2,2),(1,2),(2,1),(1,3),(3,1)}.

Equivalence?

**Answer:** **No.** Not reflexive, because `(3,3)` is missing. Not transitive either: `(2,1)` and `(1,3)` are there but `(2,3)` isn't.

*Common wrong answers:* Yes: it is reflexive, symmetric and transitive, so it's fine · No: it isn't symmetric · No: but only because `(3,2)` is missing

#### Q39 — topic: equiv · from EQ-01 · see L4-17 *(worked here)*

A = {1,2,3},
R = {(1,1),(2,2),(3,3),(1,2),(2,1),(1,3),(3,1)}.

Equivalence?

**Answer:** **No.** It is reflexive and symmetric, but **not transitive**: `(2,1)` and `(1,3)` are there, but `(2,3)` is not.

*Common wrong answers:* Yes: it's reflexive, symmetric and transitive as it stands · No: it's transitive, but it isn't reflexive · No: it's reflexive, but it isn't symmetric

#### Q40 — topic: proplogic · from L5-04 · see L5-04 *(worked here)*

`P => Q` means "if P then Q". P and Q can each be true (T) or false (F), so there are four cases. Fill in the last column:

  P   Q   P => Q
  T   T   ?
  T   F   ?
  F   T   ?
  F   F   ?

Think of P = "it rains" and Q = "I take an umbrella". The promise "if it rains, I take an umbrella" is broken in only one case.

**Answer:** P true, Q true → **T**
P true, Q false → **F**
P false, Q true → **T**
P false, Q false → **T**

It is false **only** when P is true and Q is false: it rained and there was no umbrella, so the promise was broken.
When P is false (no rain) the promise was never tested, so `P => Q` counts as true whatever Q is.
Shortcut: `P => Q` is the same as `not P or Q`.

*Common wrong answers:* T,T → T · T,F → F · F,T → F · F,F → F · T,T → T · T,F → F · F,T → F · F,F → T · T,T → T · T,F → T · F,T → T · F,F → F

#### Q41 — topic: sat · from L5-06 · see L5-06

Run DPLL on
  (A or not B or C) &
  (not A or D) &
  B &
  (C or not D).

**Answer:** B is a unit clause, so B = T. C is pure, so C = T. D is pure, so D = T. Nothing is left, so the formula is **satisfiable** (A can be anything).

*Common wrong answers:* Unsatisfiable, because setting B = T forces a contradiction · Satisfiable, but only with A = T and B = F · Satisfiable, but only when every variable is false

#### Q42 — topic: quant · from T7-01 · see L5-12 *(worked here)*

!(x,y).(x:NAT1 & y:NAT1 & (x mod y)=0 => x>=y).

Meaning? True?

**Answer:** `x mod y` is the **remainder** when x is divided by y. For example `7 mod 3 = 1`, `6 mod 3 = 0`, `2 mod 5 = 2`.
So `(x mod y) = 0` means "no remainder", i.e. **y divides x**.

Meaning: "If y divides x (both ≥ 1) then x ≥ y." **True**: a divisor of a positive number is never bigger than it. If y were bigger, e.g. `2 mod 5 = 2`, the remainder would be x itself, not 0.

*Common wrong answers:* If y divides x, then x ≥ y. False · If x divides y, then x ≥ y. True · Every x is divisible by every y. False

#### Q43 — topic: quant · from T7-01 · see L5-12 *(worked here)*

#(x,y).(x:NAT1 & y:NAT1 & (x+1) mod y = 0 & (y+1) mod x = 0).

True?

**Answer:** **True.** For example x = 1, y = 1: `2 mod 1 = 0` both ways. (x = 2, y = 3 also works: `3 mod 3 = 0` and `4 mod 2 = 0`.)

*Common wrong answers:* False: no such x and y exist · True, but only for x = 2, y = 3 · False, because x mod y can't be 0

#### Q44 — topic: quant · from L5-13 · see L5-13

Write in B:
`ff : AA +-> BB` is surjective.

**Answer:** `!(yy).(yy:BB => #(xx).(xx:AA & (xx,yy):ff))`.

*Common wrong answers:* `#(yy).(yy:BB & !(xx).(xx:AA => (xx,yy):ff))` · `!(xx).(xx:AA => #(yy).(yy:BB & (xx,yy):ff))` · `!(yy).(yy:BB => !(xx).(xx:AA => (xx,yy):ff))`

#### Q45 — topic: quant · from T7-01 · see L3-10 *(worked here)*

Minefield: define `adjacent(pp,qq)`.

The x and y coordinates both differ by at most 1.

**Answer:** `adjacent(pp,qq) == (prj1(pp) - prj1(qq) <= 1 & prj1(qq) - prj1(pp) <= 1 & prj2(pp) - prj2(qq) <= 1 & prj2(qq) - prj2(pp) <= 1)`. You might also add `pp /= qq`.

*Common wrong answers:* The prj1 values must be equal, and the prj2 values differ by ≤ 1 · Only one of the prj1 or prj2 values needs to differ by ≤ 1 · prj1 + prj2 of pp and of qq differ by at most 1

#### Q46 — topic: algebra · from T7-02 · see L3-22 *(worked here)*

A graph is stored as a relation. Each pair `x |-> y` is a one-way road from x to y.

RR = {a |-> b, b |-> c}

Write a definition `symmetric(RR) == …` that makes every road two-way: keep all of RR's pairs and also add each pair turned round.
For this RR the result should be `{a |-> b, b |-> a, b |-> c, c |-> b}`.

Which right-hand side does that?

**Answer:** `symmetric(RR) == (RR \/ RR~)`.
`RR~` turns every pair round: `{b |-> a, c |-> b}`. `\/` keeps the original pairs and adds those, giving all four.
Why the others fail on this RR: `RR /\ RR~` keeps only roads that are already two-way, so `{}`. `RR ; RR~` goes along a road and back, so `{a |-> a, b |-> b}`. `RR~` alone loses the original directions: `{b |-> a, c |-> b}`.
(`==` is how a DEFINITIONS clause names a formula.)

*Common wrong answers:* `symmetric(RR) == (RR /\ RR~)` · `symmetric(RR) == (RR ; RR~)` · `symmetric(RR) == RR~`

#### Q47 — topic: seqs · from L7-07 · see L7-08

colSequence = [red,green,green,blue,red].

Give `colSequence(4)`, first and last.

**Answer:** `blue`, `red`, `red`.

*Common wrong answers:* green · red · red · blue · red · blue · red · green · red

#### Q48 — topic: seqmore · from L7-22 · see L7-22

Insert 3 at position 3 of
s = [1,2,4,5].

**Answer:** `((s /|\ 2) <- 3) ^ (s \|/ 2) = [1,2,3,4,5]`.

*Common wrong answers:* `((s /|\ 3) <- 3) ^ (s \|/ 3)` · `(s /|\ 2) ^ (s \|/ 2) <- 3` · `s \/ {3 |-> 3}`

#### Q49 — topic: seqmore · from L7-19 · see L7-19

Why can't you join two sequences with `\/` ?

**Answer:** Sequences are sets of `position|->value` pairs. The union would map position 1 to two values, so it isn't a function and isn't a sequence.

*Common wrong answers:* `\/` only works on sets of numbers, not on sequences · The union always drops the last element of the second sequence it joins · `\/` joins the two sequences in reverse order

#### Q50 — topic: seqops · from L7-16 · see L7-16

Write pop for a stack stored in a sequence,
with the back as the top.

**Answer:** `res <-- pop = PRE stack /= [] THEN stack := front(stack) || res := last(stack) END`.

*Common wrong answers:* `PRE stack /= [] THEN stack := tail(stack) || res := first(stack) END` · `PRE stack = [] THEN stack := front(stack) || res := last(stack) END` · `BEGIN stack := front(stack) || res := last(front(stack)) END`

#### Q51 — topic: includes · from L8-10 · see L8-10 *(worked here)*

M2 INCLUDES M1, and M1 has operations op1, op2, op3.
Which of them can a user of M2 call when M2 has
  (a) no PROMOTES,
  (b) PROMOTES op1,
  (c) EXTENDS M1 instead?

**Answer:** (a) none, (b) only `op1`, (c) all three. In every case M2's own operations may call any of them.

#### Q52 — topic: includes · from L8-13 · see L8-13 *(worked here)*

Inside an M2 operation (M2 INCLUDES M1) you write
  M1_var := M2_var + 10
Is it allowed? What should you do instead?

**Answer:** Not allowed: M2 may only **read** M1's variables. Change M1_var by calling one of M1's own operations.

#### Q53 — topic: opcalls · from L8-21 · see L8-22 *(worked here)*

M2 INCLUDES M0 with INVARIANT M0_var <= M2_var.
M0_var = 30, M2_var = 100. M0's op adds 100 to M0_var.
Why shouldn't M2 promote it, and what is the fix?

**Answer:** It would make M0_var = 130 > 100 and break M2's invariant. Wrap it: `IF M0_var + 100 <= M2_var THEN M0_modify_M0_var || report := … ELSE report := … END`.

#### Q54 — topic: safes · from L8-35 · see L8-36 *(worked here)*

Safes: unlocks(k2) = d2, keys_in = {k2},
d2 is closed and unlocked.
Can extract(k2, d2) run? Why does the rule exist?

**Answer:** No: `extract` needs `lock_status(d2) = locked`. Otherwise d2 would be unlocked with its key out, breaking `lock_status~[{unlocked}] <: unlocks[keys_in]`.

#### Q55 — topic: sees · from L8-47 · see L8-47 *(worked here)*

What is the one difference between
M2 SEES M1 and M2 USES M1?

**Answer:** With `USES`, M1's variables may appear in M2's **INVARIANT** (M2's state may depend on M1's). With `SEES` they can't. Neither can change M1.

#### Q56 — topic: registrar · from L8-55 · see L8-55 *(worked here)*

marriage = {P1 |-> P3}. Registrar runs dies(P3).
Which branch of dies runs, and what is marriage afterwards?

**Answer:** P3 is a wife, so `P3 : ran(marriage)`: the ELSIF branch runs `part(marriage~(P3), P3) = part(P1, P3)`. marriage becomes `{}`, and `die(P3)` removes P3 from female.

---

## Part 4 — Machines from the tutorials, explained clause by clause

### Student (Tutorials and Exercises/Week 1 - Student.mch)

Your week-1 warm-up: one student with a name and a mark, plus two yes/no questions. _(source: L1-17)_

```b
MACHINE
    Student
```

The machine's name. The file must be called Student.mch. _(source: L1-15)_

```b
SETS NAMES={Alex, Bob, Charles}; MESSAGE={Yes, No}
```

Two **enumerated** sets separated by `;`. MESSAGE is the usual trick for returning Yes/No answers. _(source: L2-05, L2-13)_

```b
CONSTANTS
    passMark
PROPERTIES
    passMark: NAT & passMark=40
```

A constant and its rules: it is a natural number, and it equals 40. _(source: L2-09)_

```b
VARIABLES
    name, mark
INVARIANT
    name:NAMES & mark: NAT & mark <=100
```

The state is one name and one mark. The invariant types both and caps the mark at 100. _(source: L2-12)_

```b
INITIALISATION
    name:=Alex || mark:= 65
```

Start state, with both assignments joined by `||`. _(source: L2-13)_

```b
    result <--isPassed=
    IF mark>=passMark
    THEN
        result:= Yes
    ELSE
        result := No
    END;
```

An output-only operation with no PRE. It always runs and answers Yes or No with an IF. _(source: L2-20, L2-23)_

```b
    result <--canVote(age)=
    PRE age : NAT1
    THEN
        IF age>=18
        THEN
            result:= Yes
        ELSE
            result:= No
        END
    END
```

An input `age` with a precondition that types it, then an IF inside the body. Note this operation ignores the machine's state entirely. _(source: L2-20)_

### Sets (Tutorials and Exercises/Week 2 - Sets.mch)

A tiny machine showing the two kinds of declared set side by side. _(source: L2-04)_

```b
SETS DAYS={Mon, Tue, Wed, Thu, Fri, Sat, Sun};// Enumerated set. Elements of set are known when declared
    COURSE// Deffered Set- when elements are not known
```

`DAYS` is **enumerated** (we list every element). `COURSE` is **deferred** (just a name for now). _(source: L2-05, L2-06)_

```b
CONSTANTS
    weekday, weekend, SE, CS
PROPERTIES
    weekday<: DAYS & weekend <: DAYS & weekday ={Mon, Tue, Wed, Thu, Fri} & weekend= {Sat, Sun}
    & SE: COURSE & CS: COURSE
```

`weekday` and `weekend` are **derived sets** (subsets of DAYS). `SE` and `CS` are constants that live in the deferred set, so we know at least these two courses exist. Nothing says SE ≠ CS, so they could be equal. _(source: L2-07, L2-09)_

### PaperRound (Tutorials and Exercises/Week 3 - PaperRound_complete.mch)

The module's running example: a paper round that records which house numbers get a paper. _(source: PR-01)_

```b
SETS
    Answers = {YES, NO}
```

A ready-made yes/no set for enquiry operations. _(source: L2-05)_

```b
VARIABLES
    houseNumbers
INVARIANT
    houseNumbers <: NAT1
INITIALISATION
    houseNumbers := {}
```

The whole state is **one set of house numbers**. Every house number is ≥ 1 (NAT1), and it starts with nobody. _(source: PR-02)_

```b
addNewHouse( newHouse ) =
PRE
    newHouse : NAT1  &  newHouse /: houseNumbers
THEN
    houseNumbers := houseNumbers \/ { newHouse }
END;
```

Precondition: a proper house number that isn't on the round yet. Body: add it with union. The test table checks inputs 1, 5, 10 (success) and 0, −1 (precondition failed). _(source: PR-02, TT-01)_

```b
numbHouses <-- howManyHouses =
BEGIN
    numbHouses := card( houseNumbers )
END;
```

Output only, no input and no PRE. `card` counts the houses. (The PDF handout writes `ans :=` here, which wouldn't type-check; the .mch file has it right.) _(source: PR-01)_

```b
answer <-- getsPapers( houseNumber ) =
PRE
    houseNumber : NAT1 & houseNumber : houseNumbers
THEN
    answer := 1
END;
```

Tutorial 2, Exercise 1.6. Because `houseNumber : houseNumbers` is in the PRE, this can only be called for houses that **do** get papers, so it always returns 1. Tutorial 3's `haspaper` improves this with an IF returning YES/NO. _(source: T2-03)_

```b
cancelPapers( houseNumber ) =
PRE
    houseNumber : NAT1  &  houseNumber : houseNumbers
THEN
    houseNumbers := houseNumbers - { houseNumber }
END
```

Exercise 1.7, the mirror image of addNewHouse: the house must be on the round, and it is removed with set difference. _(source: T2-03, L1-24)_

### Relations (yours) (AtelierB Workspace/W3/Relations.mch)

Your own Week 3 practice machine: a relation between two enumerated sets. _(source: L3-03)_

```b
SETS
    BOYS= {Alex, Bob, Charles, David, Ethan, France};
    GIRLS= {Andrea, Susan, Lauren, Taylor, Janeeta, Shelshia}
```

The **source** and **target** sets. _(source: N3-01)_

```b
VARIABLES
    relationship
INVARIANT
    relationship: BOYS <-> GIRLS
```

The variable is typed as a relation, so any set of BOYS|->GIRLS pairs is allowed. _(source: L3-03)_

```b
INITIALISATION
    relationship:= {Alex|->Susan,Alex |-> Janeeta, Bob |-> Lauren, Charles |-> Shelshia, Ethan |-> Shelshia}
```

Here `dom = {Alex, Bob, Charles, Ethan}` and `ran = {Susan, Janeeta, Lauren, Shelshia}`. It is **not a function** (Alex has two), and its inverse isn't either (Shelshia has two). _(source: L3-05, L4-03)_

### Favourites (yours) (AtelierB Workspace/W4Lec/Favourites.mch)

Your answer to the Week 4 lecture activity. It is mostly right, but there is one bug worth knowing about for the test. _(source: A4-01)_

```b
VARIABLES
    favColor
INVARIANT
    favColor: PEOPLE <-> COLOR
INITIALISATION
favColor := {Alex|->Red, Charles|->Blue, France |-> White}
```

A relation, because a person may have several favourite colours or none. _(source: L3-05)_

```b
addFavorites(person, color)=
PRE person: PEOPLE & color : COLOR & person |-> color /:favColor
THEN
    favColor:= favColor \/ {person |-> color}
END;
```

Adding a pair uses union. The precondition stops adding a pair that's already there. _(source: L1-24)_

```b
removeFavorites(person, color)=
PRE person: PEOPLE & color: COLOR & person |-> color:favColor
THEN
    favColor:= favColor - {person |-> color}
END;
```

Removing one pair uses set difference. Relations are sets, so set operators work. _(source: L3-24)_

```b
removeAllFavorites(person)=
PRE person: PEOPLE & person : dom(favColor)
THEN
    favColor := {person} <<| favColor
END;
```

Domain anti-restriction drops **every** pair whose left side is the person. _(source: L3-14)_

```b
output <-- getFavorite(person)=
PRE person: PEOPLE & person : dom(favColor)
THEN
    output:= favColor({person})
END
```

**Bug:** `favColor({person})` uses round brackets (function application) with a set argument. You want the **relational image** with square brackets: `output := favColor[{person}]`, which gives the set of that person's colours. _(source: L3-11)_

### NoughtsCrosses (Tutorials and Exercises/Week 4 - noughtsCrosses.mch)

Noughts and crosses, using pairs for squares and sets of pairs for each player's marks. _(source: T4-01)_

```b
SETS
	Players = {Noughts, Crosses};
	Results = {Success, Failure}
```

Two enumerated sets. Tutorial 4 adds an outcome set (Noughts win, Crosses win, Draw, Ongoing) and a `turn` variable. _(source: T4-01)_

```b
CONSTANTS
	Grid, winningSubsets
PROPERTIES
	Grid = (1..3)*(1..3) &
```

The board is a **Cartesian product**: 9 squares written as pairs (row, column). _(source: L2-10)_

```b
	winningSubsets <: POW(Grid) &
	winningSubsets = { {1}*(1..3), {2}*(1..3), {3}*(1..3),
			(1..3)*{1}, (1..3)*{2}, (1..3)*{3},
			id(1..3), {1|->3, 2|->2, 3|->1}}
```

Winning lines are **sets of squares**, so winningSubsets is a set of sets (inside POW(Grid)). Rows are `{r}*(1..3)`, columns are `(1..3)*{c}`, the main diagonal is `id(1..3)` and the other diagonal is listed by hand. _(source: L3-10, L1-26)_

```b
VARIABLES
	noughts, crosses
INVARIANT
	noughts <: Grid & crosses <: Grid & noughts /\ crosses = {}
```

Each player owns a set of squares, and **no square belongs to both**. _(source: L2-12)_

```b
	res <-- placeNought(pp) =
	PRE
		pp : Grid
	THEN
		IF
			pp : noughts \/ crosses
		THEN
			res := Failure
		ELSE
			noughts := noughts \/ { pp } ||
			res := Success
		END
	END;
```

PRE only checks the type. The IF **reports** Failure for a taken square instead of blocking the call. Checking "has someone won?" would be `#(w).(w : winningSubsets & w <: noughts)`. _(source: L2-23, L5-12)_

### Family (Tutorials and Exercises/Week 5 - Tutorial 5 - Family.mch)

Tutorial 5: functions in B. Each family member has an age and a sex, stored as partial functions whose domain is exactly the family. _(source: T5-01)_

```b
SETS
    PEOPLE = { Grandad, Paul, Jim, Mary, Ian, Jack, Jill, Jane, Bill, Joe } ;
    SEX =  { Male, Female } ;
    REPORT =  { Success, Error_NotAFamilyMember, Error_MalesCantHaveBabies, Error_AlreadyUsedName  } ;
    ANSWER =   { Yes, No}
```

PEOPLE is every possible person (family or not). REPORT holds the messages operations can return. _(source: L2-05)_

```b
VARIABLES
    family, age, sex
INVARIANT
    family  <: PEOPLE     &
    age : PEOPLE +-> NAT   &  dom(age) = family  &
    sex : PEOPLE +-> SEX   &  dom(sex) = family
```

Key idea: `age` is a **partial** function from PEOPLE, but `dom(age) = family` makes it total *on the family*. Every member has exactly one age; outsiders have none. _(source: L4-04, L4-09)_

```b
INITIALISATION
       family := { Grandad, Paul, Mary, Jim, Jane, Jill }  ||
       age    := { Grandad |-> 100, Paul |-> 41, Jim |-> 15, Jane |-> 11, Mary |-> 40, Jill |-> 4 }  ||
       sex    := { Paul |-> Male, Mary |-> Female, Jim |-> Male, Jane |-> Female, Jill |-> Female, Grandad |-> Male }
```

Each function is given as a set of maplets. Check: both have exactly the 6 family members as domain. _(source: L4-03)_

```b
report <-- HadBirthday( person ) =
   PRE person : PEOPLE
   THEN
       IF ( person : family )
       THEN age    := age <+ { person |-> (age(person) + 1) }  ||
            report := Success
       ELSE report := Error_NotAFamilyMember
       END
   END ;
```

The L4 birthday pattern: override one maplet. PRE only types the input; the IF reports an error for non-members instead of blocking. _(source: L4-14, L4-15)_

```b
report <-- PersonDies( person ) =
   PRE person : PEOPLE THEN
     IF person : family THEN
        family := family - {person} ||
        age := {person} <<| age ||
        sex := {person} <<| sex ||
        report := Success
     ELSE report := Error_NotAFamilyMember END
   END ;
```

One possible answer to the TO DO (not in the original file). Remove the person from the family **and** from the domains of age and sex, otherwise `dom(age) = family` breaks. _(source: L3-14)_

```b
report <-- HadABaby( mother, baby, babysex ) =
   PRE mother : PEOPLE & baby : PEOPLE & babysex : SEX THEN
     IF mother /: family THEN report := Error_NotAFamilyMember
     ELSIF sex(mother) = Male THEN report := Error_MalesCantHaveBabies
     ELSIF baby : family THEN report := Error_AlreadyUsedName
     ELSE family := family \/ {baby} ||
          age := age \/ {baby |-> 0} ||
          sex := sex \/ {baby |-> babysex} ||
          report := Success
     END
   END ;
```

One possible answer (not in the original file). ELSIF checks the error cases in order. Union is safe here because the baby isn't in the domain yet. _(source: L2-23)_

```b
answer <-- DoesAFamilyMemberHaveThisSex( ss ) =
   PRE ss : SEX THEN
     IF ss : ran(sex) THEN answer := Yes ELSE answer := No END
   END
```

One possible answer (not in the original file). `ran(sex)` is the set of sexes that actually occur in the family. _(source: L3-05)_

### Stack (Lecture 7) (Lecture 7, slides 14–16)

The lecture's sequence example: a stack of natural numbers, with the back of the sequence as the top. _(source: L7-14)_

```b
MACHINE Stack
SETS
    ANSWER = { Yes, No }
VARIABLES
    stack
INVARIANT
    stack : seq( NAT )
INITIALISATION
    stack := []
```

The state is one sequence, starting empty. _(source: L7-14)_

```b
res <-- isEmpty =
    IF stack = []
    THEN res := Yes
    ELSE res := No
    END;
```

Compare with the empty sequence `[]`. _(source: L7-15)_

```b
push(num) =
    PRE num : NAT
    THEN stack := stack <- num
    END;
```

Append at the back, which is the top. _(source: L7-16)_

```b
res <-- pop =
    PRE stack /= []
    THEN stack := front(stack) ||
         res := last(stack)
    END
```

Only when non-empty. Both sides of `||` read the **old** stack, so res gets the item being removed. _(source: L7-16)_

---

## Part 5 — Read the code: practice machines

### KartRaces.mch

```b
/* KartRaces: a practice machine for the "Read the code" tab.
 * 6 drivers are split into 2 garages of 3. Races are planned between
 * drivers from different garages, then run in the order they were planned.
 * The driver with the faster kart (lower speed number) always wins.
 */
MACHINE
    KartRaces

SETS
    DRIVERS = {Ana, Ben, Cara, Dev, Ema, Finn};
    GARAGES = {red, blue};
    STAGES = {signUp, planning, racing};
    MESSAGES = {ok, garagesFull, failure, notNow, notThreeDrivers, sameGarage, raceExists}

CONSTANTS
    speed

PROPERTIES
    speed : DRIVERS >->> 1..6 &
    speed = {Ana |-> 1, Ben |-> 2, Cara |-> 3, Dev |-> 4, Ema |-> 5, Finn |-> 6}

DEFINITIONS
    crewOf(gg) == garageOf~[{gg}];
    racesOf(dd) == card({ii | ii : dom(races) & races(ii) : ({dd} * DRIVERS) \/ (DRIVERS * {dd})})

VARIABLES
    stage, garageOf, races, wins, garageWins

INVARIANT
    stage : STAGES &
    garageOf : DRIVERS +-> GARAGES &
    races : seq(DRIVERS * DRIVERS) &
    wins : DRIVERS --> 0..3 &
    garageWins : GARAGES --> 0..9 &
    !(gg).(gg : GARAGES => card(crewOf(gg)) <= 3) &
    ran(races) <: {d1, d2 | d1 : dom(garageOf) & d2 : dom(garageOf) & garageOf(d1) /= garageOf(d2)} &
    !(dd).(dd : DRIVERS => racesOf(dd) <= 3) &
    (stage /= signUp => dom(garageOf) = DRIVERS)

INITIALISATION
    stage := signUp ||
    garageOf := {} ||
    races := [] ||
    wins := DRIVERS * {0} ||
    garageWins := GARAGES * {0}

OPERATIONS
    msg <-- signDrivers(gg, crew) =
    PRE
        gg : GARAGES & crew : POW(DRIVERS)
    THEN
        IF stage /= signUp THEN
            msg := notNow
        ELSIF card(crew) /= 3 THEN
            msg := notThreeDrivers
        ELSE
            garageOf := (crew * {gg}) \/ ((DRIVERS - crew) * (GARAGES - {gg})) ||
            stage := planning ||
            msg := garagesFull
        END
    END;

    msg <-- addRace(d1, d2) =
    PRE
        d1 : DRIVERS & d2 : DRIVERS
    THEN
        IF stage /= planning THEN
            msg := notNow
        ELSIF garageOf(d1) = garageOf(d2) THEN
            msg := sameGarage
        ELSIF (d1 |-> d2) : ran(races) or (d2 |-> d1) : ran(races) THEN
            msg := raceExists
        ELSE
            races := races <- (d1 |-> d2) ||
            msg := ok
        END
    END;

    msg <-- dropRace =
    BEGIN
        IF stage /= planning THEN
            msg := notNow
        ELSIF races = [] THEN
            msg := failure
        ELSE
            races := front(races) ||
            msg := ok
        END
    END;

    msg <-- startRacing =
    BEGIN
        IF stage /= planning THEN
            msg := notNow
        ELSIF size(races) = 9 THEN
            stage := racing ||
            msg := ok
        ELSE
            msg := failure
        END
    END;

    msg <-- runRace =
    BEGIN
        IF stage /= racing or races = [] THEN
            msg := failure
        ELSE
            LET d1, d2 BE
                d1 = prj1(DRIVERS, DRIVERS)(first(races)) &
                d2 = prj2(DRIVERS, DRIVERS)(first(races))
            IN
                IF speed(d1) < speed(d2) THEN
                    wins(d1) := wins(d1) + 1 ||
                    garageWins(garageOf(d1)) := garageWins(garageOf(d1)) + 1
                ELSE
                    wins(d2) := wins(d2) + 1 ||
                    garageWins(garageOf(d2)) := garageWins(garageOf(d2)) + 1
                END ||
                races := tail(races) ||
                msg := ok
            END
        END
    END;

    newSeason =
    PRE
        stage = racing & races = []
    THEN
        stage := signUp ||
        garageOf := {} ||
        wins := DRIVERS * {0} ||
        garageWins := GARAGES * {0}
    END;

    results <-- garageResults(gg) =
    PRE
        gg : GARAGES
    THEN
        results := crewOf(gg) <| wins
    END
END
```

**Line by line:**

- `wins := DRIVERS * {0}` (INITIALISATION) — Every driver's wins become 0: DRIVERS * {0} is {Ana↦0, Ben↦0, …, Finn↦0}.
  - `wins` = how many races each driver has won: a function from drivers to numbers; `:=` = becomes. This CHANGES the variable (one = would only ask a question); `DRIVERS` = the set of all 6 drivers; `*` = Cartesian product: pair everything on the left with everything on the right. Not multiplication here; `{0}` = a set with just the number 0 in it
- `results := crewOf(gg) <| wins` (garageResults) — The output becomes the wins of only the drivers in garage gg, e.g. {Ana↦3, Cara↦2, Ema↦1} for red.
  - `results` = the operation's output; `:=` = becomes (the output is set); `crewOf(gg)` = a definition: the drivers in garage gg; `<|` = domain restriction: keep only the pairs whose INPUT (left side) is in this set; `wins` = every driver's wins, e.g. {Ana↦3, Ben↦2, …}
- `PRE stage = racing & races = []` (newSeason) — newSeason can only be used while racing AND when no races are left.
  - `PRE` = the rule for when this operation is allowed. If the rule is false, the operation can't be used at all; `stage = racing` = is the stage 'racing' right now? (= only asks a question; it doesn't change anything); `&` = and: both parts must be true; `races = []` = is the race list empty? [] is an empty list, so every race has been run
- `IF speed(d1) < speed(d2) THEN` (runRace) — If d1's speed number is smaller than d2's (so d1's kart is faster), then d1 wins.
  - `IF` = if the condition is true, run the THEN part, otherwise the ELSE part; `speed(d1)` = d1's speed number (Ana = 1 is the fastest … Finn = 6); `<` = less than; `speed(d2)` = d2's speed number; `THEN` = what to do when the condition is true
- `wins(d1) := wins(d1) + 1 ||` (runRace) — d1's wins go up by 1, at the same time as the next line runs.
  - `wins(d1)` = d1's entry in the wins function; `:=` = becomes; `wins(d1) + 1` = d1's old wins plus one; `||` = parallel: this and the next assignment happen at the same moment, both using the old values
- `garageWins(garageOf(d1)) := garageWins(garageOf(d1)) + 1` (runRace) — The winner's garage gets one more win. For Ana: garageWins(red) goes up by 1.
  - `garageWins` = each garage's total wins; `(garageOf(d1))` = look up d1's garage first (e.g. garageOf(Ana) = red), then use it as the input; `:=` = becomes; `garageWins(garageOf(d1)) + 1` = that garage's old total plus one
- `races := races <- (d1 |-> d2)` (addRace) — The new race d1 ↦ d2 is added to the end of the list, so the newest race is always last.
  - `races` = the sequence of planned races; `:=` = becomes; `races` = the old sequence; `<-` = append: add an element to the END of a sequence; `(d1 |-> d2)` = the pair d1 ↦ d2: one race
- `races := front(races)` (dropRace) — The newest race (the last one) is removed.
  - `races` = the sequence of planned races; `:=` = becomes; `front` = the sequence WITHOUT its last element; `(races)` = applied to the current list of races
- `races := tail(races)` (runRace) — The race that was just run (the first one) is removed.
  - `races` = the sequence of planned races; `:=` = becomes; `tail` = the sequence WITHOUT its first element; `(races)` = applied to the current list of races
- `ELSIF card(crew) /= 3 THEN` (signDrivers) — If the number of drivers given isn't exactly 3, report notThreeDrivers.
  - `ELSIF` = else, if this next condition is true; `card(crew)` = cardinality: how many drivers are in the set; `/=` = is not equal to; `3` = three; `THEN` = then report notThreeDrivers
- `garageOf := (crew * {gg}) \/ ((DRIVERS - crew) * (GARAGES - {gg}))` (signDrivers) — The crew joins garage gg, and every other driver joins the other garage, both in one step.
  - `garageOf` = which garage each driver is in; `:=` = becomes; `(crew * {gg})` = pair each driver in crew with garage gg; `\/` = union: put both sets of pairs together; `(DRIVERS - crew)` = set difference: the drivers NOT in crew; `*` = pair each of them with …; `(GARAGES - {gg})` = … the garage that isn't gg (the other one)
- `ELSIF (d1 |-> d2) : ran(races) or (d2 |-> d1) : ran(races) THEN` (addRace) — If these two drivers already have a race, in either order, report raceExists.
  - `ELSIF` = otherwise, if this is true …; `(d1 |-> d2)` = the race 'd1 against d2', written as a pair; `: ran(races)` = is it one of the races already in the list? (ran(races) = every pair stored in the list); `or` = or: one side being true is enough; `(d2 |-> d1) : ran(races)` = the same two drivers the other way round: is d2 ↦ d1 already in the list?; `THEN` = … then the message is raceExists
- `crewOf(gg) == garageOf~[{gg}]` (DEFINITIONS) — crewOf(gg) is a shortcut for: all the drivers whose garage is gg.
  - `crewOf(gg)` = the nickname being made. gg is the garage you give it, e.g. crewOf(red); `==` = means: wherever you write the nickname on the left, B uses the formula on the right; `garageOf~` = garageOf flipped round. garageOf goes driver → garage; the flipped table goes garage → driver; `[{gg}]` = look up garage gg in the flipped table and collect every driver listed under it
- `garageOf : DRIVERS +-> GARAGES` (INVARIANT) — Each driver is in at most one garage, and before sign-up a driver may have none.
  - `garageOf` = which garage each driver is in; `:` = is an element of (has the type); `DRIVERS` = inputs: drivers; `+->` = partial function: each input has at most one output, and some inputs may have none; `GARAGES` = outputs: garages
- `speed : DRIVERS >->> 1..6` (PROPERTIES) — Every driver has their own speed number from 1 to 6, with no two drivers sharing one.
  - `speed` = the kart ranking constant; `:` = has the type; `DRIVERS` = inputs: the 6 drivers; `>->>` = bijection: every driver gets exactly one number, and every number is used exactly once; `1..6` = the numbers 1 to 6
- `!(dd).(dd : DRIVERS => racesOf(dd) <= 3)` (INVARIANT) — Every driver is in at most 3 races, in every state.
  - `!(dd).(dd : DRIVERS =>` = for every driver dd (any of the 6), it must be true that …; `racesOf(dd)` = … the number of races dd is in (a nickname from DEFINITIONS) …; `<= 3)` = … is at most 3
- `d1 = prj1(DRIVERS, DRIVERS)(first(races))` (runRace) — d1 is the first driver of the first planned race. For Ana ↦ Ben, d1 = Ana.
  - `d1` = a local name, made by LET; `=` = is defined to be; `prj1(DRIVERS, DRIVERS)` = first projection: takes a pair and gives its first part; `(first(races))` = applied to the first race in the list
- `ELSIF size(races) = 9 THEN` (startRacing) — If all 9 possible races are planned, start racing. (No pair can be added twice, so 9 means every pair.)
  - `ELSIF` = else, if this next condition is true; `size(races)` = the length of the sequence: how many races are planned; `=` = is equal to?; `9` = 3 drivers × 3 drivers in the other garage; `THEN` = then move to the racing stage

**Worked run (state after each call):**

- **signDrivers(red, {Ana, Cara, Ema})** — before: Nobody has a garage yet. stage = signUp.
- **addRace(Ana, Dev)** — before: Garages are full. stage = planning. races = [Ana ↦ Ben].
- **dropRace** — before: stage = planning. races = [Ana ↦ Ben, Ana ↦ Dev].
- **startRacing** — before: stage = planning. All 9 races are planned: each red driver against each blue driver.
- **runRace** — before: stage = racing. first(races) = Ana ↦ Ben. Ana (speed 1, red) and Ben (speed 2, blue) both have 0 wins.
- **runRace** — before: Ana has won her 3 races. first(races) = Cara ↦ Ben. Cara (speed 3, red) and Ben (speed 2, blue) both have 0 wins. red 3, blue 0.
- **newSeason** — before: stage = racing. All 9 races have been run, so races = []. Wins: Ana 3, Cara 2, Ema 1, Ben 2, Dev 1, Finn 0.
- **garageResults(red)** — before: All 9 races have been run: Ana 3, Cara 2, Ema 1 (red); Ben 2, Dev 1, Finn 0 (blue).

### SchoolQuiz.mch

```b
/* SchoolQuiz: a second practice machine for the "Read the code" tab.
 * 9 students are enrolled into 3 houses of 3, one house at a time.
 * Quiz rounds are drawn between students from different houses (at most 4 each),
 * then played in the order they were drawn. The more skilled student always wins.
 */
MACHINE
    SchoolQuiz

SETS
    STUDENTS = {Amal, Bina, Chen, Dara, Eli, Fay, Gus, Hana, Ivo};
    HOUSES = {oak, ash, elm};
    STAGES = {enrolment, drawing, quizzing};
    NOTES = {done, housesReady, failed, wrongStage, houseFull, notThree, alreadyIn, sameHouse, repeatRound, busyStudent}

CONSTANTS
    skill

PROPERTIES
    skill : STUDENTS >->> 1..9 &
    skill = {Amal |-> 1, Bina |-> 2, Chen |-> 3, Dara |-> 4, Eli |-> 5,
             Fay |-> 6, Gus |-> 7, Hana |-> 8, Ivo |-> 9}

DEFINITIONS
    membersIn(hh) == houseOf~[{hh}];
    roundsOf(ss) == card({ii | ii : dom(rounds) & rounds(ii) : ({ss} * STUDENTS) \/ (STUDENTS * {ss})})

VARIABLES
    stage, houseOf, rounds, points, housePoints

INVARIANT
    stage : STAGES &
    houseOf : STUDENTS +-> HOUSES &
    rounds : seq(STUDENTS * STUDENTS) &
    points : STUDENTS --> 0..4 &
    housePoints : HOUSES --> 0..12 &
    !(hh).(hh : HOUSES => card(membersIn(hh)) <= 3) &
    ran(rounds) <: {s1, s2 | s1 : dom(houseOf) & s2 : dom(houseOf) & houseOf(s1) /= houseOf(s2)} &
    !(ss).(ss : STUDENTS => roundsOf(ss) <= 4) &
    (stage /= enrolment => dom(houseOf) = STUDENTS)

INITIALISATION
    stage := enrolment ||
    houseOf := {} ||
    rounds := [] ||
    points := STUDENTS * {0} ||
    housePoints := HOUSES * {0}

OPERATIONS
    note <-- enrol(hh, group) =
    PRE
        hh : HOUSES & group : POW(STUDENTS)
    THEN
        IF stage /= enrolment THEN
            note := wrongStage
        ELSIF membersIn(hh) /= {} THEN
            note := houseFull
        ELSIF card(group) /= 3 THEN
            note := notThree
        ELSIF group /\ dom(houseOf) /= {} THEN
            note := alreadyIn
        ELSIF card(dom(houseOf)) = 6 THEN
            houseOf := houseOf \/ (group * {hh}) ||
            stage := drawing ||
            note := housesReady
        ELSE
            houseOf := houseOf \/ (group * {hh}) ||
            note := done
        END
    END;

    note <-- addRound(s1, s2) =
    PRE
        s1 : STUDENTS & s2 : STUDENTS
    THEN
        IF stage /= drawing THEN
            note := wrongStage
        ELSIF houseOf(s1) = houseOf(s2) THEN
            note := sameHouse
        ELSIF (s1 |-> s2) : ran(rounds) or (s2 |-> s1) : ran(rounds) THEN
            note := repeatRound
        ELSIF roundsOf(s1) = 4 or roundsOf(s2) = 4 THEN
            note := busyStudent
        ELSE
            rounds := rounds <- (s1 |-> s2) ||
            note := done
        END
    END;

    note <-- cancelLast =
    BEGIN
        IF stage /= drawing THEN
            note := wrongStage
        ELSIF rounds = [] THEN
            note := failed
        ELSE
            rounds := front(rounds) ||
            note := done
        END
    END;

    note <-- startQuiz =
    BEGIN
        IF stage /= drawing THEN
            note := wrongStage
        ELSIF !(ss).(ss : STUDENTS => roundsOf(ss) = 4) THEN
            stage := quizzing ||
            note := done
        ELSE
            note := failed
        END
    END;

    note <-- playRound =
    BEGIN
        IF stage /= quizzing or rounds = [] THEN
            note := failed
        ELSE
            LET s1, s2 BE
                s1 = prj1(STUDENTS, STUDENTS)(first(rounds)) &
                s2 = prj2(STUDENTS, STUDENTS)(first(rounds))
            IN
                IF skill(s1) < skill(s2) THEN
                    points(s1) := points(s1) + 1 ||
                    housePoints(houseOf(s1)) := housePoints(houseOf(s1)) + 1
                ELSE
                    points(s2) := points(s2) + 1 ||
                    housePoints(houseOf(s2)) := housePoints(houseOf(s2)) + 1
                END ||
                rounds := tail(rounds) ||
                note := done
            END
        END
    END;

    newTerm =
    PRE
        stage = quizzing & rounds = []
    THEN
        stage := enrolment ||
        houseOf := {} ||
        points := STUDENTS * {0} ||
        housePoints := HOUSES * {0}
    END;

    pts <-- houseTable(hh) =
    PRE
        hh : HOUSES
    THEN
        pts := membersIn(hh) <| points
    END
END
```

**Line by line:**

- `houseOf : STUDENTS +-> HOUSES` (INVARIANT) — Each student is in at most one house, and before enrolment a student may have none.
  - `houseOf` = which house each student is in; `:` = has the type; `STUDENTS` = inputs: the 9 students; `+->` = partial function: each student is in at most one house, and may have none yet; `HOUSES` = outputs: the 3 houses
- `skill : STUDENTS >->> 1..9` (PROPERTIES) — Every student has their own skill number from 1 to 9, with no two students sharing one.
  - `skill` = the fixed skill ranking (1 = most skilled); `:` = has the type; `STUDENTS` = inputs: the 9 students; `>->>` = bijection: every student gets exactly one number, and every number is used exactly once; `1..9` = the numbers 1 to 9
- `membersIn(hh) == houseOf~[{hh}]` (DEFINITIONS) — membersIn(hh) is a shortcut for: all the students whose house is hh.
  - `membersIn(hh)` = the nickname being made. hh is the house you give it, e.g. membersIn(oak); `==` = means: wherever you write the nickname on the left, B uses the formula on the right; `houseOf~` = houseOf flipped round. houseOf goes student → house; the flipped table goes house → student; `[{hh}]` = look up house hh in the flipped table and collect every student listed under it
- `points := STUDENTS * {0}` (INITIALISATION) — Every student's points become 0: STUDENTS * {0} is {Amal↦0, Bina↦0, …, Ivo↦0}.
  - `points` = each student's points; `:=` = becomes. This CHANGES the variable (one = would only ask a question); `STUDENTS` = all 9 students; `*` = pair everything on the left with everything on the right. Not multiplication here; `{0}` = a set with just 0 in it
- `ELSIF group /\ dom(houseOf) /= {} THEN` (enrol) — If anyone in the new group already has a house, the note is alreadyIn.
  - `ELSIF` = otherwise, if this is true …; `group /\ dom(houseOf)` = the students who are in BOTH the new group and the list of students who already have a house (/\ = in both; dom(houseOf) = everyone with a house); `/= {}` = is not empty: at least one such student exists; `THEN` = … then the note is alreadyIn
- `ELSIF card(dom(houseOf)) = 6 THEN` (enrol) — If 6 students already have a house, this group fills the third house, so enrolment is finished.
  - `ELSIF` = otherwise, if this is true …; `card(dom(houseOf))` = how many students already have a house (dom = everyone with a house, card = how many); `= 6` = is exactly 6: two houses are already full; `THEN` = … then this group fills the last house, and enrolment is finished
- `rounds := rounds <- (s1 |-> s2)` (addRound) — The new round s1 ↦ s2 is added to the end of the list, so the newest round is always last.
  - `rounds` = the list of quiz rounds; `:=` = becomes; `rounds` = the old list; `<-` = add to the END of the list; `(s1 |-> s2)` = the pair s1 ↦ s2: one round
- `rounds := front(rounds)` (cancelLast) — The newest round (the last one) is removed.
  - `rounds` = the list of quiz rounds; `:=` = becomes; `front` = the list WITHOUT its last item; `(rounds)` = applied to the current list of rounds
- `!(ss).(ss : STUDENTS => roundsOf(ss) <= 4)` (INVARIANT) — Every student is in at most 4 rounds, in every state.
  - `!(ss).(ss : STUDENTS =>` = for every student ss (any of the 9), it must be true that …; `roundsOf(ss)` = … the number of rounds ss is in (a nickname from DEFINITIONS) …; `<= 4)` = … is at most 4
- `pts := membersIn(hh) <| points` (houseTable) — The output becomes the points of only the students in house hh, e.g. {Amal↦4, Dara↦2, Gus↦0} for oak.
  - `pts` = the operation's output; `:=` = becomes (the output is set); `membersIn(hh)` = the students in house hh (a nickname from DEFINITIONS); `<|` = keep only the pairs whose LEFT side (the student) is in this set; `points` = every student's points, e.g. {Amal↦4, Bina↦4, …}

**Worked run (state after each call):**

- **enrol(oak, {Amal, Dara, Gus})** — before: Nobody has a house yet. stage = enrolment.
- **enrol(ash, {Amal, Eli, Hana})** — before: oak = {Amal, Dara, Gus}. stage = enrolment. Amal is in the new group by mistake.
- **enrol(elm, {Chen, Fay, Ivo})** — before: oak = {Amal, Dara, Gus} and ash = {Bina, Eli, Hana}. stage = enrolment.
- **addRound(Amal, Chen)** — before: All three houses are full. stage = drawing. rounds = [Amal ↦ Eli].
- **cancelLast** — before: stage = drawing. rounds = [Amal ↦ Eli, Amal ↦ Chen].
- **addRound(Bina, Amal)** — before: stage = drawing. Amal's 4 rounds are drawn: rounds = [Amal ↦ Eli, Amal ↦ Chen, Amal ↦ Fay, Amal ↦ Hana].
- **startQuiz** — before: stage = drawing. All 18 rounds are drawn, 6 between each pair of houses.
- **playRound** — before: stage = quizzing. first(rounds) = Amal ↦ Eli. Amal (skill 1, oak) and Eli (skill 5, ash) both have 0 points.
- **playRound** — before: Amal has won her 4 rounds (oak 4). first(rounds) = Dara ↦ Bina. Dara (skill 4, oak) and Bina (skill 2, ash) both have 0 points.
- **newTerm** — before: stage = quizzing. All 18 rounds have been played, so rounds = []. Points: Amal 4, Dara 2, Gus 0 (oak 6); Bina 4, Eli 3, Hana 1 (ash 8); Chen 2, Fay 2, Ivo 0 (elm 4).
- **houseTable(oak)** — before: All 18 rounds have been played: Amal 4, Dara 2, Gus 0 (oak); Bina 4, Eli 3, Hana 1 (ash); Chen 2, Fay 2, Ivo 0 (elm).

---

## Part 6 — Coursework: Chess tournament B specification

Due Tue Nov 17 2026 at 13:00.

- **Weighting:** 50% of the module
- **Qualifying mark:** 30%
- **Deliver:** one .mch file on Blackboard
- **Must:** type-check in Atelier B and animate in ProB
- **Viva:** marks depend mainly on explaining your own work

**Marks:**

- Sets and constants: 15
- Variables, invariant, initialisation: 15
- setPlayers: 10
- setupMatch: 10
- undo: 10
- proceed: 10
- nextGame: 10
- restart: 10
- playerScores: 10

### What to master

- Enumerated sets and constants with PROPERTIES — needed for: Sets & constants **(must)**
- Typing variables in the INVARIANT, separators `& , ; ||`, INITIALISATION — needed for: Variables & invariant **(must)**
- Operations with outputs: `report <-- op(x) = PRE … THEN IF … ELSIF … ELSE … END END` — needed for: All 7 operations **(must)**
- Total and partial functions, bijections (`-->`, `+->`, `>->>`) — needed for: Ability ranking, team membership, scores **(must)**
- dom, ran, inverse `~`, relational image `R[S]`, restriction `<|` — needed for: Team members, checks, playerScores **(must)**
- Override `<+` to update one value (the birthday pattern) — needed for: nextGame scores, setPlayers **(must)**
- Sequences: `[]`, `<-`, `first`, `tail`, `front`, `ran(s)` — needed for: Match order: setupMatch, undo, nextGame **(must)**
- Cartesian product `*` and set comprehension `{x | …}` with `card` — needed for: Counting matches, zero scores **(must)**
- Quantifiers `!(x).(x:S => P)` and DEFINITIONS — needed for: proceed's conditions, helper counts **(must)**
- Test tables and animating in ProB (Eval window) — needed for: Proving every operation works **(must)**
- Equivalence relations and partial orders — needed for: Only to talk about 'stronger than' in the viva
- Truth tables, SAT/DPLL, why formal methods — needed for: Not needed for the coursework (in-class test material)

### Understand the tournament before writing any B

**Brief says:** 12 players ranked Alice (strongest) to Louis (weakest). Three teams of 4: red, blue, green. Three phases: team selection → match setup → game play, then back to team selection. _(source: CW-04)_

**In plain words:** Do the arithmetic first; it tells you what a finished schedule looks like. Each pair of teams plays **12** matches, and there are 3 pairs of teams, so **36 matches** in total. Each player plays **6**: 12 players × 6 ÷ 2 players per match = 36 ✓. Between two teams of 4 there are 4 × 4 = 16 possible pairings; you pick 12 of them.

**Design choices:**

- Draw the phase cycle (below) and note which operation moves between phases: `setPlayers` (when the second team completes) → match setup, `proceed` → game play, `restart` → team selection.

### SETS and CONSTANTS (15 marks)

**Brief says:** Represent the players, their relative ability, the team names, the phases, and the messages operations report. _(source: CW-04)_

**In plain words:** Everything with a fixed list of names becomes an **enumerated set**. "Ability" is fixed too, so it is a **constant** described in PROPERTIES.

**Design choices:**

- **Ability, option A (recommended):** a constant ranking function from players to 1..12, where 1 = strongest. It is a **bijection**: every player has exactly one rank and every rank belongs to exactly one player. "p beats q" then means "rank of p < rank of q".
- **Ability, option B:** a constant relation `stronger : PLAYERS <-> PLAYERS` listing every (stronger, weaker) pair. That's 66 pairs to write, so build it from the ranking with a set comprehension if you choose this.
- **REPORT set:** one message per failure reason, plus `success` and `teamsCompleted` (both named in the brief). Separate messages make your test table and your viva much clearer.

**Hints:**

1. Revise enumerated sets (L2 slide 5), constants with PROPERTIES (L2 slide 9) and bijections `>->>` (L4 slide 6).
2. You need four enumerated sets: players, teams, phases, reports. Then one constant for ability, typed in PROPERTIES and given its exact value as a set of maplets.
3. Shapes to use: `SETS PLAYERS = {Alice, Bob, …, Louis}; TEAMS = {red, blue, green}; …` and `PROPERTIES rank : PLAYERS >->> 1..12 & rank = {Alice |-> 1, Bob |-> 2, …}`. Every element name must be unique across **all** your sets.

**Tests:**

- Atelier B type-checks with no errors.
- In ProB's Eval window, `rank(Alice) < rank(Louis)` is TRUE.

### VARIABLES, INVARIANT, INITIALISATION (15 marks)

**Brief says:** Current phase; members of each team (up to 4 each, initially none); scheduled matches (two players from different teams, up to 6 per player, up to 12 between each pair of teams, initially none, **order matters**); scores for each player and each team (initially 0). _(source: CW-04)_

**In plain words:** Pick a type for each piece of data. The invariant should hold in **every** state, including halfway through team selection, so it holds the **limits** ("at most 4", "at most 6"), not the finishing targets ("exactly 6").

**Design choices:**

- **Team membership, option A (recommended):** a partial function `teamOf : PLAYERS +-> TEAMS`. Because it is a function, no player can be in two teams; you get that rule for free. A team's members are `teamOf~[{t}]`.
- **Team membership, option B:** `members : TEAMS --> POW(PLAYERS)`. More direct, but then you must add an invariant saying different teams share no players.
- **Matches:** the brief says the order matters (undo removes the newest, nextGame plays the oldest), so use a **sequence of pairs**: `matches : seq(PLAYERS * PLAYERS)`. A set of pairs would lose the order.
- **Scores:** total functions `playerScore : PLAYERS --> NAT` and `teamScore : TEAMS --> NAT`. Keeping teamScore as its own variable avoids needing a sum operator, which the lectures don't cover.
- **Name clash warning:** the brief's operations use a parameter called `team`, so don't call a variable `team` as well. `teamOf` avoids that.

**Hints:**

1. Revise L2 slides 12–15 (variables and valid states), partial vs total functions (L4 slide 4), sequences (L7 slide 3) and set comprehension with card (L1 slide 26).
2. Invariant ideas: each team has at most 4 members; every scheduled match is between players of different teams; no player has more than 6 matches; no pair of teams has more than 12. Count with `card` of a set comprehension, and give the counts names in DEFINITIONS so operations can reuse them.
3. Useful pieces: `card(teamOf~[{t}]) <= 4`; "match number i involves p" is `matches(i) : ({p} * PLAYERS) \/ (PLAYERS * {p})` (this avoids `prj1`, which needs type arguments in Atelier B); a constant all-zero function is `PLAYERS * {0}`; the empty sequence is `[]` and the empty function is `{}`.

**Tests:**

- Initialise in ProB: the invariant holds (no red "invariant violated").
- Eval `card(teamOf~[{red}])` gives 0 after initialisation.

### report <-- setPlayers(team, members) (10 marks)

**Brief says:** Succeeds if: phase is team selection; the team has no players yet; exactly four players are given; none of them is already in a team. If this is the **second** team completed, the remaining 4 players go to the empty team automatically and the phase becomes match setup. Report `teamsCompleted`, `success` or an error. _(source: CW-04, CW-05)_

**In plain words:** The parameter `members` is a **set** of players. Check each condition in order and report the first one that fails. On success, add the four players to the team. If one team was already full before this call, also fill the third team with everyone left over.

**Design choices:**

- Use PRE only to give the parameters their types (`team : TEAMS & members <: PLAYERS`). Check the business rules with IF/ELSIF so ProB still lets you call the operation and you can see the error report.
- "Second team completed" can be tested with the **old** state: exactly one team already has members.
- Filling the last team doesn't need you to name it: the set of still-empty teams has one element, and a product with that set gives the right maplets.

**Hints:**

1. Revise IF/ELSIF (L2 slide 23), override and union on functions (L3 slide 16), inverse image (L3 slide 11) and `||` reading old values (L2 slide 22).
2. Conditions in words: phase is teamSelection · the team is not in the range of teamOf · card of members is 4 · members and dom(teamOf) share nothing. Success: teamOf gains members × {team}. If ran(teamOf) had exactly one team before, it also gains (the leftover players) × (the leftover team set), the phase changes, and you report teamsCompleted.
3. Pieces: `card(members) = 4`, `members /\ dom(teamOf) = {}`, `team /: ran(teamOf)`, `card(ran(teamOf)) = 1`, leftover players `PLAYERS - (dom(teamOf) \/ members)`, leftover team `TEAMS - (ran(teamOf) \/ {team})`, adding pairs with `\/` and `*`.

**Tests:**

- setPlayers(red, {Alice, Dennis, Gabrielle, John}) → success
- setPlayers(red, {Bob, Eloise, Hugo, Kate}) → error: team not empty
- setPlayers(blue, {Bob, Eloise}) → error: not four players
- setPlayers(blue, {Alice, Bob, Eloise, Hugo}) → error: Alice already in a team
- setPlayers(blue, {Bob, Eloise, Hugo, Kate}) → teamsCompleted, green = the other 4, phase = matchSetup
- Any setPlayers now → error: wrong phase

### report <-- setupMatch(players) (10 marks)

**Brief says:** Add a match between the given pair if: they haven't been scheduled against each other yet; they're in different teams; neither already has 6 matches; fewer than 12 matches are scheduled between their two teams. _(source: CW-05)_

**In plain words:** Treat `players` as a **pair** `p1 |-> p2`. Check the four rules, then add the pair to the **end** of the matches sequence, so the order is kept for undo and nextGame.

**Design choices:**

- "Not yet scheduled against each other" must check **both orders**: `p1 |-> p2` and `p2 |-> p1`.
- Also require the match-setup phase, even though the brief doesn't say so (see "Unclear parts" below), and say so in a comment.
- Reuse the counting definitions from your invariant: games of a player, and games between two teams.

**Hints:**

1. Revise sequences and `<-` (L7 slide 12), ran of a sequence (a sequence is a function: L7 slide 4) and DEFINITIONS (L4 slide 24).
2. The scheduled pairs are `ran(matches)`. "Different teams" compares teamOf of each player. The counts come from your definitions. Success appends the pair.
3. Pieces: `players : PLAYERS * PLAYERS` in PRE; `prj1`/`prj2` need types in Atelier B: `prj1(PLAYERS, PLAYERS)(players)`; `(p2 |-> p1) /: ran(matches)`; `matches := matches <- players`.

**Tests:**

- A valid pair → success
- The same pair again, or reversed → error: already scheduled
- Two players from the same team → error: same team
- A 7th match for one player → error: player full
- A 13th match between two teams → error: teams full (tip: use the schedule below)

### report <-- undo (10 marks)

**Brief says:** Undo the most recently scheduled match, if any. Succeeds if at least one match is scheduled. _(source: CW-05)_

**In plain words:** The newest match is the **last** element of the sequence. Removing it is one sequence operator.

**Design choices:**

- Decide whether undo needs a phase check. The brief only says it succeeds if at least one match is scheduled, so the closest reading has no phase check: in team selection the schedule is always empty (failure), and in game play undo removes the newest game still to be played.

**Hints:**

1. Revise `front` and `last` (L7 slide 9).
2. If the sequence isn't empty, replace it with itself minus its last element; otherwise report failure.
3. Pieces: `matches /= []`, `front(matches)`.

**Tests:**

- undo with no matches → failure
- schedule A, then B, then undo → only A remains

### proceed (10 marks)

**Brief says:** Enter game play if every player has 6 scheduled matches and there are 12 between each pair of teams. Report success or failure. _(source: CW-05)_

**In plain words:** These are "for every…" conditions, so they're **universal quantifiers**. This is the only place the "exactly 6" and "exactly 12" targets belong.

**Design choices:**

- The brief's heading shows no output, but its text says the operation "reports success or failure". Giving it `report <--` is the safest reading (see "Unclear parts").

**Hints:**

1. Revise quantifiers (L5 slides 11–12): `!(x).(x:S => P)`.
2. Condition: phase is matchSetup, and for all players p, games(p) = 6, and for all teams t1 ≠ t2, gamesBetween(t1, t2) = 12. Then set the phase to gamePlay.
3. Pieces: `!(pp).(pp : PLAYERS => …)`, `!(t1, t2).(t1 : TEAMS & t2 : TEAMS & t1 /= t2 => …)`.

**Tests:**

- proceed before the schedule is full → failure
- after the full 36-match schedule → success, phase = gamePlay

### nextGame (10 marks)

**Brief says:** Play the **first** still-scheduled game: the more skilled player wins, update the winner's score, remove the game. Succeeds only in game play with at least one game left. _(source: CW-05)_

**In plain words:** The oldest match is `first(matches)`. Compare the two players' ranks to find the winner, add 1 to the winner's score **and** to the winner's team score, then drop the first element.

**Design choices:**

- The brief doesn't say how many points a win is worth. Use 1 and state it in a comment.
- Two IF branches (first player wins / second player wins) avoid needing local variables.

**Hints:**

1. Revise `first` and `tail` (L7 slides 7–9) and the birthday override (L4 slides 14–15).
2. In each branch: playerScore of the winner goes up by 1, teamScore of the winner's team goes up by 1, and matches becomes its tail. Do all three with `||`.
3. Pieces: `first(matches)`, `rank(prj1(PLAYERS, PLAYERS)(first(matches)))`, `playerScore <+ {w |-> playerScore(w) + 1}`, `tail(matches)`.

**Tests:**

- nextGame in match setup → failure
- After proceed: the first match (e.g. Alice vs Bob) → Alice +1, Alice's team +1, 35 left
- After 36 games, nextGame → failure

### restart (10 marks)

**Brief says:** Back to team selection, resetting all teams and scores. Only allowed in game play once no matches are left. _(source: CW-06)_

**In plain words:** Put every variable back to its starting value. The matches sequence is already empty because of the condition.

**Design choices:**

- Reuse exactly the expressions from your INITIALISATION; that makes it easy to argue in the viva that restart is correct.

**Hints:**

1. Revise INITIALISATION (L2 slide 12) and `||` (L2 slide 22).
2. Condition: phase is gamePlay and matches is empty. Then phase, teamOf and both score functions go back to their initial values.
3. Pieces: `matches = []`, `teamOf := {}`, `PLAYERS * {0}`, `TEAMS * {0}`.

**Tests:**

- restart with games left → failure
- restart after all 36 games → phase = teamSelection, all scores 0, no teams

### playerScores(team) (10 marks)

**Brief says:** Report the current scores of all players in the given team. _(source: CW-06)_

**In plain words:** Return the part of the playerScore function that belongs to the team's members, which is a small function from player to score.

**Design choices:**

- The heading has no output variable, so add one (e.g. `scores <--`). This is an enquiry: it must not change the state.

**Hints:**

1. Revise relational image with inverse (L3 slides 11 and 22) and domain restriction (L3 slide 12).
2. First get the set of the team's members, then keep only those players' pairs from playerScore.
3. Pieces: `teamOf~[{team}]` is the member set; `S <| f` keeps the pairs of f whose left side is in S.

**Tests:**

- After 0 games → four players, all 0
- After some games → matches the scores you expect from the ranks

### Building a valid 36-match schedule

To test proceed you need all 36 matches. Here is a quick valid way to build them. For each pair of teams, list team A's players a1–a4 and team B's b1–b4, then schedule all 16 pairings **except** a1–b1, a2–b2, a3–b3 and a4–b4. That leaves 12 matches per pair of teams, and each player plays 3 opponents from each of the two other teams, which is 6 in total. Write the 36 calls in a comment so you can repeat the run quickly.

### Unclear points in the brief

- `proceed`, `nextGame` and `restart` are written without `report <--`, but the text says they "report success or failure". **Safest:** give them a report output. _(source: CW-05, CW-06)_
- `playerScores(team)` "reports" scores but has no output variable in its heading. It needs one. _(source: CW-06)_
- `setupMatch` doesn't say which phase it's allowed in. Match setup is the sensible reading (teams must exist for the different-teams check). `undo` only asks for at least one scheduled match, so leave out a phase check. _(source: CW-05)_
- `setupMatch(players)` says "the given pair of players". This could be a pair `p1 |-> p2` or a set of two players. Pick one and be consistent. _(source: CW-05)_
- The points for a win aren't stated, and neither is whether the team score is the sum of its players' wins. Assume 1 point per win and that the team gets the same point. _(source: CW-05)_
- The data section says "up to 12" matches per pair of teams, while proceed needs exactly 12. These agree: the limit goes in the invariant and the exact number goes in proceed. _(source: CW-04, CW-05)_

### Pitfalls

- Naming a variable the same as a parameter (e.g. both `team`). Atelier B will reject it or behave confusingly.
- Expecting one side of `||` to see the other side's new value. Both sides read the **old** state.
- Putting "exactly 6 matches each" in the invariant: then the initial state (0 matches) is invalid and initialisation fails.
- Calling `teamOf(p)` for a player not in a team. Check membership (or the phase) before applying a partial function.
- Using `prj1(p)` without types: ProB accepts it but Atelier B needs `prj1(PLAYERS, PLAYERS)(p)`.
- Forgetting the reversed pair when checking "already scheduled".
- Reusing an element name in two sets (e.g. `success` in REPORT and somewhere else). Enumerated names must be unique.
- Only testing the happy path. The marks are per operation, so show that **every** error case reports correctly, in a test-table comment at the end of the file.
- Submitting more than one file. The brief asks for a single .mch.

### Viva questions

- **Q:** Why did you choose a function (or a relation) for team membership?
  - **A:** With `teamOf : PLAYERS +-> TEAMS`, each player maps to **at most one** team, so "no player in two teams" holds by the type itself. It's partial because during team selection some players have no team yet. _(source: L4-04)_
- **Q:** Why is matches a sequence and not a set?
  - **A:** undo removes the **most recent** match and nextGame plays the **first** one, so order matters. A set has no order. The sequence's positions 1..n record the scheduling order. _(source: L7-02, CW-04)_
- **Q:** Which part of your invariant stops a team having 5 players?
  - **A:** Point to your line, e.g. `card(teamOf~[{t}]) <= 4` for every team t, and explain `teamOf~[{t}]` as "all players whose team is t". _(source: L3-11)_
- **Q:** Why isn't "every player has 6 matches" in your invariant?
  - **A:** The invariant must hold in every state, including the start, where there are 0 matches. "Exactly 6" is only required to **enter** game play, so it's a condition of proceed. _(source: L2-15)_
- **Q:** What's the difference between your PRE and your IF conditions?
  - **A:** PRE only types the inputs. If it's false, the operation can't be called at all. IF conditions check the tournament rules and let the operation run and **report** which rule failed. _(source: L2-20, L2-23)_
- **Q:** Walk me through setPlayers when the second team is completed.
  - **A:** Before the call, exactly one team has members. The four new players join the requested team, every player still without a team joins the one empty team, the phase becomes match setup, and the report is teamsCompleted. All of this happens in parallel using the old values. _(source: CW-05)_
- **Q:** How does nextGame know who wins?
  - **A:** It compares ranks: the constant ranking gives 1 to the strongest player, and the lower rank wins. Explain why the ranking is a bijection: every player has exactly one rank and every rank is used once. _(source: L4-06, CW-05)_
- **Q:** What does `PLAYERS * {0}` mean?
  - **A:** The Cartesian product of the players with the one-element set {0}: every player paired with 0, which is a total function giving everyone a score of 0. _(source: L1-26)_
- **Q:** How did you test setupMatch?
  - **A:** Show your test table: one success case and one case per error report (already scheduled, including the reversed pair, same team, player full, teams full), with the state before and after. _(source: TT-01)_
- **Q:** Why do 36 matches give each player exactly 6?
  - **A:** 3 pairs of teams × 12 matches = 36 matches, each with 2 players, so 72 player-slots ÷ 12 players = 6 each. _(source: CW-04)_
- **Q:** Why does undo have no phase check?
  - **A:** The brief only says undo succeeds if at least one match is scheduled. In team selection the schedule is always empty, so undo reports failure there anyway. In game play it removes the newest game still to be played; the invariant still holds, because removing a match never breaks the 6-per-player or 12-per-pair limits. _(source: CW-05)_

---

## Part 7 — Animation guide (ProB ANIMATION_FUNCTION)

ProB can draw a machine's state as a grid. Put these definitions in the machine's `DEFINITIONS` clause. Example for the chess-tournament coursework machine:

**Text-only grid:**

```b
    /* ---------- ProB graphical animation (text only, no image files) ---------- */
    rk(nn) == ability~(nn);                  /* rank 1..12 -> player: rk(1) = Alice */
    ANIMATION_FUNCTION_DEFAULT == {r,c,i | r : 1..17 & c : 1..17 & i = " "};
    ANIMATION_FUNCTION  == {(1,1,"Player"), (1,2,"Team"), (1,3,"Games"), (1,4,"Score"),
                            (15,1,"Phase"), (16,1,"Teams"), (17,1,"Wins")};
    ANIMATION_FUNCTION1 == {r,c,i | r : 2..13 & c = 1 & i = rk(r-1)}
                        \/ {r,c,i | r = 1 & c : 6..17 & i = rk(c-5)};
    ANIMATION_FUNCTION2 == {r,c,i | r : 2..13 & c = 2 & rk(r-1) : dom(teamOf) & i = teamOf(rk(r-1))}
                        \/ {r,c,i | r = 16 & c : 2..4 & i = {2 |-> red, 3 |-> blue, 4 |-> green}(c)};
    ANIMATION_FUNCTION3 == {r,c,i | r : 2..13 & c = 3 & i = gamesOf(rk(r-1))}
                        \/ {r,c,i | r : 2..13 & c = 4 & i = playerScore(rk(r-1))}
                        \/ {r,c,i | r = 17 & c : 2..4 & i = teamScore({2 |-> red, 3 |-> blue, 4 |-> green}(c))};
    ANIMATION_FUNCTION4 == {r,c,i | r = 15 & c = 2 & i = phase};
    ANIMATION_FUNCTION5 == {r,c,i | r : 2..13 & c : 6..17 & i = "."}
        <+ {r,c,i | r : 2..13 & c : 6..17 & rk(r-1) : dom(teamOf) & rk(c-5) : dom(teamOf)
                    & teamOf(rk(r-1)) = teamOf(rk(c-5)) & i = "#"}
        <+ {r,c,i | r : 2..13 & c : 6..17 & ((rk(r-1) |-> rk(c-5)) : ran(matches)
                    or (rk(c-5) |-> rk(r-1)) : ran(matches)) & i = "X"}
```

- `rk(nn) == ability~(nn)` — A helper. ability is a bijection, so its inverse is a function: rk(1) = Alice … rk(12) = Louis. Row r of the table shows player rk(r-1).
- `ANIMATION_FUNCTION_DEFAULT` — The background: a blank string in every cell of a 17 × 17 grid. ProB uses it wherever no other function gives a value.
- `ANIMATION_FUNCTION` — Fixed labels, written as a set of literal triples (row, column, text).
- `ANIMATION_FUNCTION1` — PLAYERS values: player names down column 1 (rows 2–13) and across row 1 above the grid (columns 6–17).
- `ANIMATION_FUNCTION2` — TEAMS values: each player's team in column 2. The guard rk(r-1) : dom(teamOf) leaves the cell blank for players without a team, so teamOf is never applied outside its domain.
- `ANIMATION_FUNCTION3` — Integers: gamesOf in column 3, playerScore in column 4, teamScore in row 17.
- `ANIMATION_FUNCTION4` — A PHASES value: the current phase in row 15.
- `ANIMATION_FUNCTION5` — Strings for the 12 × 12 schedule grid, built in three layers with <+ : '.' everywhere, '#' for same-team pairs, 'X' for scheduled pairs. Later layers win.

**Image tiles version:**

```b
    rk(nn) == ability~(nn);
    ANIMATION_FUNCTION == {r,c,i | r : 1..12 & c : 1..12 & i = 0}
        <+ {r,c,i | r : 1..12 & c : 1..12 & rk(r) : dom(teamOf) & rk(c) : dom(teamOf)
                    & teamOf(rk(r)) = teamOf(rk(c)) & i = 1}
        <+ {r,c,i | r : 1..12 & c : 1..12 & (rk(r) |-> rk(c)) : ran(matches) & i = 2}
        <+ {r,c,i | r : 1..12 & c : 1..12 & (rk(c) |-> rk(r)) : ran(matches) & i = 3};
    ANIMATION_IMG0 == "images/free.png";       /* different teams, not scheduled */
    ANIMATION_IMG1 == "images/sameteam.png";   /* same team (and the diagonal)  */
    ANIMATION_IMG2 == "images/rowfirst.png";   /* scheduled as row |-> column   */
    ANIMATION_IMG3 == "images/colfirst.png"    /* scheduled as column |-> row   */
```

**Graph version:**

```b
    CUSTOM_GRAPH_NODES == {pp, col | pp : dom(teamOf) &
                           col = {red |-> "red", blue |-> "blue", green |-> "green"}(teamOf(pp))};
    CUSTOM_GRAPH_EDGES == ran(matches)
```

---

## Part 8 — Study guide: Relations, Functions and Logic (Lectures 3–5)

Covers Lectures 3, 4, 5 plus the AMN summary sheet. Lectures 1 and 2 were not readable here, so this guide leans on the ones that were.

#### 0. The big picture in 5 lines

1. A **relation** is just a set of pairs (maplets): `x |-> y`.
2. A **function** is a relation where each source element appears **at most once** on the left.
3. Special relations (equivalence, partial order) are relations with extra **properties**.
4. **Logic** is the language you use to write those properties (invariants, preconditions).
5. Everything is **sets**, so set operators work on relations too.

#### 1. Symbol cheat sheet (exam favourites first)

##### 1.1 Relation operators (Lecture 3, the big one)

Remember the trick: **the angle bracket points at the side that has the set A or B**, and the bar sits next to the relation R.

- **Data for the examples below:**&#32;

R = { 1 |-> a, 2 |-> a, 2 |-> b, 3 |-> c }&#32;

S = { a |-> x, b |-> y, c |-> z }

- `A <| R`: **domain restriction**. KEEP maplets whose FIRST part is in A.&#32;
- Example: `{1,2} <| R` = { 1 |-> a, 2 |-> a, 2 |-> b }.

* `R |> B`: **range restriction**. KEEP maplets whose SECOND part is in B.&#32;
* Example: `R |> {a}` = { 1 |-> a, 2 |-> a }.

- `A <<| R`: **domain anti-restriction** (subtraction). REMOVE maplets whose first part is in A.&#32;
- Example: `{1,2} <<| R` = { 3 |-> c }.

* `R |>> B`: **range anti-restriction**. REMOVE maplets whose second part is in B.&#32;
* Example: `R |>> {a}` = { 2 |-> b, 3 |-> c }.

- `R[A]`: **relational image**. Returns just the SECOND parts (a set of values, not maplets) for firsts in A.&#32;
- Example: `R[{2}]` = {a, b} and `R[{1,3}]` = {a, c}.

* `R1 <+ R2`: **override**. R2 wins; anything in dom(R2) is replaced, the rest of R1 stays. Order matters: `f <+ g` is not `g <+ f`.&#32;
* Example: `R <+ {2 |-> c}` = { 1 |-> a, 2 |-> c, 3 |-> c } (both old pairs for 2 are replaced).

- `R ; Q`: **composition**, left to right. `x |-> z` is in it if there is some y with `x |-> y` in R and `y |-> z` in Q.&#32;
- Example: `R ; S` = { 1 |-> x, 2 |-> x, 2 |-> y, 3 |-> z }.

* `R~`: **inverse**. Swap every maplet.&#32;
* Example: `R~` = { a |-> 1, a |-> 2, b |-> 2, c |-> 3 }.

- `id(A)`: **identity**. All pairs `x |-> x` for x in A.&#32;
- Example: `id({1,2})` = { 1 |-> 1, 2 |-> 2 }.

* `dom(R)`, `ran(R)`: the first parts / second parts that **actually occur** (not the whole source/target set).&#32;
* Example: `dom(R)` = {1, 2, 3} and `ran(R)` = {a, b, c}.

- `prj1(p)`, `prj2(p)`: first / second part of one pair.&#32;
- Example: `prj1(2 |-> b)` = 2 and `prj2(2 |-> b)` = b.

* `X <-> Y`: the **type** (set) of all relations from X to Y.&#32;
* Example: `R : {1,2,3} <-> {a,b,c}` is true.

- `x |-> y`: a maplet (ordered pair). Atelier B does not accept `(x,y)` but ProB does.&#32;
- Example: `2 |-> b` is one pair of R.

Quick way to remember keep vs remove: **one angle bracket = keep, two = remove**. Quick way to remember domain vs range: **`<|` has the set on the LEFT (domain side); `|>` has it on the RIGHT (range side)**.

##### 1.2 Function arrows (Lecture 4)

Read the arrow as three independent switches:

- **`+` in the middle = partial** (some source elements may be missing). No `+` = **total** (every source element used). Example: { 1 |-> a, 2 |-> b } is partial on source {1,2,3} because 3 has no value; { 1 |-> a, 2 |-> b, 3 |-> b } is total.
- **`>` at the tail (left) = injective** (no value hit twice, "one-to-one"). Example: { 1 |-> a, 2 |-> b, 3 |-> c } is injective; { 1 |-> a, 2 |-> a } is not, because a is used twice.
- **`>` at the head (right), written `>>` = surjective** (every target element hit, "onto"). Example: with target {a,b}, { 1 |-> a, 2 |-> b, 3 |-> b } is surjective; { 1 |-> a, 2 |-> a } is not, because b is never hit.
- Both = **bijective**. Example: { 1 |-> a, 2 |-> b, 3 |-> c } onto {a,b,c}.

The full family, using the ASCII from the AMN summary sheet:

- `X +-> Y` partial function. Example: `{1,2,3} +-> {a,b,c}` contains { 1 |-> a, 2 |-> b }.
- `X --> Y` total function. Example: `{1,2,3} --> {a,b}` contains { 1 |-> a, 2 |-> a, 3 |-> b }.
- `X >+> Y` partial injection. Example: `{1,2,3} >+> {a,b,c}` contains { 1 |-> a, 2 |-> b }.
- `X >-> Y` total injection. Example: `{1,2,3} >-> {a,b,c,d}` contains { 1 |-> a, 2 |-> b, 3 |-> c }.
- `X +->> Y` partial surjection. Example: `{1,2,3} +->> {a,b}` contains { 1 |-> a, 2 |-> b }.
- `X -->> Y` total surjection. Example: `{1,2,3} -->> {a,b}` contains { 1 |-> a, 2 |-> a, 3 |-> b }.
- `X >->> Y` total bijection. Example: `{1,2,3} >->> {a,b,c}` contains { 1 |-> a, 2 |-> b, 3 |-> c }.

Watch out: Lecture 4 slides write partial injection as `>+->`. The summary sheet (and the tools) use `>+>`. Use the summary sheet version.

##### 1.3 Logic (Lecture 5)

- `&` and, `or` or, `not` negation, `=>` implies, `<=>` if and only if
- `!(x).(x:S => P)`: **for all** x in S, P holds
- `#(x).(x:S & P)`: **there exists** an x in S with P
- `!(x,y).(...)` and `#(x,y).(...)`: several variables at once
- `/=` not equal, `<=` and `>=` as usual
- `:` is in, `/:` is not in, `<:` subset, `<<:` strict subset, `/\` intersection, `\/` union

**The one rule to memorise:** `!` goes with `=>`, `#` goes with `&`. Why: "for all x in S, P" means "if x is in S then P". "There is an x in S with P" means "x is in S and P". Swapping them gives nonsense.

##### 1.4 Other symbols you will see

- `<=` etc: numbers; `mod` remainder; `..` range (`1..8`); `POW(A)` power set; `card(A)` size
- `==` inside DEFINITIONS means "is shorthand for"
- `:=` assignment, `||` parallel substitution

##### 1.5 Every symbol with a worked example

Use this data for the first block: R = { 1 |-> a, 2 |-> a, 2 |-> b, 3 |-> c }, S = { a |-> x, b |-> y, c |-> z }.

**Relation operators**

- `dom(R)` = {1, 2, 3} and `ran(R)` = {a, b, c}
- `prj1(2 |-> b)` = 2 and `prj2(2 |-> b)` = b
- `{1,2} <| R` = { 1 |-> a, 2 |-> a, 2 |-> b } (keep pairs whose first part is 1 or 2)
- `R |> {a}` = { 1 |-> a, 2 |-> a } (keep pairs ending in a)
- `{1,2} <<| R` = { 3 |-> c } (remove pairs starting with 1 or 2)
- `R |>> {a}` = { 2 |-> b, 3 |-> c } (remove pairs ending in a)
- `R[{2}]` = {a, b} and `R[{1,3}]` = {a, c} (image: values, not pairs)
- `R <+ {2 |-> c}` = { 1 |-> a, 2 |-> c, 3 |-> c } (both old pairs for 2 are replaced)
- `R ; S` = { 1 |-> x, 2 |-> x, 2 |-> y, 3 |-> z } (follow R, then S)
- `R~` = { a |-> 1, a |-> 2, b |-> 2, c |-> 3 } (swap every pair)
- `id({1,2})` = { 1 |-> 1, 2 |-> 2 }
- `X <-> Y` example: `R : {1,2,3} <-> {a,b,c}` is true

**Function arrows (each line gives a function that belongs to that type, and one that does not)**

- `{1,2,3} --> {a,b}`: { 1 |-> a, 2 |-> a, 3 |-> b } is total. Dropping 3 |-> b makes it partial only.
- `{1,2,3} +-> {a,b,c}`: { 1 |-> a, 2 |-> b } is partial (3 has no value).
- `{1,2,3} >-> {a,b,c,d}`: { 1 |-> a, 2 |-> b, 3 |-> c } is a total injection. { 1 |-> a, 2 |-> a, 3 |-> b } is not, because a is used twice.
- `{1,2,3} >+> {a,b,c}`: { 1 |-> a, 2 |-> b } is a partial injection.
- `{1,2,3} -->> {a,b}`: { 1 |-> a, 2 |-> a, 3 |-> b } is a total surjection (a and b both hit, so every target element is used).
- `{1,2,3} +->> {a,b}`: { 1 |-> a, 2 |-> b } is a partial surjection.
- `{1,2,3} >->> {a,b,c}`: { 1 |-> a, 2 |-> b, 3 |-> c } is a bijection.
- Override on functions: with f = { 1 |-> a, 3 |-> d } and g = { 1 |-> b, 2 |-> c }, `f <+ g` = { 1 |-> b, 2 |-> c, 3 |-> d } but `g <+ f` = { 1 |-> a, 2 |-> c, 3 |-> d }.

**Sets and numbers**

- `3 : {1,2,3}` is true; `4 /: {1,2,3}` is true
- `{1,2} <: {1,2,3}` is true; `{1,2,3} <<: {1,2,3}` is false (strict subset needs something missing)
- `{1,2,3} \/ {2,3,4}` = {1,2,3,4}; `{1,2,3} /\ {2,3,4}` = {2,3}; `{1,2,3} - {2}` = {1,3}
- `1..4` = {1,2,3,4}; `card({a,b})` = 2; `POW({1,2})` = { {}, {1}, {2}, {1,2} }
- `7 mod 3` = 1; `2 ** 3` = 8; `min({4,2,9})` = 2; `max({4,2,9})` = 9
- `NAT` is 0, 1, 2, ...; `NAT1` is 1, 2, 3, ...

**Logic symbols**

- `not (1 > 2)` is true
- `(1 < 2) & (3 < 4)` is true; `(1 > 2) or (3 < 4)` is true
- `(1 > 2) => (3 > 4)` is **true** (false implies anything)
- `(1 < 2) <=> (3 < 4)` is true (both true)
- `!(x).(x:{2,4,6} => x mod 2 = 0)` is true: every element is even
- `#(x).(x:{2,4,6} & x > 5)` is true: x = 6 works
- `!(x).(x:NAT => x > 3)` is false: x = 0 is a counterexample
- `#(x).(x:{2,4,6} & x > 9)` is false: no element works
- `!(x,y).(x:{1,2} & y:{1,2} => x + y < 5)` is true: the largest sum is 4

**Assignment and definitions**

- `age := age <+ { Cindy |-> 24 }` changes only Cindy's entry in age
- `even(nn) == (nn mod 2 = 0)`: then `even(6)` is true and `even(7)` is false
- `a := 1 || b := 2` does both assignments at the same time

**Special relation types**

- Equivalence: on {1,...,6} let x \~ y exactly when `x mod 3 = y mod 3`. The groups are {1,4}, {2,5}, {3,6}.
- Partial order: on {1,2,3,6} let x <= y mean "x divides y". 2 <= 6 holds, but 2 and 3 are incomparable, so it is only partial.
- Reflexive check: `id({1,2,3}) <: R` is true for R = { 1|->1, 2|->2, 3|->3, 1|->2 }.
- Transitive check: R = { 1|->2, 2|->3 } fails `(R ; R) <: R`, because R ; R = { 1|->3 } and that is not in R.
- Pullback: with f = { p1 |-> 20, p2 |-> 30 } and <= on numbers, `f ; <= ; f~` gives p1 <= p2 because 20 <= 30.

#### 2. Lecture 3: Relations

##### 2.1 Vocabulary

- **Source / target sets**: the declared types. `Favourites : People <-> Colours`, so source is People, target is Colours.
- **Domain / range**: only the values that **really occur** in the pairs. Always a subset of source / target.
- A relation can be one-to-one, one-to-many, many-to-one or many-to-many.

##### 2.2 One running example (use it to test every operator)

let `features` = { Lion |-> Teeth, Crocodile |-> Teeth, Crocodile |-> Scales, Bat |-> Teeth, Bat |-> Wings, Moth |-> Wings }

- `dom(features)` = {Lion, Crocodile, Bat, Moth}
- `features[{Crocodile}]` = {Teeth, Scales} (a SET of values)
- `{Crocodile} <| features` = { Crocodile |-> Teeth, Crocodile |-> Scales } (MAPLETS)
- `features |> {Wings}` = { Bat |-> Wings, Moth |-> Wings }
- `{Crocodile, Bat} <<| features` = { Lion |-> Teeth, Moth |-> Wings }
- `features |>> {Teeth}` = { Crocodile |-> Scales, Bat |-> Wings, Moth |-> Wings }
- `features~` = { Teeth |-> Lion, Teeth |-> Crocodile, Scales |-> Crocodile, Teeth |-> Bat, Wings |-> Bat, Wings |-> Moth }

**Image vs restriction** is a classic mix-up: restriction returns **pairs**, image returns **values**.

##### 2.3 Override

If favourites = { Alice |-> black, Alice |-> green, Bob |-> red, Carl |-> blue, Ellen |-> green }, then `favourites <+ { Bob |-> green, Dina |-> red }` gives Bob green (replaced), Dina red (added), everyone else unchanged.

Note that Alice keeps BOTH colours: override replaces by the **domain element** of the right side, so only Bob and Dina are touched.

To actually change a variable you need an assignment: `favourites := favourites <+ {...}`.

Birthday example from Lecture 4: `age := age <+ { fm |-> (age(fm) + 1) }`. This is the standard "update one entry" pattern. Expect it.

##### 2.4 Composition and inverse (relational algebra)

- `parent ; parent` = grandparent (follow the arrows twice).
- `parent ; parent~` = siblings. Read it as: a has parent c, and c is a parent of b (via `parent~`). Includes a with themselves, and half-siblings.
- It is like an **inner join** in SQL.
- Set operators work too: `(plaintiffs ; attorney) /\ (defendants ; attorney) = {}` says no attorney represents both sides in the same lawsuit.
- Notes example: `relationship ; favColor` composes Boys -> Girls with Girls -> Colours, giving Boys -> Colours.

Technique for composition questions: write down the arrows, follow them, list every start-to-end pair, then check you did not miss a branch (one start can give several ends).

##### 2.5 Identity

`id(A)` = { x |-> x | x in A }. It is called identity because `id(A)[B] = B` for B <: A. Used for the main diagonal in the grid example and in property definitions.

#### 3. Lecture 4: Functions, equivalences, orders

##### 3.1 Function = restricted relation

Each x in the source appears **at most once** on the left. The notes put it as: a relation that is not one-to-many or many-to-many.

- **Total**: dom(f) is the whole source set.
- **Partial**: dom(f) may be smaller. Note that `+->` **includes** the total functions.
- **Injective**: no value used twice (for each y at most one x).
- **Surjective**: ran(f) is the whole target (for each y at least one x).
- **Bijective**: exactly one x for every y.

##### 3.2 Examples to remember

- `f(x) = 2*x` on naturals: total, injective, **not** surjective (never gives 1).
- `f(x) = x/2` (rounded down): total, **not** injective (f(2) = f(3) = 1), surjective.
- `min(S)`: **not** total (empty set), **not** injective, surjective.
- `age : FAMILY --> NAT1`: total (everyone has an age).
- `owns : People +-> Vehicle`: partial (not everyone owns).
- `hasEmployeeID : Employee >-> ID`: total injection.
- `hasNIC : People >+> NIC`: partial injection.
- `worksIn : Employee -->> Department`: total surjection.
- `hasStudentID : Student >->> ID`: bijection.

##### 3.3 Functions and relational algebra

- Inverse `f~` is usually **not** a function; it is one if f is injective.
- Composition `f ; g` is always a function. If both are total / injective / surjective then so is `f ; g`, but **not "exactly if"**: `f ; g` can be total or injective even when g is not (see the a-b-c-d-e example).
- `id` is a total bijective function.
- Override on functions works the same way: for x in dom(g) use g, otherwise use f. So `f <+ g` differs from `g <+ f`.

##### 3.4 Equivalence relation (grouping things that are "alike")

R : X <-> X with three properties:

1. **Reflexive**: x \~ x
2. **Symmetric**: x \~ y implies y \~ x
3. **Transitive**: x \~ y and y \~ z implies x \~ z

How to build one: take a total function f : A --> B and define x \~ y exactly if f(x) = f(y). Example: same age bracket.

Mnemonic: **R**eflexive, **S**ymmetric, **T**ransitive = "RST".

##### 3.5 Partial order

Same shape but **anti-symmetric** replaces symmetric:

1. **Reflexive**: x <= x
2. **Anti-symmetric**: x <= y and y <= x implies x = y
3. **Transitive**: x <= y and y <= z implies x <= z

Examples: normal <= on numbers; "x divides y" (2 and 3 are **incomparable**, that is why it is *partial*); lexicographic order on tuples.

Trap: symmetric and anti-symmetric are not opposites. Equality is both.

##### 3.6 Pullback

Given structure R on B and a total function f : A --> B, `f ; R ; f~` is the same kind of structure "pulled back" onto A. Read it left to right: go from a to f(a), then follow R, then come back with `f~`.

##### 3.7 Properties in relational algebra (very likely exam material)

- Reflexive: `id(A) <: R`
- Transitive: `(R ; R) <: R`
- Anti-symmetric: `(R /\ R~) <: id(A)` (the slide writes `= id(A)`, which is right when R is also reflexive)
- Symmetric (not on the slides, standard): `R~ <: R`

##### 3.8 DEFINITIONS clause

Shorthand so you can write `partialOrder(myOrder, NAT)` in a precondition or invariant. Syntax: `name(args) == ( predicate );`. Pieces are joined with `&`.

#### 4. Lecture 5: Logic

##### 4.1 Propositional logic

- Variables are true / false. Operators: `not`, `&`, `or`, `=>`, `<=>`.
- Truth table to memorise:
  - `P1 & P2` is true only when both are true.
  - `P1 or P2` is false only when both are false.
  - `P1 => P2` is **false only when P1 is true and P2 is false** (so false => anything is true).
  - `P1 <=> P2` is true when both have the same value.
- **Precedence**: `&` binds tighter than `or`; when in doubt use brackets. `A & B or C` is ambiguous on its face.
- A **valuation** assigns true/false to each variable. A formula is **satisfied** by a valuation if it evaluates to true.
- **Satisfiable**: at least one valuation works. **Valid**: every valuation works. F is valid exactly when `not F` is unsatisfiable.

##### 4.2 SAT and DPLL

Trying all combinations costs 2^n for n variables, so real tools convert to **CNF** (an AND of ORs) and run DPLL:

1. **Unit clause**: a variable on its own is forced (B alone means B = true).
2. **Pure literal**: a variable that only appears un-negated (or only negated) can be set to make those clauses true.
3. Simplify, repeat.
4. Only if stuck, **guess** and **backtrack** if wrong.

Worked example: (A or not B or C) & (not A or D) & B & (C or not D)

- B alone, so B = true. Left: (A or C) & (not A or D) & (C or not D).
- C only appears un-negated, so C = true. Left: (not A or D).
- D only appears un-negated, so D = true. Nothing left, **satisfied**.

##### 4.3 Predicate logic and SMT

- Atoms are now real statements: `s = t`, `s < t`, `s : A`.
- You cannot just treat each atom as an independent Boolean, because they interact (x\<y and y\<x can never both hold).
- **SMT solvers** combine a SAT solver with theory solvers (arithmetic, sets). Loop: SAT finds an assignment, the theory solver checks if it is realisable, if not a conflict clause such as `(not P1 or not P3)` is added and it retries.

##### 4.4 Quantifiers

- `#(yy).(yy:NAT & xx = yy*yy)`: xx is a square.
- `!(xx).(xx:NAT => xx >= 0)`: all naturals are at least 0.
- Always the pattern: `#(x).(x:S & P)` and `!(x).(x:S => P)`.

**Order of quantifiers matters.** With AA = {4,6,10}, BB = {2,3,5}:

- `!(xx).(xx:AA => #(yy).(yy:BB & xx mod yy = 0))` is **true** (each xx gets its own yy: 4 and 6 and 10 are all divisible by 2).
- `#(yy).(yy:BB & !(xx).(xx:AA => xx mod yy = 0))` asks for one yy dividing all of them. 2 divides 4, 6, 10, so this is also true here. Careful: the slide calls this second version false, but 2 divides every element of AA, so it is true here too. Always test with the concrete numbers. The order still matters in general (for example, with AA = {4,6,9} the second version fails while the first holds). Slide note: "second is false" without checking (the slide also mixes up AA and BB in its English reading).

##### 4.5 Quantifier recipes to memorise

For `ff : AA +-> BB`:

- **Total**: `!(xx).(xx:AA => #(yy).(yy:BB & (xx,yy):ff))`
- **Surjective**: `!(yy).(yy:BB => #(xx).(xx:AA & (xx,yy):ff))`
- **Injective**: `!(xx,yy).(xx:AA & yy:AA => (xx /= yy => ff(xx) /= ff(yy)))`
- **Sum of two squares**: `#(xx,yy).(xx:NAT & yy:NAT & xx*xx + yy*yy = 221)`

Pattern: total = every source has a partner; surjective = every target has a partner (swap the roles).

#### 5. Textbook-style practice (with answers)

**Q1.** Using `features` above, evaluate `features[{Lion, Moth}]`. A: {Teeth, Wings}

**Q2.** Evaluate `{Lion, Bat} <<| features`. A: { Crocodile |-> Teeth, Crocodile |-> Scales, Moth |-> Wings }

**Q3.** `{1|->a, 2|->b, 3|->a} ; {a|->x, b|->y}` = ? A: { 1|->x, 2|->y, 3|->x }

**Q4.** `{1|->a, 2|->b} <+ {2|->c, 3|->d}` = ? A: { 1|->a, 2|->c, 3|->d }

**Q5.** Which is a function and what kind? For each: owner : CAR <-> PERSON, child : PERSON <-> PERSON, child\~, mother, birthday : PERSON <-> DATE, PassportNo : PERSON <-> NAT1 (Lecture 4 exercise). A (reasonable reading):

- `owner`: a function if every car has one owner (total); not injective (one person owns many cars).
- `child`: **not** a function (a parent can have several children).
- `child~`: maps a person to their parents, so **not** a function (two parents).
- `mother`: a function (one mother each), total if everyone has one recorded; not injective (siblings share a mother).
- `birthday`: total function; not injective; not surjective.
- `PassportNo`: partial function (not everyone has a passport), injective if numbers are unique.

**Q6.** Write "R is reflexive and transitive on A" in relational algebra. A: `id(A) <: R & (R ; R) <: R`

**Q7.** Is `(x<y or x<z) & (y<x or y<z) & (z<x or z<y)` satisfiable over the integers? A: The Boolean skeleton looks satisfiable, which is exactly why a theory solver is needed. With real arithmetic, the largest of x, y, z cannot be less than either of the others, so over integers it is **unsatisfiable**.

**Q8.** Write: "every person has a mother" given `mother : PERSON <-> PERSON`. A: `!(p).(p:PERSON => #(m).(m:PERSON & p |-> m : mother))`

#### 6. Mistakes in the slides (do not memorise these wrong)

- Lecture 3: `dom(Favourites) = {Alice, Bob, Ellen}` should be {Alice, Bob, Diane} for that example.
- Lecture 3: "prj1(p) and prj1(p)" should end with `prj2(p)`.
- Lecture 3: the second grid diagonal is called MainDiag again; it is the **off-diagonal**.
- Lecture 4: partial injection written `>+->`; use `>+>`.
- Lecture 4: transitivity restated as "(x,y) and (y,x)"; it should be (x,y) and (y,z).
- Lecture 4: `partialOrder` definition mixes R and RR; anti-symmetry is the intersection with the inverse, `RR /\ RR~ <: id(AA)`.
- Lecture 5: `isOdd(nn) == (nn : NAT & nn mod 2 = 0)` actually defines **even**. Odd is `nn mod 2 = 1`.
- Lecture 5: quantification order slide says "yy:AA" in the second reading; it should be BB.
- Notes: some typos (Janeeta vs Jeneeta); the maplet writing `(Alex, Susan)` is OK in ProB but Atelier B needs `Alex |-> Susan`.

#### 7. Memory tricks

- **Angle points to the set, bar sits against R.** `A <| R`, `R |> B`.
- **Single = keep, double = remove.**
- **Image = values, restriction = pairs.**
- **Arrow switches**: `+` partial, tail `>` injective, head `>>` surjective.
- **`!` with `=>`, `#` with `&`.**
- **RST** for equivalence; swap S for anti-symmetric to get partial order.
- **Inverse = swap; composition = chain; override = right wins.**
- Restate any property as "for each ... there is at most / at least / exactly one ..." and you can decode any function type.

#### 8. Suggested revision plan

1. Day 1: symbol cheat sheet only, then redo the `features` examples from memory.
2. Day 2: function arrows. Draw each type as two boxes with lines.
3. Day 3: logic. Rewrite all property definitions (reflexive, total, injective...) as quantified formulas, then as relational algebra.
4. Day 4: do Section 5 cold, then check against the answers.
5. Day 5: past paper questions, focusing on `<+`, restrictions and the arrow types.

---

## Part 9 — Full text of the slides, notes, tutorials and coursework brief

Raw text extracted from each PDF, page by page (heading = deck-page), so any detail can be checked against the source. Diagrams are not included.

### L1 — Lecture 1 · Introduction & sets

#### L1-01
Formal Methods: Introduction
Level 06 Semester 1
Core Module for SE

Formal Methods: Introduction

#### L1-02
Module Outline:
Delivery
2 hours of Lecture Weekly

Formal Methods: Introduction
Module Introduction
2 hours of Tutorials Weekly
Independent Study: 152 hours per Semester
Instructions:
Attend all Lectures and Tutorials
Questions- Ask module-related questions during lectures and
tutorials
Try Formative Assessment Weekly

#### L1-03
Module Team:
Module Leader & Lecturer- Subhaka Bhavanishankar (subhaka.b@iit.ac.lk)

Formal Methods: Introduction
Module Introduction
Module Team – Tutorials
Pasindu Madhuranga
Uthpala Sooriyarachchi
Tharushi Amarabandu
Dilrushi Pavithra
Harini Rodrigo

#### L1-04

Formal Methods: Introduction
Module Introduction
Assessment:
Assessment 1 In-Class-Test (ICT) – 50%
Assessment 2 Coursework(CW) – 50%
Summative Assessment:
Formative Assessment:
Weekly ICT

#### L1-05

Formal Methods: Introduction
Module Introduction
Weekly Schedule

#### L1-06

Formal Methods: Introduction
Module Introduction
Required Software
AtlelierB – AppsAnywhere , Official Website
ProB – AppsAnywhere , Official Website
If you download from the official website
Active Tcl- Active Tcl Website
Graphviz for visualizing graphs in .dot format, available
from graphviz.org

#### L1-07
Lecture 1: Introduction; the B-Method
The aim of this lecture is to:
Explain the need for Formal Methods
Provide an overview of the
The issue with software bugs,
why formal methods are a
outline the main structure –
present simple examples.
,
good or necessary solution
B-Method:
Abstract Machines

Formal Methods: Introduction

#### L1-08
Impact of Poor Software
Software controls virtually all our systems and activities.
Software bugs can be a major issue.
The consequences could be
a simple nuisance, e.g. laptop crashes,
financial loss, e.g. unauthorised financial transfers,
loss of property, e.g. Ariane 5 rocket explosion 1996,
loss of life, e.g. Therac-25 radiotherapy machine,
self-driving vehicles

Formal Methods: Introduction

#### L1-09
Lessons from Complex Software Projects
Experience shows that much of the cost of a complex
software projects is spent on fixing errors.
Most of these errors are:
Introduced early, during requirements, specification and
design stages.
Only found during implementation, testing or
Errors are usually caused by:
lack of precision at the requirements stage,
incomplete or omitted specification stage,
making poor design decisions
maintenance

Formal Methods: Introduction

#### L1-10
Attempted Solution: Natural Language
The first software development techniques were pretty ad-hoc
and very informal
Natural language approach or
Some structured subset to try to improve precision
But natural language is ambiguous, imprecise, etc.
Consider the variety of programs you can produce from the
same coursework specifications

Formal Methods: Introduction

#### L1-11
Partial solution: UML
Showing correctness relies on extensive
A widely used Software Engineering methodology is
Based on
diagrams,
breaking down the problem into
capturing aspects like
testing.
UML
“non-formal structured”
sub-systems (objects),
the relationship between data
the flow of information through a system.

Formal Methods: Introduction

#### L1-12
Limitations of testing
Thorough testing is
It cannot ensure their
Example:
This is acceptable for some systems, but
for reducing bugs
.
all of them
good
absence
not
Post-mortem formal analysis for Windows XP
Microsoft found lots previously undetected errors including
10000s of null pointer exceptions
This despite years of updates with 100s of millions of users

Formal Methods: Introduction

#### L1-13
Safety and Security Critical Systems
The Safety and Security Critical Systems sectors of the
software industry has are several recognised certification
standards for software quality:
Evaluation Assurance Level (EAL1 – EAL7): for the
security of information systems, e.g. banking sector.
Safety Integrity Level (SIL1 - SIL4): for the safety of
railway systems, automotive, chemical systems, etc.
SIL4 “Mean Time to Failure” is about 100,000 years.
For the highest levels of certification, “formal methods” are
either essential or legally required.
Companies that produce this type of software (e.g. Siemens,
Quinetic) have to use formal methods to guarantee its quality.

Formal Methods: Introduction

#### L1-14
Formal Specifications
More detailed than e.g. UML
Precise, using logic and mathematics
Before we can check if software is correct, we first have to
define what that means
This description will be some kind of specification which is
More abstract than actual code
Data specified using mathematical structures like sets
Focusing on what an operation should do, not how
Describes properties which the data should always satisfy
Decribes what changes operations make to the data

Formal Methods: Introduction

#### L1-15
Formal Specifications: The B Method
B-specifications consist of Abstract Machines (AM). It
is a concept similar to classes in programming.
Encapsulates a portion of system data and operations.
An abstract machine is a model of:
data: what (part of) a system should be like, and
behaviour: what it should do (operations).
An abstract machine has a:
name to let the rest of the system refer to it,
local state, represented by its variables,
interface, i.e. operations to access and update the state.

Formal Methods: Introduction

#### L1-16
Formal Specifications: The B Method
The B method uses a language combining
mathematical concepts and notation:
structuring
programming language
set theory,
predicate logic,
relations, functions, sequences. . .
constructs:
Operations with arguments and return values
Conditionals
mechanisms:
Multiple machines
Relations similar to aggregation/inheritance

Formal Methods: Introduction

#### L1-17
B Machine Structure
Abstract machines have several main parts, though not all parts
are always present.
(Don’t worry about notation yet, we will explain it soon)
SETS:
Defines entirely new types of values, e.g.
Days =
(similar to enums)
CONSTANTS and PROPERTIES:
Define derived types based on existing ones, e.g.
Weekend <: Days & Weekend =
badDay : Days
where we used the built-in set NAT (of natural numbers)
{Mon, Tue, Wed , Thu, Fri , Sat , Sun}
{Sat , Sun}
∗ NAT & badDay = (Fri,13)

Formal Methods: Introduction

#### L1-18
B Machine Structure
Abstract machines have several main parts, though not all parts
are always present.
(Don’t worry about notation yet, we will explain it soon)
VARIABLES: Defines the machine’s variables
INVARIANT: Defines the variable properties, e.g.
spend : NAT &budget : NAT &spend <= budget
INITIALISATION: Given initial values, e.g.
spend := 0 || budget := 1000
OPERATIONS:
Contains the operations which can query or change the
variable values

Formal Methods: Introduction

#### L1-19
B Machine Example 1
END
SETS
Family = {Amber, Ben, Claudia, Derek, Emily}
VARIABLES
Invited
INVARIANT
Invited <: Family
INITIALISATION
Invited := { }
OPERATIONS
addInvite( new ) =
PRE new : FAMILY
THEN Invited := Invited \/ { ne w }
END

Formal Methods: Introduction
MACHINE FamilyMeeting

#### L1-20
B Machine Example 2
END
END
MACHINE Sieve
CONSTANTS
maxNumber
PROPERTIES
maxNumber : NAT
VARIABLES
sieve, primes
INVARIANT
<
INITIALISATION
2..
OPERATIONS
PRE
1000000
/=0 }
& maxNumber
sieve :NAT & primes<:NAT & sieve/\ primes
sieve:=
maxNumber || primes := {}
nextPrime=
sieve/= {} THEN
primes := primes \/ min(sieve) ||
sieve := {nn|nn : sieve & nn mod min(sieve)
=
= { }

Formal Methods: Introduction

#### L1-21
Tools and notation
We will use two tools to write specifications:
These will use an ASCII based notation for mathematical
symbols
Atelier B, an editor and type checker
ProB, a Simulator
For example, the union A∪B of two sets will be written A \/ B
Atelier B has a sub-window for browsing this notation There
is a pdf with the notation on blackboard (and you get to use
it in the ICT)

Formal Methods: Introduction

#### L1-22
Sets
Sets are essentially "bags" of values.
They are a fundamental structure in maths
No inherent order
Duplicates don’t count: any value is either in the set or not
For example  {1,2 } = {2,1} = {1,1,2,1,2}
All maths can be defined in terms of sets
Additional structures (orderings, functions, . . . ) are also
sets
But it can be more convenient to assume other pre-defined
types like numbers

Formal Methods: Introduction

#### L1-23
Sets in mathematics
Sets can contain essentially anything.
=
,
{2 }, {{ 2} }, {{ {2 }} }
Sets used in the B method cannot be "mixed" like
{green, 8, {} }
Colours
{red green,blue }
SmallPrimes =
Nested sets: Multiples =
{2, 3, 5, 7}
{{2,4,6,8}, {3,6,9}, {5}, {7}}
This restriction does not exist in more general theories
But it makes it easier to reason about the sets
Note that
etc are all
things
different

Formal Methods: Introduction

#### L1-24
Set operations
There are a number of common operations we can apply to sets
Operation
Union
Intersection
Setdifference
Number of elements
Mathnotation
ASCIInotation
A\/B
A/\B
A-B
card(A)
A
A
∪B
∩B
A \ B
|A |
Example: If A = {1,2,3,4,5} and B = {1,4,9} then
A \/ B = {1,2,3,4,5,9}
A /\ B = {1,4}
A - B = {2,3,5}
B-A={9}
card(A) = 5 and card(B) = 3

Formal Methods: Introduction

#### L1-25
Set operations
There are a number of common operations we can apply to sets
Operation
Member
Non-member
Subset
Strict subset
Not a subset
Not a strict subset
Mathnotation
x
x
A
A
ASCIInotation
x : A
x/:A
A<:B
A<<:B
A/<:B
A/<<:B
∈A
∈/ A
B
B
B
A ⊄
Example: If A = {1,2,3,4,5} and B = {1,4} then
3:A but 3/:B
A /<: B (and therefore also A /<<: B)
B <<: A (and therefore also B <: A) A
A <: A but A /<<: A

Formal Methods: Introduction
⊆
⊂
A ⊈
B

#### L1-26
Set definitions
P(A)
A
Cartesian product (set of pairs) A*B
New sets can be defined in a number of ways:
The empty set {} (sometimes written
Explicit enumerations like {1, 2, 5}
Integer ranges like 2..7 ( meaning {2, 3, 4, 5, 6, 7})
Power set (set of subsets) POW(A)
∅)
Set comprehension {x | x:A & condition}
These can be combined, e.g. {A | A : POW(NAT) & 2 : A}
Example: if A = {1,2,4} then
POW(A) = {{},{1},{2},{4},{1,2},{1,4},{2,4},{1,2,4}}
Mathematical notationis
or2
Example: if A = {red, green} and B = {1,2,3} then
A*B = {(red,1),(red,2),(red,3),(green,1),(green,2),(green,3)}
Example: {x | x : NAT & x < 4} = {1,2,3}

Formal Methods: Introduction

#### L1-27
Numbers
The integers and their subsets have the usual arithmetic
operations
Definition Integers
Naturalnumbersfrom0
Naturalnumbersfrom1
Addition
Subtraction
Multiplication
Division
Remainder Power
Mathnotation
Z
N
N1
x+y
x - y
x ∗y
ASCIInotation
INTEGER
NAT
NAT1
x+y
x - y
x * y
x/y
x mod y
x**y
x/y
xmody
xy

Formal Methods: Introduction

#### L1-28
Numbers
There integers and their subsets have the usual arithmetic
operations
Definition
Previousnumber
Nextnumber
Equality
Inequality
Less
Lessorequal
Greater
Greaterofequal
Mathnotation
pred(x)
succ(x)
x=y
x≠y
ASCIInotation
pred(x)
succ(x)
x=y
x/=y
x<y
x<=y
x>y
x>=y
x<y
x
x>y
x
≤y
≥y

Formal Methods: Introduction

#### L1-29
In Class Set Exercises
Given the following sets:
A =
C =
{1,2,3,4,5,6,7,8}
{2,4,6}
B={1,4,7,9,10}
D=1..12
(1) Evaluate the following set expressions:
(2) Using set comprehension define the set of even numbers
less than 20.
(3) Determine which of the following are true or false:
5 : D
4 :
B
A<:D
B<:A
C <<: B
{ 2, 4 } : POW(C)
card (B)
C /\ 1..5
POW (C)  =
B
A
/ C
B
=
=
=
\
−

Formal Methods: Introduction

### L2 — Lecture 2 · Sets, constants & variables

#### L2-01
Sets, Constants and Variables

Sets, Constants and Variables

#### L2-02
Lecture 2: Sets, Constants and Variables
The aim of this lecture is to:
Give more detail of the data in abstract machines:
New types defined in the SETS section,
Derived sets defined in the CONSTANTS and
PROPERTIES sections,
Variabled defined in the VARIABLES, INVARIANT,
INITIALISATION sections.
Connect them to the system’s states:
Variables defining the current state
Invariants defining the valid states
Initialisation defining the starting state

Sets, Constants and Variables

#### L2-03
Use of sets in abstract machines
The initial stage of the B-method is to formalise the system
requirements
This is done by creating an abstract machine describing
The state variables and their types
The invariants defining the valid states
The operations to transform and update the state.
This is a formalisation of the requirements
Ignores as much implementation detail as possible
Using sets since they work very well for this

Sets, Constants and Variables

#### L2-04
Use of sets in abstract machines
Our machines can contain 3 kinds of base sets:
Built-in sets: INTEGER, NAT, NAT1
We already know these well enough.
Enumerated sets
Finite collections of symbolic values
Deferred sets
only partially defined
details to be added later

Sets, Constants and Variables

#### L2-05
Enumerated Sets
ENUMERATED_SET = {element1, element2, . . . , elementn}
Entirely new "symbolic" elements represented by names
Can be implemented as enums/ints/strings/subclasses/. . .
Some examples:
Possible question answers.
ANSWER = { yes, no }
Possible cursor key presses and movements.
CURSOR_KEY = { Up_Key, Down_Key, Left_Key,
Right_Key }
Messages output by a self service till.
MESSAGE = { Success,
Are_You_Using_Your_Own_Bag,
Have_You_Swiped_Your_Nectar_Card,
Error_Unknown_Item_In_Bagging_Area }

Sets, Constants and Variables

#### L2-06
Deferred Sets
When a "deferred" set is declared the actual elements of
the set are not specified
So we can abstract away from details of:
What the actual elements of the set are
How they are represented.
These details have to eventually be added
Will often be partially defined first by
Defining some constants to be included in the set
Still leaving open what else it contains

Sets, Constants and Variables

#### L2-07
Deferred Sets Example
MACHINE Organisation
SETS
// We are leaving the set of members open for now...
Members
CONSTANTS
// But they include these:
TechLead, Treasurer, Publicist
PROPERTIES
TechLead : Members & Treasurer : Members &
Publicist : Members
END
Unlike members of a SET these constant values are not
necessarily different
E.g. the Treasurer and Publicist could be the same person
If this is not wanted we need to explicitly forbid it

Sets, Constants and Variables

#### L2-08
Deferred Sets Example
MACHINE Organisation
SETS
// We are leaving the set of members open for now...
Members
CONSTANTS
// But they include these:
TechLead, Treasurer, Publicist
PROPERTIES
TechLead : Members & Treasurer : Members &
Publicist : Members & TechLead /= Treasurer &
TechLead /= Publicist & Treasurer /= Publicist
END

Sets, Constants and Variables

#### L2-09
Derived Sets: Constants
The type sets in the SETS section provide the basis for
data definitions
We will generally need more complex structures
For this we define derived sets in the CONSTANTS and
PROPERTIES sections.
This uses the various set operations
Set union, intersection, difference
Cartesian product
Power set
Plus more that we will see later

Sets, Constants and Variables

#### L2-10
Derived Sets Example
MACHINE ChessGame
CONSTANTS
ChessBoard, WhiteKingStart, BlackPawnStart // (etc)
PROPERTIES
// Positions on the board: pairs (x,y), both in 1..8
Chessboard = 1..8 * 1..8 &
// The white king starts on E1, i.e. x=5, y=1
WhiteKingStart : ChessBoard &
WhiteKingStart = (5,1) &
// The black pawns start in row 7, i.e. x in 1..8 and y=7
BlackPawnStart <: ChessBoard &
BlackPawnStart = 1..8 * {7}
END

Sets, Constants and Variables

#### L2-11
Derived Sets Example
MACHINE FamilyGatherings
SETS
Family = {Alex, Beth, Carl, Denise, Emily}
CONSTANTS
Conflict, PossibleGatherings
PROPERTIES
// Two family members don’t get along
Conflict <: Family & Conflict = {Beth, Carl} &
// Can meet with any family members,
// just not those 2 together
PossibleMeetings <: POW(Family) &
PossibleMeetings = {S | S <: Family & Conflict /<: S}
END

Sets, Constants and Variables

#### L2-12
Adding Variables
Finally we need to define the machine’s variables
MACHINE ColourText
SETS
Colours = {Black, White, Red, Green, Blue}
CONSTANTS
BW, Primary
PROPERTIES
BW <: Colours & BW = {Black, White} &
Primary <: Colours & Primary = {Red, Green, Blue} &
VARIABLES
foreground, background
INVARIANT
foreground : Colours & background : Colours
INITIALISATION
foreground := black || background := white
END

Sets, Constants and Variables

#### L2-13
One Note on Notation
Note that we use different separators in the different parts of
the machine:
Complete declarations (SETS, OPERATIONS) are
separated by semicolons (;)
CONSTANTS and VARIABLES are simply lists of items
separated by commas (,)
PROPERTIES and INVARIANT consist of statements
separated by logical and (&)
INITIALISATION consists of assignments separated by
parallel composition (||)

Sets, Constants and Variables

#### L2-14
Categories of System States
Invariant
Machine’s
States Satisfy
"system is okay"
States do NOT Satisfy
Machine’s
Invariant
"system is NOT okay"
Successful operations
to valid state
move from valid state
Error operations move
from a valid state to
an invalid state
All Machine States
Initial States
Invalid States
Valid States
Figure: All Possible System States

Sets, Constants and Variables

#### L2-15
Categories of System States
Any system can be in a variety of states
Defined by the values of its variables
For example, an airplane’s state could include
Its current altitude
Its cabin pressure
The state of each door (open/closed)
Each state is either valid or invalid
Validity is defined by a condition (the invariant)
The airplane’s invariant might include:
If the current altitude is >0 then all doors should be closed
Our goal is to ensure that all operations preserve validity
An initial state is one in which the system can start
These should all be valid!
Our systems will have a single initial state

Sets, Constants and Variables

#### L2-16
Example: Stack States
Consider a stack with a maximum size, then the:
System invariant is that
“zero ≤the number of items ≤maximum size”.
Valid states are those that satisfy the invariant
Initial state would be the empty stack.
This also satisfies the invariant.
Invalid states are those that do not satisfy the invariant:
number of items < zero, or
number of items > maximum size.

Sets, Constants and Variables

#### L2-17
Executing System Operations
An execution of the system:
Starts from one of the initial states.
This needs to be a valid state.
When an operation is performed, the system moves to
another state.
This should preserve validity.
As long as those conditions are satisfied (initial states are
valid, and operations preserve validity) the state will always
be valid.

Sets, Constants and Variables

#### L2-18
Example: Executing Stack Operations
For the stack with a maximum size:
Execution starts from the empty stack
(which is a valid state).
A push operation can be performed whenever the stack is
not full
(if it was full pushing would lead to an invalid state)
A pop operation can be performed whenever the stack is
not empty
(if it was empty popping would lead to an invalid state)
Conditions like above for push and pop need to be part of the
operations’ precondition

Sets, Constants and Variables

#### L2-19
Specifying an Operation
The questions to consider when specifying an operation are:
Pre-Condition components:
What are its data input parameters?
What preconditions must they satisfy?
What preconditions must the state satisfy?
Post-Condition components:
What part of the state is altered, and how?
What part of the state remains the same?
What are the outputs (data and/or reports)?

Sets, Constants and Variables

#### L2-20
Operation Details
In general, specifications of operations require the following
information:
“Operation Interface” – is defined by its
Name.
Optional list of Input parameters in parentheses.
If the operation has none, just omit the list (including
parentheses).
Optional list of Output variables.
The results of the operation are assigned to these.
Precondition constraining the input parameters and
machine state.
Must be true for the operation to be executed.
Body of the operation – describes its effect.
assigns new values to some state variables
assigns results to the output variables.

Sets, Constants and Variables

#### L2-21
Abstract Machine Notation (AMN)
The Abstract Machine Notation (AMN) consists of several
elements
Predicate logic:
used to express properties of data (e.g. invariants,
preconditions)
Expressions:
formulas describing data (its type and value)
Substitutions:
describe the dynamic aspect, i.e.state changes.

Sets, Constants and Variables

#### L2-22
Abstract Machine Notation (AMN)
AMN includes the following programming language
constructs:
assignment including multiple assignment:
xx,yy,zz := yy,zz,0
(equivalent to xx:=yy || yy:=zz || zz:=0)
conditional constructs (IF-THEN-ELSE-END)
the “do nothing” command: SKIP,
block structure: BEGIN . . . END, like blocks {. . . } in Java
parallel execution: ||’

Sets, Constants and Variables

#### L2-23
Conditionals
General IF statements:
IF C1 THEN S1 ELSIF C2 THEN S2 ELSIF . . . ELSE S END
Checks the conditions in order
Picks the first which is true
Executes the corresponding branch
If none is true, executes the final (ELSE) branch (if any)

Sets, Constants and Variables

#### L2-24
Tangent: Beyond Valid States
We have defined correctness in terms of valid states
This is an example of a safety property:
The system is always in a "good state"
There are other kinds of property that can matter:
Liveness: The system will eventually reach a "goal" state
Responsiveness: Whenever some event happens, the
system (eventually) reacts
Properties like these can be defined using temporal
logics

Sets, Constants and Variables

### L3 — Lecture 3 · Relations

#### L3-01
Relations

Relations

#### L3-02
Lecture 3: Relations
Data types in most programs are not independent but
connected by relations.
Example: favouriteColours
relates the set of people to the set of colours Example:
parent
relates people to other people
(i.e. this is a relation within a set, not between sets)
Ubiquitous in computing, e.g.
In                        (relating products to orders to customers...)
In OOP (e.g. the parent relation implemented as father and
attributes in the person class)
databases
mother

Relations

#### L3-03
Relations in maths
In maths, a
– These are all equivalent
In B notation:
between sets X and Y is
:
y : Y
(binary) relation
favouriteColours : People <-> Colours
Here People <-> Colours is the type of relations
(between the People and Colours sets)
Pairs usually written in maplet notation
e.g. (Alice |-> green) or (3 |-> 4)
ProB also accepts the (Alice, green) notation (but
Atelier B does not)
A set of pairs (x,y) with x
X and
A subset of X*Y (which is the set of all such pairs)
An element of POW(X*Y) (which contains all such subsets)

Relations

#### L3-04
Beyond Binary Relations
The relations we use will be binary
i.e. they involve two (possibly equal) sets
In maths, higher arities are possible
e.g. ternary relations: subsets of X*Y*Z
Often they are essentially combinations of binary relations
But there are occasional exceptions, especially in maths
Example: in geometry, the relation
B(x,y,z) meaning that point y is between points x and z

Relations

#### L3-05
Colours Example
SETS
Colours = {Black, White, Red, Green, Blue};
People = {Alice, Bob, Carl, Diane}
CONSTANTS
Favourites
PROPERTIES
Favourites : People <-> Colours & Favourites
={Alice |-> Black, Alice |-> Green,
Bob |-> Green, Diane |-> Blue}
There are four sets associated with this relation:
The source and target sets (People and Colours)
i.e. the underlying types of the values in the pairs
The domain and range
dom(Favourites) = {Alice, Bob, Ellen}
ran(Favourites) = {Black, Green, Blue}
i.e. the source and target values which actually occur

Relations

#### L3-06
Languages Example
COUNTRY = { France, Canada, England, Wales, . . . }
LANGUAGE = { French, English, Welsh, . . . }
Wecandefine
by
speaks =
{
|->
,
|->
,
|->
,
|->
,
|->
,
|->
,... }
And its inverse
by
spoken_in
speaks : COUNTRY <-> LANGUAGE
France
Canada
French
Canada
England
French
English
English
Wales
Welsh
Wales
English
spoken_in : LANGUAGE <-> COUNTRY
{French|->France,
French|->Canada
English|->Canada,
Welsh|->Wales,
English|->England
English|->Wales
=
}
,
,
, . ..

Relations

#### L3-07
Languages Example
We can represent the
follows:
relation diagrammatically as
speaks
COUNTRY
(Source)
( speaks )
Wales
Scotland
N. Ireland
England
Canada
France
Italy
USA
 Spain
Germany
Atlantis
. . .
Welsh
Italian
French
English
Spanish
 German
Klingon
. . .
LANGUAGE
( speaks )
dom
(Target)
ran

Relations

#### L3-08
Projections of a Relation
Examples:
Given an ordered pair p : X*Y we can access its parts
using the projection functions
prj1(X , Y )(p) returns the first part (from X)
prj2(X , Y )(p) returns the second part (from Y)
In ProB you can omit the types (i.e. just prj1(p) and
prj1(France |-> French) = France
prj2(Wales |-> English) = English
prj1(p))

Relations

#### L3-09
Selecting Subsets
Or using
More Generally,
One use of projections is to pick specific subsets:
Given Grid = (1..8)*(1..8), then
We can get rows and columns like this:
Row1 = {p | p:Grid & prj1(p) = 1}
Column3 = {p | p:Grid & prj2(p) = 3}
restriction operators
Row1 = {1} <| Grid
Column3 = Grid |> {3}
The domain restriction A <| R contains those pairs from R
whose first part is in A
The range restriction R |>B contains those pairs from R
whose second part is in B
So A <| R = {p | p:R & prj1(p):A} and
R |> B = {p | p:R & prj2(p):B}

Relations

#### L3-10
Selecting Subsets
We can get the
One use of projections is to pick specific subsets:
Given Grid = (1..8)*(1..8), then
We can get the main diagonal like this:
Or using the identity relation
MainDiag = {p | p:Grid & prj1(p) = prj2(p)}
MainDiag = identity(1..8)
Generally, identity(A) contains all pairs x|->x where x:A
off-diagonal like this:
MainDiag = {p | p:Grid & prj1(p) + prj2(p) = 9}
(i.e. it contains the pairs 1|->8, 2|->7, 3|->6, . . . )

Relations

#### L3-11
Lookups in a Relation
features[{Crocodile}] = {Teeth, Scales}
features[{Lion, Moth}] = {Teeth, Wings}
Related to the restriction operators is the
The domain restriction A<|R gives you all
x|->y
where x is in A
The image R[A] instead gives you just the y values
For this features relation:
relational image
pairs

Relations

#### L3-12
Domain Restriction
{Crocodile} <| features = {Crocodile |->Teeth, Crocodile |-> Scales}
{Lion, Moth} <| features = { Lion |->Teeth, Moth |-> Wings}
The domain restriction A<|R gives you all
x|->y(maplets)
where x is in A
For this features relation:
pairs

Relations

#### L3-13
Range Restriction
features |> {Scales} = {Crocodile |-> Scales}
Features |> {Wings} = { Bat |->Wings, Moth |-> Wings}
The range restriction R |> A gives you all
x|->y(maplets)
where y is in A
For this features relation:
pairs

Relations

#### L3-14
Domain Anti-Restriction
{Crocodile, Bat} <<| features = {Lion |->Teeth, Moth |-> Wings}
{Lion, Bat} <<| features = { Crocodile |->Teeth, Crocodile |->
Scales, Moth |-> Wings}
The domain anti-restriction A <<| R gives you all pairs x |-> y
(maplets) where x is NOT in A
For this features relation:

Relations

#### L3-15
Range Anti-Restriction
features |>> {Teeth} = {Crocodile|->Scale, Bat |-> Wings, Moth |-> Wings}
features |>> {Teeth, Wings} = {Crocodile |-> Scales}
The range anti-restriction R|>> A gives you all pairs x |-> y
(maplets) where y is NOT in A
For this features relation:

Relations

#### L3-16
Modifying Relations
This is done by the
In the relation R <+ S,
operator
:
Suppose
The usual way we want to update it is by
is a variable
override
favourites : People <-> Colours
Changing the favourites of
Leaving the rest unchanged
people
For those values occurring in dom(S), their values in R are
replaced by those in S
All others keep the values in R
some

Relations

#### L3-17
Override example
Suppose that favourites is currently
{ Alice |-> black, Alice |-> green,
Bob |-> red,
Carl |-> blue,
Ellen |-> green}
Then favourites <+ {Bob |-> green, Dina |-> red} is
{Alice |-> black, Alice |-> green,
Bob |-> green,
Carl |-> blue,
Dina |-> red
Ellen |-> green}
Where only Bob’s and Dina’s favourites are affected.
To actually change the variable, use an assignment
favourites := favourites <+ {. . . }

Relations

#### L3-18
Relational Algebra
This
bases
is also important in e.g. data
Interactions between several relations can be used to
express important properties.
This is similar to how functions can be composed
relational algebra
Which is not a coincidence:
Functions are just a special case of relations
We will explore this further next week

Relations

#### L3-19
Relational Algebra: Identity
We previously introduced the identity relations
identity(A) is the set of all pairs x|->x where x:A
For example:
It is called identity because applying it (using the relational
image) gives the original set back:
For any B<:A,
identity(A)[B] = B
X <: NAT1 & X = {1, 2, 3, 4, 5}
identity(X) = {1|->1, 2|->2, 3|->3, 4|->4, 5|->5}

Relations

#### L3-20
Relational Algebra: Composition
Given two relations
R : A<->B
S : B<->C
We can compose them into
R;S : A<->C
This relation contains exactly those pairs x|->z such that:
There is (at least) one y:B with x|->y in R and y|->z in S

Relations

#### L3-21
Relational Algebra: Composition
For relations like these:
N
;
the composition contains x|->z if you can get from x to z
following the arrows
For example, it includes c|->purple
because there is a path c|->5|->purple
Letter
a
b
c
d
e
R
4
R  Q
Q
Colour
red
blue
green
purple
black
1
2
3
5

Relations

#### L3-22
Relational Algebra: Inverse
The inverse relation R
relational algebra.
It contains those pairs x|->y for which y|->x is in R.
In a diagram, this means that the arrows are reversed:
∼ is another important tool for

Relations

#### L3-23
Relational Algebra
Relational algebra lets us express many things. Some
examples:
Given parent : Person<->Person, we can define
grandparent = parent ; parent
To find (half-)siblings we can use
sibling = parent ; parent∼
since this contains a|->b exactly if there is some c with
a|->c in parent and c|->b in parent∼
i.e. a|->c and b|->c both in parent
i.e. c is a common parent of a and b
The second example is like an inner join in SQL (combining
rows from two tables with a common key value)

Relations

#### L3-24
Relational Algebra
Since relations are sets, we can also use set operations:
Suppose we are modelling people involved in lawsuits
Relations
plaintiffs : Lawsuit <-> People
defendants : Lawsuit <-> People
attorney : People <-> People
Then the same attorney must not represent a plaintiff and a
defendant in the same lawsuit:
(plaintiffs ; attorney) /\(defendants ; attorney) = {}

Relations

### N3 — Lecture 3 notes · Relations

#### N3-01
Relations

Relations are used to connect elements of 2 SETS

A relation can have one-to-one, one-to-many, many-to-one, and many-to-many relation.
1. Source Set
The set from which relation begins is called the source set. Always represented in the left side.
Ex- Boys Set
2. Target Set
The set where the relation end is called the target set. Always represented in right side.
Ex- Girl Set
3. Defining Relation in Abstract Machine
relationName : Source Set <-> Target Set
ex- relationship: Boys <-> Girls
4. Maplets

#### N3-02
 Each element in a relation is called a maplet. Maplets are in pairs. Maplets can be represented in
2 ways
1. (Alex, Susan)- Maplet (Not recommended. Atelier does not recognize it as maplet)
2. Alex |-> Susan- Maplet (Recommended)
5. Domain Elements
Domain elements include all the elements of source set that is having a pair.
dom(relationship)= {Alex, Bob, Charles, David, Ethan}
France is not a domain element as it does not have a pair
6. Range Element
Range elements include all the elements of target set that have a pair.
ran(relationship)= {Andrea, Taylor, Lauren, Susan, Kathrine}
Janeeta is not a range element as it does not have a pair
7. Projections
Used to get either domain or range element separately of a particular maplet.
1. Projection 1(prj1)- Gives the domain element of the maplet.
Ex- prj1(Alex, Susan) = Alex
prj1(Charles, Lauren) = Charles
2. Projection 2(prj2)- Gives the range element of the maplet.
Ex- prj2(Alex, Susan) = Susan
prj2(Charles, Lauren) = Lauren
8. Inverse of Relation (~)
Inverse of relation swaps the source set and the target set
relationship= Boys <-> Girls
relationship~ = Girls <-> Boys = {Susan |-> Alex, Andrea |-> Bob, Kathrine |-> Bob, Lauren
|-> Charles, Taylor |-> David, Taylor |-> Ethan}
9. Identity Relation
Element pairing to itself is called as identity relation

#### N3-03
id(Boys)= {Alex |->Alex, Bob |-> Bob, Charles |-> Charles, David |-> David, Ethan |-> Ethan,
France |-> France}
id(Girls)= {Andrea |-> Andrea, Taylor |-> Taylor, Lauren |-> Lauren, Susan |-> Susan, Kathrine |-
> Kathrine, Jeneeta |-> Jeneeta}
10.Relational Lookup/ Relational Image
Relational Lookup gives all the range elements associated with a specific domain element.
relationship[{Alex] = {Susan}
relationship [{Bob, Charles}] = {Andrea, Kathrine, Lauren}
11.Domain Restriction
Gives all the maplets associated with a specific domain element
{Alex} < | relationship = {Alex |-> Susan}
{Bob, Ethan} < | relationship= {Bob |-> Andrea, Bob |-> Kathrine, Ethan |-> Taylor}
12.Range Restriction
Gives all the maplets associated with a specific range element
relationship | > {Andrea} = {Alex |-> Andrea}
relationship |> {Taylor} = {David |-> Taylor, Ethan |-> Taylor}
13.Domain Anti-Restriction / Domain substraction
Gives all maplets except for the maplet associated with the specific domain element
{Bob} << | relationship = {Alex |-> Susan, Charles |-> Lauren, David |-> Taylor, Ethan |->
Taylor}
{David, Ethan} << | relationship= {Alex |-> Susan, Bob |-> Andrea, Bob |-> Kathrine, Charles |-
> Lauren}
14.Range Anti-Restriction/ Range
Gives all maplets except for the maplet associated with the specific range element.

#### N3-04
relationship |>> {Taylor}= {Alex |-> Susan, Bob |-> Andrea, Bob |-> Kathrine, Charles |->
Lauren}
relationship | >> {Taylor, Lauren} = {Alex |-> Susan, Bob |-> Andrea, Bob |-> Kathrine}
15.Relational Override
Relational Override is used to add new element or update an existing element.
relationship <+ {Bob |-> Janeeta} = {Alex |-> Susan, Bob |-> Janeeta, Charles |-> Lauren, David
|-> Taylor, Ethan |-> Taylor}
relationship <+ {France |-> Janeeta}= {Alex |-> Susan, Bob |-> Andrea, Bob |-> Kathrine ,
Charles |-> Lauren, David |-> Taylor, Ethan |-> Taylor, France |-> Janeeta}
16. Relational Composition
relationship ; favColor = {Alex |-> Orange, Bob |-> Red, Charles |-> Pink}

### L4 — Lecture 4 · More relations (functions)

#### L4-01
Relations

Relations

#### L4-02
Lecture 4: More Relations
There are several special kinds of relations.
Functions of various kinds (partial/total, injective,
surjective)
Equivalence relations represent ways in which elements
of a set are similar
Partial orders according to which a set can be sorted
These let us make relational specifications more
expressive.

Relations

#### L4-03
Functions
A function f:A--> B maps each element x:A to the
associated function value f(x):B
Mathematically, f is a set of pairs (x,y) where each x:A
occurs exactly once
i.e. a restricted kind of relation
Example:
square : NAT1 --> NAT1,
square = {(1,1), (2,4), (3,9), . . . }
In this case the pairs are often also written like 2 7→4
(this is where the maplet notation x |-> y comes from)

Relations

#### L4-04
Partial Functions
The functions we have described are total,
i.e. they assign a value to every x:A
In many cases we have to deal with partial functions
Example: Some functions are undefined in special cases
(division by 0, minimum of an empty set, . . . )
Example: We can model sequences/arrays like
2,3,5,7,11
as finite maps from NAT1 to (in this case) NAT1:
{1|->2, 2|->3, 3|->5, 4|->7, 5|->11}
where numbers above 5 are not mapped to anything
The set of partial functions is written A+->B
Note that this includes the total functions:
Unmapped elements are allowed, not mandatory

Relations

#### L4-05
Example diagrams
This relation is not a function:
N
1
3
N
1
3
4
2
5
6
...
4
...
5
6
2
R1
This is a partial function:
N
1
3
N
1
3
4
2
5
6
...
4
...
5
6
2
R3
And this is a total function:
1
2
3
4
1
2
3
4
...
...
N
N
R4

Relations

#### L4-06
Function Classes
Additional properties that functions f : A->B can have are:
Injectivity: no function value occurs more than once
i.e. for every y:B there is at most one x:A with f(x)=y
Surjectivity: all possible function values occur
i.e. for every y:B there is at least one x:A with f(x)=y
Bijectivity: combines injectivity and surjectivity,
i.e. for every y:B there is exactly one x:A with f(x)=y
The corresponding function classes are represented by
placing an additional ">" before the arrow for injectivity
placing an additional ">" after the arrow for surjectivity
both for bijectivity
Example:
A >+-> B is the set of injective partial functions from A to B
A -->> B is the set of surjective total functions from A to B

Relations

#### L4-07
Notation Overview
Partial
Total
Injective
Surjective
Relation
Bijective

Relations

#### L4-08
Some examples
The function f(x)=2*x is
total: every natural number can be doubled
injective: doubling different numbers gives different results
(remember that these are mathematical integers, not e.g.
32-bit ones which can wrap around)
not surjective: e.g. we can never get f(x)=1
The function f(x)=x/2 is
total: we can always halve (and round down if needed)
not injective: rounding means that e.g. f(2)=f(3)=1
surjective: for every y, f(2*y)=y
The function min(S) is
not total: gives no result for empty S
not injective: min({1}) = min({1,2,3}) = 1
surjective: for every y, min({y}) = y

Relations

#### L4-09
Function Domains and Ranges
Like for any relation, a function has
a domain:
dom(f) is the set of all x for which f contains a pair (x,y)
a range:
ran(f) is the set of all y for which f contains a pair (x,y)
They are generally subsets of the function’s source and
target sets
Then a function f is
total if dom(f) is the entire source set
surjective if ran(f) is the entire target set
And we can always interpret f as a total surjective function
dom(f)-->>ran(f)

Relations

#### L4-10
Relational algebra and functions
Since functions are relations, we can do things like
Take their inverse f∼
This will usually not be a function
e.g. if f(x) = x/2, then f∼has both (1,2) and (1,3)
But it is a function if f is injective
Compose them, i.e. compute f;g
This will always be a function
If both f and g are total/injective/surjective then so is f;g
Not "exactly if": e.g. f;g may be total even if g is not
Use the identity which is always a total bijective function

Relations

#### L4-11
Composition example
Consider this example:
Here f;g is
total since both f and g are
injective even though g is not
surjective even though f is not
If we remove the pair (d,7) from g, the composite is still
total even though g is not

Relations

#### L4-12
Modifying Functions
The override operator can also be applied to functions
It works the same way as for general relations:
In f<+g,
For all x in dom(g) the function values are those in g
For all other x the values in f (if any) are used
Note that g<+f will differ
(Can you tell why?)

Relations

#### L4-13
Override example

Relations

#### L4-14
Birthday example
SETS
FAMILY = { Alice, Bob, Cindy }
VARIABLES
age
INVARIANT
age : FAMILY --> NAT1
INITIALISATION
age := {Alice|->21, Bob|->22, Cindy|->23}
OPERATIONS
birthday(fm) =
PRE
fm : FAMILY
THEN
age := age <+ { fm|-> (age(fm) + 1)}
END

Relations

#### L4-15
Birthday example
The main update in the family example is
age := age <+ { fm|-> (age(fm) + 1)}
and the starting state i given by
age := {Alice|->21, Bob|->22, Cindy|->23}
Executing birthday(Cindy) leads to the new state:
age
:=
age <+ { Cindy |-> (age(Cindy) + 1)}
=
age <+ { Cindy |-> (23 + 1)}
=
{Alice|->21, Bob|->22, Cindy|->23} <+ {Cindy|->24}
=
{Alice|->21, Bob|->22, Cindy|->24}

Relations

#### L4-16
Exercise: Relations and Functions
Which of the following relations are functions?
Of those that are functions, which are total, which are
injective, and which are surjective?
owner
: CAR <-> PERSON
child
: PERSON <-> PERSON
child~
: PERSON <-> PERSON
mother
: PERSON <-> PERSON
birthday
: PERSON <-> DATE
PassportNo
: PERSON <-> NAT1

Relations

#### L4-17
Equivalence Relations
An equivalence relation splits a set into subsets of
elements that are alike in some sense.
The usual definition is that R : X<->X is an equivalence
relation if
It is reflexive:
Each element is equivalent to itself, i.e. (x,x):R
It is symmetric:
If (x,y):R then (y,x):R
It is transitive:
If (x,y) and (y,z) are in R then so is (x,z)
Equivalence relations are usually written ∼, and the above
axioms written as: for all x,y,z:
x ∼x
x ∼y ⇒y ∼x
x ∼y, y ∼z ⇒x ∼z

Relations

#### L4-18
Uses of Equivalence Relations
Equivalences are used to group data
Some containers (like Sets) use equivalences to judge
which values are "essentially equal"
One common way of obtaining an equivalence is:
Start with the set of values A
Single out the relevant characteristic
– given by a (total) function f : A-->B
Define x∼y exactly if f(x)=f(y)
i.e. they agree with respect to the chosen characteristic
For example,
For some event, people may be grouped by age bracket
Tasks could be "equally urgent" if they have the same time
stamp

Relations

#### L4-19
Partial Orders
A partial order allows a set to be (partially) sorted.
The usual definition is that R : X<->X is a partial order if
It is reflexive:
Each element is less-or-equal to itself, i.e. (x,x):R
It is anti-symmetric:
If (x,y):R and (y,x):R then x=y
It is transitive:
If (x,y) and (y,z) are in R then so is (x,z)
Partial orders are usually written ≤, and the above axioms
written as: for all x,y,z:
x ≤x
x ≤y & y ≤x ⇒x = y
x ≤y, y ≤z ⇒x ≤z

Relations

#### L4-20
Uses of Equivalence Relations
Any data that may have to be sorted needs a suitable order
This often has to satisfy additional properties
Numbers already come with the standard order pre-defined
Can define others, for example
For numbers: x≤y if x divides y
(coarser than standard order, e.g. 2 and 3 incomparable)
For pairs, triples, sequences, . . . :
lexicographic order, e.g. (1,3,2,5,7) < (1,3,3,1,8)
Using a function f:A-->B and an existing order on B:
Define x≤y exactly if f(x)≤f(y)

Relations

#### L4-21
Pulbacks
Both for equivalences and orders we have seen examples
of this construction:
Given
Some structure on a set B
A (total) function f:A-->B
Define the same kind of structure on A by "pulling it back"
along f
This can be done for many kinds of structures
Can be expressed in relational algebra:
If R is (e.g.) a partial order in B, and f:A-->B
Then f; R; f∼is the pullback (of R along f) on A.

Relations

#### L4-22
Expressing Relationship Types
Sometimes you may need to specify that (e.g.) R is a
partial order on A
Remember the definition:
Reflexivity:
For all x, (x,x):R
Anti-symmetry:
For all x and y, if (x,y) and (y,x) are in R then x=y
Transitivity:
For all x, y, z if (x,y) and (y,x) are in R then so is (x,z)
These can be expressed in relational algebra as well:
Reflexivity: id(A) <: R
Anti-symmetry: (R / R∼) = id(A)
(Transitivity:) (R ; R) <: R

Relations

#### L4-23
Expressing Relationship Types
Sometimes you may need to specify that (e.g.) R is a
partial order on A
Remember the definition:
Reflexivity:
For all x, (x,x):R
Anti-symmetry:
For all x and y, if (x,y) and (y,x) are in R then x=y
Transitivity:
For all x, y, z if (x,y) and (y,x) are in R then so is (x,z)
These can be expressed in relational algebra as well:
Reflexivity: id(A) <: R
Anti-symmetry: (R / R∼) = id(A)
(Transitivity:) (R ; R) <: R

Relations

#### L4-24
The DEFINITIONS Clause
Shorthands for longer definitions are often helpful
This is where the DEFINITIONS clause comes in
Example:
DEFINITIONS
// Defines when nn is even
even(nn) == ( (nn mod 2) = 0);
// Defines when xx,yy,zz are an ascending triple
ascending(xx,yy,zz) == ( (xx<=yy) & (yy<=zz))
// Defines when RR is a partial order on AA
partialOrder(RR,AA) == ( (RR : AA <-> AA)
& (id(AA) <: RR)
& (RR /\ (RR~) = id(AA) )
& ((R ; R) <: R))
Then pre-conditions or invariants can contain e.g.
partialOrder(myOrder, NAT)
This also comes in handy when using logic – next week’s
topic

Relations

### N4 — Lecture 4 notes · Functions

#### N4-01
Functions
A function is a special type of relation. Every function is a relation. But
not every relation is a function.
Considering a relation, a relation can have
1. One to One
2. One to Many
3. Many to One
4. Many to Many
Considering Function, Function can only have
1. One to One
2. Many to One
For a relation to be a function it cannot have one to many or many to
many
A function can be of 2 types

#### N4-02
1. Total Function
2. Partial Function
Total Function- All elements of source set is having a pair
Example age: People  NAT1
Every element in source set will have a pair. If we take age every person
in people set will have a pair.
Partial Function
Not all elements of source set will have a pair
Ex- owns : People +-> Vehicle
Not every person will own a vehicle

#### N4-03
Additionally there are functional classes
Injective- One to One relationship
Surjective- All elements of target set will have a pair.
Bijective is a combination of both injective and surjective.
1. Total Injection
Total Injection means all elements in source set is having a pair and is
having one to one relationship
Ex- hasEmployeeID : Employee >-> ID
Every employee will have an employee id and it will be unique to each
employee

#### N4-04
All employees have an unique id. Therefore, it’s a total injection
2. Partial Injection- Not all elements from source set will have a
pair. However, the ones that have pairs will have one to one pair
Ex- hasNIC
Not every individual has NIC. Only people above 15 will have NIC.
hasNIC: People >+> NIC

#### N4-05
3. Total Surjective
For the function to be total function, all elements from source set should
have a pair. And for it to be a surjective function, all elements of target
set should have a pair.
Ex – worksIn: Employee -- >> Department
Every employee will be assigned to at least and at most one department.
Every department will have at least one Employee.

#### N4-06
4. Partial Surjection
Not every element in source set has a pair and all the elements in target
set will have a pair.

#### N4-07
5. Total Bijection
hasStudentID: Student >->> IDs
Every student will have an id and there cannot be an id without
assigning to student

#### N4-08

### L5 — Lecture 5 · Logic

#### L5-01
Logic

Logic

#### L5-02
Lecture 5: Logic
Logic gives us a general way of talking about properties of
a system
The most basic version is Propositional Logic
Propositional (Boolean) variables with true / false values
Boolean operators ∧, ∨, ¬, ⇒, ⇔
( &, or, not, =>, <=> in the ascii notation)
Values defined by truth tables
Extended in two directions:
Predicate Logic
Statements about numbers, sets, . . . replace Boolean
variables
Temporal Logic
Adds operators to deal with values changing over time

Logic

#### L5-03
Propositional Logic
Propositional Logic formulas are built from:
A set Var of Boolean variables like x, itIsRaining, bit7, . . .
– Each taking a value in true, false
Boolean operators to build more complex formulas
Most basic question: given
A formula F
A valuation v : Var -> {true, false}
is F satisfied by v?
More complicated: given a formula F, is it
Satisfiable, i.e. is there at least one v that satisfies it?
Valid, i.e. always satisfied?
Note that this is equivalent to ¬F being unsatisfiable

Logic

#### L5-04
Evaluating Formulas
Generally evaluation of P is recursive:
If P is just a variable, use its value from v directly
If P has the form P1 op P2 where op is a Boolean operator,
First evaluate P1 and P2
Then apply op to their values
using the usual truth table below
Note that formulas like A & B or C can be ambiguous:
Could mean (A & B) => C or A & (B => C)
Resolved using precedence (& before or, . . . )
If in doubt, use explicit parentheses
P1
P2
not P1
P1 & P2
P1 or P2
P1 => P2
P1 <=> P2
T
T
F
T
T
T
T
T
F
F
F
T
F
F
F
T
T
F
T
T
F
F
F
T
F
F
T
T

Logic

#### L5-05
Boolean Satisfiability
To check if P is satisfiable:
We could try all combinations of variable values
But for n variables there are 2n combinations
Realistic applications can have thousands of variables
Example: Modelling the behaviour of a CPU, checking if
invalid states are possible
Or transform it into CNF
e.g. (A or not B or C) & (not A or D) & B & ( C or not D)
Then use a SAT algorithm like DPLL:
B appears on its own, so its value is forced to be true
C appears only un-negated, so set its value to true
Repeat these steps, always simplifying the formula
Only if none apply, guess a value for one variable;
May need to backtrack if this does not lead to a solution

Logic

#### L5-06
DPLL example
Formula:
(A or not B or C) & (not A or D) & B & ( C or not D)
B appears on its own and must be true
Remaining formula: (A or C) & (not A or D) & ( C or not D)
C only occurs un-negated, so set it to true
Remaining formula: (not A or D)
D only occurs un-negated, so set it to true
Nothing left to do, the formula is satisfied

Logic

#### L5-07
Predicate Logic
Usually our formulas don’t just contain Boolean variables
Example: x : A & y : B & x+y : A/\ B
Code: conditions in while loops and conditionals
Specifications: Pre-conditions, invariants
Instead we have atomic formulas
Comparisons: s = t, s < t, . . .
Set membership: s : A
where s, t, A can be
variables of integer/set/. . . type
more complicated terms using
arithmetic/set-theoretic/. . . operations

Logic

#### L5-08
Predicate Logic
Predicate Logic deals with Predicates involving the data
– Hence the name
This includes given ones like comparisons or set
membership
Can define new ones in the DEFINITIONS section
Example: isOdd(nn) == (nn : NAT & nn mod 2 = 0)
This becomes more relevant for more complex cases
Examples: partialOrder, equivalence from last week

Logic

#### L5-09
Satisfiability in Predicate Logic
Satisfiability is more complex in Predicate Logic.
Suppose we have this formula:
(x<y or x<z) & (y<x or y<z) & (z<x or z<y)
A straightforward approach would be to:
Introduce a Boolean variable for each atomic formula:
P1,. . . ,P6 for x<y, x<z, y<x, y<z, z<x, z<y
Solve the resulting propositional formula
(P1 or P2) & (P3 or P4) & (P5 or P6)
The problem is that the atomic formulas are not
independent
For example:
x<y and y<x cannot both be true
x<y, y<z, and z<x cannot all be true

Logic

#### L5-10
Satisfiability Module Theories
Tools to solve this satisfiability problem are SMT solvers
(for "Satisfiability Module Theories")
They combine
A general (Boolean) SAT solver
Specialised solvers for theories (arithmetic, set theory, . . . )
In a nutshell, they
Solve the propositional version as on the previous slide
Ask the theory solvers if the combination of truth values is
"realisable"
e.g. ask the arithmetic solver if x<y and y<x can be true
If yes, we have a solution;
If no, add a constraint to capture this conflict, and retry.
For example, it would add (not P1 or not P3) after finding
out that x<y and y<x are incompatible

Logic

#### L5-11
Quantifiers
So far our formulas have used
variables, e.g. x or S
specific values, e.g. 2 or {}
We often need to state that a condition is true for:
at least one value of the variables, i.e. satisfiable, or
all values of the variables, i.e. valid.
This is achieved by using quantifiers.
There are two main quantifiers:
Existential (written ∃or "#" in ascii) meaning "there exists"
Universal (written ∀or "!" in ascii) meaning "for all"

Logic

#### L5-12
Quantifier Examples
To express that xx is a square we write
#(yy).(yy:NAT & xx=yy*yy)
i.e. there is a natural number yy such that xx = yy*yy
To express that all natural numbers are at least 0 we write
!(xx).(xx:NAT => xx>=0)
Note the structure of these: we always write
#(xx).(xx:SS & PP)
i.e. "There is an xx which is in SS and satisfies PP"
or
!(xx).(xx:SS => PP)
i.e. "For all xx, if xx is in SS then it satisfies PP"

Logic

#### L5-13
More Examples
We can combine multiple quantifiers for more complex
statements.
Suppose we have a function ff : AA +-> BB.
To express that ff is total, we could write:
"For all xx:AA there is yy:BB with (xx,yy):ff", in logic:
!(xx).(xx:AA => #(yy).(yy:BB & (xx,yy):ff))
To express that ff is surjective, we could write:
"For all yy:BB there is xx:AA with (xx,yy):ff", in logic:
!(yy).(yy:BB => #(xx).(xx:AA & (xx,yy):ff))

Logic

#### L5-14
More Examples
We can combine multiple quantifiers for more complex
statements.
Suppose we have a function ff : AA +-> BB.
To express that ff is total, we could write:
"For all xx:AA there is yy:BB with (xx,yy):ff", in logic:
!(xx).(xx:AA => #(yy).(yy:BB & (xx,yy):ff))
To express that ff is surjective, we could write:
"For all yy:BB there is xx:AA with (xx,yy):ff", in logic:
!(yy).(yy:BB => #(xx).(xx:AA & (xx,yy):ff))

Logic

#### L5-15
Quantification Order
Note that the order of quantifiers matters:
Suppose we have the sets AA = {4,6,10} and BB = {2,3,5}.
!(xx).(xx:AA => #(yy).(yy:BB & (xx mod yy = 0))) means:
"For each xx:AA there is a yy:BB which divides it"
#(yy).(yy:BB & !(xx).(xx:AA => (xx mod yy = 0))) means:
"There is a yy:AA which divides every xx:AA"
The first is true (we can choose a different yy for each xx)
but the second is false (we would have to use the same yy
for all xx)

Logic

#### L5-16
More Examples
Quantifiers of the same kind can be combined.
To express that a function ff is injective, we could write:
"For all xx:AA and yy:AA, if xx and yy are different then so
are ff(xx) and ff(yy)":
!(xx,yy).(xx:AA & yy:AA => (xx/=yy => ff(xx)/=ff(yy)))
To express that 221 is a sum of two squares, we could write:
"There are xx:NAT and yy:NAT such that xx*xx+yy*yy=221":
#(xx,yy).(xx:NAT & yy:NAT & xx*xx+yy*yy=221)

Logic

#### L5-17
More Examples
Quantifiers of the same kind can be combined.
To express that a function ff is injective, we could write:
"For all xx:AA and yy:AA, if xx and yy are different then so
are ff(xx) and ff(yy)":
!(xx,yy).(xx:AA & yy:AA => (xx/=yy => ff(xx)/=ff(yy)))
To express that 221 is a sum of two squares, we could write:
"There are xx:NAT and yy:NAT such that xx*xx+yy*yy=221":
#(xx,yy).(xx:NAT & yy:NAT & xx*xx+yy*yy=221)

Logic

### L7 — Lecture 7 · Sequences

#### L7-01
Sequences

Sequences

#### L7-02
Lecture 7: Sequences
One property of sets is that all the following are equal:
{ 0, 1, 2, 5, 23, 99 }
= { 1, 99, 5, 2, 23, 0 }
= { 2, 1, 99, 5, 2, 23, 1, 0, 1 }
Sometimes it is necessary to:
distinguish values of a set by position,
or to permit duplicate values,
or to impose some ordering on the values.
None of these can be achieved using a flat set.
In such cases a sequence is the correct structure to use.

Sequences

#### L7-03
Defining Sequences
For any set S there is a set seq(S) of S-valued sequences.
A sequence is defined by enclosing its values in square
brackets []
Example: for Colours = {red, yellow, green}
we have [red,green,red,red] : seq(Colours)
Note that a sequence can be empty: []
Like for functions, seq(S) has specialised subsets:
seq1(S) – the set of non-empty sequences
iseq(S) – the set of injective (non-repeating) sequences

Sequences

#### L7-04
Defining Sequences
The defining property of sequences is that they are:
Indexed by numbers 1,. . . ,n (for some n)
That is, they are functions f : NAT1+->S
with the additional constraint that dom(f) is an initial
segment 1..n of NAT1
So we have the equality
seq(S) = ???

Sequences

#### L7-05
Defining Sequences
The defining property of sequences is that they are:
Indexed by numbers 1,. . . ,n (for some n)
That is, they are functions f : NAT1+->S
with the additional constraint that dom(f) is an initial
segment 1..n of NAT1
So we have the equality
seq(S) = {f | f:NAT1+->S & #(n).(n:NAT & dom(f)=1..n)}
which we can simplify using n = ???

Sequences

#### L7-06
Defining Sequences
The defining property of sequences is that they are:
Indexed by numbers 1,. . . ,n (for some n)
That is, they are functions f : NAT1+->S
with the additional constraint that dom(f) is an initial
segment 1..n of NAT1
So we have the equality
seq(S) = {f | f:NAT1+->S & #(n).(n:NAT & dom(f)=1..n)}
which we can simplify using n = card(f):
seq(S) = {f | f:NAT1+->S & dom(f)=1..card(f)}

Sequences

#### L7-07
Working with Sequences: Access
Since sequences are functions,
we can get the nth element by evaluating at n
If colSequence = [red,green,green,blue,red]
then colSequence(1) = red and colSequence(4) = blue
The first and last operators return the first/last element:
first(colSequence) = red, last(colSequence) = red
How do these differ from min and max?

Sequences

#### L7-08
Working with Sequences: Access
Since sequences are functions,
we can get the nth element by evaluating at n
If colSequence = [red,green,green,blue,red]
then colSequence(1) = red and colSequence(4) = blue
The first and last operators return the first/last element:
first(colSequence) = red, last(colSequence) = red
In general, for any sequence seq,
first(seq) = seq(1) and last(seq) = seq(card(seq))
None of these are defined for the empty sequence [].

Sequences

#### L7-09
Working with Sequences: Truncation
front and tail complement the first and last operators:
front(seq) is seq with its last element removed
tail(seq) is seq with its first element removed
Examples:
front([2,3,5,7,11]) = [2,3,5,7]
tail([2,3,5,7,11]) = [3,5,7,11]
Like first and last, they are undefined for the empty
sequence.
How could we re-create these if they did not exist?
To define front(seq):

Sequences

#### L7-10
Working with Sequences: Truncation
front and tail complement the first and last operators:
front(seq) is seq with its last element removed
tail(seq) is seq with its first element removed
Examples:
front([2,3,5,7,11]) = [2,3,5,7]
tail([2,3,5,7,11]) = [3,5,7,11]
Like first and last, they are undefined for the empty
sequence.
How could we re-create these if they did not exist?
To define front(seq): restrict seq removing the last index
front(seq) = (dom(seq) - card(seq)) <| seq
e.g. front([2,3,5,7,11]) = (1..4) <| [2,3,5,7,11]
To define tail(seq):

Sequences

#### L7-11
Working with Sequences: Truncation
front and tail complement the first and last operators:
front(seq) is seq with its last element removed
tail(seq) is seq with its first element removed
Examples:
front([2,3,5,7,11]) = [2,3,5,7]
tail([2,3,5,7,11]) = [3,5,7,11]
Like first and last, they are undefined for the empty
sequence.
How could we re-create these if they did not exist?
To define front(seq): restrict seq removing the last index
front(seq) = (dom(seq) - card(seq)) <| seq
e.g. front([2,3,5,7,11]) = (1..4) <| [2,3,5,7,11]
To define tail(seq): apply a shift (a restriction of succ)
tail(seq) = (dom(seq) <| succ) ; seq
e.g. tail([2,3,5,7,11]) = [2,3,4,5] ; [2,3,5,7,11]

Sequences

#### L7-12
Working with Sequences: Insertion
The opposite of the truncations are the front and end
insertions.
x -> seq is the sequence seq with x inserted at the front
so -> is a function in (X * seq(X)) –> seq(X)
with x -> [z1, . . . , zn] = [x, z1, . . . , zn]
seq <- y is the sequence seq with y inserted at the back
so <- is a function in (seq(X) * X) –> seq(X)
with [z1, . . . , zn] <- y = [z1, . . . , zn,y]
This lets us express the relationship between
first/last/front/tail as
seq = front(seq) <- last(seq)
seq = first(seq) -> tail(seq)

Sequences

#### L7-13
Sequence Example: Stack
Our goal is to model a stack of natural numbers.
It should have the following operations:
Push – pushes a number onto the stack
Pop – pops (i.e. removes) and returns the number at the
top of the stack
– this requires the stack to be non-empty
IsEmpty – returns Yes if the stack is empty; otherwise
returns No
To do this, we need to
represent the stack itself
– a sequence works for this
Figure out how to perform the operations

Sequences

#### L7-14
Sequence Example: Stack
MACHINE Stack
SETS
ANSWER = { Yes, No }
VARIABLES
stack
INVARIANT
stack : seq( NAT )
INITIALISATION
stack := []
OPERATIONS
res <-- isEmpty = ?

Sequences

#### L7-15
Sequence Example: Stack
//...
res <-- isEmpty =
IF stack = []
THEN
res := Yes
ELSE
res := No
END
END;
push(num) = ?
pop = ?

Sequences

#### L7-16
Sequence Example: Stack
// using the back of the sequence as the top
push(num) =
PRE
num : NAT
THEN
stack := stack <- num
END;
res <-- pop =
PRE
stack /= []
THEN
stack := front(stack) ||
res := last(stack)
END
END

Sequences

#### L7-17
Doing More with Sequences
Beyond the operators discussed so far, we may want to:
Combine two sequences
For example, combine [1,2,3] and [3,2,1] into [1,2,3,3,2,1]
Similar to concatenating two strings in Java
Split a sequence at some position
For example, split [1,2,3,4,5] into [1,2,3] and [4,5]
Reverse a sequence
These are built-in, and we will see how to define others:
Insert or delete values in anywhere
Filter a sequence

Sequences

#### L7-18
Concatenation
The concatenation operator ˆ combines two sequences:
[1,3,5] ˆ [2,4,5] = [1,3,5,2,4,5]
Note how the insertions are special cases:
x -> seq = [x] ˆ seq
seq <- z = seq ˆ [z]
Why not just use the existing union (\/) operator?

Sequences

#### L7-19
Concatenation
The concatenation operator ˆ combines two sequences:
[1,3,5] ˆ [2,4,5] = [1,3,5,2,4,5]
Note how the insertions are special cases:
x -> seq = [x] ˆ seq
seq <- z = seq ˆ [z]
Why not just use the existing union (\/) operator?
\/ works at the set level
At this level [1,3,5] and [2,4,5] are simply
{1|->1,2|->3,3|->5} and {1|->2,2|->4,3|->5}
Their union is
{1|->1,2|->3,3|->5,1|->2,2|->4,3|->5}
This is not a function (e.g. 1|->1 and 1|->2)
and therefore also not a sequence
We can re-define ˆ though, see next tutorial!

Sequences

#### L7-20
Splitting sequences
The operators /|\ (up-arrow) and \|/ (down-arrow) split a
sequence at a given position:
For any n between 0 and card(seq),
seq /|\ n returns the first n elements of seq
seq \|/ n returns the rest of seq
i.e. everything except the first n elements
If c = [red, orange, yellow, green, blue, purple]:
c /|\ 2 = [red, orange]
c \|/ 2 = [yellow, green, blue, purple]
So for all n, (seq/|\n) ˆ (seq\|/n) = seq
Again, let’s see how we could re-define these ourselves:

Sequences

#### L7-21
Splitting sequences
The operators /|\ (up-arrow) and \|/ (down-arrow) split a
sequence at a given position:
For any n between 0 and card(seq),
seq /|\ n returns the first n elements of seq
seq \|/ n returns the rest of seq
i.e. everything except the first n elements
If c = [red, orange, yellow, green, blue, purple]:
c /|\ 2 = [red, orange]
c \|/ 2 = [yellow, green, blue, purple]
So for all n, (seq/|\n) ˆ (seq\|/n) = seq
Again, let’s see how we could re-define these ourselves:
seq/|\n = (1..n) <| seq
seq\|/n : see tutorial!

Sequences

#### L7-22
Adding and Removing
With these operators in place we can insert values
wherever we want:
To insert a value at position n in seq,
Take the first n-1 elements of seq,
add the new value,
then append the remaining values of seq.
e.g. we can insert 3 in the middle of seq = [1,2,4,5] using
((seq/|\2)<-3) ˆ (seq\|/2) = ([1,2]<-3) ˆ [4,5] = [1,2,3,4,5]
To remove the element at position n,
Take the first n-1 elements of seq,
and append the values of seq past the nth:
To remove the 4th entry in seq = [1,2,3,4,5],
use (seq/|\3) ˆ (seq\|/4) = [1,2,3] ˆ [5] = [1,2,3,5]

Sequences

#### L7-23
Filtering
Often we want to remove elements based on their value,
not position
For example, for a list of numbers seq =
[1,2,3,4,3,2,1,4,2,1,3]
filter out the even numbers,
leaving just the odd ones: [1,3,3,1,1,3]
So suppose we have a sequence seq and subset filter,
how to define a restriction of seq to values from filter?

Sequences

#### L7-24
Filtering
Often we want to remove elements based on their value,
not position
For example, for a list of numbers seq =
[1,2,3,4,3,2,1,4,2,1,3]
filter out the even numbers,
leaving just the odd ones: [1,3,3,1,1,3]
So suppose we have a sequence seq and subset filter,
how to define a restriction of seq to values from filter?
Get the set of indices for elements in the filter
e.g. the indices of odd numbers are {1,3,5,7,10,11}
Define a sequence select containing them in order
e.g. [1,3,5,7,10,11]
Compose them (select ; seq)
We will do this in ProB.

Sequences

#### L7-25
Filtering

Sequences

### L8 — Lecture 8 · Structuring B specifications

#### L8-01
6SENG005W Formal Methods
Week 9
Structuring B Specifications
6SENG005W Week 9: Structuring B Specifications
1/57

#### L8-02
Overview of Week 9 Lecture: Structuring B Specifications
The aim of this lecture is to outline how to structure a B specification using
several B machines:
▶The reason for & types of techniques used to structure a multi-machine
B specification.
▶The types of machine clauses that can be used to Structure B Machines:
▶INCLUDES
▶PROMOTES
▶EXTENDS
▶SEES
▶USES
▶Two examples of Structuring B specifications using multiple B machines:
▶A Bank’s Safes Specification using 4 B machines:
Doors, Keys, Locks & Safes.
▶A Births, Deaths & Marriages Registrar Specification using 3 B machines:
Life, Marriage & Registrar.
6SENG005W Week 9: Structuring B Specifications
2/57

#### L8-03
Week 9
PART I
Introduction to B Specifications Composed of
Several B Machines
6SENG005W Week 9: Structuring B Specifications
3/57

#### L8-04
Complex System States
In almost all systems the state of the system consists of many components or
parts, i.e. sub-states, sub-sub-states, etc; as depicted in Figure 9.1.
Sub−state 2
Sub−state 3
Sub−state 1
Sub−state 4.1
Sub−state 4
System  State
Sub−state 4.2
Figure : 9.1 Complex System State
If this is the case then it is good software engineering practice to use
modularisation to decompose it into a number of sub-systems each
representing one of the state’s components.
6SENG005W Week 9: Structuring B Specifications
4/57

#### L8-05
B Specifications & Complex System States
If we apply good software engineering practice when designing a B
specification for a system with a complex state (Figure 9.1), then we need to
model the system state as a collection of B machines.
This is achieved in the B-Method by modelling each component (sub-state) of
the system by a different B machine, see Figure 9.2.
B−Machine−1
B−Machine−2
B−Machine−3
B−Machine−4
B−Machine−4.1
B−Machine−4.2
B−Machine−0
Sub−state 2
Sub−state 4.2
Sub−state 3
System  State
Sub−state 1
Sub−state 4
Sub−state 4.1
Figure : 9.2 Complex System State & Multiple B Machines
B-Machine-0 models the System State, B-Machine-1 models
Sub-state 1, etc.
6SENG005W Week 9: Structuring B Specifications
5/57

#### L8-06
Advantages of using Structure Techniques
Modularity & Abstraction are the principal weapons in the battle against
complexity because they provide:
Modularity:
▶Separation of concerns (into different state components)
▶Separation of proof obligations
▶Aids understanding
▶Allows module reuse
Abstraction:
▶Information hiding
▶Separation of specification from implementation
concerns
▶Reasoning at appropriate level
These are standard approaches used throughout Software Engineering.
For example, in Object Oriented languages like Java, C++, C♯; where
programs are structured using collections of classes that are linked together
via sub-classing, etc.
6SENG005W Week 9: Structuring B Specifications
6/57

#### L8-07
Multiple B Machine Specifications
In this lecture we will cover the facilities that the B-Method provides for
achieving this “structuring” of B Specifications.
In general a B specification is a collection of Abstract Machines (AM).
B allows software developers to specify a complex system by:
defining a collection of abstract B machines that can be related to &
interact with each other in various ways.
This collection of B machines are able to interact in various ways, such as
one B machine can:
▶control another B machine by – directly accessing its data & use its
operations to modify its state;
▶use another B machine by – directly accessing its data & using its
enquiry operations, but is not allowed to use its operations to modify its
state variables.
6SENG005W Week 9: Structuring B Specifications
7/57

#### L8-08
Structuring Specifications: Combining Machines
A B specification “component” can be an: abstract machine, a refinement or
an implementation.
Components possess “clauses” incorporating the static (data) & dynamic
(operations) description of behaviour.
There are two main ways in which one machine can use another machine:
▶One way is to use it as a totally controlled machine, being able to change
its state:
▶Including machines, using the INCLUDES clause.
▶Promoting operations of an included machine, using the PROMOTES clause.
▶Extending machines, using the EXTENDS clause.
▶The other is to use it to answer queries & perform functions, but without
being able to change its state:
▶Using machines, using the USES clause.
▶Seeing machines, using the SEES clause.
6SENG005W Week 9: Structuring B Specifications
8/57

#### L8-09
Week 9
PART II
Structuring B Specifications using:
INCLUDES, PROMOTES & EXTENDS
6SENG005W Week 9: Structuring B Specifications
9/57

#### L8-10
B Machine “Structuring Clauses” (I)
The structuring clauses that allow one B machine to use another machine
with control over it are:
INCLUDES: when an abstract machine includes another abstract machine
it integrates the data of the included machine & can use its
operations, but does not make its operations part of its
interface, i.e they are not “visible”.
PROMOTES: when an abstract machine includes another abstract machine
it integrates the data of the included machine.
And can use the PROMOTES clause to selectively add any of
its operations to its interface, by promoting them, i.e. making
them “visible”.
EXTENDS: when an abstract machine extends another abstract machine
it integrates the data of the included machine & makes all of
its operations part of its interface, i.e. “visible”.
6SENG005W Week 9: Structuring B Specifications
10/57

#### L8-11
Accessible Components of a B Machine
If B machine M2 uses one of the structuring clauses: INCLUDES, EXTENDS,
SEES or USES, on another B machine M1.
Then M2 can access &/or use some or all of the following component clauses
of machine M1.
SETS & CONSTANTS
declaration
of
the
machine’s
sets
&
constants.
PROPERTIES
declaration of the types & properties of the
sets & constants.
VARIABLES
declaration of the state variables.
INVARIANT
declaration of invariant properties of the
variables
OPERATIONS
declaration of the operations that change
its state & enquiries that do not.
Which of the specific components listed above can be accessed & how
depends on which of the structuring clauses is used.
For example, INCLUDES has the most access & control, whereas SEES has
the least.
6SENG005W Week 9: Structuring B Specifications
11/57

#### L8-12
The INCLUDES Clause
As an example consider one machine including another:
M2 INCLUDES M1
this is illustrated by the Structure diagram in Figure 9.3.
Figure : 9.3 Structure Diagram of M2 INCLUDES M1
6SENG005W Week 9: Structuring B Specifications
12/57

#### L8-13
Properties of: M2 INCLUDES M1
M1 is defined independently of any machines (M2) that include it, via an
INCLUDES clause.
So M1 cannot refer to any of the information contained in M2.
M2’s invariant & operations have access to the state & operations of M1.
M2 can change the state of M1 but only through M1’s own operations.
In particular, M2 cannot make an explicit assignment to one of M1’s variables
in one of its own operations, e.g. the following is illegal:
M2_operation = BEGIN
M1_var := M2_var + 10
/* ILLEGAL */
END
Restriction on the use of INCLUDES:
A machine may be included in AT MOST ONE MACHINE.
This prevents machines from violating each other’s invariant.
See the Safes example where the Safes machine includes two machines:
Keys & Locks, (& Locks includes Doors).
6SENG005W Week 9: Structuring B Specifications
13/57

#### L8-14
Machine “Inheritance” & Restrictions
An abstract machine may be structured by use of an INCLUDES clause,
which lists a number of abstract machines (& supplies their parameters)
which are incorporated into the extending machine.
In M2 INCLUDES M1:
▶The “native” variables of M2 are those defined in M2’s VARIABLES
clause.
▶Similarly, the native sets & constants are those defines in M2’s SETS &
CONSTANTS clauses.
▶The included variables of M2 are the native & included variables of M1.
▶Similarly for sets & constants.
6SENG005W Week 9: Structuring B Specifications
14/57

#### L8-15
The PROMOTES Clause
In some situations it is desirable to promote some operations of an included
machine to become operations of the including machine, but not to promote
all of them.
The PROMOTES clause lists all of those operations which should be promoted
to the interface of the including machine.
Since these operations are now operations of the including machine, they
MUST be shown to preserve that machine’s invariant.
For example:
Safes
MACHINE Safes
INCLUDES
Keys, Locks
PROMOTES
opendoor, lockdoor
/* promoted from "Locks" */
closedoor
/* promoted from "Doors" */
6SENG005W Week 9: Structuring B Specifications
15/57

#### L8-16
PROMOTES Clause
In M2 the use of the following PROMOTES clause results in the Structure
diagram given in Figure 9.4.
MACHINE M2
INCLUDES M1
PROMOTES M1_Op1, M1_Op2
/* But NOT M1_Op3 or M1_Op4 */
Figure : 9.4 Structure Diagram of M2 PROMOTES M1 Op1, M1 Op2
6SENG005W Week 9: Structuring B Specifications
16/57

#### L8-17
The EXTENDS Clause
EXTENDS is a special case of INCLUDES.
In M2 EXTENDS M1:
▶All operations of M1 are promoted to operations of M2, i.e. are visible.
▶All included variables of M1 may be directly read-accessed in operation
definitions of M2.
▶Included variables of M1 may be updated in M2 only by using M1’s native
operations.
▶M1’s operations can be used in the definition of an M2 operation.
▶The invariants of M1 becomes part of the invariant of M2.
▶Any clause of M2’s invariant (inherited or defined explicitly in M2) may
refer to included variables.
6SENG005W Week 9: Structuring B Specifications
17/57

#### L8-18
The EXTENDS Clause
The result of using
MACHINE M2
EXTENDS M1
is that all of the operations of M1 (M1_Op1 to M1_Op4) are promoted to
operations of M2, i.e. become part of M2’s interface.
Figure : 9.5 Structure Diagram of M2 EXTENDS M1
6SENG005W Week 9: Structuring B Specifications
18/57

#### L8-19
Using an Operation of an Included Machine
Operations of a machine that has been included (via INCLUDES) may be
used in operation definitions of the including machine.
When using, i.e. “calling”, these operations any formal parameters must be
replaced with the actual parameters.
For example, the Locks operation
opendoor( dd1 ) =
/* Locks operation */
PRE
dd1 : DOOR
&
status(dd1) = unlocked
THEN
opening( dd1 )
/* Doors operation */
END
uses the following operation from Doors using dd1 for dd0:
opening( dd0 ) =
/* Doors operation */
PRE
dd0 : DOOR
/* Precondition */
THEN
position( dd0 ) := open
END
6SENG005W Week 9: Structuring B Specifications
19/57

#### L8-20
Preconditions of Included Operation
The precondition of an included operation is included in its expansion.
Hence it will have to be true whenever the operation is called in order for
consistency to be obtained.
Hence the including machine:
Must guarantee that the precondition is true whenever the operation
is called.
For example, in the previous example of Locks opendoor operation calling
Doors opening operation, it must ensure that opening’s precondition:
dd0 : DOOR
/* opening’s Precondition. */
is true, at the point where it is called, with the actual parameter dd1 replacing
the formal parameter dd0.
So this must be true:
dd1 : DOOR
/* Precondition with parameter dd1. */
6SENG005W Week 9: Structuring B Specifications
20/57

#### L8-21
Problem of Included or Extended Operations
Invalidating a Machine’s INVARIANT
See the multiple machine example in the tutorial using 6 machines: M0 to M5.
In particular, the M2 machine:
▶M2 includes M0 & promotes 2 of its operations, &
▶M2’s invariant relates its variable & M0’s variable.
MACHINE M2
INCLUDES
M0
PROMOTES
set_M0_var_equal_M4_var,
M0_modify_M0_var
INVARIANT
M2_var : NAT
&
M0_var <= M2_var
But both of M0’s promoted operations could invalidate M2’s INVARIANT.
For example, the M0 operation:
M0_modify_M0_var = BEGIN
M0_var := M0_var + 100
END
could easily invalidate M2’s INVARIANT.
6SENG005W Week 9: Structuring B Specifications
21/57

#### L8-22
Ensuring Included or Extended Operations
Satisfy a Machine’s INVARIANT
So to ensure that M0’s M0_modify_M0_var operation does not invalidate
M2’s INVARIANT:
M0_var <= M2_var
The operation should not be promoted via PROMOTES, since its uncontrolled
execution can invalidate M2’s INVARIANT.
Solution: embed it inside an M2 operation that ensures that this cannot
happen by checking that M2’s INVARIANT will be true after it is executed.
M2 SAFE M0 modify M0 var
report <-- M2_SAFE_M0_modify_M0_var =
BEGIN
IF ( M0_var + 100 <= M2_var )
/* M2’s INVARIANT */
THEN
M0_modify_M0_var ||
/* M0’s Operation */
report := M2_INVARIANT_MAINTAINED
ELSE
report := WOULD_INVALIDATE_M2_INVARIANT
END
END
6SENG005W Week 9: Structuring B Specifications
22/57

#### L8-23
Summary: TopLevel Machine
Top Level
MACHINE
Top_Level
EXTENDS
Machine_One
INCLUDES
Machine_Two,
Machine_Three
PROMOTES
M_Two_Op_1,
/* But NOT M_Two_Op2 */
M_Three_Op_3, M_Three_Op_4
/* But NOT M_Three_Op1 or
M_Three_Op2 */
VARIABLES
var_1, var_2
...
END
Then no other machine may use EXTENDS or INCLUDES on Machine One,
Machine Two or Machine Three.
However, TopLevel may be included in some other machine.
6SENG005W Week 9: Structuring B Specifications
23/57

#### L8-24
TopLevel Machine Structure Diagram
Figure : 9.6 TopLevel Machine Structure Diagram
6SENG005W Week 9: Structuring B Specifications
24/57

#### L8-25
Week 9
PART III
Example 1: Safes B Specification
▶4 B machines,
▶INCLUDES & PROMOTES clauses.
6SENG005W Week 9: Structuring B Specifications
25/57

#### L8-26
Example 1: Safes Specification
This example is taken from Chapter 10 of Steve Schneider’s book.
It specifies the actions of locking & unlocking a collection of Bank safes, in
terms of doors, locks & keys.
The specification is constructed from four B machines:
▶Keys – records which keys are in a door & operations to insert & extract
a key from a door.
▶Doors – records which doors are open/closed & operations to open &
close a door.
▶Locks – records which doors are locked/unlocked & operations to open,
lock & unlock a door.
It “includes” the Doors machine.
▶Safes – combines the above machines & records which key unlocks
which door; & operations to insert & extract a key into a door; unlocking
a door.
Safes includes the Locks & Keys machines & promotes 3 operations.
6SENG005W Week 9: Structuring B Specifications
26/57

#### L8-27
Structure of Safes Specification
The Safes specification is defined by means of a collection of four B
machines: Safes, Keys, Locks & Doors.
The following diagram shows the INCLUDES relationship between the four
machines: Safes, Keys, Locks & Doors.
INCLUDES
INCLUDES
INCLUDES
Safes
Keys
Locks
Doors
Figure : 9.7 INCLUDES relationship for Safes Specification
6SENG005W Week 9: Structuring B Specifications
27/57

#### L8-28
ProB’s Safes Machine Hierarchy
Using ProB’s Visualize features a more detailed Safes Machine Hierarchy
can be produced.
Figure : 9.8 ProB’s generated Safes Machine Hierarchy
6SENG005W Week 9: Structuring B Specifications
28/57

#### L8-29
Doors Machines’ State
Doors State
MACHINE Doors
SETS
DOOR ;
POSITION = { open, closed }
VARIABLES
door_position
INVARIANT
door_position : DOOR --> POSITION
/* Total fn */
INITIALISATION
door_position := DOOR * { closed } /* All Doors closed */
▶There are a set of doors.
▶A door’s position is either open or closed.
▶Initially, all doors are closed.
6SENG005W Week 9: Structuring B Specifications
29/57

#### L8-30
Doors Machine’s Operations
Doors Operations
OPERATIONS
opening( dd0 ) =
PRE
dd0 : DOOR
THEN
door_position(dd0) := open
END ;
closedoor( dd0 ) =
PRE
dd0 : DOOR
THEN
door_position(dd0) := closed
END
END
/* Doors */
▶opening( dd0 ) – open a door.
▶closedoor( dd0 ) – close a door.
6SENG005W Week 9: Structuring B Specifications
30/57

#### L8-31
Keys Machine’s State
Keys
MACHINE
Keys
SETS
KEY
VARIABLES
keys_in
/* Set of keys in doors */
INVARIANT
keys_in <: KEY
/* Set of keys */
INITIALISATION
keys_in := {}
/* No key is in a door */
OPERATIONS
insertkey( kk0 ) =
PRE
kk0 : KEY
THEN
keys_in := keys_in \/ { kk0 }
END ;
removekey( kk0 ) =
PRE
kk0 : KEY
THEN
keys_in := keys_in - { kk0 }
END
END
/* Keys */
6SENG005W Week 9: Structuring B Specifications
31/57

#### L8-32
Locks Machine’s State
Locks
MACHINE
Locks
INCLUDES
Doors
/* Includes Doors machine */
PROMOTES
closedoor
/* Promotes Doors’s closedoor operation,
but NOT its opendoor operation. */
SETS
STATUS = { locked, unlocked }
VARIABLES
lock_status
INVARIANT
lock_status : DOOR --> STATUS &
door_position˜[ { open } ] <: lock_status˜[ { unlocked } ]
INITIALISATION
lock_status := DOOR * { locked }
6SENG005W Week 9: Structuring B Specifications
32/57

#### L8-33
Notes on the Locks Machine’s State
▶The Locks machine “includes” the Doors machine, i.e. it has access to
its state & its operations.
▶The Locks machine “promotes” the Doors machine’s “closedoor”
operation, i.e. it is added to Locks interface.
But it does not promote Doors’s “opendoor” operation, i.e. it is not
added to Locks interface.
▶The Locks machine keeps track of which doors are locked & unlocked
by means of the lock status total function.
Note: that the DOOR type set is used as its domain & is defined in the
included Doors machine.
▶The predicate in the Locks INVARIANT clause:
door_position˜[ {open} ] <: lock_status˜[ {unlocked} ]
means that the “open” doors are a subset or equal to the “unlocked”
doors.
In other words if a door is open then it must have been unlocked or
alternatively, that only an unlocked door can be open.
6SENG005W Week 9: Structuring B Specifications
33/57

#### L8-34
Locks Machine’s Operations
Locks Operations
OPERATIONS
opendoor( dd1 ) =
PRE
dd1 : DOOR
&
lock_status(dd1) = unlocked
THEN
opening(dd1)
/* Locks "calls" Doors operation */
END ;
unlockdoor( dd1 ) =
PRE
dd1 : DOOR
THEN
lock_status(dd1) := unlocked
END ;
lockdoor( dd1 ) =
PRE
dd1 : DOOR
&
door_position(dd1) = closed
THEN
lock_status(dd1) := locked
END
END
/* Locks */
6SENG005W Week 9: Structuring B Specifications
34/57

#### L8-35
Safes Machine
Safes
MACHINE
Safes
INCLUDES
Locks, Keys
PROMOTES
opendoor, lockdoor,
/* Locks Ops */
closedoor
/* Doors Op */
CONSTANTS
unlocks
PROPERTIES
unlocks : KEY >->> DOOR
/* Bijection */
INVARIANT
lock_status˜[ { unlocked } ] <: unlocks[ keys_in ]
▶The Safes machine “includes” the Locks & Keys machines, i.e. it has
access to their state & operations.
▶Safes “promotes” – Locks’ operations: “opendoor”, “lockdoor” &
Doors’ operation: “closedoor”.
▶The invariant means that the “unlocked” doors, i.e.
lock_status˜[{unlocked}], are a subset or equal to the doors that
“have their key currently inserted”, i.e. unlocks[keys_in].
6SENG005W Week 9: Structuring B Specifications
35/57

#### L8-36
Safes Machine’s Operations (I)
Safes Operations (I)
OPERATIONS
insert( kk, dd ) =
PRE
kk : KEY & dd : DOOR & unlocks(kk) = dd
THEN
insertkey(kk)
/* Safes "calls" Keys operation */
END ;
extract( kk, dd ) =
PRE
kk : KEY
&
dd : DOOR
&
unlocks(kk) = dd
&
lock_status(dd) = locked
THEN
removekey(kk)
/* Safes "calls" Keys operation */
END ;
▶insert( kk, dd ) – insert the key in the door if it unlocks it.
▶extract( kk, dd ) – extract the key from the door if it unlocks it &
the door is locked.
6SENG005W Week 9: Structuring B Specifications
36/57

#### L8-37
Safes Machine’s Operations (II)
Safes Operations (II)
unlock( dd ) =
PRE
dd : DOOR
&
unlocks˜(dd) : keys_in
THEN
unlockdoor(dd)
END ;
quicklock( dd ) =
PRE
dd : DOOR
&
door_position(dd) = closed
THEN
lockdoor( dd )
||
removekey( unlocks˜(dd) )
END
END
/* Safes */
▶unlock( dd ) – if the key is in the door’s lock then unlock it.
▶quicklock( dd ) – if the door is closed then lock it & remove the key.
6SENG005W Week 9: Structuring B Specifications
37/57

#### L8-38
ProB’s Safes Initial State
Using ProB’s Visualize features the Safes system’s initial state can be
produced.
Figure : 9.8 ProB’s generated Safes Initial State
6SENG005W Week 9: Structuring B Specifications
38/57

#### L8-39
Structure Diagram for Safes Machine
opendoor
closedoor
opening
lockdoor
unlocks
CONSTANTS
extract
quicklock
unlockdoor
unlock
insert
removekey
insertkey
VARIABLES
keys_in
MACHINE Keys
lock_status
VARIABLES
door_position
VARIABLES
MACHINE Doors
MACHINE Locks
MACHINE Safes
Figure : 9.10 Structure Diagram of Safes Machine
6SENG005W Week 9: Structuring B Specifications
39/57

#### L8-40
Week 9
PART IV
Structuring a B Specification using:
SEES & USES
6SENG005W Week 9: Structuring B Specifications
40/57

#### L8-41
B Machine “Structuring Clauses”(II)
There are two structuring clauses that allow one B machine M2 to use
another machine M1 without control over it – SEES & USES.
SEES Clause:
MACHINE M2
SEES M1
▶Machine M2 has “read access” of M1’s state, i.e. its
variables.
▶BUT M2 cannot alter M1’s state.
▶BUT M2 cannot be dependent on M1’s state.
USES Clause:
MACHINE M2
USES M1
▶Same relationship as the SEES clause.
▶EXCEPT that machine M2’s state can be dependent on
M1’s state.
6SENG005W Week 9: Structuring B Specifications
41/57

#### L8-42
B Machine “M2 SEES M1” Clause
The features of the SEES clause are:
▶When a machine M2 sees another machine M1, it refers to this machine
& has read access to its data: sets, constants & variables.
▶M1’s variables may be read directly in M2’s initialisation & operation
definitions, but M2 cannot refer to them in its invariant.
▶This means that the “seeing” machine M2’s state cannot be dependent
on the “seen” machine M1’s state.
▶Also the “seeing” machine can ONLY use (call) the operations which do
not modify the “seen” machine’s state, i.e. M2 can only use M1’s enquiry
operations in the definition of its operations.
▶The “seen” machine is not under the control of the “seeing” machine,
unlike with INCLUDES & EXTENDS.
▶SEES is often used to allow many machines within a specification to
“share”/”see” (refer to) a particular component (machine).
6SENG005W Week 9: Structuring B Specifications
42/57

#### L8-43
SEES Diagram
M2 SEES M1
Note there is no link between M2’s INVARIANT & M1’s VARIABLES, i.e. M2’s
state cannot be related to M1’s state.
Figure : 9.12 M2 SEES M1 Structure Diagram
6SENG005W Week 9: Structuring B Specifications
43/57

#### L8-44
B Machine “USES” Clause
The features of the USES clause are:
▶It is a generalisation of the SEES relationship & the “using” machine has
the same access to the “used” machine.
▶IN ADDITION, unlike with the SEES clause, the “using” machine can
refer to the “used” machine’s state variables in its invariant.
▶This means that USES is used to capture a relationship between the
states of two different machines.
▶That is, the “using” machine’s state is related to or dependant on the
“used” machine’s state.
6SENG005W Week 9: Structuring B Specifications
44/57

#### L8-45
USES Diagram
M2 USES M1
Note there is a link between M2’s INVARIANT & M1’s VARIABLES, i.e. M2’s
state can be related to M1’s state.
Figure : 9.12 M2 USES M1 Structure Diagram
6SENG005W Week 9: Structuring B Specifications
45/57

#### L8-46
The USES Clause
When M2 USES M1 this means that:
▶M2 has read-access to the variables of M1.
▶M2 may call the enquiry operations of M1, those operations that do not
change its state.
(This may be statically checked.)
▶M2 cannot call the operations that change the state of M1.
▶M2 may also refer to the state variables of M1 in its INVARIANT.
(Represented by the arrow linking M2’s INVARIANT to M1’s VARIABLES
in Figure 9.12.)
▶This means that even though M2 does not have control over the state of
M1 it still requires a particular relationship between the variables of the
two machines.
▶M1’s variables become “used variables” of M2.
This means they may appear in the INVARIANT of M2 & on the right
hand side of assignments in initialisation & operation definitions.
▶A machine may appear in a number of USES clauses of other machines.
6SENG005W Week 9: Structuring B Specifications
46/57

#### L8-47
SEES vs. USES
The differences between “M2 SEES M1” & “M2 USES M1”:
▶In M2 SEES M1 the variables of M1 cannot appear in the invariant of M2.
▶This means that there are no parts of the invariant of M1 that need to
be “passed up” the hierarchy of abstract machines to M2.
▶But, in M2 USES M1 the variables of M1 can appear in the invariant of
M2.
▶This means that there are parts of the invariant of M1 that do need to
be “passed up” the hierarchy of abstract machines to M2.
▶In the M2 SEES M1 Structure diagram there is no link between M2’s
INVARIANT & M1’s VARIABLES.
▶But, in the M2 USES M1 Structure diagram there is a link between M2’s
INVARIANT & M1’s VARIABLES.
6SENG005W Week 9: Structuring B Specifications
47/57

#### L8-48
Week 9
PART V
Example 2: Registrar B Specification
▶3 B machines,
▶Uses clauses: USES, EXTENDS, INCLUDES &
PROMOTES.
6SENG005W Week 9: Structuring B Specifications
48/57

#### L8-49
Example 2: Registrar Machines
This example is taken from Steve Schneider’s book pages 168–171.
It specifies the actions of a Registrar: registering births, deaths & marriages.
The Registrar specification is defined by means of a collection of three B
machines: Life, Marriage & Registrar.
▶The Life machine deals with births & deaths.
▶The Marriage machine deals with marriages, divorce & who’s married
to who.
It “uses” the Life machine, i.e. it USES Life, so it has read access to
its state.
▶The Registrar machine combines the above machines & defines a
“dies” operation that takes into account marriage.
Registrar includes the Life machine & extends the Marriage
machine, i.e. INCLUDES Life, EXTENDS Marriage.
Figure 9.13 shows the EXTENDS, INCLUDES & USES relationship between
the three machines.
6SENG005W Week 9: Structuring B Specifications
49/57

#### L8-50
ProB’s Registrar Machine Hierarchy
Using ProB’s Visualize features a more detailed Safes Machine Hierarchy
can be produced.
Figure : 9.13 ProB’s generated Registrar Machine Hierarchy
6SENG005W Week 9: Structuring B Specifications
50/57

#### L8-51
Life Machine’s State
Life
MACHINE
Life
SETS
PERSON ;
SEX = { boy, girl }
VARIABLES
male, female
INVARIANT
male <: PERSON & female <: PERSON &
male /\ female = {}
INITIALISATION
male := {} || female := {}
The Life machine records the births & deaths of males & females.
The invariant means that no one is both male & female.
6SENG005W Week 9: Structuring B Specifications
51/57

#### L8-52
Life Machine’s Operations
Life Operations
OPERATIONS
born( pp, sex ) =
PRE
pp : PERSON & pp /: (male \/ female) & sex : SEX
THEN
IF
( sex = boy )
THEN
male
:= male
\/ { pp }
ELSE
female := female \/ { pp }
END
END ;
die( pp ) =
PRE
pp : PERSON
&
pp : ( male \/ female )
THEN
IF
( pp : male )
THEN
male
:= male
- { pp }
ELSE
female := female - { pp }
END
END
END
/* Life */
6SENG005W Week 9: Structuring B Specifications
52/57

#### L8-53
Marriage Machine’s State
Marriage
MACHINE
Marriage
USES
Life
/* "read" access to state */
VARIABLES
marriage
INVARIANT
marriage : male >+> female /* Injective */
INITIALISATION
marriage := {}
OPERATIONS
wedding( mm, ff ) =
PRE
mm : male
&
mm /: dom(marriage)
&
ff : female
&
ff /: ran(marriage)
THEN
marriage(mm) := ff
END ;
▶Marriage machine “uses” the Life machine, i.e. it has read access to
male & female, but it does not control it, i.e. it cannot alter their values.
▶The machine’s invariant means that a person can only be married to one
person at a time.
6SENG005W Week 9: Structuring B Specifications
53/57

#### L8-54
Marriage Machine’s Operations
Marriage Operations
part( mm, ff ) =
PRE
mm : male
&
ff : female
&
mm |-> ff : marriage
THEN
marriage := marriage - { mm |-> ff }
END ;
pp <-- partner( pp ) =
PRE
pp : PERSON
&
pp : dom(marriage) \/ ran(marriage)
THEN
IF ( pp : dom(marriage) ) /* pp is husband */
THEN
pp := marriage(pp)
/* wife */
ELSE
pp := marriage˜(pp)
/* husband */
END
END
END
/* Marriage */
6SENG005W Week 9: Structuring B Specifications
54/57

#### L8-55
Registrar Machine
Registrar
MACHINE
Registrar
EXTENDS
Marriage
/* All operations promoted */
INCLUDES
Life
PROMOTES
born
/* Promotes Life’s "born" operation,
but not "die" operation. */
OPERATIONS
dies( pp ) =
PRE
pp : PERSON
&
pp : male \/ female
THEN
die( pp )
/* Calls Life’s "die" */
||
IF
( pp : dom(marriage) )
/* husband died */
THEN
part( pp, marriage(pp) )
/* Marriage’s "part" */
ELSIF ( pp : ran(marriage) )
/* wife died */
THEN
part( marriage˜(pp), pp ) /* Marriage’s "part" */
END
END
END /* Registrar */
6SENG005W Week 9: Structuring B Specifications
55/57

#### L8-56
ProB’s Example Registrar State
Using ProB’s Visualize features an example of a Registrar state after:
birth of 2 males & 2 females, and 2 marriages.
Figure : 9.14 ProB’s generated Registrar Example State
6SENG005W Week 9: Structuring B Specifications
56/57

#### L8-57
Structure Diagram for Registrar Machine
Figure : 9.15 Registrar’s Structure Diagram
6SENG005W Week 9: Structuring B Specifications
57/57

### AMN — AMN notation summary sheet

#### AMN-01
6SENG005W Formal Methods
Summary of the
B-Method’s
Abstract Machine Notation (AMN)
6SENG005W Summary: B’s Abstract Machine Notation (AMN)
1/16

#### AMN-02
B-Method’s Abstract Machine Notation (AMN)
The B-Method’s notation (mathematical symbols, pseudo-code and B
machines) is called Abstract Machine Notation (AMN).
The two B tools used on the module Atelier B and ProB require ASCII
versions of B’s AMN.
The following tables present AMN in two versions: a “pretty printed” symbol
version & an ASCII version that is machine readable by the two B tools.
1. Numbers
2. Sets
3. Logic
4. Ordered Pairs & Relations
5. Functions
6. Sequences
7. B Machine “clauses”
6SENG005W Summary: B’s Abstract Machine Notation (AMN)
2/16

#### AMN-03
AMN: Number Types & Operators
B Symbol
ASCII
Description
N
NAT
Set of natural numbers from 0
N1
NAT1
Set of natural numbers from 1
Z
INTEGER
Set of integers
pred(x)
pred(x)
predecessor of x
succ(x)
succ(x)
successor of x
x + y
x + y
x plus y
x −y
x - y
x minus y
x × y
x * y
x multiply y
x ÷ y
x / y
x divided by y
x mod y
x mod y
remainder after x divided by y
x b y
x ** y
x to the power y, xy
min(A)
min( A )
minimum number in set A
max(A)
max( A )
maximum number in set A
x .. y
x .. y
range of numbers from x to y inclusive
6SENG005W Summary: B’s Abstract Machine Notation (AMN)
3/16

#### AMN-04
AMN: Number Relations
B Symbol
ASCII
Description
x = y
x = y
x equal to y
x̸ = y
x /= y
x not equal to y
x < y
x < y
x less than y
x ≤y
x <= y
x less than or equal to y
x > y
x > y
x greater than y
x ≥y
x >= y
x greater than or equal to y
6SENG005W Summary: B’s Abstract Machine Notation (AMN)
4/16

#### AMN-05
AMN: Set Deﬁnitions
B Symbol
ASCII
Description
x ∈A
x : A
x is an element of set A
x /∈A
x /: A
x is not an element of set A
∅, { }
{}
Empty set
{ 1 }
{ 1 }
Singleton set (1 element)
{ 1, 2, 3 }
{ 1, 2, 3 }
Set of elements: 1, 2, 3
x .. y
x .. y
Range of integers from x to y inclusive
P(A)
POW(A)
Power set of A
card(A)
card(A)
Cardinality, number of elements in set A
6SENG005W Summary: B’s Abstract Machine Notation (AMN)
5/16

#### AMN-06
AMN: Set Operators & Relations
B Symbol
ASCII
Description
A ∪B
A \/ B
Union of A and B
A ∩B
A /\ B
Intersection of A and B
A −B
A - B
Set subtraction of A and B
S AA
union( AA )
Generalised union of a set of
sets AA
T AA
inter( AA )
Generalised intersection of a set
of sets AA
A ⊆B
A <: B
A is a subset of or equal to B
A̸ ⊆B
A /<: B
A is not a subset of or equal to
B
A ⊂B
A <<: B
A is a strict subset of B
A̸ ⊂B
A /<<: B
A is not a strict subset of B
{x|x ∈TS ∧C}
{ x | x : TS & C }
Set comprehension
6SENG005W Summary: B’s Abstract Machine Notation (AMN)
6/16

#### AMN-07
AMN: Logic
B Symbol
ASCII
Description
¬P
not P
Logical negation (not) of P
P ∧Q
P & Q
Logical and of P, Q
P ∨Q
P or Q
Logical or of P, Q
P ⇒Q
P => Q
Logical implication of P, Q
P ⇔Q
P <=> Q
Logical equivalence of P, Q
∀xx · (P ⇒Q)
!(xx).(P => Q)
Universal quantiﬁcation of xx
over (P ⇒Q)
∃xx · (P ∧Q)
#(xx).(P & Q)
Existential quantiﬁcation of xx
over (P ∧Q)
TRUE
TRUE
Truth value TRUE.
FALSE
FALSE
Truth value FALSE
BOOL
BOOL
Set
of
boolean
values
{ TRUE, FALSE }
bool(P)
bool(P)
Convert predicate P into BOOL
value
6SENG005W Summary: B’s Abstract Machine Notation (AMN)
7/16

#### AMN-08
AMN: Ordered Pairs & Relations
B Symbol
ASCII
Description
X × Y
X * Y
Cartesian product of X and Y
(x, y),
x |-> y
Ordered pair
x 7→y
x |-> y
Ordered pair, (maplet)
prj1(S, T)(x, y)
prj1(S,T)(x, y)
Ordered pair projection function
prj2(S, T)(x, y)
prj2(S,T)(x, y)
Ordered pair projection function
P(X × Y )
POW(X * Y)
Set of relations between X and Y
X ↔Y
X <-> Y
Set of relations between X and Y
dom(R)
dom(R)
Domain of relation R
ran(R)
ran(R)
Range of relation R
6SENG005W Summary: B’s Abstract Machine Notation (AMN)
8/16

#### AMN-09
AMN: Relations Operators
B Symbol
ASCII
Description
A ◁R
A <| R
Domain restriction of R to the set A
A ◁−R
A <<| R
Domain subtraction of R by the set A
R ▷B
R |> B
Range restriction of R to the set B
R ▷−B
R |>> B
Range anti-restriction of R by the set B
R[B]
R[B]
Relational Image of the set B of relation R
R1 ◁−R2
R1 <+ R2
R1 overridden by relation R2
R ; Q
R ; Q
Forward Relational composition
id(X)
id(X)
Identity relation
R−1
R˜
Inverse relation
Rn
iterate(R,n)
Iterated Composition of R
R+
closure1(R)
Transitive closure of R
R∗
closure(R)
Reﬂexive-transitive closure of R
6SENG005W Summary: B’s Abstract Machine Notation (AMN)
9/16

#### AMN-10
AMN: Functions
B Symbol
ASCII
Description
X 7→Y
X +-> Y
Partial function from X to Y
X →Y
X --> Y
Total function from X to Y
X
7↣Y
X >+> Y
Partial injection from X to Y
X ↣Y
X >-> Y
Total injection from X to Y
X 7↠Y
X +->> Y
Partial surjection from X to Y
X ↠Y
X -->> Y
Total surjection from X to Y
X ↣
↠Y
X >->> Y
(Total) Bijection from X to Y
f ◁−g
f <+ g
Function f overridden by function g
6SENG005W Summary: B’s Abstract Machine Notation (AMN)
10/16

#### AMN-11
AMN: Sequences
B Symbol
ASCII
Description
[ ]
[]
Empty Sequence
[ e1 ]
[ e1 ]
Singleton Sequence
[ e1, e2 ]
[ e1, e2 ]
Constructed (enumerated) Sequence
seq(X)
seq( X )
Set of Sequences over set X
seq1(X)
seq1( X )
Set of non-empty Sequences over set X
iseq(X)
iseq( X )
Set of injective Sequences over set X
iseq1(X)
iseq1( X )
Set of non-empty injective Sequences over
set X
size(s)
size( s )
Size (length) of Sequence s
6SENG005W Summary: B’s Abstract Machine Notation (AMN)
11/16

#### AMN-12
AMN: Sequences Operators
B Symbol
ASCII
Description
s ⌢t
sˆt
Concatenation of Sequences s & t
e →s
e -> s
Append element e to front of sequences s
s ←e
s <- e
Append element e to tail of sequences s
rev(s)
rev( s )
Reverse of sequence s
first(s)
first( s )
First element of sequence s
last(s)
last( s )
Last element of sequence s
front(s)
front( s )
Front of sequence s, excluding last element
tail(s)
tail( s )
Tail of sequence s, excluding ﬁrst element
conc(SS)
conc(SS)
Concatenation of sequence of sequences SS
s ↑n
s /|\ n
Take ﬁrst n elements of sequence s
s ↓n
s \|/ n
Drop ﬁrst n elements of sequence s
6SENG005W Summary: B’s Abstract Machine Notation (AMN)
12/16

#### AMN-13
B AMN Operation Statements
Operation Statements
xx := E
xx1, xx2, .., xxn := E1, E2, .., En
skip
BEGIN S END
PRE PC THEN S END
IF ( B ) THEN S END
IF ( B ) THEN S ELSE T END
IF ( B1 ) THEN S ELSIF ( B2 ) THEN T ELSE U END
CASE E OF EITHER
val1 THEN S1
OR
val2 THEN S2
OR
val3 THEN S3
...
ELSE Sn
END
S || T
6SENG005W Summary: B’s Abstract Machine Notation (AMN)
13/16

#### AMN-14
B Machine Clauses I
Name
MACHINE Name( mparam1, ..., mparamN )
CONSTRAINTS
CP1 & CP2 & ..... & CPn
SETS
SS1 ; SS2 ; ... ; SSn
CONSTANTS
C1, C2, ... , Cn
PROPERTIES
PR1 & PR2 & ... & PRn
VARIABLES
var1, var2, ..., varn
INVARIANT
INV1 & INV2 & ... & INVn
INITIALISATION
var1, ..., varn
:=
val1, ..., valn
OPERATIONS
output1, .., outputM <-- operation_1( param1, .., paramN )
=
PRE
PreCondition
THEN
Substitution
END
...
END
6SENG005W Summary: B’s Abstract Machine Notation (AMN)
14/16

#### AMN-15
B Machine Clauses II
Clause
Purpose
MACHINE
declaration of the abstract machine’s name and the list of
eventual parameters of the machine
INCLUDES
when an abstract machine includes another abstract machine it
integrates the data of the included machine
PROMOTES
when an abstract machine includes another abstract machine
it can use the PROMOTES clause to selectively add any of its
operations to its interface, by promoting them.
EXTENDS
when an abstract machine extends another abstract machine it
integrates the data of the included machine & makes all of its
operations part of its interface.
SEES
when a component sees an abstract machine, it refers to this
machine and can consult its data and use the operations which
do not modify these data.
USES
is a generalisation of the SEES relationship & the using machine
has the same access to the used machine.
Plus the using
machine can refer to the used machine’s state variables in its
invariant.
6SENG005W Summary: B’s Abstract Machine Notation (AMN)
15/16

#### AMN-16
B Machine Clauses III
Clause
Purpose
CONSTRAINTS
declaration of the properties of the abstract machine’s
parameters
SETS
declaration of deferred and enumerated sets
CONSTANTS
declaration of constants
PROPERTIES
declaration of the sets’s & constants’s types & properties
DEFINITIONS
declaration of textual deﬁnitions which will be expanded
in the component before any further analysis
VARIABLES
declaration of variables
INVARIANT
declaration of invariant properties of the variables
INITIALISATION
initialisation of variables
OPERATIONS
declaration of the operations in the form of a header and
body
6SENG005W Summary: B’s Abstract Machine Notation (AMN)
16/16

### X2 — Week 2 · Lecture 2 exercise (Library)

#### X2-01
Lecture Exercise – Library Management
Create a B-Method abstract machine named LibraryManagement to model a simple library
management system.
Requirements
1.
Create an abstract machine named LibraryManagement.
2. Create an enumerated set named BOOKS containing a suitable number of books.
3. Create two variables:
o
availableBooks
o
borrowedBooks
4. Define the types of availableBooks and borrowedBooks and specify an invariant to
ensure that:
o
Both variables contain only books from the BOOKS set.
o
A book cannot be both available and borrowed at the same time.
5. Initialize the variables so that initially:
o
All books are available.
o
No books are borrowed.
6. Define the following operations:
a. borrowBook
o
Decide whether a parameter is required.
o
Define the appropriate preconditions.
o
Move the selected book from the available books to the borrowed books.
b. returnBook
o
Decide whether a parameter is required.
o
Define the appropriate preconditions.
o
Move the selected book from the borrowed books to the available books.
c. noOfBooksBorrowed
o
Decide whether a parameter is required.
o
Return the current number of borrowed books.
7. Execute the operations and verify that the state of the machine changes correctly.

#### X2-02
Considerations
When defining each operation, consider:

What parameters are required?

What preconditions should be specified?

What changes should occur to the machine variables after the operation?

How can you ensure that the invariant remains true after every operation?

### PR — Week 2 · PaperRound B machine handout

#### PR-01
Module:
6SENG005W Formal Methods
Module Leader:
Klaus Draeger/P Howells
(email: K.Draeger/P.Howells@westminster.ac.uk)
Tutorial Exercises: 1
Subject:
PaperRound B Speciﬁcation & B tools Atelier B & ProB
Date:
Week 02
1
B Speciﬁcation of a PaperRound
This is a (partial) speciﬁcation of a simple a paper round manager system.
MACHINE PaperRound
VARIABLES
houseNumbers
INVARIANT
houseNumbers ⊆N1
INITIALISATION
houseNumbers := { }
OPERATIONS
addNewHouse( newHouse ) =
PRE
newHouse ∈N1 ∧newHouse /∈houseNumbers
THEN
houseNumbers := houseNumbers ∪{ newHouse }
END ;
numbHouses ←howManyHouses =
BEGIN
ans := card( houseNumbers )
END
END
1

#### PR-02
1.1
Explanatory Notes
1. PaperRound is the name of this B speciﬁcation. It is an example of a B
abstract machine.
2. It keeps track of houses that receive paper deliveries by recording the house
numbers using the state variable houseNumbers.
houseNumbers holds values that are sets of natural mumbers, i.e. subsets
of { 1, 2, 3, . . . }.
So a possible value could be: houseNumbers = { 1, 24, 37, 59 }.
3. PaperRound has two operations that allow its state to be manipulated.
4. Operation addNewHouse — adds the number of a house that wants to have
papers delivered.
The house number of the new house is passed into the operation using the
parameter newHouse.
5. Operation howManyHouses — is an enquiry operation that returns the
number of houses that currently have a paper delivered to them.
For example, if houseNumbers = { 1, 24, 37, 59 } then
howManyHouses will return 4.
2

### T2 — Week 2 · Tutorial 2

#### T2-01
Week 02 Tutorial
PaperRound_B-Machine.pdf

#### T2-02
6SENG005W Formal Methods
Week 02 Tutorial: Exercises using the B Tools Atelier B & ProB
B-Method Tools: Atelier B & ProB
The first lab session is intended to introduce you to the B tools Atelier B & ProB and to B's Abstract Machine Notation (AMN).
You will be required to type in the PaperRound abstract machine into Atelier B.
Next you should syntax & type check it using Atelier B & finally animate it using ProB.
You should refer to the tool's manuals.
Accessing B Tools
Atelier B & ProB are installed on the University's Windows PCs, they are accessible from the AppsAnywhere application.
Exercise 1.1
Setting up & using the Atelier B tool & creating a "workspace".
1. Start the Atelier B tool from the AppsAnywhere application.
2. Start by creating a "workspace" for all your B specification projects.
Using Window's Explorer create a directory/folder in your H: Home Drive directory to be used as your B specification "workspace".
Next, create the "workspace" from the Atelier B "Atelier B > New > Workspace" menu.
Use the "Browse" option to select the directory/folder you just created on your H: drive.
3. Next set the "Default Project Directory" (place where B specification projects are created) to be the "workspace" you have just created.
Set the "Default Project Directory" from the Atelier B "Atelier B > Preferences" menu.
Select the "Project" tab, then use the "Browse" option to select the same "workspace" directory/folder you just created on your H: drive.
Finally, select "Software Development"
Exercise 1.2
Create a "Project" for your new B specification, i.e. PaperRound.
1. Do this from the Atelier B "Atelier B > New > Project" menu.
Type in a "Project Name"
Select "Project Type" as "Software Development".
2. Then add components to your B specification, i.e. a B MACHINE that makes up the system specification.
Do this from the Atelier B "Atelier B > New > Component" menu.
Type in a new component name, in this case it should be just PaperRound, you do not need to type in the ".mch".
3. If everything has worked correctly you should see an orange box with "PaperRound" in it.
4. To begin typing the PaperRound specification in just "double-click" the "orange PaperRound" box.
Exercise 1.3
Using the Atelier B built in editor to type in the PaperRound/I> specification.
You should create it in a file called
PaperRound.mch
You will need to convert the B symbols into their ASCII equivalent, see the first lecture & the B symbols listed in Atelier B in the right tab.
Exercise 1.4
Syntax & Type Checking the specification , using the Atelier B tool.
You can either syntax & type check the PaperRound specification as you type it in or after you have finished typing it in.
The Atelier B tool will type check it automatically immediately after you have saved any changes.

#### T2-03
Error messages will be displayed in the "Outline" sub-window & underlined in red in the specification.
Alternatively, you can "force" type checking by either:
pressing the blue circular "Tc" button at the top of the tool's main screen.
pressing Control-T, i.e. hold down the "Ctrl" (Control) key & at the same time press the "T" key.
Exercise 1.5
Once the PaperRound machine has been syntax & type checked & there are no errors, you can animate it using the ProB animator.
In summary the steps are as follows:
1. To do this start the ProB animator tool from the AppsAnywhere application.
2. Then open the PaperRound.mch file you created in Atelier B.
You can open the PaperRound.mch file from the "File > Open" menu, by using the "Browse" option.
3. If there are no errors then you should see:
The specification in the top window.
In the bottom "Enabled operations" window, you should see - INITIALISATION({}) .
4. To begin the animation "double-click" on INITIALISATION({}) .
5. You can now animate the PaperRound machine by "double-clicking" any of the operations that are listed there.
6. Note that only operations that are enabled for the current state are listed in this window.
7. Try all of the actions out & see what happens.
Exercise 1.6
Add an enquiry operation
      ans <-- getsPapers( houseNumber )
that checks if the housenumber has papers delivered to it.
If it does then it outputs the number 1.
Hint: this operation can be defined by combining:
the "PRE-THEN-END" of the addNewHouse( newHouse ) operation,
the condition to use in the "PRE" part is to check if newHouse is the correct type and that it is in the "houseNumbers".
in the "THEN" part using the results variable "ans" like numbHouses in the howManyHouses operation.
Exercise 1.7
Add an operation
      cancelPapers( houseNumber )
this cancels paper deliveries for thsi house by deleting house's number from the set of house numbers that are delivered to.
Hint: this operation can be defined by combining:
Think about what must be true about the house number for it to be deleted. (Pre-condition)
What effect should this operation have, i.e. what effect does it have. (Post-condition)
This has the opposite effect to the addNewHouse( newHouse ) operation.
Last updated: 2/10/2022

### Q1 — Week 2 · Weekly ICT questions 1

#### Q1-01
Tutorial 1
Questions
1.  Consider the following sets.
A = {1,2,3,4,5,6,7,8,9,10}
B ⊂ A & B = {2,4,6,8,10}
C ⊂ A & C = {3,4,5,6}
Evaluate the following expressions. [2 marks each]
a) B ∧ C
b) A − B
c) card(B * C)
d) card({B,C})
e) POW(C)
2.  Consider the following sets.
Power = {21, 31, 22, 33, 52, 72, 13}
Prime <: Power & Prime = {21, 31}
Odd <: Power & Odd = {31, 33, 52, 72, 13}
(a) Prime ∧ Odd
(b) Odd − Prime
(c) card(Prime ∧ Odd)
(d) card(Prime ∨ Odd)
(e) card({Prime,Odd})
- END OF QUESTIONS -
Answers
1.
a) B ∧ C [Intersection of B and C]
B ∧ C = {4,6}
b) A − B [Difference between A and B]
A − B = {1,3,5,7,9}
c) card(B * C) [Cartesian product of B and C]
B×C = { (b,c) | b∈B, c∈C }
B×C = {(2,3), (2,4), (2,5), (2,6), (4,3), (4,4), (4,5), (4,6), (6,3), (6,4), (6,5),
(6,6), (8,3), (8,4), (8,5), (8,6), (10,3), (10,4), (10,5), (10,6)}

#### Q1-02
Simple way : card(B×C) = 5×4 = 20
card(B * C) = 20
d) card({B,C}) [Cardinality of the set containing B and C as elements]
{B,C} = {{2,4,6,8,10}, {3,4,5,6}}
card({B,C}) = 2
e) POW(C)
POW(C) contains 24 = 16 elements
POW(C) = {{}, {3}, {4}, {5}, {6}, {3,4}, {3,5}, {3,6}, {4,5},
{4,6}, {5,6}, {3,4,5}, {3,4,6}, {3,5,6}, {4,5,6}, {3,4,5,6}}
2.
(a) Prime ∧ Odd (Intersection of Prime and Odd)
Prime ∧ Odd = {31}
(b) Odd − Prime (Difference between Odd and Prime)
Odd − Prime = {33, 52, 72, 13}
(c) card(Prime ∧ Odd) (Cardinality of the intersection of Prime and Odd)
card(Prime ∧ Odd) = 1
(d) card(Prime ∨ Odd) (Cardinality of the union of Prime and Odd)
Prime ∨ Odd = {21, 31, 33, 52, 72, 13}
card(Prime ∨ Odd) = 6
(e) card(Prime,Odd) [Cardinality of the set containing Prime and Odd as elements]
{Prime,Odd} = {{21, 31}, {31, 33, 52, 72, 13}}
card({Prime,Odd}) = 2

### TT — Week 3 · Example test table

#### TT-01
Example Test Table for PaperRound's add(new) operation
Operation &
Cases
 Values
Pre-Conditions
State
Post-Condition
Output
Values
Outcome
Parameters
Relevant State
Parameters
State
Step
new
houseNumbers
new : NAT1
houseNumbers <: NAT1
houseNumbers n/a
1.
1
{}
true
true
{ 1 }
success
2.
5
{1}
true
true
{ 1, 5 }
success
3.
10
{ 1, 5 }
true
true
{ 1, 5, 10 }
success
4.
0
{ 1, 5, 10 }
false
true
{ 1, 5, 10 }
PC failed
5.
-1
{ 1, 5, 10 }
false
true
{ 1, 5, 10 }
PC failed

### T3 — Week 3 · Tutorial 3

#### T3-01
Week 3 - Tutorial
Week-03_Example_Test_Table.docx
6SENG005W Formal Methods
Week 03 Tutorial
Extend & Develop Abstract Machines using B Tools
Introduction
In this tutorial you are required to use the two B tools Atelier B & ProB to extend & develop abstract machines.
Any exercises that are not completed during the tutorial can be done as independent study or in your next tutorial.
Exercise 3.1
This exercise extends the PaperRound.mch abstract machine used in the Week 02 tutorial.
Add the following operations to the PaperRound machine:
firsthouse: outputs the number of the first house in the street that currently has a paper delivered.
lasthouse: outputs the number of the last house that currently has a paper delivered.
haspaper: takes a house number as parameter & outputs a message to indicate if the house has a paper delivered or not.
stopdelivery: takes a house number as parameter & removes it form the set of houses that have paper deliveries.
It outputs a message to indicate that either:
- the house will no longer have a delivery, i.e. was removed successfully; or
- the house does not have a paper delivered, i.e not in the set.
Hint: you need to work out what the precondition for this operation is before you define it.
Try to syntax & type check the extended specification using Atelier B.
Exercise 3.2
Animate the extended PaperRound machine using Atelier B.
Ensure that all of the operations that you have added work correctly.
Do this systematically:
Produce a Test Table, i.e. a list of "test cases" to use to test each new operation, in terms of the parameter (house number) & the paper round machine's state (houseset). (See
example for the add operation above.)
Then add these "test cases" to the PaperRound.mch file as a comment at the end of the file.
Exercise 3.3
Add a second state variable to the PaperRound machine to keep track of the households that have magazines delivered.
You must decide:
What type this new variable should be.
What its initial value should be.
Syntax & type check the extended specification, using Atelier B.
Exercise 3.4
Add the following operations to the new PaperRound machine with the magazines state variable:
deliverMagazine: takes a house number as parameter & adds it to the houses that have a magazine delivered.
stopMagazine: takes a house number as parameter & removes it from the houses that have a magazine delivered.
deliveries: takes a house number as parameter & outputs a message to indicate what is delivered to this house.
stopAllDeliveries: takes a house number as parameter & removes it form the set of houses that have both a paper & magazine delivered.
It outputs a message to indicate that either:
- the house will no longer have either delivered; or
- there was a problem as it does not have both delivered.
You must syntax, type check & animate the extended specification, using Atelier B & ProB.
Exercise 3.5
After a few months the paper round manager realises that it is no longer profitable to deliver to customers that only want a magazine but no paper.
So a new rule is introduced that only customers that have a paper delivered can have a magazine delivered.
So now a house can have:
just a paper delivered, or
a paper & a magazine delivered,
but NOT just a magazine delivered.
So amend the PaperRound machine so that this new rule applies to all of its states.
(Hint: think about the relationship between the houses that have papers delivered & those that can have magazine delivered.)
Exercise 3.6
Animate this modified PaperRound machine with the new delivery rule using ProB.
You should discover that several of the operations that alter the state now no longer work properly or at all, i.e. are not "offered for selection" in ProB.
Identify these operations by "attempting" to animate them in ProB.
Then using :
ProB's analysis features &
by documenting these "bugs" in a Test Table, i.e. a list of the "test cases" that caused errors.
Identify the errors & modify the operations so that they work correctly, i.e. do not break the new delivery rule.
Exercise 3.7
Due to a high profile child exploitation court case, the paper round manager realises that he has been breaking the law, as the child doing the paper round is carrying too many
papers & magazines.
So he has to limit the number of houses that can have deliveries to just 10.
Amend the PaperRound machine (invariant & operations) so that it enforces this new requirement on its state.
Further add the following useful operation for the paper round manager:
howmanymore: outputs how many more deliveries can be added to the paper round.
Finally, syntax & type check the amended specification, using Atelier B, then animate & test the amended operations using ProB.

### Q2 — Week 3 · Weekly ICT questions 2

#### Q2-01
Tutorial 02
Question
Consider the following sets:
M ⊆ ℕ and M = { x | x : NAT & x <= 15 & x mod 3 = 0 }
N ⊆ ℕ and N = { y | y : NAT & y <= 15 & y mod 2 = 1 }
P = {{2,4},{4,6,8},{8,10,12}}
For each of the following statements, explain briefly what they mean and decide which
ones are true. [2 marks each]
a.  min(M) < max(N)
b.  ⋂P = {4}
c.  (3 : M) & (3 /: N)
d.  min(M) = min(N) or 3..9 <: N \/ M
e.  (M - N) /= (N - M)
- END OF QUESTIONS -
Answer
a. TRUE
Compares the minimum value of set M and the maximum value of set N. min(M)
= 0 and max(N) = 15, hence 0 < 15.
b. FALSE
Takes the generalized intersection of all sets in P. The common element in all
sets is {}, hence the intersection is an empty set.
c. FALSE
Checks if the number 3 belongs to both sets M and N. 3 ∈ M is true, but 3 ∉ N is
false.
d. FALSE
Checks if the minimum value of M is equal to the maximum value of N, or if the
range from 3 to 9 is a subset of the union of N and M. min(M)=0 and max(N)=15,
hence 0 ≠ 15, and (3..9) ⊆ N union M is also false since elements 4 and 8 are not
in N ∪ M.
e. TRUE
The elements in M that are not in N are different from the elements in N that are
not in M.

### A4 — Week 4 · Lecture activity (Favourites)

#### A4-01
Week 4 Lecture Activity
Write an Abstract Machine called Favourites with two sets, PEOPLE and COLOR. Create a
relation named favColor between PEOPLE and COLOR and initialize it with some values.
Implement the following operations:
1. addFavourite(person, color) – Adds a person's favourite color to the relation.
2. removeFavourites(person, color) – Removes a specific person–color pair from the
relation.
3. removeAllFavourites(person) – Removes all favourite colors associated with the
specified person.
4. getFavouriteColor(person) – Returns the favourite color or colors associated with the
specified person.
5. getPeople(color) – Returns the people associated with the specified color.
6. updateFavourites(person, color) – Updates the specified person's favourite color to the
given color, replacing their existing color association if necessary.
7. getPeopleWithColors(colors)- Returns all the maplets (person and color ) associated with
specific color

### T4 — Week 4 · Tutorial 4 (Noughts & Crosses)

#### T4-01
Week 4 tutorial
noughtsCrosses.mch
The mch file above contains a version of the "Noughts and Crosses" game we discussed at the end of
lecture 3.
We want to make the following changes:
Exercise 4.1: Introduce a new set of outcomes to represent the state of the game after a move. The
possibilities are: Noughts win, Crosses win, Draw, or Ongoing (game not over yet). Also introduce a variable
currentOutcome and make sure to give it a suitable invariant and initialisation.
Exercise 4.2: Introduce a variable turn to keep track of whose turn it is, with a suitable invariant and
initialisation.
Exercise 4.3: Introduce an operation res <-- placeSymbol( pp) to replace the placeNought and placeCross
operations. It should do the following:
• Fail if the square pp is already occupied or the game is already over.
• Otherwise
• Succeed
• place the current player's symbol in the square
• change the turn variable
• update the current outcome
Exercise 4.4: Introduce an operation reset which lets you start over.

### Q3 — Week 4 · Weekly ICT question 3

#### Q3-01
Tutorial 03
Question
MACHINE
ParkingLot
SETS
VEHICLES = {Car1, Car2, Car3, Car4, Car5, Car6, Car7, Car8}
CONSTANTS
MaxParkingSpots, QueueLimit
PROPERTIES
4 <= card(VEHICLES) &
MaxParkingSpots: NAT1 & MaxParkingSpots < card(VEHICLES) &
QueueLimit: NAT1 & QueueLimit <= (MaxParkingSpots * 3)
VARIABLES
parkedVehicles,// Vehicles currently parked
waitingQueue // Vehicles waiting to park
INVARIANT
parkedVehicles <: VEHICLES &
waitingQueue <: VEHICLES &
parkedVehicles /\ waitingQueue = {} &
card(parkedVehicles)<= MaxParkingSpots &
card(waitingQueue) <= QueueLimit
INITIALISATION
parkedVehicles:={} || waitingQueue:={}
END
Using “plain English” only, answer the following questions.
a) Explain the meaning of the three PROPERTIES predicates.
b) Explain the meaning of the five INVARIANT predicates.
-
END OF QUESTION
-

#### Q3-02
Answers
a)
1. There are at least four vehicles in the VEHICLES set.
2. The MaxParkingSpots is less than the total number of vehicles.
3. The QueueLimit can hold up to three times as many vehicles as there are parking
spots.
b)
1. parkedVehicles is a subset of the VEHICLES set.
2. waitingQueue is a subset of the VEHICLES set.
3. A vehicle can't be both parked and waiting at the same time.
4. The number of parked vehicles can't be more than the number of maximum
parking spots.
5. The number of vehicles in the queue can't be more than the queue's limit.

### EQ — Week 5 · Equivalence relation questions

#### EQ-01
Questions
Let A = {a, b, c} and R = {(a,a), (b,b), (c,c), (a,b), (b,a), (a,c), (c,a), (b,c), (c,b)}. Is R an
equivalence relation on A?
Let A = {1, 2, 3} and R = {(1,1), (2,2), (1,2), (2,1), (1,3), (3,1)}. Is R an equivalence relation on
A?
Let A = {1, 2, 3} and R = {(1,1), (2,2), (3,3), (1,2), (2,1), (2,3), (3,2), (1,3), (3,1)}. Is R an
equivalence relation on A?
Let A = {1, 2, 3} and R = {(1,1), (2,2), (3,3), (1,2)}. Is R an equivalence relation on A?
Let A = {1, 2, 3} and R = {(1,1), (2,2), (3,3), (1,2), (2,1), (1,3), (3,1)}. Is R an equivalence
relation?

### T5 — Week 5 · Tutorial 5 (Family)

#### T5-01
Tutorial 5
Family.mch
6SENG005W Formal Methods
Week 05 Tutorial: Functions in B
Introduction
These tutorial exercises refer to the notes for the Week 04 Lecture.
In this tutorial we will use a B machine that represents a family and illustrates how functions can
be used in a specification.
The Family specification is given in the Family.mch B machine.
It includes information about a family:
• the family members,
• for each family member their age and sex.
The specification also has the following operations:
• For someone to have a birthday -- HadBirthday.
• For some female to have a baby -- HadABaby.
• For someone to die, that is no longer be a member of the family - PersonDies.
• An enquiry that tests if there is someone in the family with a particular sex, -
 DoesAFamilyMemberHaveThisSex.
Exercise 5.1
1. Make sure you know the relevant lecture contents, including the AMN versions of the
Functions symbols.
2. See ProB's "Help" menu and the pdf notation summary.

#### T5-02
Exercise 5.2
Create a new B "Project" using Atelier B, then create a new "Component" and then paste
the Family into it.
Complete the
operations HadABaby, PersonDies and DoesAFamilyMemberHaveThisSex, then
make sure that there are no errors.
Exercise 5.3
Load the Family machine specification into ProB.
Animate it and execute the four operations:

      HadBirthday

      HadABaby

      PersonDies

      DoesAFamilyMemberHaveThisSex

Test both the successful and error cases of the operations.
After executing each operation check how the state has been modified.
Do this by use ProB's "Eval" terminal to check the values of the three state variables that make
up the state.
Also use the "Eval" terminal to test the truth value of each operation's:
• precondition
• IF statement conditions.
Exercise 5.4
Add a mapping to the Family's state that maps an individual to their unique Passport number.
Use the PASSPORT_NUMBER constant to represent the type of these numbers.

#### T5-03
The mapping's properties must be defined, and it should be initialised as appropriate.
Exercise 5.5
Add an operation for a family member getting their first passport - FirstPassport.
This operation inputs a person and a unique passport number for the person's new passport.
If the person is not a family member or the passport number has already been assigned to a
family member then it should report an error. Add appropriate reporting messages to
the REPORT set.
Test all of the cases of the FirstPassport operation.
Exercise 5.6
Add a similar operation but this one is when a family member is renewing their passport -
 RenewPassport.
This operation inputs a person and a new unique passport number, provided the person is a
family member, already has a passport then their passport number is changed to the new
number.
If the person is not a family member or the passport number is already in use by a family
member or the person doesn't have a passport then it should report an error.
Test all of the cases of the RenewPassport operation.
Exercise 5.7
Add a relation parentOf to the Family state that relates each family member to their children.
So for example, if Grandad is Paul's dad then the maplet
Grandad |-> Paul

would be a member of the parentOf relation, i.e.
Grandad |-> Paul : parentOf
This relation should be initialised as appropriate.

#### T5-04
This will be updated when the HadABaby operation is successful, then it needs to be updated
with the new mother/baby relationship.
And when someone in the family dies they need to be removed from the relation, both as a
parent (in domain) and as a child (in the range).
Exercise 5.8
Add a function myMum to the Family state that maps a person to their mother, if still alive.
What kind of function should this be?
Consider each of the possible options and think about what the implications are of each one in
relation to the family. (Make a note of your conclusions.)
So for example, if Mary is Joe's mum then the maplet
Joe |-> Mary

would be a member of the myMum function.
This function should be initialised as appropriate.
This will be updated when the HadABaby operation is successful, then it needs to be updated
with the new mother/baby relationship.
And when someone in the family dies they need to be removed from the function, both as a
child (in domain) and as a parent (in the range).
Exercise 5.9
Add an enquiry HasChildren to test if a family member has any children.
This enquiry inputs a person's name and tests if they have any children, if they do it outputs yes,
if not then it outputs no. Finally if they are not a family member then it replies Do not know.
Test all of the cases of the HasChildren operation.

### T7 — Week 7 · Tutorial 7 (Logic)

#### T7-01
Week 07 tutorial - Logic
Exercise 1:
For each of these formulas, figure out what they mean and whether they are true:
• !(x,y).(x:NAT1 & y:NAT1 & (x mod y)=0 => x>=y)
• !(x).(x:NAT1 => #(y).(y:NAT1 & x<y & y<2*x))
• #(x,y).(x:NAT1 & y:NAT1 & (x+1) mod y = 0 & (y+1) mod x = 0)
Exercise 2:
In this exercise we want to model a simplified version of the "mine sweeper" game. The player can guess
squares until they hit a mine; their score is the number of near misses(i.e. guesses which are next to a
mine). Starting with this incomplete machine:
MACHINE Minefield
DEFINITIONS
    adjacent(pp,qq) == // TO DO
CONSTANTS
    Grid, Mines
PROPERTIES
    Grid = (1..8)*(1..8) & Mines <: Grid & Mines = {(2,2),(1,5),(6,3),(4,7),(5,2)}
VARIABLES
    // All the guesses made so far, and the number of near misses
    guesses, nearMisses
INVARIANT
    guesses<:Grid & nearMisses:NAT
INITIALISATION
    guesses:={} || nearMisses:=0
END
Add the following missing parts:
• the definition of isAdjacent which should be true if points pp and qq are adjacent, i.e. their x
and y coordinates both differ by at most 1
• an operation gameOver which returns Yes if the set of guesses includes one of the mines,
and No otherwise (you will also need to add the set of responses)
• an operation makeGuess(pp) which
• fails if pp has already been guessed
• fails if a mine has been guessed
• otherwise succeeds, adding the new guess to the guesses set. If the guess is adjacent
to a mine, it also increases nearMisses.
Exercise 3:

#### T7-02
This machine represents a graph:
MACHINE Graph
DEFINITIONS
    symmetric(RR) == // TO DO
SETS
    Colours = {red, green, blue, purple}
CONSTANTS
    Vertices, Edges, Colourings, Degrees
PROPERTIES
    Vertices <: NAT1 & Vertices = 1..6 &
    Edges <: Vertices*Vertices & Edges = symmetric({(1,3),(1,4),(1,6),(2,3),(2,5),
(3,4),(3,6),(4,5),(5,6)}) &
    // TO DO: properties of Colourings and Degrees
Add the missing definition and properties:
• symmetric should complete a relation by adding the pairs going the other way, i.e. if RR
contains (2,7) then symmetric(RR) should contain (2,7) and (7,2).
• Colourings should contain all colourings of the graph, i.e. ways of assigning colours to all
vertices such that adjacent vertices never have the same colour.
• Degrees should assign to each Vertex its degree, i.e. the number of adjacent vertices.

### CW — Coursework brief · Chess tournament

#### CW-01
University of Westminster
School of Computer Science & Engineering
6SENG005W Formal Methods  (2026/27) Coursework
Module Leader
Subhaka Bhavanishankar (subhaka.b@iit.ac.lk)
Unit
Coursework
Weighting:
50%
Qualifying mark
30%
Description
To develop a B specification of a chess tournament using the B
tools.
Learning Outcomes
Covered in this
Assignment:
The coursework assesses learning outcomes:
LO1, LO2, LO3 & LO4.
Handed Out:
October 2026
Due Date
13:00, Tuesday, 17th November, 2026
Expected deliverables
Chess tournament B Specification: B machine(s) (mch file)
Method of Submission:
Online via Blackboard
Type of Feedback and
Due Date:
Written feedback and marks available within 15 working days of
submission.
All marks will remain provisional until formally agreed by an
Assessment Board.

#### CW-02
Assessment regulations
Refer to section 4 of the “How you study” guide for undergraduate students for a clarification
of how you are assessed, penalties and late submissions, what constitutes plagiarism etc.
Penalty for Late Submission
If you submit your coursework late but within 24 hours or one working day of the specified
deadline, 10 marks will be deducted from the final mark, as a penalty for late submission,
except for work which obtains a mark in the range 40 – 49%, in which case the mark will be
capped at the pass mark (40%). If you submit your coursework more than 24 hours or more
than one working day after the specified deadline you will be given a mark of zero for the
work in question unless a claim of Mitigating Circumstances has been submitted and
accepted as valid.
It is recognised that on occasion, illness or a personal crisis can mean that you fail to submit
a piece of work on time. In such cases you must inform the Campus Office in writing on a
mitigating circumstances form, giving the reason for your late or non-submission. You must
provide relevant documentary evidence with the form. This information will be reported to the
relevant Assessment Board that will decide whether the mark of zero shall stand. For more
detailed information regarding University Assessment Regulations, please refer to the
following website:
http://www.westminster.ac.uk/study/current-students/resources/academic-regulations
Academic Integrity
Academic integrity means being honest, fair and responsible in your academic work. This
includes completing your own assignments, exams and research, and clearly acknowledging
any ideas, words or information you have used from other people or sources, for example
through referencing.
If there is uncertainty regarding the authenticity of your work, a viva meeting may be held to
verify the authenticity.
The meeting is a conversation between you and two academics.
A viva gives you the opportunity to:
•
explain your ideas and the choices you made in your work;
•
show that you understand the sources and information you used;
•
show that the work was completed independently.
At the meeting, you may be asked to discuss or demonstrate parts of your work, explain how
you researched and prepared it, and describe the sources or tools you used.
Before the meeting, you will have the opportunity to provide any documents or information
you think are relevant. This could include draft versions of your work, research notes, plans,
or other materials that show how you developed the work.
After the meeting one of the following decisions will be taken.
a. that the work will be referred for further investigation under Section 10 Academic
Misconduct regulations
b. that there are no concerns regarding the submitted work, in which case the work will be
marked as normal.

#### CW-03
If you do not attend the meeting the work will be treated as a non-submission and a mark of
zero will be recorded for the assessment component.
Further information: Academic misconduct | University of Westminster, London
Viva Examination Requirement:
 The viva examination constitutes a critical component of this coursework
assessment.
 Marks will be allocated primarily based on the student’s individual performance and
ability to
 demonstrate a clear understanding of their submitted work during the viva.
 Failure to adequately justify or explain the submission, or inability to respond
appropriately to viva questions, may result in a substantial reduction of marks or a fail
grade for the module, irrespective
 of the quality of the submitted report or implementation.

#### CW-04
Coursework description

1. Introduction
This coursework requires you to develop a B specification of a chess tournament.
The tournament involves 12 players, listed in decreasing order of ability (i.e. Alice is the
strongest player and Louis is the weakest):

Alice, Bob, Christine, Dennis, Eloise, Frank, Gabrielle, Hugo, Ida, John, Kate, Louis.

It proceeds in three phases: team selection, match setup, and game play.

During the team selection phase, players are sorted into three teams of 4: red, blue, and
green.

Once teams are complete, matches are set up between these teams. Finally, the matches
are played out and scores computed. After this, we can start over from the team selection
phase.

1.1 The Chess Tournament: Data Constraints and Requirements
For the purposes of this coursework, you need to create a B-machine representing the
following data (making sure to choose appropriate types):
•
The players as listed above:
◦
Alice, Bob, Christine, Dennis, Eloise, Frank, Gabrielle, Hugo, Ida, John, Kate,
Louis
•
Their relative levels of ability (Alice being stronger than Bob etc)
•
The team names (red, blue, green)
•
The current phase (team selection, match setup, game play)
•
The current members of each team
◦
each having up to 4 of the players listed above
◦
initially none
•
The currently scheduled matches
◦
each involving two players from different teams
◦
up to 6 per player and up to 12 between each pair of teams
◦
initially none
◦
Note that some operations require you to keep track of the order in which the
matches were scheduled.
•
The scores for each player and each team, initially 0

1.2 The Chess Tournament: Operations
The machine should offer the following operations:
report <-- setPlayers(team, members)
Tries to add the players in members to the team. Succeeds if the following conditions
are satisfied:

#### CW-05
-
The current phase is team selection
-
The team does not yet have any players
-
There are exactly four players in members
-
None of them are already in a team
If this is the second team that has been completed, the remaining players should be
automatically added to the one team that is still empty, and the current phase
becomes match setup.

The operation reports teamsCompleted, success, or an error message indicating
what the error was.

report <-- setupMatch(players)
Tries to set up a match between the given pair of players and add it to the currently
scheduled matches. Succeeds if the following conditions are satisfied:
-
These two players do not yet have a match scheduled against each other
-
The players belong to different teams
-
Neither player already has 6 matches scheduled
-
There are less than 12 matches currently scheduled between these players’ teams
Then the operation either reports success or an error message indicating what the
error was.

report <-- undo
Undoes the most recently scheduled match, if any. Succeeds if at least one match is
currently scheduled.
The operation reports success or failure as appropriate.

proceed
Enters the game play phase. Succeeds if the following conditions are satisfied:
-
Each player has 6 currently scheduled matches
-
There are 12 currently scheduled matches between each pair of teams
The operation reports success or failure as appropriate.

nextGame
Plays the first of the still scheduled games, updating the winner’s score and removing
this game from the schedule.
-
Succeeds if we are in the game play phase and there is still at least one
scheduled game
-
For simplicity we assume that the more skilled player always wins.
The operation reports success or failure as appropriate.

#### CW-06
restart
Returns to the team selection phase, resetting all teams and scores. Can only be
used if the following conditions are satisfied:
-
We are in the game play phase
-
There are no more scheduled matches

playerScores(team)
Reports the current scores for all players in the given team.

2.2 General Requirements
The B machine should use the appropriate features to define the data and operations
described above.
The specification must be syntactically and type correct and work when simulated in ProB.
That is, it must initialise correctly and all operations must work as specified above to model
the tournament.

2.3 Blackboard Submission
Upload a single mch file directly on blackboard.

#### CW-07
Marking Scheme Overview
The Coursework will be marked based on the following main component marking criteria, the
full marking criteria details will be published on the module Blackboard site.
Criteria
Mark per
component
Sets and constants
15
Variables, invariant and initialisation
15
setPlayers operation
10
setupMatch operation
10
undo operation
10
proceed operation
10
nextGame operation
10
restart operation
10
playerScores operation
10
Total
100
