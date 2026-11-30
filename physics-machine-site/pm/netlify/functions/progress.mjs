import { store, json, student } from "./_lib.mjs";

const MAX_BYTES = 256 * 1024;

export default async (req) => {
  const who = await student(req);
  if (!who) return json({ error: "Your session has ended. Enter your code again." }, 401);
  const progress = store("progress");

  if (req.method === "GET") {
    return json((await progress.get(who.code, { type: "json" })) || {});
  }
  if (req.method === "PUT") {
    const text = await req.text();
    if (text.length > MAX_BYTES) return json({ error: "Progress data is too large to save." }, 413);
    let data;
    try { data = JSON.parse(text); } catch { return json({ error: "Progress data was not valid JSON." }, 400); }
    data.updated = new Date().toISOString();
    await progress.setJSON(who.code, data);
    return json({ ok: true, updated: data.updated });
  }
  return json({ error: "Use GET or PUT" }, 405);
};

export const config = { path: "/api/progress" };
