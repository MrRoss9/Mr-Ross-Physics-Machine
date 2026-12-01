# Physics Machine website

Online notes, worked examples and practice for SACE Stage 1 and Stage 2 Physics. Students sign in with a code you issue; their work is saved on the server and follows them to any device. Contains no student names.

## What's in here
- `public/` the site students see. `index.html` + `app.js` (student app), `engine.js` (answer checking, significant figures, targeted feedback), `content/` (one file per unit), `teacher.html` + `teacher.js` (your code management page at /teacher.html).
- `netlify/functions/` the server side: `login` (code sign-in, 10 wrong codes per 15 min per device), `progress` (save and load work), `teacher` (make, replace, revoke, delete codes), `ask` (Ask Claude; the only place the API key is used).
- Data is kept in Netlify Blobs (built into Netlify, no extra account): stores `codes`, `progress`, `usage`, `ratelimit`.

## Deploy (once)
1. In Netlify, choose **Add new site > Import an existing project**, connect GitHub and pick the `physics-machine` repository.
2. Set **Base directory** to `site`. Leave the other build settings as Netlify fills them in from `netlify.toml`.
3. In Site configuration > Environment variables, add:
   - `ANTHROPIC_API_KEY` your key from the Claude Console (Physics Machine workspace), marked as secret
   - `SESSION_SECRET` any random string of 40+ characters (signs sign-in sessions; changing it signs everyone out)
   - `TEACHER_KEY` a password of 12+ characters for /teacher.html
   - optional: `CLAUDE_MODEL` (default `claude-sonnet-5-5`), `ASK_DAILY_LIMIT` (default 20 questions per student per day), `SESSION_DAYS` (default 120)
4. Trigger a deploy so the functions pick up the variables. After that, every merge to `main` that changes something in `site/` redeploys automatically.

Netlify Drop (drag and drop) won't work: the functions have to be built.

## Using it
- Go to `/teacher.html`, enter your teacher key, make codes for a class, download the CSV and add names in your own spreadsheet (keep it in OneDrive, not on the site).
- Students go to the site, type their code once per device, and stay signed in for `SESSION_DAYS`.
- A code that leaks: "Replace code" moves the work to a new code and the old one stops working.
- End of year: "Delete" removes a code and all its saved work.

## Adding a unit
- Copy `public/content/s1-linear-motion.js` as the pattern. A unit exports `UNIT` (`id`, `course`, `number` (the topic number shown on its tab), `title`, `blurb`, `intentions`, and `lessons`) and `GENERATORS` (functions returning a fresh question with its answer, `sf`, traps for common errors and a worked solution).
- Each lesson sets `li` (indexes into `intentions`), `solo` ("U", "M", "R" or "E"), `sc` (success criteria), `notes`, `example`, `skills` (which generators it practises) and `learned` (the "What you just learned" summary).
- `public/content/kit.js` has the formatting helpers (`i`, `sub`, `u`, `frac`, `num`, `sci`, `p10`) and `retry`, which regenerates any question whose answer can't be written unambiguously to its significant figures.
- `public/content/diagrams.js` draws theme-aware SVG diagrams (number lines, motion graphs with tangents and shaded areas, strobe images, force diagrams, third-law pairs, stopping distances, atoms, charges on a line, circuits, I–V curves, wires). Wrap each in `fig(svg, caption)`. Use them in notes and inside questions; aim for at least one diagram per lesson, more where a picture explains the idea better than words.
- Questions state their own givens. The lesson page adds "Give your answer to n significant figures" or "in scientific notation" automatically when the checker requires it.
- Register the unit in `COURSES` at the top of `public/app.js` (it gets its own tab on the front page), and remove its title from that course's `later` list.
- Before committing, check every generator accepts its own correct answer (the pattern is in the test notes in CLAUDE.md).
