## Lecture 3 · Relations

### L3 — Lecture 3 · Relations

#### L3-01
Relations

Relations

#### L3-02
Lecture 3: Relations
Data types in most programs are not independent but
connected by relations.
Example: favouriteColours
relates the set of people to the set of colours Example:
parent
relates people to other people
(i.e. this is a relation within a set, not between sets)
Ubiquitous in computing, e.g.
In                        (relating products to orders to customers...)
In OOP (e.g. the parent relation implemented as father and
attributes in the person class)
databases
mother

Relations

#### L3-03
Relations in maths
In maths, a
– These are all equivalent
In B notation:
between sets X and Y is
:
y : Y
(binary) relation
favouriteColours : People <-> Colours
Here People <-> Colours is the type of relations
(between the People and Colours sets)
Pairs usually written in maplet notation
e.g. (Alice |-> green) or (3 |-> 4)
ProB also accepts the (Alice, green) notation (but
Atelier B does not)
A set of pairs (x,y) with x
X and
A subset of X*Y (which is the set of all such pairs)
An element of POW(X*Y) (which contains all such subsets)

Relations

#### L3-04
Beyond Binary Relations
The relations we use will be binary
i.e. they involve two (possibly equal) sets
In maths, higher arities are possible
e.g. ternary relations: subsets of X*Y*Z
Often they are essentially combinations of binary relations
But there are occasional exceptions, especially in maths
Example: in geometry, the relation
B(x,y,z) meaning that point y is between points x and z

Relations

#### L3-05
Colours Example
SETS
Colours = {Black, White, Red, Green, Blue};
People = {Alice, Bob, Carl, Diane}
CONSTANTS
Favourites
PROPERTIES
Favourites : People <-> Colours & Favourites
={Alice |-> Black, Alice |-> Green,
Bob |-> Green, Diane |-> Blue}
There are four sets associated with this relation:
The source and target sets (People and Colours)
i.e. the underlying types of the values in the pairs
The domain and range
dom(Favourites) = {Alice, Bob, Ellen}
ran(Favourites) = {Black, Green, Blue}
i.e. the source and target values which actually occur

Relations

#### L3-06
Languages Example
COUNTRY = { France, Canada, England, Wales, . . . }
LANGUAGE = { French, English, Welsh, . . . }
Wecandefine
by
speaks =
{
|->
,
|->
,
|->
,
|->
,
|->
,
|->
,... }
And its inverse
by
spoken_in
speaks : COUNTRY <-> LANGUAGE
France
Canada
French
Canada
England
French
English
English
Wales
Welsh
Wales
English
spoken_in : LANGUAGE <-> COUNTRY
{French|->France,
French|->Canada
English|->Canada,
Welsh|->Wales,
English|->England
English|->Wales
=
}
,
,
, . ..

Relations

#### L3-07
Languages Example
We can represent the
follows:
relation diagrammatically as
speaks
COUNTRY
(Source)
( speaks )
Wales
Scotland
N. Ireland
England
Canada
France
Italy
USA
 Spain
Germany
Atlantis
. . .
Welsh
Italian
French
English
Spanish
 German
Klingon
. . .
LANGUAGE
( speaks )
dom
(Target)
ran

Relations

#### L3-08
Projections of a Relation
Examples:
Given an ordered pair p : X*Y we can access its parts
using the projection functions
prj1(X , Y )(p) returns the first part (from X)
prj2(X , Y )(p) returns the second part (from Y)
In ProB you can omit the types (i.e. just prj1(p) and
prj1(France |-> French) = France
prj2(Wales |-> English) = English
prj1(p))

Relations

#### L3-09
Selecting Subsets
Or using
More Generally,
One use of projections is to pick specific subsets:
Given Grid = (1..8)*(1..8), then
We can get rows and columns like this:
Row1 = {p | p:Grid & prj1(p) = 1}
Column3 = {p | p:Grid & prj2(p) = 3}
restriction operators
Row1 = {1} <| Grid
Column3 = Grid |> {3}
The domain restriction A <| R contains those pairs from R
whose first part is in A
The range restriction R |>B contains those pairs from R
whose second part is in B
So A <| R = {p | p:R & prj1(p):A} and
R |> B = {p | p:R & prj2(p):B}

Relations

#### L3-10
Selecting Subsets
We can get the
One use of projections is to pick specific subsets:
Given Grid = (1..8)*(1..8), then
We can get the main diagonal like this:
Or using the identity relation
MainDiag = {p | p:Grid & prj1(p) = prj2(p)}
MainDiag = identity(1..8)
Generally, identity(A) contains all pairs x|->x where x:A
off-diagonal like this:
MainDiag = {p | p:Grid & prj1(p) + prj2(p) = 9}
(i.e. it contains the pairs 1|->8, 2|->7, 3|->6, . . . )

Relations

#### L3-11
Lookups in a Relation
features[{Crocodile}] = {Teeth, Scales}
features[{Lion, Moth}] = {Teeth, Wings}
Related to the restriction operators is the
The domain restriction A<|R gives you all
x|->y
where x is in A
The image R[A] instead gives you just the y values
For this features relation:
relational image
pairs

Relations

#### L3-12
Domain Restriction
{Crocodile} <| features = {Crocodile |->Teeth, Crocodile |-> Scales}
{Lion, Moth} <| features = { Lion |->Teeth, Moth |-> Wings}
The domain restriction A<|R gives you all
x|->y(maplets)
where x is in A
For this features relation:
pairs

Relations

#### L3-13
Range Restriction
features |> {Scales} = {Crocodile |-> Scales}
Features |> {Wings} = { Bat |->Wings, Moth |-> Wings}
The range restriction R |> A gives you all
x|->y(maplets)
where y is in A
For this features relation:
pairs

Relations

#### L3-14
Domain Anti-Restriction
{Crocodile, Bat} <<| features = {Lion |->Teeth, Moth |-> Wings}
{Lion, Bat} <<| features = { Crocodile |->Teeth, Crocodile |->
Scales, Moth |-> Wings}
The domain anti-restriction A <<| R gives you all pairs x |-> y
(maplets) where x is NOT in A
For this features relation:

Relations

#### L3-15
Range Anti-Restriction
features |>> {Teeth} = {Crocodile|->Scale, Bat |-> Wings, Moth |-> Wings}
features |>> {Teeth, Wings} = {Crocodile |-> Scales}
The range anti-restriction R|>> A gives you all pairs x |-> y
(maplets) where y is NOT in A
For this features relation:

Relations

#### L3-16
Modifying Relations
This is done by the
In the relation R <+ S,
operator
:
Suppose
The usual way we want to update it is by
is a variable
override
favourites : People <-> Colours
Changing the favourites of
Leaving the rest unchanged
people
For those values occurring in dom(S), their values in R are
replaced by those in S
All others keep the values in R
some

Relations

#### L3-17
Override example
Suppose that favourites is currently
{ Alice |-> black, Alice |-> green,
Bob |-> red,
Carl |-> blue,
Ellen |-> green}
Then favourites <+ {Bob |-> green, Dina |-> red} is
{Alice |-> black, Alice |-> green,
Bob |-> green,
Carl |-> blue,
Dina |-> red
Ellen |-> green}
Where only Bob’s and Dina’s favourites are affected.
To actually change the variable, use an assignment
favourites := favourites <+ {. . . }

Relations

#### L3-18
Relational Algebra
This
bases
is also important in e.g. data
Interactions between several relations can be used to
express important properties.
This is similar to how functions can be composed
relational algebra
Which is not a coincidence:
Functions are just a special case of relations
We will explore this further next week

Relations

#### L3-19
Relational Algebra: Identity
We previously introduced the identity relations
identity(A) is the set of all pairs x|->x where x:A
For example:
It is called identity because applying it (using the relational
image) gives the original set back:
For any B<:A,
identity(A)[B] = B
X <: NAT1 & X = {1, 2, 3, 4, 5}
identity(X) = {1|->1, 2|->2, 3|->3, 4|->4, 5|->5}

Relations

#### L3-20
Relational Algebra: Composition
Given two relations
R : A<->B
S : B<->C
We can compose them into
R;S : A<->C
This relation contains exactly those pairs x|->z such that:
There is (at least) one y:B with x|->y in R and y|->z in S

Relations

#### L3-21
Relational Algebra: Composition
For relations like these:
N
;
the composition contains x|->z if you can get from x to z
following the arrows
For example, it includes c|->purple
because there is a path c|->5|->purple
Letter
a
b
c
d
e
R
4
R  Q
Q
Colour
red
blue
green
purple
black
1
2
3
5

Relations

#### L3-22
Relational Algebra: Inverse
The inverse relation R
relational algebra.
It contains those pairs x|->y for which y|->x is in R.
In a diagram, this means that the arrows are reversed:
∼ is another important tool for

Relations

#### L3-23
Relational Algebra
Relational algebra lets us express many things. Some
examples:
Given parent : Person<->Person, we can define
grandparent = parent ; parent
To find (half-)siblings we can use
sibling = parent ; parent∼
since this contains a|->b exactly if there is some c with
a|->c in parent and c|->b in parent∼
i.e. a|->c and b|->c both in parent
i.e. c is a common parent of a and b
The second example is like an inner join in SQL (combining
rows from two tables with a common key value)

Relations

#### L3-24
Relational Algebra
Since relations are sets, we can also use set operations:
Suppose we are modelling people involved in lawsuits
Relations
plaintiffs : Lawsuit <-> People
defendants : Lawsuit <-> People
attorney : People <-> People
Then the same attorney must not represent a plaintiff and a
defendant in the same lawsuit:
(plaintiffs ; attorney) /\(defendants ; attorney) = {}

Relations
