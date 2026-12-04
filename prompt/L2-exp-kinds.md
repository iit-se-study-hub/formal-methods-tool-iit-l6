## Lecture 2 · Sets, constants & variables

### Kinds of sets: enumerated, deferred, derived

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
