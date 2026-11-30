const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");
const { parse } = require("./markup");
const lessons = require("./lessons");
const { applyTheme } = require("./apply_theme.js");
const OUT = process.argv[2];
const IMG = path.join(__dirname, "img");

const THEME = {
  name: "Projectile",
  headFontFace: "Cambria", bodyFontFace: "Calibri",
  colors: { dk1: "1F2A36", lt1: "FFFFFF", dk2: "2E3D4D", lt2: "EEF2F5", accent1: "E07A1F", accent2: "1F7A70", accent3: "5A6672", accent4: "FDF1E6", accent5: "E3F0EE", accent6: "C8D2DB", hlink: "1F7A70", folHlink: "5A6672" },
};

function pngSize(f) { const b = fs.readFileSync(f); return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) }; }

const SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "−": "⁻", "-": "⁻" };
const SUB = { "0": "₀", "1": "₁", "2": "₂", "H": "H", "V": "V", "K": "K" };
function plain(s) {
  return parse(s).map(r => r.sup ? [...r.text].map(c => SUP[c] || c).join("") : r.sub ? (/^[0-9]+$/.test(r.text) ? [...r.text].map(c => SUB[c]).join("") : "_" + r.text) : r.text).join("");
}

// markup -> pptx runs; para = options applied to every run of the paragraph
function runs(str, base = {}, para = {}) {
  const rs = parse(str).map(r => {
    const digitsSub = r.sub && /^[0-9]+$/.test(r.text), digitsSup = r.sup && /^[0-9−-]+$/.test(r.text);

    if (digitsSup) { r.text = [...r.text].map(c => SUP[c]).join(""); r.sup = false; }
    return r;
  }).map(r => ({
    text: r.text,
    options: {
      ...base, ...para,
      italic: !!r.italic || !!base.italic,
      bold: !!r.bold || !!base.bold,
      superscript: !!r.sup, subscript: !!r.sub,
      ...(r.arrow ? { fontFace: "Cambria Math" } : r.math ? { fontFace: "Cambria" } : {}),
    },
  }));
  return rs;
}
function paras(list, base = {}, para = {}) {
  const out = [];
  list.forEach((s, i) => {
    const rs = runs(s, base, {});
    Object.assign(rs[0].options, para);
    if (i < list.length - 1) rs[rs.length - 1].options.breakLine = true;
    out.push(...rs);
  });
  return out;
}

function build(L) {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.title = `Lesson ${L.num}: ${L.title}`;
  const C = pres.SchemeColor;
  const foot = `SACE Stage 2 Physics  |  1.1 Projectile motion  |  Lesson ${L.num}`;

  pres.defineSlideMaster({
    title: "DARK", background: { color: C.text1 },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.75, w: 6.6, h: 1.6, fontSize: 36, bold: true, color: C.background1, valign: "top", align: "left", margin: 0 }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 3.45, w: 6.4, h: 0.9, fontSize: 16, color: C.accent6, valign: "top", align: "left", margin: 0 }, text: "" } },
    ],
  });
  pres.defineSlideMaster({
    title: "CONTENT", background: { color: C.background1 },
    margin: [0.5, 0.5, 0.5, 0.5],
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.3, w: 9.0, h: 0.75, fontSize: 30, bold: true, color: C.text1, valign: "middle", align: "left", margin: 0 }, text: "" } },
      { text: { text: foot, options: { x: 0.5, y: 5.2, w: 6.5, h: 0.3, fontSize: 10, color: C.accent3, margin: 0 } } },
    ],
    slideNumber: { x: 9.0, y: 5.2, w: 0.5, h: 0.3, fontSize: 10, color: THEME.colors.accent3, align: "right" },
  });

  const trajectoryDots = (s) => { // motif: projectile path of dots
    const n = 11;
    for (let k = 0; k < n; k++) {
      const u = k / (n - 1); const x = 6.9 + u * 2.6; const y = 3.9 - 2.6 * 4 * u * (1 - u);
      s.addShape(pres.shapes.OVAL, { x: x - 0.07, y: y - 0.07, w: 0.14, h: 0.14, fill: { color: C.accent1 }, line: { color: C.accent1 }, transparency: 15 + Math.round(60 * (1 - u)), objectName: `dot${k}` });
    }
  };
  const card = (s, x, y, w, h, fill = C.background2, name = "card") =>
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill }, line: { color: fill }, objectName: name });
  const numCircle = (s, x, y, n, color = C.accent1, d = 0.42) => {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color }, line: { color }, objectName: `num${n}` });
    s.addText(String(n), { x, y, w: d, h: d, align: "center", valign: "middle", fontSize: 15, bold: true, color: C.background1, margin: 0, isTextBox: true });
  };
  const img = (s, file, x, y, w, h) => { // fit inside box
    const p = path.join(IMG, file); const { w: pw, h: ph } = pngSize(p);
    let iw = w, ih = w * ph / pw; if (ih > h) { ih = h; iw = h * pw / ph; }
    s.addImage({ path: p, x: x + (w - iw) / 2, y: y + (h - ih) / 2, w: iw, h: ih, altText: file.replace(".png", "").replace("_", " ") + " diagram" });
  };
  const content = (title) => { const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: L.title }); s.addText(runs(title), { placeholder: "title" }); return s; };

  pres.addSection({ title: L.title });
  for (const sl of L.slides) {
    let s;
    switch (sl.type) {
      case "title": {
        s = pres.addSlide({ masterName: "DARK", sectionTitle: L.title });
        s.addText(`LESSON ${L.num}  ·  SUBTOPIC 1.1 PROJECTILE MOTION`, { x: 0.6, y: 1.2, w: 7, h: 0.4, fontSize: 12, bold: true, color: C.accent1, charSpacing: 2, margin: 0, isTextBox: true });
        s.addText(L.title, { placeholder: "title" });
        s.addText(L.subtitle, { placeholder: "body" });
        trajectoryDots(s);
        s.addNotes(`Lesson ${L.num} of Subtopic 1.1. Students need their SACE formula sheet out for every lesson. All symbols in this deck match the sheet.`);
        break;
      }
      case "intentions": {
        s = content("Today's learning");
        const cols = [["Learning intentions", L.intentions, C.accent2], ["Success criteria", L.success, C.accent1]];
        cols.forEach(([h, items, col], i) => {
          const x = 0.5 + i * 4.6;
          card(s, x, 1.25, 4.4, 3.75, C.background2, `card-${i}`);
          s.addText(h, { x: x + 0.3, y: 1.4, w: 3.8, h: 0.45, fontSize: 18, bold: true, color: col, margin: 0, isTextBox: true });
          s.addText(paras(items, { fontSize: 14, color: C.text1 }, { bullet: true, paraSpaceAfter: 6 }), { x: x + 0.3, y: 1.9, w: 3.85, h: 2.95, valign: "top", margin: 0, isTextBox: true });
        });
        s.addNotes("Read through the intentions with the class. Return to the success criteria at the end of the lesson for self-assessment.");
        break;
      }
      case "compare": {
        s = content(sl.title);
        const sides = [[sl.left, C.accent1], [sl.right, C.accent2]];
        const h = sl.foot ? 3.2 : 3.6;
        sides.forEach(([side, col], i) => {
          const x = 0.5 + i * 4.6;
          card(s, x, 1.25, 4.4, h, C.background2, `card-${i}`);
          s.addText(side.head, { x: x + 0.3, y: 1.4, w: 3.8, h: 0.5, fontSize: 22, bold: true, color: col, margin: 0, isTextBox: true });
          s.addText(side.sub, { x: x + 0.3, y: 1.9, w: 3.8, h: 0.35, fontSize: 14, italic: true, color: C.accent3, margin: 0, isTextBox: true });
          s.addText(paras(side.items, { fontSize: 16, color: C.text1 }, { bullet: true, paraSpaceAfter: 6 }), { x: x + 0.3, y: 2.35, w: 3.85, h: h - 1.2, valign: "top", margin: 0, isTextBox: true });
        });
        if (sl.foot) s.addText(runs(sl.foot, { fontSize: 16, bold: true, color: C.text1 }), { x: 0.5, y: 4.6, w: 9, h: 0.45, margin: 0, isTextBox: true });
        break;
      }
      case "cards": {
        s = content(sl.title);
        s.addText(runs(sl.lead, { fontSize: 16, color: C.text2, italic: true }), { x: 0.5, y: 1.15, w: 9, h: 0.6, margin: 0, isTextBox: true });
        sl.cards.forEach((c, i) => {
          const x = 0.5 + i * 3.07, w = 2.86;
          card(s, x, 1.95, w, 2.95, i === 2 ? C.accent5 : C.accent4, `card-${i}`);
          s.addText(runs(c.big, { fontSize: 44, color: i === 2 ? C.accent2 : C.accent1 }), { x: x + 0.2, y: 2.1, w: w - 0.4, h: 1.0, align: "center", valign: "middle", margin: 0, isTextBox: true });
          s.addText(runs(c.text, { fontSize: 15, color: C.text1 }), { x: x + 0.25, y: 3.2, w: w - 0.5, h: 1.55, valign: "top", margin: 0, isTextBox: true });
        });
        break;
      }
      case "worked": {
        s = content(sl.title);
        card(s, 0.5, 1.25, 3.5, 3.75, C.accent4, "problem");
        s.addText("PROBLEM", { x: 0.75, y: 1.4, w: 3.0, h: 0.35, fontSize: 12, bold: true, color: C.accent1, charSpacing: 2, margin: 0, isTextBox: true });
        s.addText(runs(sl.problem, { fontSize: 16, color: C.text1 }), { x: 0.75, y: 1.8, w: 3.0, h: 3.0, valign: "top", margin: 0, isTextBox: true });
        const n = sl.steps.length, gap = Math.min(0.9, 3.75 / n);
        sl.steps.forEach((st, i) => {
          const y = 1.3 + i * gap;
          numCircle(s, 4.3, y + 0.02, i + 1, i === n - 1 ? C.accent2 : C.accent1);
          s.addText(runs(st, { fontSize: 15, color: C.text1, bold: i === n - 1 }), { x: 4.9, y, w: 4.6, h: gap - 0.05, valign: "top", margin: 0, isTextBox: true });
        });
        break;
      }
      case "workedImage": {
        s = content(sl.title);
        card(s, 0.5, 1.2, 9.0, 0.85, C.accent4, "problem");
        s.addText(runs(sl.problem, { fontSize: 15, color: C.text1 }), { x: 0.7, y: 1.25, w: 8.6, h: 0.75, valign: "middle", margin: 0, isTextBox: true });
        img(s, sl.image, 0.5, 2.2, 4.0, 2.85);
        const n = sl.steps.length, gap = 0.72;
        sl.steps.forEach((st, i) => {
          const y = 2.25 + i * gap;
          numCircle(s, 4.8, y, i + 1, i === n - 1 ? C.accent2 : C.accent1, 0.38);
          s.addText(runs(st, { fontSize: 15, color: C.text1, bold: i === n - 1 }), { x: 5.35, y: y - 0.03, w: 4.15, h: gap - 0.04, valign: "top", margin: 0, isTextBox: true });
        });
        break;
      }
      case "bulletsImage": {
        s = content(sl.title);
        s.addText(paras(sl.bullets, { fontSize: 16, color: C.text1 }, { bullet: true, paraSpaceAfter: 10 }), { x: 0.5, y: 1.3, w: 4.6, h: 3.7, valign: "top", margin: 0, isTextBox: true });
        img(s, sl.image, 5.3, 1.2, 4.2, 3.85);
        break;
      }
      case "formulas": {
        s = content(sl.title);
        s.addText(runs(sl.lead, { fontSize: 15, color: C.text2, italic: true }), { x: 0.5, y: 1.1, w: 9, h: 0.5, margin: 0, isTextBox: true });
        sl.items.forEach((it, i) => {
          const y = 1.75 + i * 1.12;
          card(s, 0.5, y, 9.0, 0.95, C.background2, `formula-${i}`);
          s.addText(runs(it.f, { fontSize: 30, color: C.text1 }), { x: 0.9, y, w: 5.8, h: 0.95, valign: "middle", margin: 0, isTextBox: true });
          s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 7.4, y: y + 0.24, w: 1.8, h: 0.48, rectRadius: 0.2, fill: { color: C.accent1 }, line: { color: C.accent1 }, objectName: `tag-${i}` });
          s.addText(runs(it.tag, { fontSize: 16, bold: true, color: C.background1 }), { x: 7.4, y: y + 0.24, w: 1.8, h: 0.48, align: "center", valign: "middle", margin: 0, isTextBox: true });
        });
        break;
      }
      case "symbols": {
        s = content(sl.title);
        sl.items.forEach(([sym, mean], i) => {
          const x = 0.5 + i * 1.83, w = 1.67;
          card(s, x, 1.35, w, 2.4, C.background2, `sym-${i}`);
          s.addText(runs(sym, { fontSize: 44, color: C.accent1 }), { x, y: 1.5, w, h: 1.1, align: "center", valign: "middle", margin: 0, isTextBox: true });
          s.addText(runs(mean, { fontSize: 15, color: C.text1 }), { x: x + 0.1, y: 2.7, w: w - 0.2, h: 0.9, align: "center", valign: "top", margin: 0, isTextBox: true });
        });
        card(s, 0.5, 4.05, 9.0, 0.85, C.accent5, "note");
        s.addText(runs(sl.foot, { fontSize: 16, color: C.text1 }), { x: 0.75, y: 4.05, w: 8.5, h: 0.85, valign: "middle", margin: 0, isTextBox: true });
        break;
      }
      case "steps": {
        s = content(sl.title);
        sl.items.forEach((st, i) => {
          const y = 1.3 + i * 0.75;
          numCircle(s, 0.6, y, i + 1);
          s.addText(runs(st, { fontSize: 18, color: C.text1 }), { x: 1.25, y: y - 0.04, w: 8.2, h: 0.5, valign: "middle", margin: 0, isTextBox: true });
        });
        break;
      }
      case "predict": {
        s = content(sl.title);
        // with an image: problem text and diagram side by side, shorter option cards (same text sizes)
        const P = sl.image ? { cy: 3.0, ch: 2.0, ly: 3.05, lh: 0.75, ty: 3.85 } : { cy: 2.4, ch: 2.4, ly: 2.6, lh: 0.9, ty: 3.6 };
        s.addText(runs(sl.problem, { fontSize: 18, color: C.text1 }), { x: 0.5, y: 1.25, w: sl.image ? 4.9 : 9, h: sl.image ? 1.6 : 0.9, valign: "top", margin: 0, isTextBox: true });
        if (sl.image) img(s, sl.image, 5.6, 1.15, 3.9, 1.7);
        sl.options.forEach((o, i) => {
          const x = 0.5 + i * 3.07, w = 2.86;
          card(s, x, P.cy, w, P.ch, C.background2, `option-${i}`);
          s.addText("ABC"[i], { x, y: P.ly, w, h: P.lh, align: "center", fontSize: 44, bold: true, color: C.accent1, margin: 0, isTextBox: true, fontFace: "Cambria" });
          s.addText(o, { x: x + 0.2, y: P.ty, w: w - 0.4, h: 0.9, align: "center", valign: "top", fontSize: 17, color: C.text1, margin: 0, isTextBox: true });
        });
        break;
      }
      case "check": {
        s = content(sl.title);
        const n = sl.questions.length, gap = Math.min(1.1, 3.7 / n);
        sl.questions.forEach((q, i) => {
          const y = 1.35 + i * gap;
          numCircle(s, 0.6, y, i + 1, C.accent2);
          s.addText(runs(q, { fontSize: 18, color: C.text1 }), { x: 1.25, y: y - 0.04, w: 8.2, h: gap - 0.1, valign: "top", margin: 0, isTextBox: true });
        });
        break;
      }
      case "summary": {
        s = pres.addSlide({ masterName: "DARK", sectionTitle: L.title });
        s.addText(sl.title, { x: 0.6, y: 0.45, w: 8.8, h: 0.7, fontSize: 32, bold: true, color: C.background1, fontFace: "Cambria", margin: 0, isTextBox: true });
        s.addText(paras(sl.bullets, { fontSize: 17, color: C.background1 }, { bullet: true, paraSpaceAfter: 10 }), { x: 0.6, y: 1.35, w: 6.0, h: 3.0, valign: "top", margin: 0, isTextBox: true });
        s.addText(sl.next, { x: 0.6, y: 4.55, w: 6.2, h: 0.45, fontSize: 16, bold: true, color: C.accent1, margin: 0, isTextBox: true });
        trajectoryDots(s);
        s.addNotes("Exit ticket idea: students rate themselves against each success criterion (1 to 3) and write one question they still have.");
        break;
      }
    }
    if (sl.notes) s.addNotes(plain(sl.notes));
  }
  return pres;
}

(async () => {
  for (const L of lessons.filter(L => !process.argv[3] || process.argv[3].split(',').includes(String(L.num)))) {
    const f = path.join(OUT, `${L.file} slides.pptx`);
    await build(L).writeFile({ fileName: f });
    await applyTheme(f, THEME);
  }
  console.log("ok");
})();
