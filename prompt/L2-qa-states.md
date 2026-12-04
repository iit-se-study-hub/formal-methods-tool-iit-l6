## Lecture 2 · Sets, constants & variables

### Practice questions: Valid states and the invariant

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
