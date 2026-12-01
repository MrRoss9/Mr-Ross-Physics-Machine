import { check } from "./engine.js";
import * as S1Skills from "./content/s1-scientific-skills.js";

// Course registry. Add units here as they are built.
const COURSES = {
  S1: { name: "Stage 1 Physics", units: [S1Skills] },
  S2: { name: "Stage 2 Physics", units: [] },
};

const $ = (sel, el = document) => el.querySelector(sel);
const app = $("#app");
const SESSION_KEY = "pm-session";
const STREAK_GOAL = 10;

let session = load(SESSION_KEY);
let progress = { skills: {}, lessons: {} };
let saveTimer = null;

function load(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }
function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full or blocked: carry on */ } }
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

async function api(path, opts = {}) {
  const res = await fetch(path, { ...opts, headers: { "content-type": "application/json", ...(session ? { authorization: `Bearer ${session.token}` } : {}), ...(opts.headers || {}) } });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && path !== "/api/login") { signOut(data.error); throw new Error(data.error); }
  if (!res.ok) throw new Error(data.error || "Something went wrong. Try again.");
  return data;
}

// ---------- progress: saved locally at once, synced to the server shortly after ----------
function localKey() { return `pm-progress-${session.code}`; }
async function loadProgress() {
  const local = load(localKey());
  try {
    const remote = await api("/api/progress");
    progress = newer(remote, local) || { skills: {}, lessons: {} };
  } catch { progress = local || { skills: {}, lessons: {} }; }
  progress.skills ||= {}; progress.lessons ||= {};
}
function newer(a, b) {
  if (!a || !a.updated) return b; if (!b || !b.updated) return a;
  return a.updated >= b.updated ? a : b;
}
function saveProgress() {
  progress.updated = new Date().toISOString();
  store(localKey(), progress);
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => pushProgress().catch(() => {}), 1500);
}
// A save replaces the whole record on the server. Launch Lab saves its stars (launchLab) to the same
// record and this page never changes them, so take the server's copy first: a stale copy here (a page
// restored by the Back button, or another tab) must not overwrite stars earned since this page loaded.
// If the server can't be reached, nothing is sent; the local copy keeps the work and the next save retries.
async function pushProgress() {
  const remote = await api("/api/progress");
  if (remote && remote.launchLab) { progress.launchLab = remote.launchLab; store(localKey(), progress); }
  await api("/api/progress", { method: "PUT", body: JSON.stringify(progress) });
}

// ---------- sign in / out ----------
function signOut(msg) {
  localStorage.removeItem(SESSION_KEY);
  session = null;
  location.hash = "#/";
  renderSignIn(msg);
}
$("#signout").addEventListener("click", () => signOut());

function arcSVG(n, cls, lit = n) {
  let dots = "";
  for (let k = 0; k < n; k++) {
    const t = k / (n - 1), x = 10 + t * 380, y = 110 - 400 * t * (1 - t);
    dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${cls === "arc" ? 5 + t * 3 : 9}" ${k < lit ? 'class="lit"' : ""} ${cls === "arc" ? `opacity="${(0.25 + 0.75 * t).toFixed(2)}"` : ""}/>`;
  }
  return `<svg class="${cls}" viewBox="0 0 400 125" aria-hidden="true">${dots}</svg>`;
}

function renderSignIn(msg = "") {
  $("#bar").hidden = true;
  app.innerHTML = `
  <section class="signin">
    ${arcSVG(13, "arc")}
    <h1>Physics Machine</h1>
    <p class="muted">Notes, worked examples and practice for SACE Physics. Your work saves as you go and follows you to any device.</p>
    <form id="signin" novalidate>
      <label for="code">Enter the code your teacher gave you</label>
      <input class="field code-field" id="code" name="code" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="S1-XXXX-XXXX" required>
      <button class="btn" type="submit">Sign in</button>
      <p class="err" id="err" role="alert">${esc(msg)}</p>
    </form>
  </section>`;
  $("#signin").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = e.submitter || $("#signin button");
    btn.disabled = true; $("#err").textContent = "";
    try {
      const d = await api("/api/login", { method: "POST", body: JSON.stringify({ code: $("#code").value }) });
      session = { token: d.token, code: d.code, course: d.course, exp: d.exp, preview: !!d.preview };
      store(SESSION_KEY, session);
      if (new URLSearchParams(location.search).get("next") === "launch") { location.href = "/launch.html"; return; }
      await start();
    } catch (err) { $("#err").textContent = err.message; btn.disabled = false; }
  });
  $("#code").focus();
}

// ---------- routing ----------
async function start() {
  if (!session || session.exp < Date.now()) return renderSignIn(session ? "Your session has ended. Enter your code again." : "");
  $("#bar").hidden = false;
  $("#who").textContent = `${COURSES[session.course]?.name || ""} · ${session.code}`;
  await loadProgress();
  route();
}
window.addEventListener("hashchange", () => session && route());
// Coming back with the Back button can restore this page from memory without reloading it.
// Reload progress so the home page shows stars earned in Launch Lab in the meantime.
window.addEventListener("pageshow", (e) => { if (e.persisted && session) start(); });

function route() {
  const m = location.hash.match(/^#\/lesson\/([\w-]+)\/([\w-]+)/);
  const course = COURSES[session.course];
  if (m) {
    const unit = course.units.find((u) => u.UNIT.id === m[1]);
    const lesson = unit && unit.UNIT.lessons.find((l) => l.id === m[2]);
    if (lesson) return renderLesson(unit, lesson);
  }
  renderHome(course);
}

// ---------- home ----------
function lessonStat(unit, lesson) {
  const lp = progress.lessons[`${unit.UNIT.id}/${lesson.id}`] || {};
  if ((lp.best || 0) >= STREAK_GOAL) return `<span class="stat done">Completed ✓</span>`;
  if (lp.attempted) return `<span class="stat">${lp.correct || 0} of ${lp.attempted} right first time</span>`;
  return `<span class="stat">Not started</span>`;
}

function gamesSection() {
  const lab = progress.launchLab || {};
  const done = (lab.stars || []).filter(Boolean).length, stars = (lab.stars || []).reduce((a, b) => a + (b || 0), 0);
  return `<section class="unit-head games">
      <h2>Games</h2>
      <ol class="lessons">
        <li><a href="/launch.html"><span class="n">▶</span><span class="lt">Launch Lab: projectile motion</span><span class="stat${done === 10 ? " done" : ""}">${done ? `${done} of 10 levels · ${stars} ★` : "Not started"}</span></a></li>
      </ol>
    </section>`;
}

function renderHome(course) {
  if (!course.units.length) {
    app.innerHTML = `<h1>${course.name}</h1><p>Lessons for this course are on their way. In the meantime, try the game below.</p>${gamesSection()}`;
    app.focus();
    return;
  }
  app.innerHTML = course.units.map((unit) => `
    <section class="unit-head">
      <h1>${unit.UNIT.title}</h1>
      <p class="muted">${unit.UNIT.blurb}</p>
      ${unit.UNIT.intentions ? `<div class="goal"><b>In this unit you will learn to:</b><ul>${unit.UNIT.intentions.map((x) => `<li>${x}</li>`).join("")}</ul></div>` : ""}
      <ol class="lessons">
        ${unit.UNIT.lessons.map((l, k) => `<li><a href="#/lesson/${unit.UNIT.id}/${l.id}"><span class="n">${k + 1}</span><span class="lt">${l.title}</span>${lessonStat(unit, l)}</a></li>`).join("")}
      </ol>
    </section>`).join("") + gamesSection();
  app.focus();
}

// ---------- lesson ----------
// Every piece of learning shows its learning intentions, SOLO level and success criteria at the start,
// and a "What you just learned" summary (with the criteria ticked) once it is completed.
const SOLO = { U: ["Unistructural", "one idea"], M: ["Multistructural", "several ideas"], R: ["Relational", "linking ideas together"], E: ["Extended abstract", "using ideas in new situations"] };
function goalBox(unit, lesson, done) {
  const lis = (lesson.li || []).map((i) => unit.UNIT.intentions[i]).filter(Boolean);
  if (!lis.length && !lesson.sc) return "";
  const solo = lesson.solo && SOLO[lesson.solo];
  return `<section class="goal">
      <div><b>Learning intention${lis.length > 1 ? "s" : ""}:</b> ${lis.length > 1 ? `<ul>${lis.map((x) => `<li>${x}</li>`).join("")}</ul>` : lis[0] || ""}${solo ? ` <span class="solo">${solo[0]}: ${solo[1]}</span>` : ""}</div>
      ${lesson.sc ? `<div><b>Success criteria</b><ul class="sc${done ? " ticked" : ""}">${lesson.sc.map((x) => `<li>${x}</li>`).join("")}</ul></div>` : ""}
    </section>`;
}
const learnedBox = (lesson) => (lesson.learned ? `<section class="learned"><h3>What you just learned</h3><p>${lesson.learned}</p></section>` : "");
const lessonState = { unit: null };
function completeLesson(lesson) {
  const unit = lessonState.unit;
  $("#goal").innerHTML = goalBox(unit, lesson, true);
  $("#learned-top").innerHTML = `<p class="muted">You’ve completed this lesson.</p>${learnedBox(lesson)}`;
  $("#complete").innerHTML = `<div class="fb correct">Lesson complete: ${STREAK_GOAL} right first time in a row.</div>${learnedBox(lesson)}${goalBox(unit, lesson, true)}
    <p class="muted">Keep practising here as long as you like, or go back to <a href="#/">all lessons</a>.</p>`;
}

function renderLesson(unit, lesson) {
  const key = `${unit.UNIT.id}/${lesson.id}`;
  const lp = (progress.lessons[key] ||= { attempted: 0, correct: 0, streak: 0, best: 0 });
  const ex = lesson.example;
  app.innerHTML = `
    <a class="back" href="#/">All lessons</a>
    <h1>${lesson.title}</h1>
    <div id="goal">${goalBox(unit, lesson, lp.best >= STREAK_GOAL)}</div>
    <div id="learned-top">${lp.best >= STREAK_GOAL ? `<p class="muted">You’ve completed this lesson.</p>${learnedBox(lesson)}` : ""}</div>
    <article class="notes">${lesson.notes}</article>
    ${ex ? `<section class="example"><h3>Worked example</h3><p class="q">${ex.q}</p><ol>${ex.steps.map((s) => `<li>${s}</li>`).join("")}</ol></section>` : ""}
    <h2>Practice</h2>
    <p class="muted">New questions every time. Get ${STREAK_GOAL} right first time in a row to complete the lesson.</p>
    <section class="practice" aria-live="polite">
      <div class="practice-head">
        <div class="streak-label"><span id="streak-text"></span></div>
        <div id="streak-arc"></div>
      </div>
      <div id="qbox"></div>
    </section>
    <div id="complete"></div>
    <h2>Ask Claude</h2>
    <section class="ask">
      <p class="muted">Stuck on an idea from this lesson? Ask a question. Claude will help you think it through rather than just giving the answer. Don't include your name or other personal details.</p>
      <label for="askq" class="muted">Your question</label>
      <textarea id="askq" class="field" maxlength="1000"></textarea>
      <div class="tools"><button class="btn quiet" id="askbtn" type="button">Ask Claude</button><span class="hint" id="askinfo"></span></div>
      <div id="askreply"></div>
    </section>`;
  window.scrollTo(0, 0);
  app.focus();
  drawStreak(lp);
  lessonState.unit = unit;
  newQuestion(lesson, lp);
  $("#askbtn").addEventListener("click", () => ask(lesson));
}

function drawStreak(lp) {
  $("#streak-arc").innerHTML = arcSVG(STREAK_GOAL, "streak", Math.min(lp.streak, STREAK_GOAL));
  $("#streak-text").textContent = lp.best >= STREAK_GOAL
    ? `Run complete. Current run: ${lp.streak}`
    : `Run: ${lp.streak} of ${STREAK_GOAL}`;
}

function newQuestion(lesson, lp) {
  const unit = COURSES[session.course].units.find((u) => u.UNIT.lessons.includes(lesson));
  const skill = lesson.skills[Math.floor(Math.random() * lesson.skills.length)];
  const q = unit.GENERATORS[skill]();
  window.__pmQuestion = q; // read by automated checks
  let tries = 0;
  const box = $("#qbox");
  box.innerHTML = `
    <p class="q">${q.html}</p>
    <form class="answer-row" id="ansform" novalidate>
      <input class="field" id="ans" inputmode="${q.kind === "integer" ? "numeric" : "text"}" autocomplete="off" aria-label="Your answer">
      <span class="unit">${q.unit || ""}</span>
      <button class="btn" type="submit">Check</button>
    </form>
    ${q.kind === "integer" ? "" : `<p class="hint">Type powers of ten like 6.5e-7 or 6.5 × 10^-7.</p>`}
    <div id="fb"></div>
    <div class="tools"><button class="btn quiet" id="showsol" type="button">Show worked solution</button><button class="btn quiet" id="next" type="button">Next question</button></div>
    <div class="sol" id="sol" hidden><ol>${q.solution.map((s) => `<li>${s}</li>`).join("")}</ol></div>`;
  $("#ans").focus();

  const skillStats = (progress.skills[skill] ||= { attempted: 0, correct: 0 });
  let finished = false;
  const record = (first, ok) => {
    if (!first) return;
    lp.attempted++; skillStats.attempted++;
    if (ok) {
      lp.correct++; skillStats.correct++; lp.streak++;
      const was = lp.best; lp.best = Math.max(lp.best, lp.streak);
      if (was < STREAK_GOAL && lp.best >= STREAK_GOAL) completeLesson(lesson);
    }
    else lp.streak = 0;
    drawStreak(lp);
    saveProgress();
  };

  $("#ansform").addEventListener("submit", (e) => {
    e.preventDefault();
    if (finished) return newQuestion(lesson, lp);
    const r = check(q, $("#ans").value);
    if (r.status === "invalid") { $("#fb").innerHTML = `<div class="fb invalid">${esc(r.msg)}</div>`; return; }
    tries++;
    record(tries === 1, r.status === "correct");
    $("#fb").innerHTML = `<div class="fb ${r.status}">${esc(r.msg)}${r.status !== "correct" && tries >= 2 ? " Open the worked solution if you're stuck." : ""}</div>`;
    if (r.status === "correct") {
      finished = true;
      $("#sol").hidden = false;
      $("#ansform button").textContent = "Next question";
    }
  });
  $("#showsol").addEventListener("click", () => {
    if (tries === 0) record(true, false); // seeing the solution first counts as not right first time
    tries = Math.max(tries, 1);
    $("#sol").hidden = false;
  });
  $("#next").addEventListener("click", () => {
    if (tries === 0) record(true, false);
    newQuestion(lesson, lp);
  });
}

async function ask(lesson) {
  const q = $("#askq").value.trim();
  const btn = $("#askbtn");
  if (q.length < 3) { $("#askinfo").textContent = "Type a question first."; return; }
  btn.disabled = true; $("#askinfo").textContent = "Claude is thinking…";
  try {
    const d = await api("/api/ask", { method: "POST", body: JSON.stringify({ question: q, lesson: lesson.title }) });
    $("#askreply").innerHTML = `<div class="reply">${esc(d.answer)}</div>`;
    $("#askinfo").textContent = `${d.remaining} question${d.remaining === 1 ? "" : "s"} left today.`;
  } catch (err) { $("#askinfo").textContent = err.message; }
  btn.disabled = false;
}

start();
