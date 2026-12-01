import { store, json, body, normalizeCode, sign } from "./_lib.mjs";

const WINDOW = 15 * 60 * 1000; // 15 minutes
const MAX_FAILS = 10;

export default async (req, context) => {
  if (req.method !== "POST") return json({ error: "Use POST" }, 405);
  const ip = context.ip || "unknown";
  const limits = store("ratelimit");
  const now = Date.now();
  let r = (await limits.get(ip, { type: "json" })) || { n: 0, t: now };
  if (now - r.t > WINDOW) r = { n: 0, t: now };
  if (r.n >= MAX_FAILS) {
    return json({ error: "Too many unrecognised codes from this device. Wait 15 minutes, then try again." }, 429);
  }

  const { code: input } = await body(req);
  const code = normalizeCode(input || "");
  const codes = store("codes");
  const rec = code ? await codes.get(code, { type: "json" }) : null;

  if (!rec || rec.status !== "active") {
    r.n += 1;
    await limits.setJSON(ip, r);
    const error = rec && rec.status === "revoked"
      ? "This code has been replaced. Ask your teacher for your new code."
      : "That code wasn't recognised. Check it against the code your teacher gave you.";
    return json({ error }, 401);
  }

  rec.lastLogin = new Date().toISOString();
  await codes.setJSON(code, rec);
  const days = Number(process.env.SESSION_DAYS || 120);
  const exp = now + days * 86400000;
  return json({ token: sign({ c: code, exp }), code, course: rec.course, exp, preview: !!rec.preview });
};

export const config = { path: "/api/login" };
