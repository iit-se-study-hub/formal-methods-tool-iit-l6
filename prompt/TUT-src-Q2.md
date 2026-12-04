## Tutorials, exercises and weekly questions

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
