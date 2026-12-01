const $ = (s) => document.querySelector(s);
let key = sessionStorage.getItem("pm-teacher-key") || "";
let rows = [];

async function call(action, extra = {}) {
  const res = await fetch("/api/teacher", { method: "POST", headers: { "content-type": "application/json", "x-teacher-key": key }, body: JSON.stringify({ action, ...extra }) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Request failed.");
  return data;
}
const say = (t) => { $("#msg").textContent = t; };
const when = (iso) => (iso ? new Date(iso).toLocaleString("en-AU", { dateStyle: "medium", timeStyle: "short" }) : "Never");

async function refresh() {
  rows = (await call("list")).rows;
  $("#rows").innerHTML = rows.map((r) => `
    <tr class="${r.status}">
      <td class="code">${r.code}</td><td>${r.group || ""}</td>
      <td>${r.status === "active" ? "Active" : r.replacedBy ? `Replaced by ${r.replacedBy}` : "Revoked"}</td>
      <td>${when(r.lastLogin)}</td><td>${r.attempted}</td>
      <td>${r.attempted ? Math.round((100 * r.correct) / r.attempted) + "%" : ""}</td>
      <td>${r.game && r.game.levels ? `${r.game.levels}/10 · ${r.game.stars} ★` : ""}</td>
      <td>${r.status === "active" ? `<button class="link" data-act="preview" data-on="${r.preview ? "" : "1"}" data-code="${r.code}">${r.preview ? "On (turn off)" : "Off (turn on)"}</button>` : ""}</td>
      <td>${r.status === "active" ? `<button class="link" data-act="reissue" data-code="${r.code}">Replace code</button> <button class="link" data-act="revoke" data-code="${r.code}">Revoke</button>` : ""}
          <button class="link" data-act="delete" data-code="${r.code}">Delete</button></td>
    </tr>`).join("") || `<tr><td colspan="9">No codes yet. Make some above.</td></tr>`;
}

async function open() {
  try { await refresh(); $("#keybox").hidden = true; $("#panel").hidden = false; sessionStorage.setItem("pm-teacher-key", key); }
  catch (e) { say(""); alert(e.message); }
}

$("#keyform").addEventListener("submit", (e) => { e.preventDefault(); key = $("#key").value; open(); });
$("#genform").addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    const { made } = await call("generate", { course: $("#course").value, group: $("#group").value, count: $("#count").value });
    say(`Made ${made.length} codes.`); await refresh();
  } catch (err) { say(err.message); }
});
$("#refresh").addEventListener("click", () => refresh().catch((e) => say(e.message)));
$("#rows").addEventListener("click", async (e) => {
  const b = e.target.closest("button[data-act]"); if (!b) return;
  const { act, code } = b.dataset;
  const prompts = {
    reissue: `Replace ${code}? The student's saved work moves to a new code and ${code} stops working.`,
    revoke: `Revoke ${code}? The student can no longer sign in with it. Their work is kept.`,
    delete: `Delete ${code} and all of its saved work? This can't be undone.`,
  };
  if (act === "preview") {
    try { await call("preview", { code, on: !!b.dataset.on }); say(`Teacher preview ${b.dataset.on ? "on" : "off"} for ${code}. Sign out and back in with it to apply.`); await refresh(); } catch (err) { say(err.message); }
    return;
  }
  if (!confirm(prompts[act])) return;
  try {
    const d = await call(act, { code });
    say(act === "reissue" ? `New code: ${d.code}. Give this to the student.` : act === "revoke" ? `${code} revoked.` : `${code} deleted.`);
    await refresh();
  } catch (err) { say(err.message); }
});
$("#csv").addEventListener("click", () => {
  const active = rows.filter((r) => r.status === "active");
  const csv = "Code,Course,Class,Student name (fill in yourself)\n" + active.map((r) => `${r.code},${r.course},"${(r.group || "").replace(/"/g, '""')}",`).join("\n");
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([csv], { type: "text/csv" })), download: "physics-machine-codes.csv" });
  a.click(); URL.revokeObjectURL(a.href);
});
if (key) open();
