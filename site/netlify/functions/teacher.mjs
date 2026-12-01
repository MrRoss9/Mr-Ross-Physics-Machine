import { store, json, body, teacherOK, newCode, normalizeCode, COURSES, summarise } from "./_lib.mjs";

export default async (req) => {
  if (req.method !== "POST") return json({ error: "Use POST" }, 405);
  if (!teacherOK(req)) return json({ error: "Teacher key not recognised." }, 401);
  const codes = store("codes"), progress = store("progress");
  const b = await body(req);

  switch (b.action) {
    case "list": {
      const { blobs } = await codes.list();
      const rows = await Promise.all(blobs.map(async ({ key }) => {
        const rec = await codes.get(key, { type: "json" });
        const p = await progress.get(key, { type: "json" });
        return { code: key, ...rec, ...summarise(p) };
      }));
      rows.sort((x, y) => (x.group || "").localeCompare(y.group || "") || (x.created || "").localeCompare(y.created || ""));
      return json({ rows });
    }
    case "generate": {
      const course = b.course in COURSES ? b.course : null;
      const count = Math.max(1, Math.min(40, Number(b.count) || 0));
      const group = String(b.group || "").slice(0, 40);
      if (!course) return json({ error: "Choose Stage 1 or Stage 2." }, 400);
      const made = [];
      while (made.length < count) {
        const code = newCode(course);
        if (await codes.get(code)) continue;
        const rec = { course, group, status: "active", created: new Date().toISOString() };
        await codes.setJSON(code, rec);
        made.push({ code, ...rec });
      }
      return json({ made });
    }
    case "revoke": {
      const code = normalizeCode(b.code || "");
      const rec = code && await codes.get(code, { type: "json" });
      if (!rec) return json({ error: "Code not found." }, 404);
      rec.status = "revoked"; rec.revoked = new Date().toISOString();
      await codes.setJSON(code, rec);
      return json({ ok: true });
    }
    case "reissue": {
      const old = normalizeCode(b.code || "");
      const rec = old && await codes.get(old, { type: "json" });
      if (!rec) return json({ error: "Code not found." }, 404);
      let code;
      do { code = newCode(rec.course); } while (await codes.get(code));
      const p = await progress.get(old, { type: "json" });
      if (p) await progress.setJSON(code, p);
      await codes.setJSON(code, { course: rec.course, group: rec.group, status: "active", created: new Date().toISOString(), replaces: old });
      await codes.setJSON(old, { ...rec, status: "revoked", revoked: new Date().toISOString(), replacedBy: code });
      return json({ code });
    }
    case "preview": {
      const code = normalizeCode(b.code || "");
      const rec = code && await codes.get(code, { type: "json" });
      if (!rec) return json({ error: "Code not found." }, 404);
      rec.preview = !!b.on;
      await codes.setJSON(code, rec);
      return json({ ok: true, preview: rec.preview });
    }
    case "delete": {
      const code = normalizeCode(b.code || "");
      if (!code) return json({ error: "Code not found." }, 404);
      await codes.delete(code);
      await progress.delete(code);
      return json({ ok: true });
    }
    default:
      return json({ error: "Unknown action." }, 400);
  }
};

export const config = { path: "/api/teacher" };
