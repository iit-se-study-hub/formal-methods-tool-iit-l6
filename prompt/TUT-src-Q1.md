## Tutorials, exercises and weekly questions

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
