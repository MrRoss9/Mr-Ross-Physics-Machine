---
name: physics-machine-lesson
description: Build or revise a SACE Stage 2 Physics lesson (slides, worksheet, answers) for Angus's Physics Machine project using the generator in this repository, the formula-sheet notation and the implicit-content check.
---

# Physics Machine lesson builder

Use this skill whenever Angus asks for a new Stage 2 Physics lesson, or a revision of an existing one.

## 1. Load the context
Read before writing anything:
- `generator/README.md`: how the build works and the style conventions.
- `reference/formula-sheet-notation.md`: the authority for every symbol, constant and unit.
- `reference/term-1-2027-plan.md` (or the current term's plan): the lesson number, title, place in the sequence, and the assessment it feeds into.
- `reference/stepping-into-year-12.md`: what students were told in orientation.
- `generator/lessons.js`: existing lessons, so the new one continues their style and links back to them.

## 2. Write the lesson
Add the lesson object to `generator/lessons.js` with the same fields as existing lessons (intentions, success criteria, formulas, slides using the existing slide types, speaker notes, worksheet sections, answers) and add it to `module.exports`. Add any new diagrams to `generator/diagrams.py` in the same style.

Rules:
- Formula-sheet symbols exactly: arrows on vectors, v₀ not u, s not x or d. Units with spaces and negative indices (m s⁻¹). g = 9.80 m s⁻². 3 significant figures.
- Sign conventions as in CLAUDE.md: state the convention in the first line of every solution; give directions in words.
- Check every calculation in the slides, worksheet and answers with code before building.

Every lesson, on the website or in slides and worksheets, follows the learning structure in CLAUDE.md: learning intention(s), SOLO level, success criteria, the learning, and a "What you just learned" summary. Every question states its own givens.

## 3. Implicit-content check (required)
Go through every slide, note and question and ask: "Is there anything that's implied but not explicitly stated in this content?" Make it explicit:
- Why each step of a method works, not only what the step is.
- Every assumption (no air resistance, sign convention, uniform circular motion, angle measured to the horizontal).
- Every abbreviation or term, defined the first time it is used (SAT, PDI, SHE, IAE, KA, component, resultant).
- Whether each relationship is printed on the formula sheet or has to be derived.
- Links to earlier and later lessons, and the assessment the lesson feeds into.
- In the speaker notes: common misconceptions, why the content matters, what SACE markers expect.

## 4. Build and check
- From `generator/`: `npm run build -- <lesson number> "<OneDrive lesson folder from CLAUDE.md>"`.
- Open or render the slides and worksheet and check layout, overflow and notation.
- Commit the updated `lessons.js` and `diagrams.py` on a branch and open a pull request. The .pptx and .docx files stay in OneDrive, not in the repository.
- Report what was made explicit in step 3.
