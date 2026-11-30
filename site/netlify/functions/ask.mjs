// "Ask Claude": the only place the API key is used. The key never reaches the browser.
import { store, json, body, student } from "./_lib.mjs";

const PERSONAL = /[\w.+-]+@[\w-]+\.[\w.]+|(\+?61|0)4\d{2}\s?\d{3}\s?\d{3}/;

const NOTATION = {
  S1: "SACE Stage 1 Physics. Use the Stage 1 formula sheet notation: initial velocity v₀ (never u), displacement s, kinetic energy Eₖ, potential energy Eₚ, g = 9.80 m s⁻². Units are written with spaces and negative indices (m s⁻¹, m s⁻², kg m s⁻¹), never with slashes.",
  S2: "SACE Stage 2 Physics. Use the Stage 2 formula sheet notation exactly: vectors carry an arrow, magnitudes do not; initial velocity v₀ (never u); displacement s; v_H = v cos θ and v_V = v sin θ with θ measured to the horizontal; kinetic energy E_K; g = 9.80 m s⁻². Units are written with spaces and negative indices (m s⁻¹, m s⁻²), never with slashes.",
};

function system(course, lesson) {
  return [
    `You are a physics tutor inside a school workbook for ${NOTATION[course] || NOTATION.S1}`,
    `The student is currently working on: ${lesson || "a general physics question"}.`,
    "Your job is to build understanding, not to hand over answers. For a calculation the student is practising, give the next step or a hint and ask them to try it; give a full worked solution only if they have clearly attempted it or explicitly ask to check their working.",
    "Make every assumption and reason explicit: say why a step works, not just what it is.",
    "Keep answers under 200 words. If you use a numbered list, keep it to at most four short items. Write plain text with Unicode symbols (×, ², ⁻¹, θ, Δ). Do not use LaTeX, Markdown headings, bold or tables.",
    "Stay within physics and the maths needed for it. If asked about anything else, say this tool is for physics questions.",
    "Never ask for or repeat personal details. If a student seems upset or unsafe, say kindly that they should talk to their teacher, a school counsellor or another trusted adult.",
    "If you are not sure of something, say so rather than guessing.",
  ].join("\n");
}

// Remove Markdown markers the page would otherwise show literally.
function plain(text) {
  return text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/__(.+?)__/g, "$1").replace(/^#{1,6}\s+/gm, "");
}

// A reply cut off at the length limit: drop the unfinished last line (for example a list number with nothing after it).
export function trimToComplete(text) {
  const lines = text.trimEnd().split("\n");
  const unfinished = (l) => /^(\d+[.)]|[-•*])?$/.test(l) || !/[.!?)]$/.test(l);
  while (lines.length > 1 && unfinished(lines[lines.length - 1].trim())) lines.pop();
  return lines.join("\n").trimEnd();
}

export default async (req) => {
  if (req.method !== "POST") return json({ error: "Use POST" }, 405);
  const who = await student(req);
  if (!who) return json({ error: "Your session has ended. Enter your code again." }, 401);

  const { question = "", lesson = "" } = await body(req);
  const q = String(question).trim();
  if (q.length < 3) return json({ error: "Type a question first." }, 400);
  if (q.length > 1000) return json({ error: "Keep your question under 1000 characters." }, 400);
  if (PERSONAL.test(q)) return json({ error: "Take out the email address or phone number, then ask again." }, 400);

  const limit = Number(process.env.ASK_DAILY_LIMIT || 20);
  const usage = store("usage");
  const day = new Date().toISOString().slice(0, 10);
  const key = `${who.code}/${day}`;
  const used = Number(await usage.get(key)) || 0;
  if (used >= limit) return json({ error: `You've used all ${limit} questions for today. They reset tomorrow.` }, 429);

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY || "",
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: process.env.CLAUDE_MODEL || "claude-sonnet-5-5",
      max_tokens: 1000,
      system: system(who.rec.course, String(lesson).slice(0, 120)),
      messages: [{ role: "user", content: q }],
    }),
  });
  if (!res.ok) {
    console.error("Claude API error", res.status, await res.text());
    return json({ error: "Claude couldn't answer just now. Try again in a minute." }, 502);
  }
  const data = await res.json();
  let answer = plain((data.content || []).filter((c) => c.type === "text").map((c) => c.text).join("\n").trim());
  if (data.stop_reason === "max_tokens") {
    console.warn("Ask Claude reply hit max_tokens", { lesson, length: answer.length });
    answer = trimToComplete(answer) + "\n\n(That answer ran out of space. Ask a follow-up question for the rest.)";
  }
  await usage.set(key, String(used + 1));
  return json({ answer, remaining: limit - used - 1 });
};

export const config = { path: "/api/ask" };
