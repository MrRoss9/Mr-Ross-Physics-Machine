# Physics Machine

Angus's SACE Physics resources: lesson slides, worksheets and answers for Stage 2 Physics, and the Physics Machine website for Stage 1 and Stage 2 students. Angus is teaching Stage 2 Physics for the first time in 2027 (Para Hills, South Australia).

## Folders
- `generator/` builds each Stage 2 lesson: slides (.pptx), worksheet (.docx) and ANSWERS (.docx). Read `generator/README.md` before changing it.
- `site/` the website, deployed by Netlify from the `main` branch (Netlify base directory: `site`). Read `site/README.md`.
- `reference/` the authorities: `formula-sheet-notation.md` (every symbol, constant and unit), `term-1-2027-plan.md` (lesson numbers and titles), `stepping-into-year-12.md` (what students were told in orientation), `stage-1-handover.md` (Stage 1 notation and course sequence).
- `.claude/skills/physics-machine-lesson/` the process for building or revising a lesson. Follow it for every lesson.

## Standing rules
- Follow the SACE Stage 2 Physics subject outline and teach topics in outline order. Lesson numbers and titles come from the term plan.
- Use symbols, notation and constants exactly as on the SACE Stage 2 Physics Formula Sheet (2025): arrows on vectors, v₀ not u, s not x or d, v_H = v cos θ with θ to the horizontal, units with spaces and negative indices (m s⁻¹), g = 9.80 m s⁻², 3 significant figures. Stage 1 work follows the Stage 1 formula sheet (see `reference/stage-1-handover.md`).
- Sign conventions: L1–L3 use up as positive. From L4, both conventions are taught. Every worked solution and answer states its convention in its first line, final answers give directions in words, and answer sheets accept either convention if stated and used consistently.
- Worksheets are editable Word (.docx) files, each with a separate ANSWERS version. Direct-instruction slides are PowerPoint (.pptx).
- Check every calculation with code before building.
- Implicit-content check, required for every resource: ask "Is there anything that's implied but not explicitly stated in this content?" and make it explicit (why each step works, every assumption, definitions of terms and abbreviations, whether a relationship is on the formula sheet or derived, links to earlier and later lessons and assessments, and teacher background in speaker notes). List what was made explicit when reporting back.

## Every piece of learning has the same structure (website, slides and worksheets)
Angus's standing rule. Every lesson, game level or learning activity includes:
1. **Learning intention(s)**, taken from the unit's list of intentions.
2. **SOLO level** in plain words: Unistructural (one idea), Multistructural (several ideas), Relational (linking ideas together), Extended abstract (using ideas in new situations). Sequence a unit so it moves up through these levels.
3. **Success criteria** as "I can…" statements a student could tick off.
4. The learning itself: notes that make every step and assumption explicit, a worked example, and practice.
5. A **"What you just learned"** summary shown on completion: what the idea is, and why it matters or works, in one or two sentences, with the success criteria ticked.

Questions carry their own givens: every value, constant and assumption a student needs (for example g = 9.80 m s⁻², no air resistance, the time between dots) is stated in the question itself, not in small print elsewhere, as in SACE questions.

On the website a unit file exports `UNIT.intentions`, and each lesson sets `li` (indexes into the intentions), `solo` ("U", "M", "R" or "E"), `sc` (success criteria) and `learned` (the summary). `site/public/app.js` displays them automatically. See `site/public/content/s1-scientific-skills.js` for the pattern.

## Writing style: plain words first, physics word straight after
Angus chose this style (Version B, December 2026) after finding the first Stage 2 notes too heavy with jargon. It applies to all notes, success criteria and summaries, Stage 1 and Stage 2. `site/public/content/s2-projectile-motion.js` is the model.
- Short sentences, one idea each. Explain in everyday words first, then give the physics term in bold (for example "the sideways part, called the horizontal component").
- Each lesson has a **Words to know** box: a `words` field of `[term, plain meaning]` pairs for the 3 to 6 terms the lesson relies on. `app.js` shows it before the notes.
- Each lesson has at least one **Say it in the exam** box, made with `exam("...")` from `kit.js`: the exact wording SACE rewards (for example "There is no horizontal force, so v_H is constant").
- Break notes into short sections with `<h3>` headings that say what the section answers, and use lists and numbered steps for methods.
- Plain words never replace required content: every outline dot point, formula and term is still taught, and the correct vocabulary is still used. Formula-sheet notation is unchanged.

## Website content so far
- Stage 1: Topic 0 Scientific skills, Topic 1 Linear motion and forces (motion graphs before forces: Angus chose to keep this order on the website, although the Stage 1 handover lists forces first), Topic 2 Electric circuits (charge, Coulomb’s law, potential difference, current, resistance, resistivity, in Angus's teaching order; circuit analysis and power are not taught in this course). Still to come: Heat and energy, Momentum, Waves, Nuclear models and radioactivity.
- Stage 2: Subtopic 1.1 Projectile motion (11 lessons, every outline dot point) and the Launch Lab game. Next: 1.3 Circular motion and gravitation (term order), then 1.2, 1.4, Topics 2 and 3.
- **Stage 2 is never trimmed.** The external exam is set by SACE, so every Science Understanding dot point in the subject outline must be taught. Stage 1 can be trimmed to Angus's course. `reference/stage-2-coverage.md` lists every Stage 2 dot point and the lesson covering it; each Stage 2 lesson has an `outline` field listing the dot points it teaches. Update the map whenever a Stage 2 unit is added, and report any gaps.
- Stage 2 notation on the site: `vec("v")` draws the arrow over a vector symbol; `mc({...})` makes a multiple-choice question for explain and describe dot points (options[0] is correct, `why` explains each wrong option).
- Front page: one tab per topic plus Games, with progress bars and lesson cards.
- Testing a unit: generate a few thousand questions per generator in Node and check each with `check()` from `site/public/engine.js` using its own answer formatted to its `sf` (scientific notation where `sci` is "require"); then complete a lesson in a browser.

## Where finished lessons go
Build straight into Angus's OneDrive, never into this repository:
`C:\Users\ros4802778\OneDrive - Department for Education\Year 12 Physics\Topic N <name>\<subtopic>\Lxx <title>\`
for example `...\Topic 1 Motion and relativity\1.1 Projectile motion\L05 Horizontal launch problems\`.
Command: from `generator/`, `npm run build -- 5 "<that folder>"`. A revised resource replaces the old one in the same place.

## Website changes
- Never commit to `main` directly. Make a branch, commit, push, and open a pull request. Netlify posts a deploy preview link on the pull request; Angus checks it and merges to go live.
- Preview deploys share the live data store. Test with a test code Angus has made, never a student's code.
- Secrets (`ANTHROPIC_API_KEY`, `SESSION_SECRET`, `TEACHER_KEY`) live only in Netlify's environment variables. Never write them into any file in this repository.
- Practice questions are generated and marked by code (`site/public/engine.js` and `site/public/content/`). Claude is used only for Ask Claude (`site/netlify/functions/ask.mjs`).
- The site stores codes, never student names.

## Keeping things in step
Decisions are often made in Angus's claude.ai project chat. When a decision changes how resources are built (notation, conventions, sequence, file locations), record it here or in the relevant README or reference file in the same pull request, so the next session sees it.
