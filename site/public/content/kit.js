// Formatting helpers shared by content units. Notation follows the Stage 1 formula sheet:
// units with spaces and negative indices, fractions not slashes, italic quantity symbols.
import { rnd, roundSF, sigFigs, fmt } from "../engine.js";
export { rnd, roundSF, sigFigs, fmt };

const SUPM = (n) => (n < 0 ? "−" + -n : String(n));
export const u = (s) => s.replace(/\^(-?\d+)/g, (_, n) => `<sup>${SUPM(Number(n))}</sup>`).replace(/ /g, "\u00a0"); // units never break across lines // "m s^-1" -> m s<sup>−1</sup>
export const i = (s) => `<i>${s}</i>`;
export const sub = (a, b) => `<i>${a}</i><sub>${b}</sub>`;
export const frac = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
export const num = (x, n = 3) => fmt(x, n);
export const sci = (x, n = 3) => fmt(x, n, true);
export const p10 = (e) => `10<sup>${SUPM(e)}</sup>`;
export const MS = u("m s^-1"), MS2 = u("m s^-2");

// True when a value written to n significant figures shows them unambiguously (no bare trailing zeros like 150 to 3 sf).
export const nice = (x, n) => { const s = roundSF(x, n).toPrecision(n); return !/e/.test(s) && (s.includes(".") || !/0$/.test(s)); };
// A value with exactly n significant figures in [lo, hi], shown with its significant figures.
export const val = (lo, hi, n = 3) => rnd.sf(lo, hi, n);
export const show = (x, n = 3) => num(x, n);
// Keep generating until the answer can be written unambiguously.
// A maker may return null to reject a draw (for example, a braking car that would end up going backwards).
export function retry(make) { for (let k = 0; k < 500; k++) { const q = make(); if (q && (!q.sf || q.kind === "integer" || q.sci === "require" || nice(q.answer, q.sf))) return q; } throw new Error("question generator failed"); }

// Stage 2 notation: a vector symbol carries an arrow (drawn with CSS so it works in every font); magnitudes don't.
// "Say it in the exam": the wording a student should write, shown after the plain-language explanation.
export const exam = (html) => `<div class="exam"><b>Say it in the exam</b><p>${html}</p></div>`;
export const vec = (s, subs = "") => `<span class="vec"><i>${s}</i></span>${subs ? `<sub>${subs}</sub>` : ""}`;
// Multiple-choice question. options[0] is the correct one; they are shuffled. why[k] explains why option k is wrong.
export function mc({ skill, html, options, why = [], solution }) {
  const order = options.map((_, k) => k).sort(() => Math.random() - 0.5);
  return { skill, kind: "mc", html, options: order.map((k) => options[k]), why: order.map((k) => why[k] || ""), answer: order.indexOf(0), solution };
}
