// Shared helpers for the Physics Machine functions.
import { getStore } from "@netlify/blobs";
import crypto from "node:crypto";

export const store = (name) => getStore({ name, consistency: "strong" });

export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export async function body(req) {
  try { return await req.json(); } catch { return {}; }
}

// Student codes: course prefix + 8 characters from an alphabet without lookalikes (0 O 1 I L).
const ALPHA = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
export const COURSES = { S1: "Stage 1 Physics", S2: "Stage 2 Physics" };

export function newCode(course) {
  let s = "";
  for (let i = 0; i < 8; i++) s += ALPHA[crypto.randomInt(ALPHA.length)];
  return `${course}-${s.slice(0, 4)}-${s.slice(4)}`;
}

export function normalizeCode(input) {
  const raw = String(input).toUpperCase().replace(/[^A-Z0-9]/g, "");
  const m = raw.match(/^(S[12])([A-Z0-9]{8})$/);
  return m ? `${m[1]}-${m[2].slice(0, 4)}-${m[2].slice(4)}` : null;
}

// Signed session tokens (HMAC-SHA256). Revocation is checked against the code record on every request.
function secret() {
  const s = process.env.SESSION_SECRET || "";
  if (s.length < 32) throw new Error("SESSION_SECRET must be set to at least 32 characters");
  return s;
}
export function sign(payload) {
  const b = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.createHmac("sha256", secret()).update(b).digest("base64url");
  return `${b}.${sig}`;
}
export function verify(token) {
  const [b, sig] = String(token || "").split(".");
  if (!b || !sig) return null;
  const good = crypto.createHmac("sha256", secret()).update(b).digest("base64url");
  const x = Buffer.from(sig), y = Buffer.from(good);
  if (x.length !== y.length || !crypto.timingSafeEqual(x, y)) return null;
  try {
    const p = JSON.parse(Buffer.from(b, "base64url").toString());
    return p.exp > Date.now() ? p : null;
  } catch { return null; }
}

export async function student(req) {
  const tok = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  const p = verify(tok);
  if (!p) return null;
  const rec = await store("codes").get(p.c, { type: "json" });
  if (!rec || rec.status !== "active") return null;
  return { code: p.c, rec };
}

export function teacherOK(req) {
  const real = process.env.TEACHER_KEY || "";
  const given = req.headers.get("x-teacher-key") || "";
  if (real.length < 12) return false;
  const a = Buffer.from(given), b = Buffer.from(real);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// Summarise a progress record for the teacher page.
export function summarise(progress) {
  const skills = (progress && progress.skills) || {};
  let attempted = 0, correct = 0;
  for (const s of Object.values(skills)) { attempted += s.attempted || 0; correct += s.correct || 0; }
  const lab = (progress && progress.launchLab) || {};
  const game = { levels: (lab.stars || []).filter(Boolean).length, stars: (lab.stars || []).reduce((a, b) => a + (b || 0), 0) };
  return { attempted, correct, updated: (progress && progress.updated) || null, skills, game };
}
