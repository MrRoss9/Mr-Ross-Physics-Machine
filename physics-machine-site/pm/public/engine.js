// Answer engine: parses student numbers, counts significant figures and gives targeted feedback.
// Pure functions only, so the same file runs in the browser and in node tests.

const SUPS = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-", "⁺": "+" };

// Accepts 0.00065, 6.5e-4, 6.5 × 10^-4, 6.5x10-4, 6.5 × 10⁻⁴, 6.5*10^(-4), 1 200 (spaces as digit groups).
export function parseNum(input) {
  let s = String(input).trim().replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, (m) => "^" + [...m].map((c) => SUPS[c]).join(""));
  s = s.replace(/[−–]/g, "-").replace(/,/g, "").replace(/(\d)\s+(?=\d)/g, "$1").replace(/[()]/g, "").replace(/\s+/g, "");
  const m = s.match(/^([+-]?(?:\d+\.?\d*|\.\d+))(?:(?:[x×*]10\^?([+-]?\d+))|(?:e([+-]?\d+)))?$/i);
  if (!m) return null;
  const mant = m[1], exp = m[2] ?? m[3];
  const value = Number(mant) * (exp !== undefined ? Math.pow(10, Number(exp)) : 1);
  if (!Number.isFinite(value)) return null;
  const m2 = Math.abs(Number(mant));
  return { value, sf: sigFigs(mant), sci: exp !== undefined, sciNormalised: exp !== undefined && m2 >= 1 && m2 < 10, mantissa: mant };
}

// Significant figures in a written number (the mantissa only).
// Trailing zeros in a whole number with no decimal point are treated as not significant (ambiguous).
export function sigFigs(str) {
  let s = String(str).replace(/^[+-]/, "");
  if (s.includes(".")) {
    const digits = s.replace(".", "").replace(/^0+/, "");
    return Math.max(digits.length, 1);
  }
  const digits = s.replace(/^0+/, "").replace(/0+$/, "");
  return Math.max(digits.length, 1);
}

export const roundSF = (x, n) => Number(Number(x).toPrecision(n));
const close = (a, b, tol = 0.005) => (b === 0 ? Math.abs(a) < 1e-12 : Math.abs(a - b) / Math.abs(b) <= tol);

// Number formatting for display: n sig figs, scientific notation outside 0.001–99999.
export function fmt(x, n = 3, forceSci = false) {
  if (x === 0) return "0";
  const e = Math.floor(Math.log10(Math.abs(roundSF(x, n))));
  if (forceSci || e < -3 || e > 4) {
    const m = (roundSF(x, n) / Math.pow(10, e)).toFixed(Math.max(n - 1, 0));
    return `${m} × 10<sup>${e < 0 ? "−" + -e : e}</sup>`;
  }
  const dp = Math.max(n - 1 - e, 0);
  return roundSF(x, n).toFixed(dp).replace("-", "−");
}

/*
  Question object:
  { id, html, unit, answer, kind: "number" | "integer",
    sf: required sig figs or null, sci: "require" | "forbid" | null,
    tol: relative tolerance (default 0.5%), traps: [{ value, msg }], solution: [html] }
  Result: { status: "correct" | "sf" | "form" | "trap" | "wrong" | "invalid", msg }
*/
export function check(q, input) {
  const p = parseNum(input);
  if (!p) return { status: "invalid", msg: "Enter a number. For powers of ten, type it like 6.5e-7 or 6.5 × 10^-7." };
  const ans = q.answer;

  if (q.kind === "integer") {
    if (p.value === ans) return { status: "correct", msg: "Correct." };
    for (const t of q.traps || []) if (p.value === t.value) return { status: "trap", msg: t.msg };
    return { status: "wrong", msg: "Not quite. Work through the rules one digit at a time." };
  }

  const tol = q.tol ?? 0.005;
  const valueOK = q.sf ? (roundSF(p.value, q.sf) === roundSF(ans, q.sf) || close(p.value, ans, tol)) : close(p.value, ans, tol);

  if (valueOK) {
    if (q.sci === "require" && !p.sciNormalised) {
      return { status: "form", msg: "Right value. Now write it in scientific notation: a × 10ⁿ with a between 1 and 10." };
    }
    if (q.sci === "forbid" && p.sci) {
      return { status: "form", msg: "Right value. This question asks for ordinary decimal form, without a power of ten." };
    }
    if (q.sf && p.sf !== q.sf) {
      return { status: "sf", msg: `Right value, but give it to ${q.sf} significant figure${q.sf > 1 ? "s" : ""}. You wrote ${p.sf}.` };
    }
    return { status: "correct", msg: "Correct." };
  }

  for (const t of q.traps || []) {
    if (close(p.value, t.value, 0.01)) return { status: "trap", msg: t.msg };
  }
  if (ans !== 0 && p.value !== 0) {
    if (close(p.value, -ans, tol)) return { status: "trap", msg: "The size is right but the sign is wrong. Check the direction or the sign of each value." };
    const k = Math.log10(Math.abs(p.value / ans));
    if (Math.abs(k - Math.round(k)) < 0.002 && Math.round(k) !== 0) {
      const n = Math.round(k);
      return { status: "trap", msg: `Your digits are right but your answer is ${Math.abs(n) === 1 ? "10" : "10" + supStr(Math.abs(n))} times too ${n > 0 ? "big" : "small"}. Check your prefix or power of ten.` };
    }
  }
  return { status: "wrong", msg: "Not quite. Check each step, or open the worked solution." };
}

export function supStr(n) {
  const map = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
  return [...String(n)].map((c) => map[c]).join("");
}

// Small random helpers used by question generators.
export const rnd = {
  int: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  pick: (arr) => arr[Math.floor(Math.random() * arr.length)],
  // a random value with exactly n significant figures between lo and hi
  sf: (lo, hi, n) => {
    for (let i = 0; i < 50; i++) {
      const x = roundSF(lo + Math.random() * (hi - lo), n);
      const str = x.toPrecision(n);
      if (!/e/.test(str) && sigFigs(str) === n) return x;
    }
    return roundSF(lo, n);
  },
};
