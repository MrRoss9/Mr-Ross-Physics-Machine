// Theme-aware SVG diagrams. Colours come from the site's CSS variables, so diagrams work in light and dark mode.
const INK = "var(--ink)", MUTED = "var(--muted)", RULE = "var(--rule)", AMBER = "var(--amber)", TEAL = "var(--teal)", RED = "var(--wrong)";
let uid = 0;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const f1 = (x) => Math.round(x * 10) / 10;

export function fig(svg, caption = "") {
  return `<figure class="fig">${svg}${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`;
}
function svg(w, h, body, label) {
  const id = `ah${++uid}`;
  const defs = `<defs>${[["ink", INK], ["amber", AMBER], ["teal", TEAL], ["red", RED], ["muted", MUTED]].map(([n, c]) => `<marker id="${id}-${n}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker>`).join("")}</defs>`;
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" class="dg" data-id="${id}">${defs}${body.replace(/MARK\((\w+)\)/g, (_, n) => `url(#${id}-${n})`)}</svg>`;
}
const T = (x, y, s, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" fill="${o.fill || INK}" font-size="${o.size || 15}" text-anchor="${o.anchor || "middle"}" ${o.italic ? 'font-style="italic" font-family="Literata, Georgia, serif"' : ""} ${o.bold ? 'font-weight="700"' : ""}>${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${o.stroke || INK}" stroke-width="${o.w || 2}" ${o.dash ? `stroke-dasharray="${o.dash}"` : ""} ${o.arrow ? `marker-end="MARK(${o.arrow})"` : ""} ${o.start ? `marker-start="MARK(${o.start})"` : ""}/>`;
const A = (x1, y1, x2, y2, col = "ink", w = 3) => L(x1, y1, x2, y2, { stroke: { ink: INK, amber: AMBER, teal: TEAL, red: RED, muted: MUTED }[col], w, arrow: col });

// ---------- motion ----------
// A walk along a number line: moves = [{ d, label }], positive to the right.
export function numberLine(moves, unit = "m", posLabel = "east") {
  const ends = [0]; moves.forEach((m) => ends.push(ends[ends.length - 1] + m.d));
  const lo = Math.min(...ends), hi = Math.max(...ends), span = hi - lo || 1, W = 560, x = (v) => 40 + ((v - lo) / span) * (W - 80);
  let b = L(20, 120, W - 20, 120, { stroke: MUTED }) + T(W - 22, 145, `+ (${posLabel})`, { anchor: "end", fill: MUTED, size: 13 });
  const step = span > 60 ? 20 : span > 25 ? 10 : 5;
  for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) b += L(x(v), 114, x(v), 126, { stroke: MUTED, w: 1.5 }) + T(x(v), 145, `${v}`, { fill: MUTED, size: 12 });
  b += `<circle cx="${x(0)}" cy="120" r="6" fill="${INK}"/>` + T(x(0), 165, "start", { size: 12, fill: MUTED });
  moves.forEach((m, k) => { const y = 40 + k * 26; b += A(x(ends[k]), y, x(ends[k + 1]), y, k % 2 ? "teal" : "amber") + T((x(ends[k]) + x(ends[k + 1])) / 2, y - 7, m.label, { size: 13 }); });
  const yR = 40 + moves.length * 26;
  b += L(x(0), yR, x(ends[ends.length - 1]), yR, { stroke: INK, w: 3, dash: "6 4", arrow: "ink" }) + T((x(0) + x(ends[ends.length - 1])) / 2, yR - 7, "displacement", { size: 13, bold: true });
  return svg(W, 175, b, "Number line showing each movement and the overall displacement");
}

// Generic line graph. series: [{ pts: [[x,y],...], col, shade, label }]. Optional tangent { x, y, slope } and triangle { x1, x2 }.
export function graph({ xlab, ylab, xmax, ymin = 0, ymax, xstep, ystep, series = [], tangent, triangle, points = [], w = 520, h = 300 }) {
  const P = { l: 62, r: 20, t: 20, b: 52 }, gw = w - P.l - P.r, gh = h - P.t - P.b;
  const X = (v) => P.l + (v / xmax) * gw, Y = (v) => P.t + gh - ((v - ymin) / (ymax - ymin)) * gh;
  let b = "";
  for (let v = 0; v <= xmax + 1e-9; v += xstep) b += L(X(v), P.t, X(v), P.t + gh, { stroke: RULE, w: 1 }) + T(X(v), P.t + gh + 18, `${+v.toFixed(2)}`, { fill: MUTED, size: 12 });
  for (let v = ymin; v <= ymax + 1e-9; v += ystep) b += L(P.l, Y(v), P.l + gw, Y(v), { stroke: RULE, w: 1 }) + T(P.l - 8, Y(v) + 4, `${+v.toFixed(2)}`, { fill: MUTED, size: 12, anchor: "end" });
  b += L(P.l, Y(Math.max(ymin, 0)), P.l + gw, Y(Math.max(ymin, 0)), { w: 2 }) + L(P.l, P.t, P.l, P.t + gh, { w: 2 });
  b += T(P.l + gw / 2, h - 10, xlab, { size: 14 }) + `<text transform="translate(16 ${P.t + gh / 2}) rotate(-90)" fill="${INK}" font-size="14" text-anchor="middle">${ylab}</text>`;
  for (const s of series) {
    const col = { amber: AMBER, teal: TEAL, ink: INK, red: RED }[s.col || "amber"];
    if (s.shade) b += `<polygon points="${X(s.pts[0][0])},${Y(0)} ${s.pts.map(([a, c]) => `${f1(X(a))},${f1(Y(c))}`).join(" ")} ${X(s.pts[s.pts.length - 1][0])},${Y(0)}" fill="${TEAL}" fill-opacity="0.18"/>`;
    b += `<polyline points="${s.pts.map(([a, c]) => `${f1(X(a))},${f1(Y(c))}`).join(" ")}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`;
    if (s.label) { const [a, c] = s.pts[s.pts.length - 1]; b += T(X(a) - 4, Y(c) - 10, s.label, { fill: col, size: 13, anchor: "end" }); }
  }
  for (const p of points) b += `<circle cx="${f1(X(p[0]))}" cy="${f1(Y(p[1]))}" r="5" fill="${INK}"/>` + (p[2] ? T(X(p[0]) + 8, Y(p[1]) - 8, p[2], { size: 12, anchor: "start" }) : "");
  if (tangent) { const { x, y, slope, dx = xmax * 0.25 } = tangent; b += L(X(x - dx), Y(y - slope * dx), X(x + dx), Y(y + slope * dx), { stroke: TEAL, w: 2.5, dash: "7 5" }) + `<circle cx="${X(x)}" cy="${Y(y)}" r="5" fill="${TEAL}"/>`; }
  if (triangle) { const { x1, x2, y1, y2, rise = "rise", run = "run" } = triangle;
    b += L(X(x1), Y(y1), X(x2), Y(y1), { stroke: RED, w: 2, dash: "5 4" }) + L(X(x2), Y(y1), X(x2), Y(y2), { stroke: RED, w: 2, dash: "5 4" }) + T((X(x1) + X(x2)) / 2, Y(y1) + 16, run, { fill: RED, size: 12 }) + T(X(x2) + 6, (Y(y1) + Y(y2)) / 2, rise, { fill: RED, size: 12, anchor: "start" }); }
  return svg(w, h, b, `Graph of ${ylab} against ${xlab}`);
}

// Strobe picture of a dropped ball: positions every dt seconds.
export function strobe(n = 7, dt = 0.1) {
  const W = 300, H = 340, g = 9.8, scale = 300 / (0.5 * g * ((n - 1) * dt) ** 2 || 1);
  let b = L(80, 20, 80, 330, { stroke: RULE, w: 1 });
  for (let k = 0; k < n; k++) { const y = 25 + 0.5 * g * (k * dt) ** 2 * scale; b += `<circle cx="80" cy="${f1(y)}" r="9" fill="${AMBER}"/>` + T(105, y + 5, `${(k * dt).toFixed(1)} s`, { anchor: "start", size: 13, fill: MUTED }); }
  b += A(200, 60, 200, 130, "teal") + T(212, 100, "a = 9.80 m s⁻²", { anchor: "start", size: 13, fill: TEAL }) + T(212, 118, "downwards", { anchor: "start", size: 13, fill: TEAL });
  return svg(W, H, b, "Multi-image of a falling ball: gaps grow each interval");
}

// Free-body (force) diagram. forces: [{ dir: "up"|"down"|"left"|"right", len (px), label, col }]
export function fbd(forces, { body = "object", w = 420, h = 300 } = {}) {
  const cx = w / 2, cy = h / 2, bw = 90, bh = 60;
  let b = `<rect x="${cx - bw / 2}" y="${cy - bh / 2}" width="${bw}" height="${bh}" rx="8" fill="var(--surface)" stroke="${INK}" stroke-width="2"/>` + T(cx, cy + 5, body, { size: 14 });
  for (const f of forces) {
    const col = f.col || "amber", len = f.len || 70;
    const [x1, y1, x2, y2, tx, ty, an] = {
      up: [cx, cy - bh / 2, cx, cy - bh / 2 - len, cx + 10, cy - bh / 2 - len / 2, "start"],
      down: [cx, cy + bh / 2, cx, cy + bh / 2 + len, cx + 10, cy + bh / 2 + len / 2 + 4, "start"],
      left: [cx - bw / 2, cy, cx - bw / 2 - len, cy, cx - bw / 2 - len / 2, cy - 10, "middle"],
      right: [cx + bw / 2, cy, cx + bw / 2 + len, cy, cx + bw / 2 + len / 2, cy - 10, "middle"],
    }[f.dir];
    b += A(x1, y1, x2, y2, col, 3.5) + T(tx, ty, f.label, { size: 14, anchor: an, fill: { amber: AMBER, teal: TEAL, red: RED, ink: INK }[col] });
  }
  return svg(w, h, b, "Force diagram");
}

// Stopping distance: reaction distance then braking distance.
export function stopping(react, brake) {
  const W = 560, tot = react + brake, sx = (W - 80) / tot;
  let b = `<rect x="30" y="40" width="54" height="26" rx="6" fill="${AMBER}"/><circle cx="42" cy="68" r="7" fill="${INK}"/><circle cx="72" cy="68" r="7" fill="${INK}"/>`;
  b += L(40, 110, 40 + react * sx, 110, { stroke: TEAL, w: 10 }) + L(40 + react * sx, 110, 40 + tot * sx, 110, { stroke: RED, w: 10 });
  b += T(40 + (react * sx) / 2, 140, "reaction distance", { size: 13, fill: TEAL }) + T(40 + react * sx + (brake * sx) / 2, 140, "braking distance", { size: 13, fill: RED });
  b += L(40, 165, 40 + tot * sx, 165, { stroke: INK, w: 1.5, start: "ink", arrow: "ink" }) + T(40 + (tot * sx) / 2, 185, "stopping distance", { size: 13, bold: true });
  b += T(40 + react * sx, 100, "brakes on", { size: 12, fill: MUTED });
  return svg(W, 200, b, "Stopping distance is reaction distance plus braking distance");
}

// ---------- electricity ----------
export function atom() {
  let b = "";
  for (const [r, n] of [[48, 2], [88, 4]]) { b += `<circle cx="150" cy="120" r="${r}" fill="none" stroke="${RULE}" stroke-width="2"/>`; for (let k = 0; k < n; k++) { const a = (k / n) * 2 * Math.PI + r; b += `<circle cx="${f1(150 + r * Math.cos(a))}" cy="${f1(120 + r * Math.sin(a))}" r="8" fill="${TEAL}"/>` + T(150 + r * Math.cos(a), 120 + r * Math.sin(a) + 4, "−", { fill: "#fff", size: 13, bold: true }); } }
  for (const [dx, dy, p] of [[-8, -6, 1], [6, -8, 0], [-6, 7, 0], [8, 6, 1], [0, 0, 1], [-12, 2, 0]]) b += `<circle cx="${150 + dx}" cy="${120 + dy}" r="7" fill="${p ? AMBER : MUTED}"/>` + (p ? T(150 + dx, 124 + dy, "+", { fill: "#fff", size: 11, bold: true }) : "");
  b += T(330, 70, "electrons (−) move", { anchor: "start", size: 14, fill: TEAL }) + T(330, 90, "around the nucleus", { anchor: "start", size: 14, fill: TEAL });
  b += T(330, 130, "protons (+) and neutrons", { anchor: "start", size: 14, fill: AMBER }) + T(330, 150, "stay in the nucleus", { anchor: "start", size: 14, fill: AMBER });
  return svg(520, 240, b, "Atom: protons and neutrons in the nucleus, electrons around it");
}
// Charges on a line. charges: [{ x (m), q label, sign: 1|-1, name }]; forces: [{ on index, dir: 1|-1, label, col }]
export function chargesLine(charges, forces = [], unit = "cm") {
  const W = 560, xs = charges.map((c) => c.x), lo = Math.min(...xs), hi = Math.max(...xs), X = (v) => 70 + ((v - lo) / (hi - lo || 1)) * (W - 140);
  let b = L(30, 110, W - 30, 110, { stroke: RULE, w: 1.5 });
  charges.forEach((c, k) => {
    b += `<circle cx="${X(c.x)}" cy="110" r="22" fill="${c.sign > 0 ? AMBER : TEAL}"/>` + T(X(c.x), 117, c.sign > 0 ? "+" : "−", { fill: "#fff", size: 22, bold: true });
    b += T(X(c.x), 155, c.name || `q${"₁₂₃₄"[k]}`, { size: 15, italic: true }) + T(X(c.x), 174, c.q, { size: 13, fill: MUTED });
    if (k > 0) { const a = X(charges[k - 1].x), z = X(c.x); b += L(a, 200, z, 200, { stroke: MUTED, w: 1.5, start: "muted", arrow: "muted" }) + T((a + z) / 2, 220, `${Math.abs(c.x - charges[k - 1].x)} ${unit}`, { size: 13, fill: MUTED }); }
  });
  for (const f of forces) { const x = X(charges[f.on].x), y = 60 - (f.row || 0) * 26; b += A(x, y, x + f.dir * 70, y, f.col || "red", 3) + T(x + f.dir * 35, y - 8, f.label, { size: 12, fill: { red: RED, teal: TEAL, amber: AMBER, ink: INK }[f.col || "red"] }); }
  return svg(W, 235, b, "Point charges on a straight line");
}
// Simple circuit: cell, resistor, ammeter in series, voltmeter across the resistor. Optional current arrows.
export function circuit({ conventional = true, electron = false, meters = true, lamp = false } = {}) {
  const W = 520, H = 300; let b = "";
  b += `<polyline points="80,80 440,80 440,230 80,230 80,80" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
  b += `<rect x="70" y="130" width="20" height="50" fill="var(--surface)"/>` + L(60, 145, 100, 145, { w: 3 }) + L(70, 160, 90, 160, { w: 5 }) + T(40, 160, "cell", { size: 13, fill: MUTED, anchor: "end" }) + T(108, 140, "+", { size: 15 }) + T(108, 170, "−", { size: 15 });
  if (lamp) { b += `<circle cx="260" cy="80" r="18" fill="var(--surface)" stroke="${INK}" stroke-width="2.5"/>` + L(247, 67, 273, 93) + L(273, 67, 247, 93); }
  else b += `<rect x="220" y="68" width="80" height="24" fill="var(--surface)" stroke="${INK}" stroke-width="2.5"/>` + T(260, 60, "resistor", { size: 13, fill: MUTED });
  if (meters) {
    b += `<circle cx="440" cy="155" r="20" fill="var(--surface)" stroke="${INK}" stroke-width="2.5"/>` + T(440, 161, "A", { size: 17, bold: true }) + T(470, 160, "ammeter (in series)", { size: 12, fill: MUTED, anchor: "start" });
    b += `<polyline points="200,80 200,22 320,22 320,80" fill="none" stroke="${INK}" stroke-width="2"/><circle cx="260" cy="22" r="18" fill="var(--surface)" stroke="${INK}" stroke-width="2.5"/>` + T(260, 28, "V", { size: 16, bold: true }) + T(330, 26, "voltmeter (in parallel)", { size: 12, fill: MUTED, anchor: "start" });
  }
  if (conventional) b += A(150, 112, 210, 112, "amber") + T(180, 130, "conventional current", { size: 12, fill: AMBER });
  // Conventional current leaves the + plate (top) and goes clockwise, so it runs right to left along the bottom wire;
  // electrons flow the opposite way, so their arrow on the bottom wire points left to right.
  if (electron) b += A(320, 200, 380, 200, "teal") + T(350, 218, "electron flow", { size: 12, fill: TEAL });
  return svg(W, H, b, "Series circuit with a cell, a resistor, an ammeter in series and a voltmeter in parallel");
}
// Current against potential difference for an ohmic resistor, a filament lamp and a diode.
export function ivCurves() {
  const W = 560, H = 260, X0 = 60, Y0 = 210, gw = 440, gh = 180;
  let b = L(X0, Y0, X0 + gw, Y0) + L(X0, Y0, X0, Y0 - gh) + T(X0 + gw / 2, Y0 + 36, "potential difference V (V)", { size: 13 }) + `<text transform="translate(22 ${Y0 - gh / 2}) rotate(-90)" fill="${INK}" font-size="13" text-anchor="middle">current I (A)</text>`;
  b += L(X0, Y0, X0 + gw, Y0 - gh * 0.9, { stroke: AMBER, w: 3 }) + T(X0 + gw - 10, Y0 - gh * 0.9 - 8, "ohmic resistor", { size: 13, fill: AMBER, anchor: "end" });
  let pts = []; for (let k = 0; k <= 20; k++) { const v = k / 20; pts.push(`${f1(X0 + v * gw)},${f1(Y0 - gh * 0.55 * Math.sqrt(v))}`); }
  b += `<polyline points="${pts.join(" ")}" fill="none" stroke="${TEAL}" stroke-width="3"/>` + T(X0 + gw - 10, Y0 - gh * 0.55 - 10, "filament lamp", { size: 13, fill: TEAL, anchor: "end" });
  pts = []; for (let k = 0; k <= 20; k++) { const v = k / 20; pts.push(`${f1(X0 + v * gw * 0.6)},${f1(Y0 - Math.min(gh, gh * 0.02 * Math.exp(v * 6)))}`); }
  b += `<polyline points="${pts.join(" ")}" fill="none" stroke="${RED}" stroke-width="3"/>` + T(X0 + gw * 0.42, Y0 - gh * 0.8, "diode", { size: 13, fill: RED });
  return svg(W, H, b, "Current against potential difference for a resistor, a filament lamp and a diode");
}
// A wire of length L and diameter d.
export function wire(Llab = "L", dlab = "d") {
  const W = 520, H = 170;
  let b = `<rect x="60" y="60" width="360" height="40" rx="20" fill="#C9874A" stroke="${INK}" stroke-width="2"/><ellipse cx="420" cy="80" rx="12" ry="20" fill="#E0A66B" stroke="${INK}" stroke-width="2"/>`;
  b += L(60, 130, 420, 130, { stroke: MUTED, w: 1.5, start: "muted", arrow: "muted" }) + T(240, 152, `length ${Llab}`, { size: 14, italic: true });
  b += L(450, 60, 450, 100, { stroke: MUTED, w: 1.5, start: "muted", arrow: "muted" }) + T(462, 85, `diameter ${dlab}`, { size: 14, anchor: "start", italic: true });
  b += T(240, 45, "cross-sectional area A = πd² ⁄ 4", { size: 13, fill: MUTED });
  return svg(W, H, b, "A wire showing its length and diameter");
}
// Charging by friction: rod and cloth with electrons transferred.
export function rubbing() {
  let b = `<rect x="60" y="70" width="200" height="34" rx="10" fill="${MUTED}" fill-opacity="0.35" stroke="${INK}" stroke-width="2"/>` + T(160, 60, "plastic rod", { size: 13 });
  b += `<path d="M300,60 q40,-20 80,0 q40,20 80,0 l0,60 q-40,20 -80,0 q-40,-20 -80,0 z" fill="${AMBER}" fill-opacity="0.35" stroke="${INK}" stroke-width="2"/>` + T(380, 50, "wool cloth", { size: 13 });
  for (let k = 0; k < 5; k++) b += `<circle cx="${85 + k * 38}" cy="87" r="9" fill="${TEAL}"/>` + T(85 + k * 38, 91, "−", { fill: "#fff", size: 13, bold: true });
  for (let k = 0; k < 4; k++) b += T(325 + k * 40, 96, "+", { fill: AMBER, size: 22, bold: true });
  b += A(320, 150, 230, 150, "teal") + T(275, 172, "electrons move to the rod", { size: 13, fill: TEAL });
  b += T(160, 135, "gains electrons: negative", { size: 13 }) + T(380, 150, "loses electrons: positive", { size: 13 });
  return svg(520, 190, b, "Rubbing transfers electrons from the cloth to the rod");
}

// Newton's third law pair: two objects pushing on each other with equal and opposite forces.
export function thirdLawPair(a = "skater A", b = "skater B", lab = "push") {
  let s = `<rect x="110" y="70" width="110" height="70" rx="10" fill="var(--surface)" stroke="${INK}" stroke-width="2"/>` + T(165, 110, a, { size: 14 });
  s += `<rect x="300" y="70" width="110" height="70" rx="10" fill="var(--surface)" stroke="${INK}" stroke-width="2"/>` + T(355, 110, b, { size: 14 });
  s += A(220, 105, 300, 105, "amber", 3.5) + A(300, 120, 220, 120, "teal", 3.5);
  s += T(262, 60, `${b} pushed by ${a}`, { size: 12, fill: AMBER }) + T(262, 165, `${a} pushed by ${b}`, { size: 12, fill: TEAL });
  s += T(262, 195, "Equal size, opposite direction, acting on different objects", { size: 13, fill: MUTED });
  return svg(520, 210, s, "Newton's third law: equal and opposite forces on two different objects");
}
