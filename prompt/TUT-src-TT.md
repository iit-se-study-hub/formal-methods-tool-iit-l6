## Tutorials, exercises and weekly questions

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
