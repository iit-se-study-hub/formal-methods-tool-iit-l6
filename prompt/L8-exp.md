## Lecture 8 · Structuring B specifications

### Slide checks (mistakes on the slides, with corrections)

- **L8-19:** Slide 19 calls the variables `status` and `position`. The Safes machines name them `lock_status` and `door_position`.
- **L8-32:** The comment says Locks does not promote Doors' `opendoor`. Doors has no `opendoor`: its operation is `opening` (`opendoor` is Locks' own).
- **L8-33:** Same slip as slide 32: Doors' hidden operation is `opening`, not `opendoor`.
- **L8-50:** The text says "Safes Machine Hierarchy", but the figure is the **Registrar** hierarchy.
- **L8-54:** `pp <-- partner(pp)` uses one name for both the output and the input. B needs different names, e.g. `res <-- partner(pp)`.
- **L8-57:** The diagram labels Marriage's variable `married`; the machine on slide 53 calls it `marriage`.
