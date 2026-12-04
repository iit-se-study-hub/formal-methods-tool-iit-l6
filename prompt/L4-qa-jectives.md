## Lecture 4 · More relations (functions)

### Practice questions: Injective, surjective, bijective

#### Q31 — topic: jectives · from L4-16 · see L4-06 *(worked here)*

CAR = {car1, car2, car3, car4}
PERSON = {ann, bob, cat}
owner : CAR <-> PERSON
owner = {car1 |-> ann,
         car2 |-> ann,
         car3 |-> bob}

Read `car1 |-> ann` as "car1 is registered to ann". car4 is unsold, so it has no owner yet.

Answer four questions about owner:

**Function?**
Does each car go to at most one person?

**Total or partial?**
Does every car in `CAR` have an owner?

**Injective?**
Do different cars always go to different people?

**Surjective?**
Does every person in `PERSON` own a car?

**Answer:** **Function: yes.** No car appears on the left twice.
**Partial**, not total: car4 has no owner, so `dom(owner) = {car1, car2, car3}`, which is not all of CAR. Write it `owner : CAR +-> PERSON`.
**Not injective**: car1 and car2 both go to ann.
**Not surjective**: no car goes to cat, so `ran(owner) = {ann, bob}`, which is not all of PERSON.

*Common wrong answers:* Not a function, because one car can have many owners · A bijection: every car has exactly one owner and every person one car · An injective function, because no one can own two cars

#### Q32 — topic: jectives · from L4-16 · see L4-06 *(worked here)*

child : PERSON <-> PERSON (parent |-> child).

Function?

**Answer:** **No.** One parent can have several children (one-to-many). Its inverse `child~` (child |-> parent) isn't a function either, since each child has two parents.

*Common wrong answers:* Yes, a total function: every parent has a child · Yes, but only partial: some people have no children · No, but its inverse `child~` is a function

#### Q33 — topic: jectives · from L4-16 · see L4-06 *(worked here)*

mother : PERSON <-> PERSON (person |-> their mother).

Function? Which kind?

**Answer:** A **total** function in the real world (everyone has one mother). **Not injective** (siblings share a mother) and **not surjective** (not everyone is a mother). In a finite family model it is **partial**, because some mothers aren't recorded.

*Common wrong answers:* A total, injective function: no two people share a mother · Not a function, because a person can have two mothers · A bijection between people and their mothers

#### Q34 — topic: jectives · from L4-16 · see L4-06 *(worked here)*

birthday : PERSON <-> DATE.

Function? Which kind?

**Answer:** **Total** (everyone has exactly one birthday), **not injective** (people share birthdays), and surjective only if every date is somebody's birthday.

*Common wrong answers:* Partial, because some people don't know their birthday · Total and injective: no two people share a birthday · Not a function, because one person can celebrate many birthdays
