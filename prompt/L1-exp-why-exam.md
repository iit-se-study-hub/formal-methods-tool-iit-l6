## Lecture 1 · Introduction & sets

### Why formal methods? (exam points)

**Key idea:** Bugs usually start in vague requirements. Formal methods describe a system exactly, in maths, so mistakes are found before coding instead of after.

**Symbols / words:** `specification`, `B-Method`, `Atelier B`, `ProB`

**Slides:** L1-07, L1-08, L1-09, L1-10, L1-11, L1-12, L1-13, L1-14

- Bad software can be a nuisance (a laptop crash), cost money (unauthorised transfers), destroy property (the **Ariane 5** rocket, 1996) or kill people (the **Therac-25** radiotherapy machine). _(source: L1-08)_
- Errors are usually **introduced early** (requirements, specification, design) but only **found late** (implementation, testing, maintenance). Late fixes are the expensive ones. _(source: L1-09)_
- Earlier attempts each fall short. **Natural language** is ambiguous. **UML** is "non-formal structured" diagrams, so it still relies on testing. **Testing** can show bugs exist but cannot prove they are absent: a later formal analysis of Windows XP found 10,000s of null-pointer errors. _(source: L1-10, L1-11, L1-12)_
- For the highest safety and security levels (**SIL4** for railways and cars, **EAL7** for banking security), formal methods are essential or legally required. SIL4 means a mean time to failure of about 100,000 years. _(source: L1-13)_
- A formal specification is **more abstract than code** (it says *what* an operation does, not *how*), more precise than UML, and uses maths: sets for data, logic for the rules the data must always obey. _(source: L1-14)_
- This module uses the **B-Method** with two tools: Atelier B (editor and type checker) and ProB (simulator, or "animator"). Both use an ASCII version of the maths, e.g. `A \/ B` for A ∪ B. _(source: L1-15, L1-21)_
- **Check yourself:** Why isn't thorough testing enough for a train signalling system?
  - **Answer:** Testing can only show that bugs **exist**; it can never show they are **absent**. Safety-critical standards (SIL4) need that stronger guarantee, which formal methods give. _(source: L1-12, L1-13)_
