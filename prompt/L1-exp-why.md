## Lecture 1 · Introduction & sets

### Why formal methods?

**Key idea:** Bugs usually start in vague requirements. Formal methods describe a system exactly, in maths, so mistakes are found before coding instead of after.

*Picture:* Check the plan before you build: formal methods find mistakes in the specification, before any code exists.

**Symbols / words:** `specification`, `B-Method`, `Atelier B`, `ProB`

**Slides:** L1-07, L1-08, L1-09, L1-10, L1-11, L1-12, L1-13, L1-14

- Imagine building a bridge from a drawing that says "make it strong enough". Everyone reads that differently. Software has the same problem: most bugs come from **vague or missing requirements**, not from typing mistakes. `[Simple/Lecture]` _(source: L1-09)_
- Bad software can be a nuisance (a laptop crash), cost money (unauthorised transfers), destroy property (the **Ariane 5** rocket, 1996) or kill people (the **Therac-25** radiotherapy machine). `[Simple/Lecture/Exam]` _(source: L1-08)_
- Errors are usually **introduced early** (requirements, specification, design) but only **found late** (implementation, testing, maintenance). Late fixes are the expensive ones. `[Simple/Lecture/Exam]` _(source: L1-09)_
  - *Figure:* Six stages from Requirements to Maintenance: bug markers under the first three, magnifying glasses under the last three, and cost-to-fix bars rising steeply to the right. — Errors creep in early but are found late, and the later they're found the more they cost to fix.
- Earlier attempts each fall short. **Natural language** is ambiguous. **UML** is "non-formal structured" diagrams, so it still relies on testing. **Testing** can show bugs exist but cannot prove they are absent: a later formal analysis of Windows XP found 10,000s of null-pointer errors. `[Lecture/Exam]` _(source: L1-10, L1-11, L1-12)_
  - *Figure:* Three panels: one speech bubble branching to three different shapes (Natural language), a class diagram with a question mark (UML), and a torch lighting two bugs on a dark grid while others stay hidden (Testing). — Natural language is ambiguous, UML isn't formal, and testing only finds the bugs it happens to hit.
- For the highest safety and security levels (**SIL4** for railways and cars, **EAL7** for banking security), formal methods are essential or legally required. SIL4 means a mean time to failure of about 100,000 years. `[Lecture/Exam]` _(source: L1-13)_
- A formal specification is **more abstract than code** (it says *what* an operation does, not *how*), more precise than UML, and uses maths: sets for data, logic for the rules the data must always obey. `[Simple/Lecture/Exam]` _(source: L1-14)_
- This module uses the **B-Method** with two tools: Atelier B (editor and type checker) and ProB (simulator, or "animator"). Both use an ASCII version of the maths, e.g. `A \/ B` for A ∪ B. `[Simple/Lecture/Exam]` _(source: L1-15, L1-21)_
- **Check yourself `[Simple/Lecture/Exam]`:** Why isn't thorough testing enough for a train signalling system?
  - **Answer:** Testing can only show that bugs **exist**; it can never show they are **absent**. Safety-critical standards (SIL4) need that stronger guarantee, which formal methods give. _(source: L1-12, L1-13)_
