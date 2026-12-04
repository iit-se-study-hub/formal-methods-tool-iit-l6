## Lecture 2 · Sets, constants & variables

### Practice questions: Writing operations: PRE, THEN, outputs, IF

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
