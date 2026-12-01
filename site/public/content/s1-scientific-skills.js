// Stage 1 Physics, Topic 0: Scientific Skills (pilot unit).
// Notation follows the Stage 1 Physics Formula Sheet: v₀ not u, units with spaces and negative indices,
// fractions rather than slashes in worked maths, prefixes from the formula sheet's prefix table.
import { rnd, roundSF, sigFigs, fmt } from "../engine.js";

// ---------- formatting helpers ----------
const SUPM = (n) => (n < 0 ? "−" + -n : String(n));
export const u = (s) => s.replace(/\^(-?\d+)/g, (_, n) => `<sup>${SUPM(Number(n))}</sup>`); // "m s^-1" -> m s<sup>−1</sup>
const i = (s) => `<i>${s}</i>`;
const frac = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
const num = (x, n) => fmt(x, n);
const p10 = (e) => `10<sup>${SUPM(e)}</sup>`;
const sci = (x, n) => fmt(x, n, true);
// plain decimal string of a value with n sig figs, digits grouped in threes with thin spaces
function plain(x, n) {
  const e = Math.floor(Math.log10(Math.abs(x)));
  const dp = Math.max(n - 1 - e, 0);
  let [w, d] = roundSF(x, n).toFixed(dp).split(".");
  w = w.replace(/\B(?=(\d{3})+(?!\d))/g, "\u2009");
  if (d) d = d.replace(/(\d{3})(?=\d)/g, "$1\u2009");
  return d ? `${w}.${d}` : w;
}
// Reject answers whose written form would hide significant figures, e.g. 10 or 1500 to 2 sf (trailing zeros with no decimal point).
const nice = (x, n) => { const str = roundSF(x, n).toPrecision(n); return !/e/.test(str) && (str.includes(".") || !/0$/.test(str)); };

// ---------- prefixes (from the formula sheet) ----------
const PREFIX = { T: 12, G: 9, M: 6, k: 3, c: -2, m: -3, "μ": -6, n: -9, p: -12, f: -15 };
const PNAME = { T: "tera", G: "giga", M: "mega", k: "kilo", c: "centi", m: "milli", "μ": "micro", n: "nano", p: "pico", f: "femto" };
const UNAME = { m: "metres", A: "amperes", s: "seconds", J: "joules", W: "watts", Hz: "hertz", V: "volts", C: "coulombs", "Ω": "ohms", N: "newtons" };
const COMBOS = [["k", "m"], ["c", "m"], ["m", "m"], ["μ", "m"], ["n", "m"], ["f", "m"], ["m", "A"], ["μ", "A"], ["k", "J"], ["M", "J"], ["G", "J"],
  ["k", "W"], ["M", "W"], ["k", "Hz"], ["M", "Hz"], ["G", "Hz"], ["T", "Hz"], ["m", "s"], ["μ", "s"], ["n", "s"], ["p", "s"],
  ["k", "V"], ["m", "V"], ["μ", "C"], ["n", "C"], ["p", "C"], ["k", "Ω"], ["M", "Ω"], ["k", "N"]];

function prefixQ() {
  const [pf, un] = rnd.pick(COMBOS);
  const e = PREFIX[pf];
  const n = rnd.int(2, 3);
  const x = rnd.sf(1, 999, n);
  const toBase = Math.random() < 0.6;
  const smaller = e < 0;
  if (toBase) {
    const ans = x * Math.pow(10, e);
    return {
      skill: "prefix", html: `Convert ${num(x, n)} ${pf}${un} to ${UNAME[un]} (${un}).`, unit: un, answer: ans, sf: null,
      traps: [{ value: x * Math.pow(10, -e), msg: `You moved the power of ten the wrong way. One ${PNAME[pf]}${UNAME[un].slice(0, -1)} is ${smaller ? "smaller" : "bigger"} than one ${UNAME[un].slice(0, -1)}, so the number of ${UNAME[un]} must be ${smaller ? "smaller" : "bigger"} than ${num(x, n)}.` }],
      solution: [
        `From the prefix table, ${pf} (${PNAME[pf]}) means × ${p10(e)}.`,
        `Replace the prefix with its power of ten: ${num(x, n)} ${pf}${un} = ${num(x, n)} × ${p10(e)} ${un}.`,
        `= ${sci(ans, n)} ${un}`,
      ],
    };
  }
  const ans = x;
  const base = x * Math.pow(10, e);
  return {
    skill: "prefix", html: `Convert ${sci(base, n)} ${un} to ${PNAME[pf]}${UNAME[un]} (${pf}${un}).`, unit: `${pf}${un}`, answer: ans, sf: null,
    traps: [{ value: base * Math.pow(10, e), msg: `You multiplied by the prefix's power of ten instead of dividing by it. To change ${un} into ${pf}${un}, divide by ${p10(e)}.` }],
    solution: [
      `${pf} means × ${p10(e)}, so 1 ${pf}${un} = ${p10(e)} ${un}.`,
      `Number of ${pf}${un} = ${frac(`${sci(base, n)} ${un}`, `${p10(e)} ${un}`)}`,
      `= ${num(ans, n)} ${pf}${un}`,
    ],
  };
}

// ---------- compound and squared units ----------
function compoundQ() {
  const k = rnd.pick(["kmh", "ms", "min", "h", "cm2", "mm2", "cm3", "g", "gcm3"]);
  const n = 3;
  switch (k) {
    case "kmh": {
      const x = rnd.sf(20, 120, n), ans = x / 3.6;
      return { skill: "compound", html: `A car travels at ${num(x, n)} km h${u("^-1")}. Convert this speed to m s${u("^-1")}.`, unit: u("m s^-1"), answer: ans, sf: null,
        traps: [{ value: x * 3.6, msg: "You multiplied by 3.6. A speed in m s⁻¹ is a smaller number than the same speed in km h⁻¹ (a metre is short, a second is short), so divide by 3.6." },
          { value: x * 1000, msg: "You changed kilometres to metres but not hours to seconds. Divide by 3600 as well." },
          { value: x / 60, msg: "An hour is 3600 s, not 60 s." }],
        solution: [`1 km = 1000 m and 1 h = 3600 s.`, `${num(x, n)} km h${u("^-1")} = ${frac(`${num(x, n)} × 1000 m`, `3600 s`)}`, `= ${num(ans, n)} m s${u("^-1")}`] };
    }
    case "ms": {
      const x = rnd.sf(2, 40, n), ans = x * 3.6;
      return { skill: "compound", html: `A sprinter reaches ${num(x, n)} m s${u("^-1")}. Convert this speed to km h${u("^-1")}.`, unit: u("km h^-1"), answer: ans, sf: null,
        traps: [{ value: x / 3.6, msg: "You divided by 3.6. Going from m s⁻¹ to km h⁻¹, the number gets bigger, so multiply by 3.6." }],
        solution: [`In one hour the sprinter would travel ${num(x, n)} × 3600 m.`, `= ${frac(`${num(x, n)} × 3600`, "1000")} km in 1 h`, `= ${num(ans, n)} km h${u("^-1")}`] };
    }
    case "min": {
      const x = rnd.sf(1.5, 45, n), ans = x * 60;
      return { skill: "compound", html: `Convert ${num(x, n)} min to seconds.`, unit: "s", answer: ans, sf: null,
        traps: [{ value: x / 60, msg: "A minute is longer than a second, so there are more seconds than minutes. Multiply by 60." }, { value: x * 100, msg: "There are 60 s in a minute, not 100. Time is not a decimal (base 10) unit." }],
        solution: [`1 min = 60 s`, `${num(x, n)} × 60 = ${num(ans, n)} s`] };
    }
    case "h": {
      const x = rnd.sf(1.2, 9.9, n), ans = x * 3600;
      return { skill: "compound", html: `Convert ${num(x, n)} h to seconds.`, unit: "s", answer: ans, sf: null,
        traps: [{ value: x * 60, msg: "That converts hours to minutes. Multiply by 60 again to get seconds (60 × 60 = 3600)." }, { value: x * 100, msg: "There are 3600 s in an hour. Time is not a decimal unit." }],
        solution: [`1 h = 60 min = 60 × 60 s = 3600 s`, `${num(x, n)} × 3600 = ${sci(ans, n)} s`] };
    }
    case "cm2": {
      const x = rnd.sf(1, 900, n), ans = x * 1e-4;
      return { skill: "compound", html: `The cross-sectional area of a wire sample is ${num(x, n)} cm${u("^2")}. Convert this to m${u("^2")}.`, unit: u("m^2"), answer: ans, sf: null,
        traps: [{ value: x * 1e-2, msg: "You converted the centimetres once. An area is length × length, so the prefix is squared: 1 cm² = (10⁻² m)² = 10⁻⁴ m²." }],
        solution: [`1 cm = ${p10(-2)} m, so 1 cm${u("^2")} = (${p10(-2)} m)${u("^2")} = ${p10(-4)} m${u("^2")}.`, `${num(x, n)} × ${p10(-4)} = ${sci(ans, n)} m${u("^2")}`] };
    }
    case "mm2": {
      const x = rnd.sf(0.2, 50, n), ans = x * 1e-6;
      return { skill: "compound", html: `A copper wire has a cross-sectional area of ${num(x, n)} mm${u("^2")}. Convert this to m${u("^2")}.`, unit: u("m^2"), answer: ans, sf: null,
        traps: [{ value: x * 1e-3, msg: "The prefix is squared for an area: 1 mm² = (10⁻³ m)² = 10⁻⁶ m²." }],
        solution: [`1 mm = ${p10(-3)} m, so 1 mm${u("^2")} = (${p10(-3)} m)${u("^2")} = ${p10(-6)} m${u("^2")}.`, `${num(x, n)} × ${p10(-6)} = ${sci(ans, n)} m${u("^2")}`] };
    }
    case "cm3": {
      const x = rnd.sf(5, 900, n), ans = x * 1e-6;
      return { skill: "compound", html: `A block has a volume of ${num(x, n)} cm${u("^3")}. Convert this to m${u("^3")}.`, unit: u("m^3"), answer: ans, sf: null,
        traps: [{ value: x * 1e-2, msg: "A volume is length × length × length, so the prefix is cubed: 1 cm³ = (10⁻² m)³ = 10⁻⁶ m³." }, { value: x * 1e-4, msg: "You squared the prefix. For a volume it is cubed: (10⁻²)³ = 10⁻⁶." }],
        solution: [`1 cm${u("^3")} = (${p10(-2)} m)${u("^3")} = ${p10(-6)} m${u("^3")}.`, `${num(x, n)} × ${p10(-6)} = ${sci(ans, n)} m${u("^3")}`] };
    }
    case "g": {
      const x = rnd.sf(5, 900, n), ans = x / 1000;
      return { skill: "compound", html: `A trolley has a mass of ${num(x, n)} g. Convert this to the SI unit of mass, kg.`, unit: "kg", answer: ans, sf: null,
        traps: [{ value: x * 1000, msg: "A kilogram is bigger than a gram, so the number of kilograms must be smaller. Divide by 1000." }],
        solution: [`The SI unit of mass is the kilogram, not the gram. 1 kg = 1000 g.`, `${frac(`${num(x, n)}`, "1000")} = ${num(ans, n)} kg`] };
    }
    default: {
      const x = rnd.sf(0.5, 19.9, n), ans = x * 1000;
      return { skill: "compound", html: `A metal has a density of ${num(x, n)} g cm${u("^-3")}. Convert this to kg m${u("^-3")}.`, unit: u("kg m^-3"), answer: ans, sf: null,
        traps: [{ value: x / 1000, msg: "Check both conversions: grams to kilograms divides by 10³, but cm⁻³ to m⁻³ multiplies by 10⁶. Overall × 10³." }],
        solution: [`1 g = ${p10(-3)} kg and 1 cm${u("^3")} = ${p10(-6)} m${u("^3")}.`, `${num(x, n)} g cm${u("^-3")} = ${frac(`${num(x, n)} × ${p10(-3)} kg`, `${p10(-6)} m<sup>3</sup>`)}`, `= ${sci(ans, n)} kg m${u("^-3")}`] };
    }
  }
}

// ---------- scientific notation ----------
function sciQ() {
  const t = rnd.pick(["toSci", "toSci", "fromSci", "prefixSci"]);
  const n = rnd.int(2, 3);
  if (t === "toSci") {
    const e = rnd.pick([-9, -8, -7, -6, -5, -4, -3, -2, 3, 4, 5, 6, 7, 8]);
    const x = rnd.sf(1, 9.99, n) * Math.pow(10, e);
    const small = e < 0;
    return { skill: "sci", html: `Write ${plain(x, n)} in scientific notation.`, unit: "", answer: x, sf: small ? n : null, sci: "require",
      traps: [{ value: x * Math.pow(10, -2 * e), msg: `Check the sign of your power. ${small ? "The number is smaller than 1, so the power of ten is negative." : "The number is bigger than 10, so the power of ten is positive."}` }],
      solution: [`Move the decimal point so there is one non-zero digit in front of it: ${num(x / Math.pow(10, e), n)}.`,
        `You moved it ${Math.abs(e)} place${Math.abs(e) > 1 ? "s" : ""} to the ${small ? "right, so the power is negative" : "left, so the power is positive"}.`, `${plain(x, n)} = ${sci(x, n)}`] };
  }
  if (t === "fromSci") {
    const e = rnd.pick([-4, -3, -2, 2, 3, 4, 5]);
    const x = rnd.sf(1, 9.99, n) * Math.pow(10, e);
    return { skill: "sci", html: `Write ${sci(x, n)} in ordinary decimal form.`, unit: "", answer: x, sf: null, sci: "forbid",
      traps: [{ value: x * Math.pow(10, -2 * e), msg: `A ${e < 0 ? "negative" : "positive"} power of ten means the number is ${e < 0 ? "smaller than 1: move the decimal point to the left" : "bigger than 10: move the decimal point to the right"}.` }],
      solution: [`${p10(e)} means move the decimal point ${Math.abs(e)} places to the ${e < 0 ? "left" : "right"}.`, `${sci(x, n)} = ${plain(x, n)}`] };
  }
  const [pf, un] = rnd.pick(COMBOS.filter(([p]) => !["c"].includes(p)));
  const x = rnd.sf(1, 999, n);
  const ans = x * Math.pow(10, PREFIX[pf]);
  return { skill: "sci", html: `Write ${num(x, n)} ${pf}${un} in ${UNAME[un]}, using scientific notation.`, unit: un, answer: ans, sf: n, sci: "require", traps: [],
    solution: [`${pf} means × ${p10(PREFIX[pf])}, so ${num(x, n)} ${pf}${un} = ${num(x, n)} × ${p10(PREFIX[pf])} ${un}.`,
      `Make the first number between 1 and 10, adjusting the power to match: ${sci(ans, n)} ${un}.`] };
}

// ---------- significant figures ----------
function sfCountQ() {
  const t = rnd.pick(["lead", "captive", "trail", "sci", "lead"]);
  let str, show;
  const d = () => rnd.int(1, 9);
  if (t === "lead") { str = "0." + "0".repeat(rnd.int(1, 3)) + d() + (Math.random() < 0.5 ? "0" : d()) + (Math.random() < 0.5 ? "0" : ""); }
  else if (t === "captive") { str = `${d()}0${rnd.int(0, 9)}${d()}` + (Math.random() < 0.4 ? ".0" : ""); }
  else if (t === "trail") { str = `${d()}${d()}.${d()}0` + (Math.random() < 0.5 ? "0" : ""); }
  else { str = `${d()}.${Math.random() < 0.5 ? "00" : d() + "0"}`; }
  const answer = sigFigs(str);
  show = t === "sci" ? `${str} × ${p10(rnd.pick([-6, -3, 4, 5, 8]))}` : str;
  const allDigits = str.replace(/[^0-9]/g, "").length;
  const noTrail = sigFigs(str.replace(/0+$/, "").replace(/\.$/, ""));
  const traps = [];
  if (allDigits !== answer) traps.push({ value: allDigits, msg: "You counted every digit. Leading zeros (zeros before the first non-zero digit) only place the decimal point, so they are not significant." });
  if (noTrail !== answer) traps.push({ value: noTrail, msg: "Trailing zeros after a decimal point are significant: they show the measurement was made to that precision. Count them." });
  return { skill: "sfcount", kind: "integer", html: `How many significant figures are in ${show}?`, unit: "", answer, traps,
    solution: [rulesFor(str, t), `So ${show} has ${answer} significant figure${answer > 1 ? "s" : ""}.`] };
}
function rulesFor(str, t) {
  if (t === "lead") return "The zeros before the first non-zero digit are leading zeros: not significant. Every digit from the first non-zero digit onwards is significant, including trailing zeros after the decimal point.";
  if (t === "captive") return "Zeros between non-zero digits (captive zeros) are always significant." + (str.includes(".") ? " The zero after the decimal point is also significant." : "");
  if (t === "trail") return "All non-zero digits are significant, and zeros after the decimal point at the end are significant because someone chose to record them.";
  return "In scientific notation, count the digits in the number in front of the power of ten. The power of ten does not affect the significant figures.";
}

function sfRoundQ() {
  for (;;) {
    const e = rnd.int(-4, 3);
    const x = rnd.sf(1, 9.99999, 6) * Math.pow(10, e);
    const n = rnd.int(2, 4);
    const ans = roundSF(x, n);
    if (!nice(ans, n) || ans === roundSF(x, 6)) continue;
    const traps = [];
    const dp = Number(x.toFixed(n));
    if (dp !== ans && dp !== 0) traps.push({ value: dp, msg: `That is ${n} decimal places, not ${n} significant figures. Start counting at the first non-zero digit.` });
    const trunc = Math.trunc(x / Math.pow(10, e - n + 1)) * Math.pow(10, e - n + 1);
    if (roundSF(trunc, n) !== ans) traps.push({ value: trunc, msg: `You cut the number off without rounding. Look at the next digit: 5 or more rounds up.` });
    return { skill: "sfround", html: `Round ${plain(x, 6)} to ${n} significant figures.`, unit: "", answer: ans, sf: n, tol: 1e-9, traps,
      solution: [`Count ${n} significant figures from the first non-zero digit.`, `Look at the next digit to decide whether to round up.`, `${plain(x, 6)} → ${plain(ans, n)}`] };
  }
}

const CALC = [
  () => { const ns = rnd.pick([3, 4]), nt = rnd.pick([2, 3]); const s = rnd.sf(20, 99, ns), t = rnd.sf(2, 9.9, nt);
    return { html: `A cyclist travels ${s.toPrecision(ns)} m in ${t.toPrecision(nt)} s. Calculate the cyclist's average speed using ${i("v")} = ${frac(i("s"), i("t"))}.`, ans: s / t, unit: u("m s^-1"), sfs: [ns, nt], calc: `${frac(s.toPrecision(ns), t.toPrecision(nt))}` }; },
  () => { const nv = rnd.pick([2, 3]), ni = rnd.pick([2, 3]); const V = rnd.sf(1.5, 9.9, nv), I = rnd.sf(0.1, 0.99, ni);
    return { html: `A resistor has ${V.toPrecision(nv)} V across it and a current of ${I.toPrecision(ni)} A through it. Calculate its resistance using ${i("R")} = ${frac(i("V"), i("I"))}.`, ans: V / I, unit: "Ω", sfs: [nv, ni], calc: `${frac(V.toPrecision(nv), I.toPrecision(ni))}` }; },
  () => { const nm = rnd.pick([2, 3]), nv = rnd.pick([3, 4]); const m = rnd.sf(1.1, 9.9, nm), v = rnd.sf(10.1, 99, nv);
    return { html: `A ${m.toPrecision(nm)} kg ball moves at ${v.toPrecision(nv)} m s${u("^-1")}. Calculate its momentum using ${i("p")} = ${i("mv")}.`, ans: m * v, unit: u("kg m s^-1"), sfs: [nm, nv], calc: `${m.toPrecision(nm)} × ${v.toPrecision(nv)}` }; },
];
function sfCalcQ() {
  for (;;) {
    const c = rnd.pick(CALC)();
    const n = Math.min(...c.sfs);
    if (!nice(c.ans, n) || c.sfs[0] === c.sfs[1]) continue;
    return { skill: "sfcalc", html: c.html + " Give your answer to the correct number of significant figures.", unit: c.unit, answer: c.ans, sf: n, traps: [],
      solution: [`Calculate: ${c.calc} = ${Number(c.ans.toPrecision(7))} ${c.unit} (calculator value)`, `The data have ${c.sfs[0]} and ${c.sfs[1]} significant figures. Give the answer to the fewer: ${n}.`, `Answer: ${num(c.ans, n)} ${c.unit}`] };
  }
}

// ---------- rearranging formulas ----------
const V = {
  v: { s: i("v"), unit: u("m s^-1"), r: [2, 40] }, s: { s: i("s"), unit: "m", r: [10, 900] }, t: { s: i("t"), unit: "s", r: [2, 90] },
  R: { s: i("R"), unit: "Ω", r: [10, 900] }, V: { s: i("V"), unit: "V", r: [1.5, 240] }, I: { s: i("I"), unit: "A", r: [0.1, 5] },
  q: { s: i("q"), unit: "C", r: [0.5, 50] }, P: { s: i("P"), unit: "W", r: [10, 2000] }, W: { s: i("W"), unit: "J", r: [100, 9000] },
  p: { s: i("p"), unit: u("kg m s^-1"), r: [1, 900] }, m: { s: i("m"), unit: "kg", r: [0.2, 80] }, a: { s: i("a"), unit: u("m s^-2"), r: [0.5, 12] },
  F: { s: i("F"), unit: "N", r: [1, 900] }, f: { s: i("f"), unit: "Hz", r: [100, 9000] }, "λ": { s: i("λ"), unit: "m", r: [0.05, 3] },
};
// [lhs, a, b, type]: quotient means lhs = a / b; product means lhs = a × b (all on the Stage 1 formula sheet)
const ONE_STEP = [["v", "s", "t", "q"], ["R", "V", "I", "q"], ["I", "q", "t", "q"], ["P", "W", "t", "q"], ["a", "F", "m", "q"], ["p", "m", "v", "p"], ["v", "f", "λ", "p"]];
const show = (x, n = 3) => num(x, n);
const eqn = ([y, a, b, k]) => (k === "q" ? `${V[y].s} = ${frac(V[a].s, V[b].s)}` : `${V[y].s} = ${V[a].s}${V[b].s}`);

function rearrange1Q() {
  for (;;) {
    const f = rnd.pick(ONE_STEP);
    const [y, a, b, k] = f;
    const A = rnd.sf(...V[a].r, 3), B = rnd.sf(...V[b].r, 3);
    const Y = roundSF(k === "q" ? A / B : A * B, 3);
    const unknown = rnd.pick([a, b]);
    const other = unknown === a ? b : a;
    const O = unknown === a ? B : A;
    let ans, rearr, traps;
    if (k === "p") { ans = Y / O; rearr = `${V[unknown].s} = ${frac(V[y].s, V[other].s)}`; traps = [{ value: Y * O, msg: `You multiplied. To undo "× ${V[other].s}", divide both sides by ${V[other].s}.` }, { value: O / Y, msg: "Your fraction is upside down. The quantity you're finding is on top of the formula, so the other quantities divide into it." }]; }
    else if (unknown === a) { ans = Y * O; rearr = `${V[a].s} = ${V[y].s}${V[b].s}`; traps = [{ value: Y / O, msg: `You divided. ${V[a].s} is being divided by ${V[b].s}, so multiply both sides by ${V[b].s} to undo it.` }, { value: O / Y, msg: `${V[a].s} is on top of the fraction, so it equals ${V[y].s} × ${V[b].s}.` }]; }
    else { ans = A / Y; rearr = `${V[b].s} = ${frac(V[a].s, V[y].s)}`; traps = [{ value: A * Y, msg: `Multiply both sides by ${V[b].s} first, then divide by ${V[y].s}. You multiplied instead.` }, { value: Y / A, msg: `Your fraction is upside down: ${V[b].s} = ${V[a].s} ÷ ${V[y].s}.` }]; }
    if (!nice(ans, 3)) continue;
    const givenHtml = [[y, Y], [other, O]].map(([sym, val]) => `${V[sym].s} = ${show(val)} ${V[sym].unit}`).join(" and ");
    return { skill: "rearrange1", html: `Using ${eqn(f)}, find ${V[unknown].s} when ${givenHtml}. Give your answer to 3 significant figures.`, unit: V[unknown].unit, answer: ans, sf: 3, traps,
      solution: [`Rearrange first: ${rearr}`, `Substitute: ${V[unknown].s} = ${unknown === a && k === "q" ? `${show(Y)} × ${show(O)}` : k === "p" ? frac(show(Y), show(O)) : frac(show(A), show(Y))}`, `${V[unknown].s} = ${show(ans)} ${V[unknown].unit}`] };
  }
}

function rearrange2Q() {
  for (;;) { const q = rearrange2Once(); if (nice(q.answer, 3)) return q; } // no ambiguous answers such as 160 to 3 sf
}
function rearrange2Once() {
  const g = 9.8;
  const t = rnd.pick(["ek_v", "ek_m", "ep_h", "v_t", "v_a", "v2_s", "v2_v", "s_t"]);
  const S = (x) => show(x);
  const q = (html, ans, unit, rearr, sub, traps) => ({ skill: "rearrange2", html: html + " Give your answer to 3 significant figures.", unit, answer: ans, sf: 3, traps, solution: [`Rearrange first: ${rearr}`, `Substitute: ${sub}`, `= ${S(ans)} ${unit}`] });
  const Ek = `${i("E")}<sub>k</sub>`, Ep = `${i("E")}<sub>p</sub>`, v0 = `${i("v")}<sub>0</sub>`;
  switch (t) {
    case "ek_v": { const E = rnd.sf(10, 900, 3), m = rnd.sf(0.2, 9, 3), ans = Math.sqrt((2 * E) / m);
      return q(`Using ${Ek} = ½${i("mv")}<sup>2</sup>, find ${i("v")} when ${Ek} = ${S(E)} J and ${i("m")} = ${S(m)} kg.`, ans, u("m s^-1"), `${i("v")} = √(${frac(`2${Ek}`, i("m"))})`, `${i("v")} = √(${frac(`2 × ${S(E)}`, S(m))})`,
        [{ value: Math.sqrt(E / m), msg: "You dropped the ½. Multiply both sides by 2 before dividing by m." }, { value: (2 * E) / m, msg: "That is v², not v. Take the square root as the last step." }, { value: Math.sqrt(E / (2 * m)), msg: "To undo × ½, multiply by 2. You divided by 2." }]); }
    case "ek_m": { const E = rnd.sf(10, 900, 3), v = rnd.sf(2, 30, 3), ans = (2 * E) / (v * v);
      return q(`Using ${Ek} = ½${i("mv")}<sup>2</sup>, find ${i("m")} when ${Ek} = ${S(E)} J and ${i("v")} = ${S(v)} m s${u("^-1")}.`, ans, "kg", `${i("m")} = ${frac(`2${Ek}`, `${i("v")}<sup>2</sup>`)}`, `${i("m")} = ${frac(`2 × ${S(E)}`, `${S(v)}<sup>2</sup>`)}`,
        [{ value: E / (v * v), msg: "You dropped the ½. Multiply both sides by 2 first." }, { value: (2 * E) / v, msg: "The velocity is squared in the formula. Divide by v², not v." }]); }
    case "ep_h": { const E = rnd.sf(50, 9000, 3), m = rnd.sf(0.5, 80, 3), ans = E / (m * g);
      return q(`Using ${Ep} = ${i("mgh")}, find ${i("h")} when ${Ep} = ${S(E)} J and ${i("m")} = ${S(m)} kg. Use ${i("g")} = 9.80 m s${u("^-2")}.`, ans, "m", `${i("h")} = ${frac(Ep, i("mg"))}`, `${i("h")} = ${frac(S(E), `${S(m)} × 9.80`)}`,
        [{ value: E / m, msg: "You forgot g. Divide by both m and g (9.80 m s⁻²)." }, { value: E * m * g, msg: "To undo multiplying by m and g, divide by them." }]); }
    case "v_t": { const u0 = rnd.sf(2, 15, 3), a = rnd.sf(0.5, 6, 3), tt = rnd.sf(2, 20, 3), v = roundSF(u0 + a * tt, 3), ans = (v - u0) / a;
      return q(`Using ${i("v")} = ${v0} + ${i("at")}, find ${i("t")} when ${v0} = ${S(u0)} m s${u("^-1")}, ${i("v")} = ${S(v)} m s${u("^-1")} and ${i("a")} = ${S(a)} m s${u("^-2")}.`, ans, "s", `${i("t")} = ${frac(`${i("v")} − ${v0}`, i("a"))}`, `${i("t")} = ${frac(`${S(v)} − ${S(u0)}`, S(a))}`,
        [{ value: v / a, msg: "You dropped v₀. Subtract v₀ from both sides before dividing by a." }, { value: (v + u0) / a, msg: "Undo + v₀ by subtracting it, not adding it." }, { value: v - u0 / a, msg: "Subtract first, then divide the whole of (v − v₀) by a. Use brackets on your calculator." }]); }
    case "v_a": { const u0 = rnd.sf(0, 15, 3) || 5, tt = rnd.sf(2, 20, 3), a = rnd.sf(0.5, 6, 3), v = roundSF(u0 + a * tt, 3), ans = (v - u0) / tt;
      return q(`Using ${i("v")} = ${v0} + ${i("at")}, find ${i("a")} when ${v0} = ${S(u0)} m s${u("^-1")}, ${i("v")} = ${S(v)} m s${u("^-1")} and ${i("t")} = ${S(tt)} s.`, ans, u("m s^-2"), `${i("a")} = ${frac(`${i("v")} − ${v0}`, i("t"))}`, `${i("a")} = ${frac(`${S(v)} − ${S(u0)}`, S(tt))}`,
        [{ value: v / tt, msg: "You dropped v₀. Acceleration depends on the change in velocity, v − v₀." }, { value: v - u0 / tt, msg: "Divide the whole of (v − v₀) by t. Use brackets on your calculator." }]); }
    case "v2_s": { const u0 = rnd.sf(2, 10, 3), a = rnd.sf(0.5, 5, 3), v = rnd.sf(12, 30, 3), ans = (v * v - u0 * u0) / (2 * a);
      return q(`Using ${i("v")}<sup>2</sup> = ${v0}<sup>2</sup> + 2${i("as")}, find ${i("s")} when ${v0} = ${S(u0)} m s${u("^-1")}, ${i("v")} = ${S(v)} m s${u("^-1")} and ${i("a")} = ${S(a)} m s${u("^-2")}.`, ans, "m", `${i("s")} = ${frac(`${i("v")}<sup>2</sup> − ${v0}<sup>2</sup>`, `2${i("a")}`)}`, `${i("s")} = ${frac(`${S(v)}<sup>2</sup> − ${S(u0)}<sup>2</sup>`, `2 × ${S(a)}`)}`,
        [{ value: (v - u0) / (2 * a), msg: "Both velocities are squared in this formula. Square each one before subtracting." }, { value: (v * v - u0 * u0) / a, msg: "You left out the 2. Divide by 2a, not a." }, { value: (v - u0) ** 2 / (2 * a), msg: "v² − v₀² is not the same as (v − v₀)². Square each velocity separately, then subtract." }]); }
    case "v2_v": { const u0 = rnd.sf(2, 10, 3), a = rnd.sf(0.5, 5, 3), s = rnd.sf(10, 200, 3), ans = Math.sqrt(u0 * u0 + 2 * a * s);
      return q(`Using ${i("v")}<sup>2</sup> = ${v0}<sup>2</sup> + 2${i("as")}, find ${i("v")} when ${v0} = ${S(u0)} m s${u("^-1")}, ${i("a")} = ${S(a)} m s${u("^-2")} and ${i("s")} = ${S(s)} m.`, ans, u("m s^-1"), `${i("v")} = √(${v0}<sup>2</sup> + 2${i("as")})`, `${i("v")} = √(${S(u0)}<sup>2</sup> + 2 × ${S(a)} × ${S(s)})`,
        [{ value: u0 * u0 + 2 * a * s, msg: "That is v². Take the square root of the whole right-hand side." }, { value: u0 + Math.sqrt(2 * a * s), msg: "You can't square-root each term separately. Add first, then take the square root of the total." }]); }
    default: { const a = rnd.sf(0.5, 9.8, 3), s = rnd.sf(5, 200, 3), ans = Math.sqrt((2 * s) / a);
      return q(`A trolley starts from rest (${v0} = 0). Using ${i("s")} = ${v0}${i("t")} + ½${i("at")}<sup>2</sup>, find ${i("t")} when ${i("s")} = ${S(s)} m and ${i("a")} = ${S(a)} m s${u("^-2")}.`, ans, "s", `with ${v0} = 0, ${i("s")} = ½${i("at")}<sup>2</sup>, so ${i("t")} = √(${frac(`2${i("s")}`, i("a"))})`, `${i("t")} = √(${frac(`2 × ${S(s)}`, S(a))})`,
        [{ value: Math.sqrt(s / a), msg: "You dropped the ½. Multiply both sides by 2 first." }, { value: (2 * s) / a, msg: "That is t². Take the square root as the last step." }]); }
  }
}

export const GENERATORS = { prefix: prefixQ, compound: compoundQ, sci: sciQ, sfcount: sfCountQ, sfround: sfRoundQ, sfcalc: sfCalcQ, rearrange1: rearrange1Q, rearrange2: rearrange2Q };
export const SKILL_NAMES = { prefix: "Prefixes", compound: "Compound units", sci: "Scientific notation", sfcount: "Counting sig figs", sfround: "Rounding to sig figs", sfcalc: "Sig figs in calculations", rearrange1: "Rearranging (one step)", rearrange2: "Rearranging (two steps)" };

// ---------- lessons ----------
const prefixTable = `<table class="data"><caption>Prefixes on your formula sheet</caption><thead><tr><th>Prefix</th><th>Symbol</th><th>Multiply by</th></tr></thead><tbody>${Object.entries(PREFIX).map(([s, e]) => `<tr><td>${PNAME[s]}</td><td>${s}</td><td>${p10(e)}</td></tr>`).join("")}</tbody></table>`;

export const UNIT = {
  id: "s1-skills", course: "S1", number: 0, title: "Scientific skills",
  blurb: "The maths toolkit every Stage 1 Physics topic uses: units, prefixes, powers of ten, significant figures and rearranging formulas.",
  // Unit learning intentions. Each lesson names the ones it works on (li), its SOLO level, its success criteria (sc)
  // and a "What you just learned" summary (learned) shown when the lesson is completed.
  intentions: [
    "Convert measurements between units using SI prefixes and compound units.",
    "Write and interpret numbers in scientific notation and to the correct number of significant figures.",
    "Rearrange relationships from the formula sheet to find any quantity.",
  ],
  lessons: [
    { id: "units-1", li: [0], solo: "U", sc: [`I can state the power of ten for each prefix on the formula sheet.`, `I can convert a prefixed unit to its SI unit and back, and check the answer got bigger or smaller in the right direction.`], learned: `A prefix is shorthand for a power of ten, so <b>converting means replacing the prefix with its power of ten</b> (or dividing by it to go the other way). A quick size check catches most errors: a milliampere is smaller than an ampere, so the number of amperes must be smaller. Every formula on the sheet expects SI units, which is why this comes first in almost every problem.`,
      title: "Converting units 1: prefixes", skills: ["prefix"],
      notes: `
<p>Physics uses the <b>SI units</b>: metres (m), kilograms (kg), seconds (s), amperes (A) and the units built from them. The formulas on your formula sheet only give correct answers when every value is in SI units, so converting is usually your first step.</p>
<p>A <b>prefix</b> in front of a unit is shorthand for a power of ten. The prefix table is printed on your formula sheet, so you don't need to memorise it, but you do need to use it fluently.</p>
${prefixTable}
<p>To convert <b>to</b> the SI unit, replace the prefix with its power of ten. For example, 350 mA = 350 × 10<sup>−3</sup> A = 0.350 A. A milliampere is smaller than an ampere, so the number of amperes is smaller. Checking that your answer gets bigger or smaller in the right direction catches most prefix mistakes.</p>
<p>To convert <b>from</b> the SI unit to a prefixed unit, divide by the prefix's power of ten. For example, 0.0042 A ÷ 10<sup>−3</sup> = 4.2 mA.</p>
<p class="note">Watch the case: m (milli, 10<sup>−3</sup>) and M (mega, 10<sup>6</sup>) differ by a factor of 10<sup>9</sup>. Micro is the Greek letter μ, not the letter u.</p>`,
      example: { q: `Convert 650 nm (the wavelength of red light) to metres.`, steps: [`n (nano) means × ${p10(-9)}.`, `650 nm = 650 × ${p10(-9)} m`, `= 6.50 × ${p10(-7)} m`] } },
    { id: "units-2", li: [0], solo: "M", sc: [`I can convert speeds between km h<sup>−1</sup> and m s<sup>−1</sup>.`, `I can convert areas and volumes by squaring or cubing the prefix.`, `I can convert minutes and hours to seconds, and grams to kilograms.`], learned: `A compound unit is converted <b>one part at a time</b>: km h<sup>−1</sup> to m s<sup>−1</sup> changes kilometres to metres and hours to seconds, which is why you divide by 3.6. A squared or cubed unit squares or cubes its prefix, because an area is a length times a length. Time isn’t decimal, and the SI unit of mass is the kilogram.`,
      title: "Converting units 2: compound units", skills: ["compound"],
      notes: `
<p>Many quantities have units made from two or more SI units, such as speed in m s${u("^-1")} (metres per second) and density in kg m${u("^-3")}. On your formula sheet, units are written with a space between each part and a negative index instead of a slash: m s${u("^-1")}, not m/s. Write them the same way in your own work.</p>
<p><b>Speeds.</b> To change km h${u("^-1")} to m s${u("^-1")}, convert both parts: 1 km = 1000 m and 1 h = 3600 s, so divide by 3.6. To go the other way, multiply by 3.6. A check: 100 km h${u("^-1")} is about 28 m s${u("^-1")}, a smaller number.</p>
<p><b>Areas and volumes.</b> When a unit is squared or cubed, the prefix is squared or cubed too, because an area is a length times a length. 1 cm = 10<sup>−2</sup> m, so 1 cm${u("^2")} = (10<sup>−2</sup> m)${u("^2")} = 10<sup>−4</sup> m${u("^2")} and 1 cm${u("^3")} = 10<sup>−6</sup> m${u("^3")}. Converting only once is the most common error with areas.</p>
<p><b>Time and mass.</b> Time is not a decimal unit: 1 min = 60 s and 1 h = 3600 s. The SI unit of mass is the kilogram, so masses in grams must be divided by 1000.</p>`,
      example: { q: `Convert 2.50 mm${u("^2")} to m${u("^2")}.`, steps: [`1 mm = ${p10(-3)} m`, `1 mm${u("^2")} = (${p10(-3)} m)${u("^2")} = ${p10(-6)} m${u("^2")}`, `2.50 mm${u("^2")} = 2.50 × ${p10(-6)} m${u("^2")}`] } },
    { id: "sci-notation", li: [1], solo: "U", sc: [`I can write a number as <i>a</i> × 10<sup><i>n</i></sup> with 1 ≤ <i>a</i> &lt; 10.`, `I can convert a number in scientific notation back to ordinary form.`, `I can enter powers of ten on my calculator using the ×10<sup><i>x</i></sup> (EXP) key.`], learned: `Scientific notation writes any number as <b>a number between 1 and 10 times a power of ten</b>. The power counts how many places the decimal point moved: positive for numbers bigger than 10, negative for numbers smaller than 1. It also makes the number of significant figures unambiguous, which is why physics uses it.`,
      title: "Scientific notation", skills: ["sci"],
      notes: `
<p>Physics deals with very large and very small numbers: the charge on an electron is 0.000 000 000 000 000 160 C. <b>Scientific notation</b> writes these as a number between 1 and 10 multiplied by a power of ten: 1.60 × 10<sup>−19</sup> C.</p>
<p>To write a number in scientific notation, move the decimal point until there is exactly one non-zero digit in front of it. Count how many places you moved it. That count is the power of ten: positive if the original number was bigger than 10, negative if it was smaller than 1.</p>
<p>Scientific notation also shows significant figures clearly. 4500 m could have 2, 3 or 4 significant figures, but 4.50 × 10<sup>3</sup> m has exactly 3.</p>
<p><b>On your calculator</b>, enter powers of ten with the ×10<sup>x</sup> (or EXP, or EE) key, not by typing × 10 ^. Typing 1.6 × 10 ^ −19 works on some calculators but breaks inside a division unless you add brackets. On this site you can type powers of ten as 1.6e-19 or 1.6 × 10^-19.</p>`,
      example: { q: `Write 0.000 652 m in scientific notation.`, steps: [`Move the decimal point 4 places right to get 6.52.`, `The number is smaller than 1, so the power is negative: 10<sup>−4</sup>.`, `0.000 652 m = 6.52 × 10<sup>−4</sup> m`] } },
    { id: "sig-figs", li: [1], solo: "M", sc: [`I can count the significant figures in a measurement using the rules for zeros.`, `I can round a number to a given number of significant figures.`, `I can give a calculated answer to the same number of significant figures as the least precise data.`], learned: `Significant figures show <b>how precisely something was measured</b>. Leading zeros only place the decimal point; zeros between digits, or after digits following a decimal point, were measured. A calculated answer can’t be more precise than the data it came from, so it takes the fewest significant figures in the data. Round once, at the end.`,
      title: "Significant figures", skills: ["sfcount", "sfround", "sfcalc"],
      notes: `
<p>The number of <b>significant figures</b> in a measurement shows how precisely it was measured. 2.5 m and 2.50 m are the same length, but 2.50 m tells you it was measured to the nearest centimetre.</p>
<p><b>Rules for counting:</b></p>
<ul><li>All non-zero digits are significant.</li><li>Zeros between non-zero digits are significant (4005 has 4).</li><li>Leading zeros, before the first non-zero digit, are not significant. They only place the decimal point (0.0045 has 2).</li><li>Trailing zeros after a decimal point are significant (12.50 has 4).</li><li>Trailing zeros in a whole number without a decimal point are ambiguous (1500 could have 2, 3 or 4). Use scientific notation to make your meaning clear.</li></ul>
<p><b>In calculations</b> (multiplying or dividing), give your answer to the same number of significant figures as the least precise value in the data. If a speed is calculated from 125 m (3 sf) and 6.2 s (2 sf), the answer has 2 sf. Keep all the digits on your calculator until the final step, then round once.</p>
<p class="note">Your SACE answers usually use 3 significant figures, because most data in questions are given to 3. Check the data in each question rather than assuming.</p>`,
      example: { q: `A cyclist travels 125 m in 6.2 s. Calculate the average speed.`, steps: [`${i("v")} = ${frac(i("s"), i("t"))} = ${frac("125", "6.2")} = 20.16… m s${u("^-1")}`, `125 has 3 sf and 6.2 has 2 sf, so give 2 sf.`, `${i("v")} = 20 m s${u("^-1")} (2.0 × 10<sup>1</sup> m s${u("^-1")} shows the 2 sf unambiguously)`] } },
    { id: "rearranging-1", li: [2], solo: "M", sc: [`I can make any quantity the subject of a one-step formula by doing the same thing to both sides.`, `I can rearrange first, then substitute values with units.`], learned: `Rearranging is <b>undoing operations in reverse, doing the same to both sides</b>: if the quantity is multiplied, divide both sides; if it is divided, multiply both sides. Rearranging before substituting keeps your working clear for a marker and avoids rounding errors.`,
      title: "Rearranging formulas 1", skills: ["rearrange1"],
      notes: `
<p>Every relationship on your formula sheet can be rearranged to make any quantity the subject. Rearranging <b>before</b> substituting numbers keeps your working clear and lets markers follow your method.</p>
<p>The rule is to do the same thing to both sides, undoing operations in reverse order. If the quantity you want is divided by something, multiply both sides by it. If it is multiplied by something, divide both sides by it.</p>
<p>For ${i("v")} = ${frac(i("s"), i("t"))}: to find ${i("s")}, multiply both sides by ${i("t")} to get ${i("s")} = ${i("vt")}. To find ${i("t")}, first multiply by ${i("t")} (${i("vt")} = ${i("s")}), then divide by ${i("v")}: ${i("t")} = ${frac(i("s"), i("v"))}.</p>
<p>Write fractions as fractions in your working, not with a slash, as the formula sheet does. A quick check after rearranging: substitute simple numbers (like 2 and 3) into both versions and make sure they agree.</p>`,
      example: { q: `Using ${i("R")} = ${frac(i("V"), i("I"))}, find ${i("I")} when ${i("V")} = 12.0 V and ${i("R")} = 47.0 Ω.`, steps: [`Multiply both sides by ${i("I")}: ${i("IR")} = ${i("V")}`, `Divide both sides by ${i("R")}: ${i("I")} = ${frac(i("V"), i("R"))}`, `${i("I")} = ${frac("12.0", "47.0")} = 0.255 A`] } },
    { id: "rearranging-2", li: [2], solo: "R", sc: [`I can rearrange formulas with squares, square roots, halves and added terms, undoing them in the right order.`, `I can use brackets on my calculator so the whole numerator is divided.`], learned: `With two or more steps, <b>the order matters</b>: undo addition and subtraction first, then multiplication and division, then powers and roots last. This links the one-step rule to the order of operations, and it’s why (<i>v</i> − <i>v</i><sub>0</sub>) needs brackets before dividing by <i>a</i>.`,
      title: "Rearranging formulas 2", skills: ["rearrange2"],
      notes: `
<p>Two-step rearrangements involve squares, square roots, halves and added terms. The order matters: undo addition and subtraction first, then multiplication and division, then powers and roots last.</p>
<p>For ${i("E")}<sub>k</sub> = ½${i("mv")}<sup>2</sup>, to find ${i("v")}: multiply both sides by 2 (2${i("E")}<sub>k</sub> = ${i("mv")}<sup>2</sup>), divide by ${i("m")} (${frac(`2${i("E")}<sub>k</sub>`, i("m"))} = ${i("v")}<sup>2</sup>), then take the square root: ${i("v")} = √(${frac(`2${i("E")}<sub>k</sub>`, i("m"))}).</p>
<p>For ${i("v")} = ${i("v")}<sub>0</sub> + ${i("at")}, to find ${i("t")}: subtract ${i("v")}<sub>0</sub> first, then divide the whole of (${i("v")} − ${i("v")}<sub>0</sub>) by ${i("a")}. On a calculator, use brackets: (v − v₀) ÷ a. Without brackets, the calculator divides only v₀ by a.</p>
<p class="note">${i("v")}<sup>2</sup> − ${i("v")}<sub>0</sub><sup>2</sup> is not the same as (${i("v")} − ${i("v")}<sub>0</sub>)<sup>2</sup>. Square each velocity separately, then subtract.</p>`,
      example: { q: `Using ${i("E")}<sub>k</sub> = ½${i("mv")}<sup>2</sup>, find ${i("v")} when ${i("E")}<sub>k</sub> = 50.0 J and ${i("m")} = 0.160 kg.`, steps: [`${i("v")} = √(${frac(`2${i("E")}<sub>k</sub>`, i("m"))})`, `${i("v")} = √(${frac("2 × 50.0", "0.160")}) = √625`, `${i("v")} = 25.0 m s${u("^-1")}`] } },
    { id: "practice", li: [0, 1, 2], solo: "R", sc: [`I can decide which skill a question needs before starting.`, `I can combine skills in one problem: convert, rearrange, calculate and round.`], learned: `Real questions don’t tell you which skill to use. <b>Deciding first</b> (is this a conversion, a rearrangement, a precision question, or several at once?) is the skill that ties the unit together, and it’s what every topic test in Stage 1 Physics will ask of you.`,
      title: "Mixed practice", skills: ["prefix", "compound", "sci", "sfcount", "sfround", "sfcalc", "rearrange1", "rearrange2"],
      notes: `<p>Questions from every lesson in this unit, mixed together. Mixing them makes you decide which skill each question needs, which is what a test asks of you. Aim for a run of 10 correct in a row.</p>` },
  ],
};
