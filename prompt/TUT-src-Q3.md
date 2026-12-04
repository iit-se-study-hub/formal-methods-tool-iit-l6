## Tutorials, exercises and weekly questions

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
