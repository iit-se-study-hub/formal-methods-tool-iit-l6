## Lecture 2 · Sets, constants & variables

### Practice questions: Variables, invariant, initialisation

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
