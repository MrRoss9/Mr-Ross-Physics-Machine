// Stage 1 Physics, Topic 2: Electric circuits (charge, Coulomb's law, potential difference, current, resistance).
// Lesson order follows Angus's teaching order: potential difference before current.
// Formula sheet: I = q/t, R = V/I. Taught but not on the sheet: F = kq₁q₂/r² (k = 8.99 × 10⁹ N m² C⁻²), resistivity ρ = RA/L
// (used as R = ρL/A too), W = qV. Electron charge qₑ = −1.60 × 10⁻¹⁹ C. Circuit analysis and power are not part of this course's Topic 2.
import { rnd, roundSF, u, i, sub, frac, num, sci, p10, val, show, retry, nice } from "./kit.js";
import { fig, atom, rubbing, chargesLine, circuit, ivCurves, wire, graph } from "./diagrams.js";

const pick = rnd.pick, S = (x) => show(x, 3), e = 1.6e-19, k = 8.99e9;
// Electron charge as on the Stage 1 formula sheet: qₑ = −1.60 × 10⁻¹⁹ C. Calculations of numbers of electrons use its size.
const QE = sub("q", "e");
const KTXT = `${i("k")} = 8.99 × ${p10(9)} N m${u("^2")} C${u("^-2")}`, ETXT = `the charge on one electron is ${QE} = −1.60 × ${p10(-19)} C, so its size is 1.60 × ${p10(-19)} C`;
const big = (x) => Math.abs(x) >= 1e5 || Math.abs(x) < 1e-3; // answers best written in scientific notation

// ---------- generators ----------
function chargeQ() {
  return retry(() => {
    if (Math.random() < 0.5) {
      const [pf, ex] = pick([["n", -9], ["μ", -6]]), m = val(1, 9.99), q = m * 10 ** ex, n = q / e;
      return { skill: "charge", html: `A balloon gains a charge of −${S(m)} ${pf}C by rubbing. How many extra electrons has it gained? (${ETXT}.) Give your answer in scientific notation.`, unit: "electrons", answer: n, sf: 3, sci: "require",
        traps: [{ value: m / e, msg: `Convert ${pf}C to coulombs first: ${pf} means × 10${ex === -9 ? "⁻⁹" : "⁻⁶"}.` }, { value: q * e, msg: "Divide the total charge by the size of the charge on one electron: n = q ⁄ qₑ, using sizes." }],
        solution: [`Size of the charge: ${i("q")} = ${S(m)} × ${p10(ex)} C`, `Number of electrons: ${i("n")} = ${frac(i("q"), QE)} (sizes) = ${frac(`${S(m)} × ${p10(ex)}`, `1.60 × ${p10(-19)}`)} = ${sci(n)} electrons`] };
    }
    const nm = val(1, 9.99), ex = pick([10, 11, 12, 13]), n = nm * 10 ** ex, q = n * e;
    return { skill: "charge", html: `A plastic rod loses ${S(nm)} × ${p10(ex)} electrons. What is the size of its charge, in coulombs? (${ETXT}.) Give your answer in scientific notation.`, unit: "C", answer: q, sf: 3, sci: "require",
      traps: [{ value: n / e, msg: "Multiply the number of electrons by the size of the charge on each: q = n × qₑ, using sizes." }],
      solution: [`Size of the charge: ${i("q")} = ${i("n")} × ${QE} (sizes) = ${S(nm)} × ${p10(ex)} × 1.60 × ${p10(-19)}`, `${i("q")} = ${sci(q)} C (positive, because it lost electrons)`] };
  });
}
function coulombQ() {
  return retry(() => {
    const [pf, ex] = pick([["μ", -6], ["μ", -6], ["n", -9]]), a = val(1, 9.99), b = val(1, 9.99), rc = val(2, 50);
    const q1 = a * 10 ** ex, q2 = b * 10 ** ex, r = rc / 100, F = (k * q1 * q2) / (r * r);
    const sameSign = Math.random() < 0.5;
    return { skill: "coulomb", html: `Two small charged spheres, ${sameSign ? "+" : "+"}${S(a)} ${pf}C and ${sameSign ? "+" : "−"}${S(b)} ${pf}C, are ${S(rc)} cm apart. Using Coulomb's law ${i("F")} = ${frac(`${i("k")}${sub("q", "1")}${sub("q", "2")}`, `${i("r")}<sup>2</sup>`)} with ${KTXT}, find the size of the force between them.${big(F) ? " Give your answer in scientific notation." : ""}`,
      unit: "N", answer: F, sf: 3, sci: big(F) ? "require" : null,
      traps: [{ value: (k * q1 * q2) / r, msg: "Coulomb's law uses r², the distance squared." }, { value: (k * q1 * q2) / (rc * rc), msg: "Convert the distance from cm to m first (÷ 100)." }, { value: (k * a * b) / (r * r), msg: `Convert the charges to coulombs: ${pf} means × ${ex === -6 ? "10⁻⁶" : "10⁻⁹"}.` }],
      solution: [`${sub("q", "1")} = ${S(a)} × ${p10(ex)} C, ${sub("q", "2")} = ${S(b)} × ${p10(ex)} C, ${i("r")} = ${S(r)} m`, `${i("F")} = ${frac(`8.99 × ${p10(9)} × ${S(a)} × ${p10(ex)} × ${S(b)} × ${p10(ex)}`, `${S(r)}<sup>2</sup>`)}`, `${i("F")} = ${big(F) ? sci(F) : S(F)} N, ${sameSign ? "repulsive (like charges)" : "attractive (unlike charges)"}`] };
  });
}
function ratioQ() {
  return retry(() => {
    const F = val(2, 90), c = pick([["the distance between them is doubled", 1 / 4], ["the distance between them is tripled", 1 / 9], ["the distance between them is halved", 4], ["one of the charges is doubled", 2], ["both charges are doubled", 4], ["both charges are doubled and the distance is doubled", 1]]);
    return { skill: "ratio", html: `Two point charges exert a force of ${S(F)} N on each other. What is the new force if ${c[0]}, with nothing else changed?`, unit: "N", answer: F * c[1], sf: 3,
      traps: [{ value: F / 2, msg: /distance/.test(c[0]) ? "Force depends on 1 ⁄ r²: square the change in distance (doubling it divides the force by 2² = 4, not 2)." : "Force is proportional to each charge: doubling a charge doubles the force, it doesn't halve it." }, { value: F * 2, msg: "Check whether the change is to a charge (force ∝ q) or the distance (force ∝ 1 ⁄ r²)." }].filter((t) => Math.abs(t.value - F * c[1]) > 1e-9),
      solution: [`${i("F")} ∝ ${frac(`${sub("q", "1")}${sub("q", "2")}`, `${i("r")}<sup>2</sup>`)}: force is proportional to each charge and inversely proportional to the distance squared.`, `The force is multiplied by ${c[1] >= 1 ? c[1] : "1 ⁄ " + Math.round(1 / c[1])}.`, `New force = ${S(F * c[1])} N`] };
  });
}
function threeQ() {
  return retry(() => {
    const s = [pick([1, -1]), pick([1, -1]), pick([1, -1])], m = [val(1, 9.99), val(1, 9.99), val(1, 9.99)], d1 = pick([5, 8, 10, 12, 15, 20]), d2 = pick([5, 8, 10, 12, 15, 20]);
    const q = m.map((x, j) => s[j] * x * 1e-6);
    const F1 = (k * Math.abs(q[0] * q[1])) / (d1 / 100) ** 2, F3 = (k * Math.abs(q[2] * q[1])) / (d2 / 100) ** 2;
    const dir1 = s[0] * s[1] > 0 ? 1 : -1, dir3 = s[2] * s[1] > 0 ? -1 : 1; // force on q2 from q1 (left of it) and from q3 (right of it)
    const net = dir1 * F1 + dir3 * F3;
    if (Math.abs(net) < 0.15 * Math.max(F1, F3)) return null;
    const lab = (j) => `${s[j] > 0 ? "+" : "−"}${S(m[j])} μC`;
    const pic = fig(chargesLine([{ x: 0, q: lab(0), sign: s[0] }, { x: d1, q: lab(1), sign: s[1] }, { x: d1 + d2, q: lab(2), sign: s[2] }], [], "cm"));
    return { skill: "three", html: `Three point charges sit on a straight line as shown.${pic} Find the net force on the middle charge, ${sub("q", "2")}. Take to the right as positive (give a negative answer for a force to the left). Use ${i("F")} = ${frac(`${i("k")}${sub("q", "1")}${sub("q", "2")}`, `${i("r")}<sup>2</sup>`)} with ${KTXT}.`, unit: "N", answer: net, sf: 3,
      traps: [{ value: F1 + F3, msg: "Check each force's direction. Like charges repel and unlike charges attract, so the forces may point opposite ways and partly cancel." }, { value: -net, msg: "Right is positive. Recheck which way each force pushes or pulls the middle charge." }, { value: dir1 * F1 - dir3 * F3, msg: "One of your directions is flipped. Draw each force on q₂ separately before adding." }].filter((t) => Math.abs(t.value - net) > 0.01 * Math.abs(net)),
      solution: [`Force on ${sub("q", "2")} from ${sub("q", "1")}: ${S(F1)} N, ${s[0] * s[1] > 0 ? "repulsive, so to the right (+)" : "attractive, so to the left (−)"}`, `Force on ${sub("q", "2")} from ${sub("q", "3")}: ${S(F3)} N, ${s[2] * s[1] > 0 ? "repulsive, so to the left (−)" : "attractive, so to the right (+)"}`, `Net force = ${dir1 > 0 ? "+" : "−"}${S(F1)} ${dir3 > 0 ? "+" : "−"} ${S(F3)} = ${S(net)} N, so ${S(Math.abs(net))} N to the ${net > 0 ? "right" : "left"}`] };
  });
}
function currentQ() {
  return retry(() => {
    const kk = pick(["I", "q", "t", "n"]), I = val(0.1, 5), t = val(2, 300), q = roundSF(I * t, 3);
    if (kk === "I") return { skill: "current", html: `${S(q)} C of charge passes a point in a wire in ${S(t)} s. Using ${i("I")} = ${frac(i("q"), i("t"))}, find the current.`, unit: "A", answer: q / t, sf: 3,
      traps: [{ value: t / q, msg: "Current is charge ÷ time: your fraction is upside down." }], solution: [`${i("I")} = ${frac(S(q), S(t))} = ${S(q / t)} A`] };
    if (kk === "q") return { skill: "current", html: `A current of ${S(I)} A flows for ${S(t)} s. How much charge passes?`, unit: "C", answer: I * t, sf: 3,
      traps: [{ value: I / t, msg: "Rearrange I = q ⁄ t by multiplying by t: q = It." }], solution: [`${i("q")} = ${i("It")} = ${S(I)} × ${S(t)} = ${S(I * t)} C`] };
    if (kk === "t") return { skill: "current", html: `How long does it take for ${S(q)} C of charge to pass through a lamp carrying a current of ${S(I)} A?`, unit: "s", answer: q / I, sf: 3,
      traps: [{ value: q * I, msg: "t = q ⁄ I: divide the charge by the current." }], solution: [`${i("t")} = ${frac(i("q"), i("I"))} = ${frac(S(q), S(I))} = ${S(q / I)} s`] };
    const n = I / e;
    return { skill: "current", html: `A wire carries a current of ${S(I)} A. How many electrons pass a point in the wire each second? (${ETXT}.) Give your answer in scientific notation.`, unit: "electrons", answer: n, sf: 3, sci: "require",
      traps: [{ value: I * e, msg: "1 A is 1 C per second. Divide the charge per second by the charge on one electron." }],
      solution: [`Each second, ${i("q")} = ${S(I)} C passes.`, `${i("n")} = ${frac(S(I), `1.60 × ${p10(-19)}`)} = ${sci(n)} electrons`] };
  });
}
function pdQ() {
  return retry(() => {
    const kk = pick(["W", "V", "q"]), V = val(1.5, 240), q = val(0.5, 200), W = roundSF(q * V, 3);
    if (kk === "W") return { skill: "pd", html: `${S(q)} C of charge moves through a component with a potential difference of ${S(V)} V across it. How much energy is transferred? (Potential difference is energy per coulomb: 1 V = 1 J C${u("^-1")}.)`, unit: "J", answer: q * V, sf: 3,
      traps: [{ value: V / q, msg: "Energy = charge × energy per coulomb: W = qV." }], solution: [`${i("W")} = ${i("qV")} = ${S(q)} × ${S(V)} = ${S(q * V)} J`] };
    if (kk === "V") return { skill: "pd", html: `${S(W)} J of energy is transferred when ${S(q)} C of charge passes through a heater. What is the potential difference across it? (1 V = 1 J C${u("^-1")}.)`, unit: "V", answer: W / q, sf: 3,
      traps: [{ value: q / W, msg: "Potential difference is energy per coulomb: V = W ⁄ q." }], solution: [`${i("V")} = ${frac(i("W"), i("q"))} = ${frac(S(W), S(q))} = ${S(W / q)} V`] };
    return { skill: "pd", html: `A ${S(V)} V battery transfers ${S(W)} J of energy to the charges passing through it. How much charge has passed? (1 V = 1 J C${u("^-1")}.)`, unit: "C", answer: W / V, sf: 3,
      traps: [{ value: W * V, msg: "q = W ⁄ V: divide the energy by the energy per coulomb." }], solution: [`${i("q")} = ${frac(i("W"), i("V"))} = ${frac(S(W), S(V))} = ${S(W / V)} C`] };
  });
}
function ohmQ() {
  return retry(() => {
    const kk = pick(["R", "R", "V", "I"]), R = val(4, 900), mA = Math.random() < 0.4, I = mA ? val(10, 900) / 1000 : val(0.05, 3), V = roundSF(R * I, 3);
    if (V > 240 || V < 0.5) return null; // keep potential differences between a small cell and mains
    const Itxt = mA ? `${S(I * 1000)} mA` : `${S(I)} A`;
    if (kk === "R") return { skill: "ohm", html: `A resistor has ${S(V)} V across it and a current of ${Itxt} through it. Using ${i("R")} = ${frac(i("V"), i("I"))}, find its resistance.`, unit: "Ω", answer: V / I, sf: 3,
      traps: [{ value: I / V, msg: "R = V ⁄ I: potential difference on top." }, ...(mA ? [{ value: V / (I * 1000), msg: "Convert mA to A first (÷ 1000)." }] : [])],
      solution: [...(mA ? [`${i("I")} = ${S(I * 1000)} mA = ${S(I)} A`] : []), `${i("R")} = ${frac(S(V), S(I))} = ${S(V / I)} Ω`] };
    if (kk === "V") return { skill: "ohm", html: `A current of ${Itxt} flows through a ${S(R)} Ω resistor. What is the potential difference across it?`, unit: "V", answer: R * I, sf: 3,
      traps: [{ value: R / I, msg: "Rearrange R = V ⁄ I: V = IR." }, ...(mA ? [{ value: R * I * 1000, msg: "Convert mA to A first (÷ 1000)." }] : [])],
      solution: [...(mA ? [`${i("I")} = ${S(I)} A`] : []), `${i("V")} = ${i("IR")} = ${S(I)} × ${S(R)} = ${S(I * R)} V`] };
    return { skill: "ohm", html: `A ${S(V)} V potential difference is applied across a ${S(R)} Ω resistor. What current flows, in amperes?`, unit: "A", answer: V / R, sf: 3,
      traps: [{ value: V * R, msg: "I = V ⁄ R: divide." }, { value: R / V, msg: "I = V ⁄ R: your fraction is upside down." }], solution: [`${i("I")} = ${frac(i("V"), i("R"))} = ${frac(S(V), S(R))} = ${S(V / R)} A`] };
  });
}
// Reading a resistance from a current–potential difference graph.
function ivQ() {
  const R = pick([20, 40, 50, 100]), Vp = pick([4, 6, 8, 10]), Ip = (1000 * Vp) / R, Imax = (1000 * 12) / R;
  const ys = [10, 20, 25, 50, 100].find((st) => Ip % st === 0 && Imax / st <= 12) || 50;
  const pic = fig(graph({ xlab: "potential difference V (V)", ylab: "current I (mA)", xmax: 12, ymax: Math.ceil(Imax / ys) * ys, xstep: 2, ystep: ys, series: [{ pts: [[0, 0], [12, Imax]] }], points: [[Vp, Ip, "P"]] }));
  return { skill: "iv", html: `The graph shows current against potential difference for a resistor.${pic} Use point P to find its resistance. (Current is in milliamperes: 1 mA = 10${u("^-3")} A.)`, unit: "Ω", answer: R, sf: null,
    traps: [{ value: Vp / Ip, msg: "Convert the current from mA to A before dividing (÷ 1000)." }, { value: Ip / 1000 / Vp, msg: "R = V ⁄ I: potential difference on top. (The gradient of an I–V graph is 1 ⁄ R.)" }],
    solution: [`At P: ${i("V")} = ${Vp} V, ${i("I")} = ${Ip} mA = ${Ip / 1000} A`, `${i("R")} = ${frac(i("V"), i("I"))} = ${frac(Vp, Ip / 1000)} = ${R} Ω`, `The line is straight through the origin, so the resistor is ohmic: R is the same at every point.`] };
}
const MATS = [["nichrome", 1.1e-6], ["constantan", 4.9e-7], ["copper", 1.68e-8]];
const rhoTxt = (m) => `${m[0]} (resistivity ${sci(m[1], 3)} Ω m)`;
function rhoQ() {
  return retry(() => {
    const m = pick(MATS), d = m[0] === "copper" ? val(0.2, 1.5) : val(0.2, 0.9), L = val(0.5, 20), A = (Math.PI * (d / 1000) ** 2) / 4, R = (m[1] * L) / A;
    const kk = pick(["R", "R", "L", "rho"]);
    if (kk === "rho") { // the handover form: resistivity ρ = RA ⁄ L, identifying the material
      const Rt = roundSF(R, 3);
      return { skill: "rho", html: `A ${S(L)} m length of wire with a diameter of ${S(d)} mm has a resistance of ${S(Rt)} Ω. Find the resistivity of its material using ${i("ρ")} = ${frac(`${i("R")}${i("A")}`, i("L"))} (not on the formula sheet), with cross-sectional area ${i("A")} = ${frac(`π${i("d")}<sup>2</sup>`, "4")}. Give your answer in scientific notation.`, unit: "Ω m", answer: (Rt * A) / L, sf: 3, sci: "require",
        traps: [{ value: (Rt * Math.PI * d * d / 4) / L, msg: "Convert the diameter from mm to m (× 10⁻³) before finding the area." }, { value: (Rt * Math.PI * (d / 1000) ** 2) / L, msg: "Area = πd² ⁄ 4 (or πr² with r = d ⁄ 2). You used πd²." }, { value: (Rt * L) / A, msg: "ρ = RA ⁄ L: area on top, length on the bottom." }],
        solution: [`${i("d")} = ${S(d)} × ${p10(-3)} m, so ${i("A")} = ${frac(`π(${S(d)} × ${p10(-3)})<sup>2</sup>`, "4")} = ${sci(A)} m${u("^2")}`, `${i("ρ")} = ${frac(`${i("R")}${i("A")}`, i("L"))} = ${frac(`${S(Rt)} × ${sci(A)}`, S(L))} = ${sci((Rt * A) / L)} Ω m`, `That matches ${m[0]} (${sci(m[1], 3)} Ω m).`] };
    }
    const giv = `Use ${i("R")} = ${frac(`${i("ρ")}${i("L")}`, i("A"))} (not on the formula sheet) and cross-sectional area ${i("A")} = ${frac(`π${i("d")}<sup>2</sup>`, "4")}.`;
    if (kk === "R") return { skill: "rho", html: `A wire made of ${rhoTxt(m)} is ${S(L)} m long with a diameter of ${S(d)} mm. Find its resistance. ${giv}`, unit: "Ω", answer: R, sf: 3, sci: big(R) ? "require" : null,
      traps: [{ value: (m[1] * L) / (Math.PI * d * d / 4), msg: "Convert the diameter from mm to m (× 10⁻³) before finding the area." }, { value: (m[1] * L) / (Math.PI * (d / 1000) ** 2), msg: "Area = πd² ⁄ 4 (or πr² with r = d ⁄ 2). You used πd²." }, { value: (m[1] * A) / L, msg: "R = ρL ⁄ A: length on top, area on the bottom." }],
      solution: [`${i("d")} = ${S(d)} × ${p10(-3)} m, so ${i("A")} = ${frac(`π(${S(d)} × ${p10(-3)})<sup>2</sup>`, "4")} = ${sci(A)} m${u("^2")}`, `${i("R")} = ${frac(`${sci(m[1])} × ${S(L)}`, sci(A))} = ${big(R) ? sci(R) : S(R)} Ω`] };
    const Rt = roundSF(R, 3);
    // Copper is used for connecting wires, not heating elements (the lesson explains why), so the context depends on the material.
    const job = m[0] === "copper" ? `A connecting wire must have a resistance of ${S(Rt)} Ω.` : `A heating element needs a resistance of ${S(Rt)} Ω.`;
    return { skill: "rho", html: `${job} What length of ${rhoTxt(m)} wire with a diameter of ${S(d)} mm is needed? ${giv}`, unit: "m", answer: (Rt * A) / m[1], sf: 3,
      traps: [{ value: m[1] / (Rt * A), msg: "Rearrange R = ρL ⁄ A for L: L = RA ⁄ ρ." }, { value: (Rt * Math.PI * (d / 1000) ** 2) / m[1], msg: "Area = πd² ⁄ 4. You used πd²." }],
      solution: [`${i("A")} = ${frac(`π(${S(d)} × ${p10(-3)})<sup>2</sup>`, "4")} = ${sci(A)} m${u("^2")}`, `${i("L")} = ${frac(`${i("R")}${i("A")}`, i("ρ"))} = ${frac(`${S(Rt)} × ${sci(A)}`, sci(m[1]))} = ${S((Rt * A) / m[1])} m`] };
  });
}
function designQ() {
  return retry(() => {
    const R0 = val(2, 60), c = pick([[2, 1, "twice as long, same diameter"], [1, 2, "same length, twice the diameter"], [2, 2, "twice as long and twice the diameter"], [3, 1, "three times as long, same diameter"], [1, 0.5, "same length, half the diameter"], [4, 2, "four times as long and twice the diameter"]]);
    const R = (R0 * c[0]) / (c[1] * c[1]);
    return { skill: "design", html: `A wire has a resistance of ${S(R0)} Ω. A second wire of the same material at the same temperature is ${c[2]}. What is the resistance of the second wire?`, unit: "Ω", answer: R, sf: 3,
      traps: [{ value: (R0 * c[0]) / c[1], msg: "Area depends on diameter squared, so square the diameter factor: twice the diameter gives four times the area (a quarter of the resistance); half the diameter gives a quarter of the area (four times the resistance)." }, { value: (R0 * c[1] * c[1]) / c[0], msg: "Longer wires have more resistance (R ∝ L); thicker wires have less (R ∝ 1 ⁄ A)." }].filter((t) => Math.abs(t.value - R) > 1e-9),
      solution: [`${i("R")} = ${frac(`${i("ρ")}${i("L")}`, i("A"))} with ${i("A")} ∝ ${i("d")}<sup>2</sup>, so ${i("R")} ∝ ${frac(i("L"), `${i("d")}<sup>2</sup>`)}`, `Length × ${c[0]}, diameter × ${c[1]} so area × ${c[1] * c[1]}: resistance × ${c[0]} ⁄ ${c[1] * c[1]}`, `${i("R")} = ${S(R0)} × ${c[0]} ⁄ ${c[1] * c[1]} = ${S(R)} Ω`] };
  });
}

export const GENERATORS = { charge: chargeQ, coulomb: coulombQ, ratio: ratioQ, three: threeQ, current: currentQ, pd: pdQ, ohm: ohmQ, iv: ivQ, rho: rhoQ, design: designQ };

// ---------- lessons ----------
const coulomb = `${i("F")} = ${frac(`${i("k")}${sub("q", "1")}${sub("q", "2")}`, `${i("r")}<sup>2</sup>`)}`;
export const UNIT = {
  id: "s1-circuits", course: "S1", number: 2, title: "Electric circuits",
  blurb: "Where electric charge comes from, the forces between charges, and how charge, current, potential difference and resistance work in a circuit.",
  intentions: [
    "Explain how objects become charged, using protons and electrons.",
    "Calculate and explain the electric forces between charges using Coulomb’s law.",
    "Describe current and potential difference in a circuit, and how each is measured.",
    "Explain resistance, apply Ohm’s law, and describe the factors that affect resistance.",
  ],
  lessons: [
    { id: "charge", title: "Electric charge", li: [0], solo: "U", skills: ["charge"],
      sc: ["I can explain that objects become charged when electrons are transferred.", "I can explain why conductors let charge move but insulators don’t.", "I can convert between a charge and a number of electrons."],
      notes: `
<p>Atoms contain positively charged <b>protons</b> in the nucleus and negatively charged <b>electrons</b> around it. A neutral atom has equal numbers of each, so its charges cancel.</p>
${fig(atom(), "Protons and neutrons stay in the nucleus; only electrons can move between objects.")}
<p>An object becomes <b>charged when electrons are transferred</b>, to it or from it. Gaining electrons makes it negative; losing electrons makes it positive. Protons never move between objects, because they're locked in the nucleus. Rubbing two materials together transfers electrons from one to the other.</p>
${fig(rubbing(), "Rubbing transfers electrons: the rod becomes negative and the cloth becomes equally positive. Charge is conserved.")}
<p><b>Conductors</b> (metals) have electrons that are free to move through the material, so charge flows. In <b>insulators</b> (plastic, rubber, glass) electrons are held tightly, so charge stays where it is put. That's why a rubbed plastic rod stays charged, but a metal rod held in your hand doesn't.</p>
<p>Charge is measured in coulombs (C). Every electron carries the same charge, ${QE} = −1.60 × ${p10(-19)} C (the symbol and value on your formula sheet), so charge comes in whole numbers of electrons. If ${i("n")} is the number of electrons gained or lost, the size of the charge is ${i("q")} = ${i("n")} × 1.60 × ${p10(-19)} C, and gaining electrons makes it negative. One coulomb is about 6.25 × ${p10(18)} electrons.</p>`,
      example: { q: `A balloon has a charge of −4.80 nC. How many extra electrons does it carry?`, steps: [`${i("q")} = 4.80 × ${p10(-9)} C (size)`, `${i("n")} = ${frac(i("q"), QE)} (sizes) = ${frac(`4.80 × ${p10(-9)}`, `1.60 × ${p10(-19)}`)}`, `${i("n")} = 3.00 × ${p10(10)} extra electrons`] },
      learned: `Charging is always <b>electrons moving</b>: gain them and you're negative, lose them and you're positive, and the total charge never changes. Conductors let electrons move freely; insulators don't, which is why they hold a charge.` },
    { id: "coulomb", title: "Coulomb’s law", li: [1], solo: "M", skills: ["coulomb", "ratio"],
      sc: ["I can describe the forces between like and unlike charges.", "I can calculate the force between two point charges with Coulomb’s law.", "I can predict how the force changes when the charges or the distance change."],
      notes: `
<p><b>Like charges repel; unlike charges attract.</b> The forces on the two charges are equal in size and opposite in direction, a Newton's third law pair.</p>
${fig(chargesLine([{ x: 0, q: "+2.00 μC", sign: 1 }, { x: 10, q: "−3.00 μC", sign: -1 }], [{ on: 0, dir: 1, label: "attraction", col: "red" }, { on: 1, dir: -1, label: "attraction", col: "red" }], "cm"), "Unlike charges attract: each feels a force towards the other, equal in size.")}
<p><b>Coulomb's law</b> gives the size of the force between two point charges: ${coulomb}, where ${i("r")} is the distance between them in metres, the charges are in coulombs and ${KTXT}. This relationship <b>isn't on your formula sheet</b>, so you need to know it.</p>
<p>The force is proportional to each charge, and <b>inversely proportional to the distance squared</b> (an inverse square law). Double the distance and the force drops to ${frac("1", "2<sup>2</sup>")} = ¼ of its value; halve it and the force becomes four times bigger.</p>
${fig(graph({ xlab: "distance r (cm)", ylab: "force F (N)", xmax: 10, ymax: 40, xstep: 1, ystep: 5, series: [{ pts: Array.from({ length: 37 }, (_, j) => { const r = 1 + j * 0.25; return [r, 36 / (r * r)]; }) }], points: [[1, 36, "36 N"], [2, 9, "9 N"], [3, 4, "4 N"]] }), "Inverse square: at twice the distance the force is ¼; at three times the distance it is ⅑.")}
<p>Charges are usually tiny: μC means × ${p10(-6)} C and nC means × ${p10(-9)} C. Convert charges to coulombs and distances to metres before substituting. Calculate the size from the magnitudes, then state the direction in words (attract or repel).</p>`,
      example: { q: `Find the force between +2.00 μC and −3.00 μC charges 10.0 cm apart.`, steps: [`${sub("q", "1")} = 2.00 × ${p10(-6)} C, ${sub("q", "2")} = 3.00 × ${p10(-6)} C, ${i("r")} = 0.100 m`, `${i("F")} = ${frac(`8.99 × ${p10(9)} × 2.00 × ${p10(-6)} × 3.00 × ${p10(-6)}`, "0.100<sup>2</sup>")}`, `${i("F")} = 5.39 N, attractive`] },
      learned: `Electric force <b>grows with each charge and falls with the square of the distance</b>, so small changes in distance make big changes in force. Like charges repel, unlike attract, and the two charges always feel equal and opposite forces.` },
    { id: "three-charges", title: "Three charges in a line", li: [1], solo: "R", skills: ["three"],
      sc: ["I can find the size and direction of each force on one charge separately.", "I can add forces in a line, using a sign convention, to find the net force."],
      notes: `
<p>When a charge has two neighbours, it feels a force from each, and the <b>net force is their vector sum</b>. In a straight line, that means adding with signs, just like displacements in Topic 1.</p>
${fig(chargesLine([{ x: 0, q: "+4.00 μC", sign: 1 }, { x: 10, q: "+2.00 μC", sign: 1 }, { x: 25, q: "−3.00 μC", sign: -1 }], [{ on: 1, dir: 1, label: "from q₁: repel", col: "amber", row: 0 }, { on: 1, dir: 1, label: "from q₃: attract", col: "teal", row: 1 }], "cm"), "Both forces on q₂ point right here: q₁ pushes it away, q₃ pulls it towards itself.")}
<p><b>The method:</b> (1) choose a positive direction (usually right); (2) find the size of the force from each neighbour separately with Coulomb's law, using that neighbour's own distance; (3) decide each direction: repel means away from that neighbour, attract means towards it; (4) add with signs; (5) state the answer as a size and a direction.</p>
<p>The common error is the direction, not the arithmetic. Sketch each force as an arrow on the middle charge before you add anything.</p>
<p>The forces on the outer charges are found the same way, but each outer charge feels forces from both others, at different distances.</p>`,
      example: { q: `For the charges in the diagram, find the net force on q₂.`, steps: [`From q₁ (repel, right): ${frac(`8.99 × ${p10(9)} × 4.00 × ${p10(-6)} × 2.00 × ${p10(-6)}`, "0.100<sup>2</sup>")} = 7.19 N`, `From q₃ (attract, right): ${frac(`8.99 × ${p10(9)} × 3.00 × ${p10(-6)} × 2.00 × ${p10(-6)}`, "0.150<sup>2</sup>")} = 2.40 N`, `Right positive: net force = +7.19 + 2.40 = 9.59 N to the right`] },
      learned: `With more than two charges, <b>treat each pair on its own, then add the forces as vectors</b>. It's the same skill as adding displacements and forces in Topic 1, which shows that vectors work the same way in every part of physics.` },
    { id: "potential-difference", title: "Potential difference", li: [2], solo: "M", skills: ["pd"],
      sc: ["I can explain potential difference as the energy transferred per coulomb of charge.", "I can calculate energy, charge or potential difference using 1 V = 1 J C<sup>−1</sup>.", "I can describe how a voltmeter is connected and why."],
      notes: `
<p>Energy is needed to separate positive and negative charges, as in a battery. That separation produces a <b>potential difference</b> (voltage) that drives charges around a circuit; the flow of charge is called <b>current</b>, and it's the next lesson. Charges gain energy in the battery and transfer it to components such as lamps and heaters.</p>
<p><b>Potential difference</b> is the energy transferred per unit charge between two points: 1 volt means 1 joule per coulomb (1 V = 1 J C${u("^-1")}). So the energy transferred is ${i("W")} = ${i("qV")}. This definition isn't printed as an equation on your formula sheet, but it is what the volt means.</p>
${fig(circuit({ conventional: true, electron: false, meters: true }), "The voltmeter is in parallel, across the component. The ammeter, which measures current (next lesson), is in series, in the loop.")}
<p>A <b>voltmeter</b> compares the energy of the charges at two points, so it's connected <b>in parallel</b>, across the component, with one lead on each side. A good voltmeter has a very high resistance, so almost no current is diverted through it.</p>
<p>Measuring the potential difference across a component tells you how much energy each coulomb transfers there. Next lesson you'll measure how much charge flows each second (the current); combining the two gives the component's resistance, in the lesson after that.</p>`,
      example: { q: `A 9.00 V battery pushes 15.0 C of charge around a circuit. How much energy does it transfer?`, steps: [`Each coulomb transfers 9.00 J`, `${i("W")} = ${i("qV")} = 15.0 × 9.00`, `${i("W")} = 135 J`] },
      learned: `Potential difference is <b>energy per coulomb</b>: a 9 V battery gives each coulomb 9 J to transfer around the circuit. That's why a voltmeter connects across a component, comparing the energy of the charges at two points. It's the push that makes charge flow, which is the current you'll meet next.` },
    { id: "current", title: "Current and charge flow", li: [2], solo: "M", skills: ["current", "pd"],
      sc: ["I can explain current as the rate of flow of charge and calculate it with " + i("I") + " = " + frac(i("q"), i("t")) + ".", "I can distinguish electron flow from conventional current.", "I can describe how an ammeter is connected and why."],
      notes: `
<p>Last lesson, a potential difference gave each coulomb energy to transfer. When there's a complete path, that potential difference makes charge flow. <b>Electric current</b> is the rate of flow of charge: ${i("I")} = ${frac(i("q"), i("t"))} (on your formula sheet). It's measured in amperes (A), where 1 A = 1 C of charge passing a point every second.</p>
${fig(circuit({ conventional: true, electron: true, meters: false }), "Electrons flow out of the negative terminal; conventional current is drawn from positive to negative.")}
<p>In metal wires the moving charges are electrons, which flow from the <b>negative</b> terminal around to the positive one. Historically, current was defined before electrons were discovered, as flowing from <b>positive to negative</b>; this is <b>conventional current</b>, and it's still used on circuit diagrams. Both describe the same current.</p>
<p>A current needs a <b>complete circuit</b>. Charge isn't used up: the same current flows through every point of a single loop, because charge is conserved.</p>
<p>An <b>ammeter</b> measures current at a point. It's connected <b>in series</b>, in the loop, so the current being measured flows through it. A good ammeter has almost no resistance, so it doesn't change the current it's measuring. Compare the voltmeter from last lesson, which goes in parallel because it compares two points.</p>`,
      example: { q: `A current of 0.250 A flows through a lamp for 2.00 minutes. How much charge passes?`, steps: [`${i("t")} = 2.00 × 60 = 120 s`, `${i("q")} = ${i("It")} = 0.250 × 120`, `${i("q")} = 30.0 C`] },
      learned: `Current is <b>how much charge passes per second</b>, and the same current flows all the way around a single loop because charge is conserved. Electrons actually flow from − to +; conventional current is drawn from + to −. Both describe the same flow.` },
    { id: "ohms-law", title: "Resistance and Ohm’s law", li: [3], solo: "M", skills: ["ohm", "iv"],
      sc: ["I can calculate resistance, potential difference or current using " + i("R") + " = " + frac(i("V"), i("I")) + ".", "I can state Ohm’s law and explain what makes a component ohmic.", "I can interpret current–potential difference graphs for ohmic and non-ohmic components."],
      notes: `
<p><b>Resistance</b> is how much a component opposes current. It's defined as the ratio of potential difference to current: ${i("R")} = ${frac(i("V"), i("I"))} (on your formula sheet), measured in ohms (Ω). A bigger resistance means less current for the same potential difference.</p>
<p><b>Ohm's law:</b> the current through a conductor is directly proportional to the potential difference across it, provided its temperature stays constant. Components that obey it are <b>ohmic</b>: their resistance is constant, so their current–potential difference graph is a straight line through the origin.</p>
${fig(ivCurves(), "Only the resistor is ohmic. The lamp's resistance rises as its filament heats up; the diode lets current through in one direction only, and only above a threshold.")}
<p><b>Non-ohmic</b> components have a resistance that changes. A filament lamp gets hotter as the current increases, and its resistance rises, so its graph curves over. For any component, ${i("R")} = ${frac(i("V"), i("I"))} still gives the resistance at that point; it just isn't the same at every point.</p>
<p>On a graph of ${i("I")} against ${i("V")}, the gradient is ${frac("1", i("R"))}, not ${i("R")}. It's safest to read a point off the line and calculate ${frac(i("V"), i("I"))}, converting mA to A first.</p>
<p><b>Investigating Ohm's law:</b> connect a resistor, ammeter (series) and voltmeter (parallel), change the potential difference in steps, record the current each time, and plot ${i("I")} against ${i("V")}. A straight line through the origin confirms Ohm's law.</p>`,
      example: { q: `A resistor has 6.00 V across it and 250 mA through it. Find its resistance.`, steps: [`${i("I")} = 250 mA = 0.250 A`, `${i("R")} = ${frac(i("V"), i("I"))} = ${frac("6.00", "0.250")}`, `${i("R")} = 24.0 Ω`] },
      learned: `Resistance is the <b>ratio V ⁄ I</b> for any component. For an ohmic component that ratio stays constant (a straight-line graph through the origin); for a non-ohmic one, like a hot filament, it changes as conditions change.` },
    { id: "resistivity", title: "What affects resistance", li: [3], solo: "R", skills: ["rho", "design"],
      sc: ["I can explain how length, cross-sectional area, temperature and material affect resistance.", "I can calculate resistance with " + i("R") + " = " + frac(`${i("ρ")}${i("L")}`, i("A")) + ", or resistivity with " + i("ρ") + " = " + frac(`${i("R")}${i("A")}`, i("L")) + ", finding the area from the diameter."],
      notes: `
<p>The resistance of a wire depends on four things: its <b>length</b>, its <b>cross-sectional area</b>, its <b>temperature</b>, and the <b>material</b> it's made of.</p>
${fig(wire(), "A longer wire has more resistance; a thicker wire has less.")}
<p><b>Length:</b> a longer wire means charges collide with more atoms on the way through, so resistance is proportional to length. <b>Area:</b> a thicker wire gives more paths side by side, so resistance is inversely proportional to cross-sectional area. <b>Temperature:</b> in metals, hotter atoms vibrate more and obstruct electrons more, so resistance increases with temperature (the filament lamp in the last lesson). <b>Material:</b> each material has a <b>resistivity</b> ${i("ρ")} (rho), in Ω m: copper's is tiny, nichrome's is about 65 times bigger.</p>
${fig(graph({ xlab: "length L (m)", ylab: "resistance R (Ω)", xmax: 5, ymax: 12, xstep: 1, ystep: 2, series: [{ pts: [[0, 0], [5, 10]], label: "thin wire", col: "amber" }, { pts: [[0, 0], [5, 2.5]], label: "wire twice as thick", col: "teal" }] }), "Resistance is proportional to length. Doubling the diameter gives four times the area, so a quarter of the resistance at every length.")}
<p>Together: ${i("R")} = ${frac(`${i("ρ")}${i("L")}`, i("A"))}. Rearranged for the material's property, this is the definition of resistivity: ${i("ρ")} = ${frac(`${i("R")}${i("A")}`, i("L"))}, the resistance of a piece of the material 1 m long with a cross-sectional area of 1 m<sup>2</sup>. Neither form is <b>on your formula sheet</b>: learn one and rearrange it. A wire's cross-section is a circle, so ${i("A")} = ${frac(`π${i("d")}<sup>2</sup>`, "4")} from its diameter. Diameters are usually given in millimetres: convert to metres first.</p>
<p>Because area depends on diameter squared, <b>doubling the diameter quarters the resistance</b>. That's why heavy-current cables (stoves, car starter motors) are thick, and why heating elements use long, thin wires of high-resistivity metal like nichrome.</p>`,
      example: { q: `Find the resistance of 2.00 m of copper wire (ρ = 1.68 × ${p10(-8)} Ω m) with a diameter of 0.500 mm.`, steps: [`${i("A")} = ${frac(`π(0.500 × ${p10(-3)})<sup>2</sup>`, "4")} = 1.96 × ${p10(-7)} m${u("^2")}`, `${i("R")} = ${frac(`1.68 × ${p10(-8)} × 2.00`, `1.96 × ${p10(-7)}`)}`, `${i("R")} = 0.171 Ω`] },
      learned: `Resistance comes from <b>charges colliding with atoms</b>: more length means more collisions, more area means more room to flow, higher temperature means more vibration, and each material has its own resistivity. ${i("R")} = ${frac(`${i("ρ")}${i("L")}`, i("A"))} puts all of that into one relationship.` },
    { id: "wiring", title: "Putting it together: choosing a wire", li: [2, 3], solo: "E", skills: ["design", "rho", "ohm"],
      sc: ["I can predict how changing a wire’s length or diameter changes its resistance without a full calculation.", "I can design a wire to meet a required resistance and justify my choices."],
      notes: `
<p>Engineers choose wires for a job. A phone charger cable should waste as little energy as possible, so it needs low resistance. A toaster element must get hot, so it needs a particular, higher resistance. Both decisions use the same physics.</p>
${fig(wire("L", "d"), "Resistance ∝ L ⁄ d²: length and diameter pull resistance in opposite directions, and diameter counts twice.")}
<p><b>Thinking in ratios</b> is faster than a full calculation. Since ${i("R")} = ${frac(`${i("ρ")}${i("L")}`, i("A"))} and ${i("A")} ∝ ${i("d")}<sup>2</sup>, the resistance is proportional to ${frac(i("L"), `${i("d")}<sup>2</sup>`)}. A wire twice as long and twice as thick has 2 ⁄ 4 = half the resistance of the original.</p>
<p><b>Designing</b> means working backwards: decide the resistance you need from ${i("R")} = ${frac(i("V"), i("I"))} (for example, 240 V and a 10 A current needs 24 Ω), choose a material, then rearrange ${i("R")} = ${frac(`${i("ρ")}${i("L")}`, i("A"))} to find the length or diameter.</p>
<p>Then evaluate: is that length practical? A heating element of copper would need to be impractically long, which is why nichrome, with its high resistivity and high melting point, is used instead.</p>`,
      example: { q: `A wire has a resistance of 12.0 Ω. What is the resistance of a wire of the same material that is three times as long and twice the diameter?`, steps: [`${i("R")} ∝ ${frac(i("L"), `${i("d")}<sup>2</sup>`)}`, `Factor = ${frac("3", "2<sup>2</sup>")} = 0.75`, `${i("R")} = 12.0 × 0.75 = 9.00 Ω`] },
      learned: `Choosing a wire means <b>working backwards from the resistance you need</b> and deciding between length, thickness and material. Thinking in proportions (R ∝ L ⁄ d²) lets you predict the effect of a design change quickly, then check it with a full calculation.` },
  ],
};
