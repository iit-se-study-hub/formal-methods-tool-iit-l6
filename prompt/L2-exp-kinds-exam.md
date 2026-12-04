## Lecture 2 · Sets, constants & variables

### Kinds of sets: enumerated, deferred, derived (exam points)

**Key idea:** Enumerated sets list their elements ({yes, no}). Deferred sets leave elements unknown for now. Derived sets are built in CONSTANTS/PROPERTIES from other sets.

**Symbols / words:** `SETS`, `CONSTANTS`, `PROPERTIES`, `enumerated`, `deferred`

**Slides:** L2-02, L2-03, L2-04, L2-05, L2-06, L2-07, L2-08, L2-09, L2-10, L2-11

- An enumerated set lists brand-new named values, like an enum in Java: `ANSWER = {yes, no}`, `CURSOR_KEY = {Up_Key, Down_Key, Left_Key, Right_Key}`. _(source: L2-05)_
- A deferred set is just a name, e.g. `SETS Members`. We don't say what's inside yet. This keeps the spec abstract; details are added later. _(source: L2-06)_
- Deferred sets are often pinned down partly with constants: `CONSTANTS TechLead, Treasurer, Publicist` and `PROPERTIES TechLead : Members & …`. **Careful:** unlike elements of an enumerated set, constants **can be equal** (Treasurer and Publicist could be one person) unless you add `TechLead /= Treasurer & …`. _(source: L2-07, L2-08)_
- Derived sets are built from other sets in `CONSTANTS`/`PROPERTIES` using ∪ ∩ − × POW. Chess example: `ChessBoard = 1..8 * 1..8`, `WhiteKingStart = (5,1)`, `BlackPawnStart = 1..8 * {7}`. _(source: L2-09, L2-10)_
- FamilyGatherings: `Conflict = {Beth, Carl}` and `PossibleMeetings = {S | S <: Family & Conflict /<: S}`, meaning any group of family members **except** groups containing both Beth and Carl. _(source: L2-11)_
- **Slide check:** Slide check: CONSTANTS says `PossibleGatherings` but PROPERTIES uses `PossibleMeetings`. The names must match in a real machine. _(source: L2-11)_
- Your own **Sets.mch** shows both kinds: `DAYS={Mon,…,Sun}` is enumerated and `COURSE` is deferred, with constants `SE : COURSE & CS : COURSE`. _(source: L2-05, L2-06)_
- **Check yourself:** In `SETS Members`, can we tell how many members there are?
  - **Answer:** No. It is a **deferred** set; its elements are left open on purpose. _(source: L2-06)_
