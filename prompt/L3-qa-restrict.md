## Lecture 3 · Relations

### Practice questions: Picking pairs: restriction and image

#### Q23 — topic: restrict · from A4-01 · see L3-14 *(worked here)*

favColor : PEOPLE <-> COLOR.

Favourites: write `removeAllFavourites(person)`.

**Answer:** `removeAllFavourites(person) = PRE person : PEOPLE THEN favColor := {person} <<| favColor END`. Domain anti-restriction removes every pair whose left side is that person.

*Common wrong answers:* `favColor := {person} <| favColor` · `favColor := favColor |>> {person}` · `favColor := favColor - {person}`

#### Q24 — topic: restrict · from A4-01 · see L3-11 *(worked here)*

favColor : PEOPLE <-> COLOR.

Favourites:
write `getFavouriteColor(person)`, returning all their colours.

**Answer:** `cc <-- getFavouriteColor(person) = PRE person : PEOPLE THEN cc := favColor[{person}] END`. Use **square brackets**: the relational image gives a set of colours.

*Common wrong answers:* `cc := favColor(person)` · `cc := favColor~[{person}]` · `cc := {person} <<| favColor`

#### Q25 — topic: restrict · from A4-01 · see L3-11 *(worked here)*

favColor : PEOPLE <-> COLOR.
favColor = {ann |-> red,
            bob |-> blue,
            cat |-> red}

Each pair means that person likes that colour.

Write `pp <-- getPeople(color)`: given one colour, output the set of people who like it.
Example: `getPeople(red) = {ann, cat}`.

Which line goes after THEN?

**Answer:** `pp <-- getPeople(color) = PRE color : COLOR THEN pp := favColor~[{color}] END`. `favColor~` flips every pair to colour |-> person, so its image of `{red}` is `{ann, cat}`. Equivalently `dom(favColor |> {color})`.
Why the others fail: `favColor[{red}]` looks for a **person** called red, so it gives `{}`. `favColor(red)` is function application, but favColor is a relation and red isn't a person. `ran(favColor |> {red})` keeps the right pairs but then takes the **colours**, giving `{red}`, not people.

*Common wrong answers:* `pp := favColor[{color}]` · `pp := favColor(color)` · `pp := ran(favColor |> {color})`

#### Q27 — topic: restrict · from A4-01 · see L3-13 *(worked here)*

favColor : PEOPLE <-> COLOR.
favColor = {ann |-> red,
            bob |-> blue,
            cat |-> red,
            dan |-> green}

Each pair means that person likes that colour.

Write `mm <-- getPeopleWithColors(colors)`: given a set of colours, output every pair (person |-> colour) whose colour is in that set.
Example: `getPeopleWithColors({red, green}) = {ann |-> red, cat |-> red, dan |-> green}`.

Which line goes after THEN?

**Answer:** `mm <-- getPeopleWithColors(colors) = PRE colors <: COLOR THEN mm := favColor |> colors END`. The set is on the **right**, so it tests the right value (the colour), and a single bar **keeps** the matches.
Why the others fail: `colors <| favColor` tests the **left** value, so it looks for people called red or green and gives `{}`. `favColor |>> colors` removes the matches, giving `{bob |-> blue}`. `favColor[colors]` gives values, not pairs, and looks up people, so it gives `{}`.

*Common wrong answers:* `mm := colors <| favColor` · `mm := favColor |>> colors` · `mm := favColor[colors]`
