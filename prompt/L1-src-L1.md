## Lecture 1 · Introduction & sets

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
