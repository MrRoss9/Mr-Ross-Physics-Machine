const fs = require("fs");
const path = require("path");
const D = require("docx");
const { parse } = require("./markup");
const lessons = require("./lessons");
const OUT = process.argv[2];
const IMG = path.join(__dirname, "img");

const NAVY = "1F2A36", AMBER = "E07A1F", TINT = "FDF1E6", GREYLINE = "B8C0C8", TEAL = "1F7A70";
const BODY = "Calibri";

function pngSize(file) {
  const b = fs.readFileSync(file);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), buf: b };
}

function runs(str, extra = {}) {
  return parse(str).map(r => new D.TextRun({
    text: r.text,
    italics: !!r.italic,
    bold: !!r.bold || !!extra.bold,
    superScript: !!r.sup,
    subScript: !!r.sub,
    font: r.arrow ? "Cambria Math" : (r.math ? "Cambria" : (extra.font || BODY)),
    size: extra.size,
    color: extra.color,
  }));
}

const P = (str, opts = {}, rextra = {}) => new D.Paragraph({ children: runs(str, rextra), ...opts });

function answerLines(n) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(new D.Paragraph({
    spacing: { before: 0, after: 0, line: 440, lineRule: "exact" },
    indent: { left: 360 },
    tabStops: [{ type: D.TabStopType.RIGHT, position: 9026, leader: "underscore" }],
    children: [new D.TextRun({ text: "\t", color: GREYLINE })],
  }));
  return out;
}

const cellBorder = { style: D.BorderStyle.SINGLE, size: 4, color: GREYLINE };
const borders = { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder };

function table(t) {
  const total = t.widths.reduce((a, b) => a + b, 0);
  const head = new D.TableRow({
    tableHeader: true,
    children: t.cols.map((c, i) => new D.TableCell({
      width: { size: t.widths[i], type: D.WidthType.DXA },
      borders,
      shading: { type: D.ShadingType.CLEAR, color: "auto", fill: NAVY },
      margins: { top: 80, bottom: 80, left: 120, right: 120 },
      children: [P(c, {}, { bold: true, color: "FFFFFF" })],
    })),
  });
  const rows = t.rows.map(r => new D.TableRow({
    height: { value: 520, rule: D.HeightRule.ATLEAST },
    children: t.cols.map((_, i) => new D.TableCell({
      width: { size: t.widths[i], type: D.WidthType.DXA },
      borders,
      verticalAlign: D.VerticalAlign.CENTER,
      margins: { top: 60, bottom: 60, left: 120, right: 120 },
      children: [P(r[i] || "")],
    })),
  }));
  return new D.Table({ width: { size: total, type: D.WidthType.DXA }, columnWidths: t.widths, rows: [head, ...rows] });
}

function boxTable(children, fill, width = 9026) {
  const b = { style: D.BorderStyle.NONE, size: 0, color: "FFFFFF" };
  return new D.Table({
    width: { size: width, type: D.WidthType.DXA }, columnWidths: [width],
    rows: [new D.TableRow({ children: [new D.TableCell({
      width: { size: width, type: D.WidthType.DXA },
      borders: { top: b, bottom: b, left: b, right: b },
      shading: { type: D.ShadingType.CLEAR, color: "auto", fill },
      margins: { top: 140, bottom: 140, left: 200, right: 200 },
      children,
    })] })],
  });
}

function image(file, widthPx) {
  const { w, h, buf } = pngSize(path.join(IMG, file));
  return new D.Paragraph({
    alignment: D.AlignmentType.CENTER, spacing: { before: 120, after: 120 }, keepNext: true,
    children: [new D.ImageRun({ type: "png", data: buf, transformation: { width: widthPx, height: Math.round(widthPx * h / w) }, altText: { title: file, description: file, name: file } })],
  });
}

const styles = {
  default: { document: { run: { font: BODY, size: 22 }, paragraph: { spacing: { after: 80 } } } },
  paragraphStyles: [
    { id: "Title", name: "Title", basedOn: "Normal", run: { font: "Cambria", size: 40, bold: true, color: NAVY }, paragraph: { spacing: { before: 0, after: 80 }, keepNext: true } },
    { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: "Cambria", size: 28, bold: true, color: NAVY }, paragraph: { spacing: { before: 280, after: 100 }, keepNext: true, outlineLevel: 0 } },
    { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: "Cambria", size: 24, bold: true, color: AMBER }, paragraph: { spacing: { before: 160, after: 80 }, keepNext: true, outlineLevel: 1 } },
  ],
};

const numbering = { config: [
  { reference: "bul", levels: [{ level: 0, format: D.LevelFormat.BULLET, text: "•", alignment: D.AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 240 } } } }] },
] };

function header(L, kind) {
  return new D.Header({ children: [new D.Paragraph({
    border: { bottom: { style: D.BorderStyle.SINGLE, size: 4, color: GREYLINE, space: 4 } },
    tabStops: [{ type: D.TabStopType.RIGHT, position: 9026 }],
    children: [
      new D.TextRun({ text: "SACE Stage 2 Physics  |  Subtopic 1.1 Projectile motion", size: 18, color: "5A6672" }),
      new D.TextRun({ text: `\tLesson ${L.num} ${kind}`, size: 18, color: "5A6672" }),
    ],
  })] });
}
const footer = new D.Footer({ children: [new D.Paragraph({ alignment: D.AlignmentType.RIGHT, children: [new D.TextRun({ children: ["Page ", D.PageNumber.CURRENT], size: 18, color: "5A6672" })] })] });

function page(L, kind, children) {
  return new D.Document({
    creator: "Stage 2 Physics", title: `Lesson ${L.num}: ${L.title} (${kind})`,
    styles, numbering,
    sections: [{
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1200, bottom: 1100, left: 1440, right: 1440, header: 600, footer: 500 } } },
      headers: { default: header(L, kind) }, footers: { default: footer }, children,
    }],
  });
}

function worksheet(L) {
  const c = [];
  c.push(new D.Paragraph({ style: "Title", children: [new D.TextRun({ text: `Lesson ${L.num}: ${L.title}`, font: "Cambria" })] }));
  c.push(new D.Paragraph({ spacing: { after: 200 }, tabStops: [{ type: D.TabStopType.RIGHT, position: 9026 }], children: [
    new D.TextRun({ text: "Name: ______________________________" }), new D.TextRun({ text: "\tDate: ______________" })] }));
  // intentions + formulas boxes
  c.push(boxTable([
    P("Learning intentions", { spacing: { after: 60 } }, { bold: true, color: NAVY }),
    ...L.intentions.map(t => P(t, { numbering: { reference: "bul", level: 0 }, spacing: { after: 40 } })),
  ], "EEF2F5"));
  c.push(new D.Paragraph({ spacing: { after: 120 }, children: [] }));
  c.push(boxTable([
    P("From your formula sheet", { spacing: { after: 60 } }, { bold: true, color: AMBER }),
    P(L.formulas.join("        "), { spacing: { after: 0 } }, { size: 24 }),
  ], TINT));
  let qn = 0;
  for (const s of L.worksheet) {
    c.push(new D.Paragraph({ heading: D.HeadingLevel.HEADING_1, children: [new D.TextRun({ text: s.head, font: "Cambria" })] }));
    if (s.intro) c.push(P(s.intro, { spacing: { after: 120 }, keepNext: !!s.image })); // keep an intro on the same page as its diagram
    if (s.image) c.push(image(s.image.file, s.image.w));
    if (s.table) { c.push(table(s.table)); c.push(new D.Paragraph({ children: [] })); }
    for (const q of s.qs || []) {
      qn++;
      c.push(new D.Paragraph({
        keepNext: true, spacing: { before: 160, after: 80 }, indent: { left: 360, hanging: 360 },
        children: [new D.TextRun({ text: `${qn}.\t`, bold: true, color: NAVY }), ...runs(q.q)],
        tabStops: [{ type: D.TabStopType.LEFT, position: 360 }],
      }));
      if (q.table) { c.push(table(q.table)); c.push(new D.Paragraph({ children: [] })); }
      c.push(...answerLines(q.lines));
    }
  }
  return page(L, "worksheet", c);
}

function answers(L) {
  const c = [];
  c.push(new D.Paragraph({ style: "Title", children: [new D.TextRun({ text: `Lesson ${L.num} answers`, font: "Cambria" })] }));
  c.push(P(`${L.title}. Answers use $g$ = 9.80 m s^{−2}${L.num >= 4 ? ". Each answer states its sign convention; accept either convention if it is stated and used consistently" : " and up as positive unless stated"}. Question numbers match the worksheet sections.`, { spacing: { after: 200 } }, { color: "5A6672" }));
  // map section letters to question numbers
  let qn = 0; const map = {}; const tableOnly = new Set();
  for (const s of L.worksheet) {
    const letter = s.head.startsWith("Extension") ? "Ext" : s.head[0];
    const nums = (s.qs || []).map(() => ++qn);
    map[letter] = nums;
    if (s.table && !nums.length) tableOnly.add(letter);
  }
  const rows = L.answers.map(([ref, text]) => {
    const letter = ref.replace(/[0-9]/g, "");
    const idx = parseInt(ref.replace(/[^0-9]/g, "")) || null;
    const nums = map[letter] || [];
    let label;
    if (tableOnly.has(letter)) label = `${letter} (table)`;
    else if (idx) label = `Q${nums[idx - 1]}`;
    else label = nums.length > 1 ? `Q${nums[0]}–${nums[nums.length - 1]}` : (nums.length ? `Q${nums[0]}` : letter);
    return [label, text];
  });
  const widths = [1400, 7626];
  c.push(new D.Table({
    width: { size: 9026, type: D.WidthType.DXA }, columnWidths: widths,
    rows: rows.map(([a, b]) => new D.TableRow({ cantSplit: true, children: [
      new D.TableCell({ width: { size: widths[0], type: D.WidthType.DXA }, borders, shading: { type: D.ShadingType.CLEAR, color: "auto", fill: "EEF2F5" }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [P(a, {}, { bold: true, color: NAVY })] }),
      new D.TableCell({ width: { size: widths[1], type: D.WidthType.DXA }, borders, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [P(b)] }),
    ] })),
  }));
  return page(L, "answers", c);
}

(async () => {
  for (const L of lessons.filter(L => !process.argv[3] || process.argv[3].split(',').includes(String(L.num)))) {
    fs.writeFileSync(path.join(OUT, `${L.file} worksheet.docx`), await D.Packer.toBuffer(worksheet(L)));
    fs.writeFileSync(path.join(OUT, `${L.file} worksheet ANSWERS.docx`), await D.Packer.toBuffer(answers(L)));
  }
  console.log("ok");
})();
