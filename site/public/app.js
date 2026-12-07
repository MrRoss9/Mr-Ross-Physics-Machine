import { check } from "./engine.js";
import * as S1Skills from "./content/s1-scientific-skills.js";
import * as S1Motion from "./content/s1-linear-motion.js";
import * as S1Circuits from "./content/s1-electric-circuits.js";
import * as S2Projectile from "./content/s2-projectile-motion.js";

// Course registry. Add units here as they are built; "later" lists topics still to come (shown greyed out).
const COURSES = {
  S1: { name: "Stage 1 Physics", units: [S1Skills, S1Motion, S1Circuits], later: ["Heat and energy", "Momentum", "Waves", "Nuclear models and radioactivity"] },
  S2: { name: "Stage 2 Physics", units: [S2Projectile], later: ["1.2 Forces and momentum", "1.3 Circular motion and gravitation", "1.4 Relativity", "Topic 2: Electricity and magnetism", "Topic 3: Light and atoms"] },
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
    dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${cls.startsWith("arc") ? 5 + t * 3 : 9}" ${k < lit ? 'class="lit"' : ""} ${cls.startsWith("arc") ? `opacity="${(0.25 + 0.75 * t).toFixed(2)}"` : ""}/>`;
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
  const course = COURSES[session.course];
  const m = location.hash.match(/^#\/lesson\/([\w-]+)\/([\w-]+)/);
  if (m) {
    const unit = course.units.find((u) => u.UNIT.id === m[1]);
    const lesson = unit && unit.UNIT.lessons.find((l) => l.id === m[2]);
    if (lesson) return renderLesson(unit, lesson);
  }
  const t = location.hash.match(/^#\/topic\/([\w-]+)/);
  renderHome(course, t ? t[1] : null);
}

// ---------- home ----------
const lessonProgress = (unit, lesson) => progress.lessons[`${unit.UNIT.id}/${lesson.id}`] || {};
const isDone = (unit, lesson) => (lessonProgress(unit, lesson).best || 0) >= STREAK_GOAL;
function lessonStat(unit, lesson) {
  const lp = lessonProgress(unit, lesson);
  if ((lp.best || 0) >= STREAK_GOAL) return `<span class="stat done">Completed ✓</span>`;
  if (lp.attempted) return `<span class="stat">Best run ${lp.best || 0} of ${STREAK_GOAL}</span>`;
  return `<span class="stat">Not started</span>`;
}
const topicLabel = (unit) => `${String(unit.UNIT.number).includes(".") ? "Subtopic" : "Topic"} ${unit.UNIT.number}`;
const unitDone = (unit) => unit.UNIT.lessons.filter((l) => isDone(unit, l)).length;
const bar = (done, total) => `<div class="pbar" role="img" aria-label="${done} of ${total} complete"><span style="width:${total ? Math.round((100 * done) / total) : 0}%"></span></div>`;

function gamesPanel() {
  const lab = progress.launchLab || {};
  const done = (lab.stars || []).filter(Boolean).length, stars = (lab.stars || []).reduce((a, b) => a + (b || 0), 0);
  return `<div class="topic-head"><p class="eyebrow">Games</p><h2>Learn by playing</h2>
      <p class="muted">Games that teach a topic, with the same learning intentions and success criteria as the lessons.</p></div>
    <div class="cards"><a class="card" href="/launch.html"><span class="card-n">▶</span>
      <span class="card-body"><span class="card-title">Launch Lab: projectile motion</span><span class="card-sub">Ten teaching levels, then Unlimited and Freedom modes</span>
      <span class="stat${done === 10 ? " done" : ""}">${done ? `${done} of 10 levels · ${stars} ★` : "Not started"}</span>${bar(done, 10)}</span></a></div>`;
}
function topicPanel(unit) {
  const U = unit.UNIT, done = unitDone(unit);
  return `<div class="topic-head"><p class="eyebrow">${topicLabel(unit)}</p><h2>${U.title}</h2><p class="muted">${U.blurb}</p>
      <div class="topic-progress">${bar(done, U.lessons.length)}<span>${done} of ${U.lessons.length} lessons completed</span></div></div>
    ${U.intentions ? `<div class="goal"><b>In this topic you will learn to:</b><ul>${U.intentions.map((x) => `<li>${x}</li>`).join("")}</ul></div>` : ""}
    <div class="cards">${U.lessons.map((l, k) => { const lp = lessonProgress(unit, l), solo = l.solo && SOLO[l.solo];
      return `<a class="card${isDone(unit, l) ? " card-done" : ""}" href="#/lesson/${U.id}/${l.id}"><span class="card-n">${k + 1}</span>
        <span class="card-body"><span class="card-title">${l.title}</span>${solo ? `<span class="solo">${solo[0]}</span>` : ""}
        ${lessonStat(unit, l)}${bar(Math.min(lp.best || 0, STREAK_GOAL), STREAK_GOAL)}</span></a>`; }).join("")}</div>`;
}
let focusTab = false; // keep keyboard focus on the tabs after switching
function renderHome(course, want) {
  app.classList.add("wide");
  const units = course.units, tabs = units.map((u) => ({ id: u.UNIT.id, label: topicLabel(u), title: u.UNIT.title, unit: u })).concat([{ id: "games", label: "Games", title: "Launch Lab" }]);
  const saved = load("pm-tab");
  const firstOpen = units.find((u) => unitDone(u) < u.UNIT.lessons.length);
  const cur = tabs.find((t) => t.id === want) || tabs.find((t) => t.id === saved) || (firstOpen ? tabs.find((t) => t.unit === firstOpen) : tabs[0]);
  store("pm-tab", cur.id);
  const total = units.reduce((a, u) => a + u.UNIT.lessons.length, 0), done = units.reduce((a, u) => a + unitDone(u), 0);
  app.innerHTML = `
    <section class="hero">
      <div><p class="eyebrow">${course.name}</p><h1>${done ? "Welcome back" : "Welcome"}</h1>
        <p>${total ? `${done} of ${total} lessons completed across ${units.length} topic${units.length === 1 ? "" : "s"}.` : "Lessons for this course are on their way. In the meantime, try the game."}</p>
        ${total ? bar(done, total) : ""}</div>
      ${arcSVG(11, "arc hero-arc")}
    </section>
    <div class="tabs" role="tablist" aria-label="Topics">${tabs.map((t) => `<button role="tab" type="button" id="tab-${t.id}" aria-selected="${t === cur}" aria-controls="panel" tabindex="${t === cur ? 0 : -1}" data-id="${t.id}"><span class="tab-n">${t.label}</span><span class="tab-t">${t.title}</span></button>`).join("")}</div>
    ${course.later && course.later.length ? `<p class="later">Coming later: ${course.later.join(" · ")}</p>` : ""}
    <section id="panel" role="tabpanel" aria-labelledby="tab-${cur.id}" class="panel">${cur.id === "games" ? gamesPanel() : topicPanel(cur.unit)}</section>`;
  const btns = [...app.querySelectorAll('[role="tab"]')];
  if (focusTab) { focusTab = false; const act = app.querySelector('[role="tab"][aria-selected="true"]'); if (act) act.focus(); }
  btns.forEach((b, k) => {
    b.addEventListener("click", () => { focusTab = true; location.hash = `#/topic/${b.dataset.id}`; });
    b.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return;
      const nb = btns[(k + d + btns.length) % btns.length]; nb.focus(); nb.click();
    });
  });
  if (!document.activeElement || !document.activeElement.matches('[role="tab"]')) app.focus();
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
// "Words to know": the terms a lesson relies on, in plain words, shown before the notes.
const wordsBox = (lesson) => (lesson.words ? `<section class="words"><h3>Words to know</h3><dl>${lesson.words.map(([w, d]) => `<dt>${w}</dt><dd>${d}</dd>`).join("")}</dl></section>` : "");
const lessonState = { unit: null };
function completeLesson(lesson) {
  const unit = lessonState.unit;
  $("#goal").innerHTML = goalBox(unit, lesson, true);
  $("#learned-top").innerHTML = `<p class="muted">You’ve completed this lesson.</p>${learnedBox(lesson)}`;
  $("#complete").innerHTML = `<div class="fb correct">Lesson complete: ${STREAK_GOAL} right first time in a row.</div>${learnedBox(lesson)}${goalBox(unit, lesson, true)}
    <p class="muted">Keep practising here as long as you like, or move on to the next lesson below.</p>`;
}

function renderLesson(unit, lesson) {
  const key = `${unit.UNIT.id}/${lesson.id}`;
  const lp = (progress.lessons[key] ||= { attempted: 0, correct: 0, streak: 0, best: 0 });
  const ex = lesson.example;
  app.classList.remove("wide");
  const L = unit.UNIT.lessons, k = L.indexOf(lesson), prev = L[k - 1], next = L[k + 1];
  const nav = `<nav class="lesson-nav">${prev ? `<a class="btn quiet" href="#/lesson/${unit.UNIT.id}/${prev.id}">← ${prev.title}</a>` : "<span></span>"}${next ? `<a class="btn quiet" href="#/lesson/${unit.UNIT.id}/${next.id}">${next.title} →</a>` : `<a class="btn quiet" href="#/topic/${unit.UNIT.id}">Back to ${topicLabel(unit)} →</a>`}</nav>`;
  app.innerHTML = `
    <p class="crumb"><a href="#/topic/${unit.UNIT.id}">${topicLabel(unit)}: ${unit.UNIT.title}</a> · Lesson ${k + 1} of ${L.length}</p>
    <h1>${lesson.title}</h1>
    <div id="goal">${goalBox(unit, lesson, lp.best >= STREAK_GOAL)}</div>
    <div id="learned-top">${lp.best >= STREAK_GOAL ? `<p class="muted">You’ve completed this lesson.</p>${learnedBox(lesson)}` : ""}</div>
    ${wordsBox(lesson)}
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
    </section>
    ${nav}`;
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
  // Questions state everything the checker expects: precision and form are part of the question, not hidden rules.
  if (q.sf && !/significant figure/.test(q.html)) q.html += ` Give your answer to ${q.sf} significant figure${q.sf > 1 ? "s" : ""}.`;
  if (q.sci === "require" && !/scientific notation/.test(q.html)) q.html += " Give your answer in scientific notation.";
  window.__pmQuestion = q; // read by automated checks
  let tries = 0;
  const box = $("#qbox");
  box.innerHTML = `
    <p class="q">${q.html}</p>
    ${q.kind === "mc" ? `<form id="ansform" novalidate><div class="mc" role="radiogroup">${q.options.map((o, k) => `<label><input type="radio" name="mc" value="${k}"> <span>${o}</span></label>`).join("")}</div><button class="btn" type="submit">Check</button></form>`
    : `<form class="answer-row" id="ansform" novalidate>
      <input class="field" id="ans" inputmode="${q.kind === "integer" ? "numeric" : "text"}" autocomplete="off" aria-label="Your answer">
      <span class="unit">${q.unit || ""}</span>
      <button class="btn" type="submit">Check</button>
    </form>
    ${q.kind === "integer" ? "" : `<p class="hint">Type powers of ten like 6.5e-7 or 6.5 × 10^-7.</p>`}`}
    <div id="fb"></div>
    <div class="tools"><button class="btn quiet" id="showsol" type="button">Show worked solution</button><button class="btn quiet" id="next" type="button">Next question</button></div>
    <div class="sol" id="sol" hidden><ol>${q.solution.map((s) => `<li>${s}</li>`).join("")}</ol></div>`;
  if ($("#ans")) $("#ans").focus();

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
    let r;
    if (q.kind === "mc") {
      const pick = document.querySelector('#ansform input[name="mc"]:checked');
      if (!pick) { $("#fb").innerHTML = `<div class="fb invalid">Choose an answer.</div>`; return; }
      const k = Number(pick.value);
      r = k === q.answer ? { status: "correct", msg: "Correct." } : { status: "trap", msg: (q.why && q.why[k]) || "Not quite. Think about it again, or open the worked solution." };
    } else r = check(q, $("#ans").value);
    if (r.status === "invalid") { $("#fb").innerHTML = `<div class="fb invalid">${esc(r.msg)}</div>`; return; }
    tries++;
    record(tries === 1, r.status === "correct");
    $("#fb").innerHTML = `<div class="fb ${r.status}">${r.msg}${r.status !== "correct" && tries >= 2 ? " Open the worked solution if you're stuck." : ""}</div>`;
    if (r.status === "correct") {
      finished = true;
      $("#sol").hidden = false;
      $("#ansform button[type=submit]").textContent = "Next question";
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
