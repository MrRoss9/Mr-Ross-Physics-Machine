# Physics Machine generator: SACE Stage 2 Physics, Subtopic 1.1 Projectile motion

Builds a slide deck (.pptx), a student worksheet (.docx) and an answer sheet (.docx) for each lesson from one content file.

## Where every resource is saved (Angus's standing request)
All resources, including the finished .pptx and .docx files, are filed in Angus's folder `C:\Users\ros4802778\OneDrive - Department for Education\Year 12 Physics`, organised as described in that folder's `How this folder is organised.md`:
- `00 Course reference\` holds the formula sheet, notation guide and LAP.
- `01 Planning\` holds the term plans and the flowchart link.
- `02 Orientation - Stepping into Year 12\` holds the orientation session.
- Lessons go in `Topic N <name>\<subtopic>\Lxx <title>\`, e.g. `Topic 1 Motion and relativity\1.1 Projectile motion\L01 Vectors\`. Each lesson folder holds `Lxx <title> slides.pptx`, `worksheet.docx` and `worksheet ANSWERS.docx`.
- `Assessments\<task>\` holds assessment tasks.
- `Generator\` holds copies of these scripts.
- A revised resource replaces the old one in the same place.
- The text versions in this project (generator, plans, notation) are kept up to date as well.

## Quality check for every resource (Angus's standing request)
Angus is teaching Stage 2 Physics for the first time. His feedback on the L1 Vectors deck was that a lot of its information was implicit. Before finishing any resource, ask: **"Is there anything that's implied but not explicitly stated in this content?"** Then make it explicit, for example:
- Why each step of a method works, not only what the step is (e.g. why we choose a positive direction, why the angle is measured to the horizontal).
- Every assumption: no air resistance, up taken as positive, g = 9.80 m s^{−2}, uniform circular motion, and so on.
- Definitions of terms and abbreviations the first time they appear (SAT, PDI, SHE, IAE, KA, resultant, component).
- Where a relationship comes from: whether it is printed on the formula sheet or has to be derived.
- Links to earlier and later lessons, and which assessment a lesson feeds into.
- In the speaker notes, the background a teacher new to the course needs: common misconceptions, why the content matters, what SACE expects.

## Related project docs
- `../reference/formula-sheet-notation.md`: exact symbols, constants and relationships from the SACE Stage 2 Physics Formula Sheet (2025). The authority for all notation.
- `../reference/stepping-into-year-12.md`: text of the orientation session (slides, student handout, teacher notes). Sets the course map, the school's seven-task LAP and the coin-drop link into 1.1; later lessons should stay consistent with it.
- `../reference/term-1-2027-plan.md`: week-by-week Term 1 plan (45 lessons, L1–L45). Lesson numbers and titles for new lessons come from here.

## Files
- `lessons.js`: all lesson content (slides, speaker notes, worksheet sections, answers). Exports an array of lessons. Lessons 1–4 done: L01 Vectors, L02 Constant acceleration, L03 Independence of motion, L04 Horizontal launch. L1 should be revised against the quality check above.
- `markup.js`: tiny markup parser used by both builders. `$..$` = math (italic letters, `~` after a letter adds a vector arrow, `_` sub, `^` sup); outside math `^{..}` / `_{..}` and `**bold**`.
- `make_pptx.js`: pptxgenjs deck builder. Masters DARK (title/summary, trajectory-dot motif) and CONTENT. Slide types: title, intentions, compare, cards, worked, workedImage, bulletsImage, formulas, symbols, steps, predict (optional `image`, shown beside the problem), check, summary.
- `make_docx.js`: docx-js builder for worksheet and ANSWERS. A4, Cambria headings, Calibri body, ruled answer lines, navy-header tables, answers mapped to question numbers.
- `diagrams.py`: matplotlib (STIX font) diagrams → `img/`: number_line, components, components_vertical (angle φ from the vertical), plane, subtraction, car_vt (velocity–time graph), vertical, bridge, trajectory_blank, trajectory_vectors, two_balls_setup, strobe, two_motions, monkey, horizontal_launch, conventions.
- `fix_ppr.py`: post-process the .pptx files (removes stray `<a:pPr>` that pptxgenjs writes after a paragraph's first run; fixes subscript baseline).

## Style conventions
- Notation follows the SACE Stage 2 Physics formula sheet (see `reference/formula-sheet-notation.md`): arrows for vectors, `v_0` (not u), `s` (not x/d), `v_H = v cos θ`, `v_V = v sin θ`, θ to the horizontal.
- Units with spaces and negative indices: m s^{−1}, m s^{−2}. g = 9.80 m s^{−2}. 3 sig figs.
- Sign conventions: L1–L3 use up as positive. From L4, both conventions are taught: every worked solution and answer states its convention in its first line (down as positive suits horizontal launches, up as positive suits angled launches), and final answers give directions in words. Answer sheets accept either convention if stated and used consistently.
- Palette: navy 1F2A36, amber E07A1F, teal 1F7A70, grey 5A6672/8A94A0, tints FDF1E6, EEF2F5, E3F0EE.

## Build order
From this folder, once: `npm install` (and `pip install matplotlib`). Then:
`npm run build -- 4 "C:\Users\ros4802778\OneDrive - Department for Education\Year 12 Physics\Topic 1 Motion and relativity\1.1 Projectile motion\L04 Horizontal launch"`
This runs `diagrams.py`, `make_pptx.js`, `fix_ppr.py` and `make_docx.js` in order for the lesson numbers given (comma-separate for several). Without a folder it builds into `out/`.

## Paths and options
- `diagrams.py` writes to `img/` beside itself; `make_pptx.js` uses the local copy of `apply_theme.js` (Apache 2.0, from Anthropic's pptx skill; licence in `apply_theme.LICENSE.txt`).
- `make_docx.js` labels any worksheet section that has a table and no numbered questions as "X (table)" in the answers.
- Needs pptxgenjs, docx and matplotlib.

## Next up
Lesson 5 onward, following `../reference/term-1-2027-plan.md`, starting with L5 Horizontal launch: problems (velocity on landing by vector addition, harder contexts).
