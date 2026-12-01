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
Copy `public/content/s1-scientific-skills.js` as a pattern: export `UNIT` (its `intentions`, and lessons with `li`, `solo`, `sc`, `learned`, notes, worked example and the skills each lesson practises) and `GENERATORS` (functions that return a fresh question with its answer, traps for common errors and a worked solution; every question states its own givens). Register it in `COURSES` at the top of `public/app.js`. The lesson page shows the intentions, SOLO level and success criteria at the top and the "What you just learned" summary on completion (10 right first time in a row).
