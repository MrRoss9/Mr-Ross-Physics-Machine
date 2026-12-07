// Stage 2 Physics, Subtopic 1.1: Projectile motion. Every Science Understanding dot point in the SACE outline is
// covered; each lesson's `outline` lists the dot points it teaches (see reference/stage-2-coverage.md).
// Notation follows the 2025 Stage 2 formula sheet: arrows on vectors, v₀ (not u), s, v<sub>H</sub> = v cos θ, v<sub>V</sub> = v sin θ,
// θ measured to the horizontal, g = 9.80 m s⁻², units with spaces and negative indices.
import { rnd, roundSF, u, i, sub, frac, num, MS, MS2, val, show, retry, vec, mc, exam } from "./kit.js";
import { fig, graph, fbd, trajectories, velTriangle, pathVectors, twoBalls, monkeyHunter, deltaV } from "./diagrams.js";

const g = 9.8, pick = rnd.pick, S = (x) => show(x, 3), rad = (d) => (d * Math.PI) / 180, deg = (r) => (r * 180) / Math.PI;
const vH = sub("v", "H"), vV = sub("v", "V"), v0 = sub("v", "0"), th = `<span class=th>θ</span>`;
const NOAIR = `Ignore air resistance and use ${i("g")} = 9.80 ${MS2}.`;

// ---------- vectors and constant acceleration ----------
function vecAddQ() {
  return retry(() => {
    const c = pick([["A plane flies at", "north", "in a crosswind of", "east", 150, 260, 15, 60, "east of north"], ["A boat heads across a river at", "north", "while the current flows at", "east", 2, 6, 0.8, 3, "east of north"], ["A drone flies at", "east", "with a wind of", "south", 8, 18, 2, 7, "south of east"]]);
    const a = val(c[4], c[5]), b = val(c[6], c[7]), mag = Math.hypot(a, b), ang = deg(Math.atan(b / a));
    const lead = `${c[0]} ${S(a)} ${MS} ${c[1]} ${c[2]} ${S(b)} ${MS} ${c[3]}.`;
    if (Math.random() < 0.5) return { skill: "vecadd", html: `${lead} Find the magnitude of its resultant velocity.`, unit: MS, answer: mag, sf: 3,
      traps: [{ value: a + b, msg: "The velocities are perpendicular, so add them head to tail and use Pythagoras, not ordinary addition." }],
      solution: [`The two velocities are at right angles: draw them head to tail.`, `${i("v")} = √(${S(a)}<sup>2</sup> + ${S(b)}<sup>2</sup>) = ${S(mag)} ${MS}`] };
    return { skill: "vecadd", html: `${lead} Find the angle between its resultant velocity and due ${c[1]} (the direction is ${c[8]}).`, unit: "°", answer: ang, sf: 3,
      traps: [{ value: 90 - ang, msg: "That's the angle from the other direction. Measure from due " + c[1] + ": tan θ = opposite ⁄ adjacent with the " + c[1] + " velocity as the adjacent side." }],
      solution: [`tan ${th} = ${frac(S(b), S(a))} (the ${c[3]} velocity is opposite the angle)`, `${th} = ${S(ang)}° ${c[8]}`] };
  });
}
function deltaVQ() {
  return retry(() => {
    if (Math.random() < 0.5) {
      const v = val(8, 30), ang = 45;
      return { skill: "deltav", html: `A car travelling at ${S(v)} ${MS} east turns a corner and continues at ${S(v)} ${MS} north.${fig(deltaV())} Find the magnitude of its change in velocity, Δ${vec("v")}.`, unit: MS, answer: Math.SQRT2 * v, sf: 3,
        traps: [{ value: 0, msg: "The speed is unchanged, but the direction changed, so the velocity changed." }],
        solution: [`Δ${vec("v")} = ${vec("v")} − ${vec("v", "0")} = ${vec("v")} + (−${vec("v", "0")}): ${S(v)} ${MS} north plus ${S(v)} ${MS} west`, `Δ${i("v")} = √(${S(v)}<sup>2</sup> + ${S(v)}<sup>2</sup>) = ${S(Math.SQRT2 * v)} ${MS}, at ${ang}° west of north`] };
    }
    const a = val(3, 15), b = val(2, 12);
    return { skill: "deltav", html: `A ball moving at ${S(a)} ${MS} to the right hits a wall and rebounds at ${S(b)} ${MS} to the left. Taking right as positive, find its change in velocity, Δ${i("v")} (include the sign).`, unit: MS, answer: -b - a, sf: 3,
      traps: [{ value: b - a, msg: "The rebound velocity is to the left, so it is negative: v = −" + S(b) + " m s⁻¹." }, { value: a + b, msg: "Δv = v − v₀ = (−" + S(b) + ") − (+" + S(a) + "): check the sign." }],
      solution: [`Right positive: ${v0} = +${S(a)} ${MS}, ${i("v")} = −${S(b)} ${MS}`, `Δ${i("v")} = ${i("v")} − ${v0} = (−${S(b)}) − (+${S(a)}) = ${S(-b - a)} ${MS}, so ${S(a + b)} ${MS} to the left`] };
  });
}
function suvatQ() {
  return retry(() => {
    const U = val(6, 25), k = pick(["t", "h", "v"]);
    if (k === "t") return { skill: "suvat", html: `A ball is thrown vertically upwards at ${S(U)} ${MS}. Take up as positive. ${NOAIR} How long does it take to reach its maximum height?`, unit: "s", answer: U / g, sf: 3,
      traps: [{ value: (2 * U) / g, msg: "That's the time to go up and come back down." }], solution: [`Up positive. At the top ${i("v")} = 0. ${vec("v")} = ${vec("v", "0")} + ${vec("a")}${i("t")}: 0 = ${S(U)} + (−9.80)${i("t")}`, `${i("t")} = ${S(U / g)} s`] };
    if (k === "h") return { skill: "suvat", html: `A ball is thrown vertically upwards at ${S(U)} ${MS}. Take up as positive. ${NOAIR} What is its maximum height above the launch point?`, unit: "m", answer: (U * U) / (2 * g), sf: 3,
      traps: [{ value: (U * U) / g, msg: "Divide by 2a: s = v₀² ⁄ (2 × 9.80)." }], solution: [`Up positive. At the top ${i("v")} = 0. ${i("v")}<sup>2</sup> = ${v0}<sup>2</sup> + 2${i("as")}: 0 = ${S(U)}<sup>2</sup> + 2(−9.80)${i("s")}`, `${i("s")} = ${S((U * U) / (2 * g))} m`] };
    const t = val(0.5, (2 * U) / g * 0.95), v = U - g * t;
    if (Math.abs(v) < 0.5) return null;
    return { skill: "suvat", html: `A ball is thrown vertically upwards at ${S(U)} ${MS}. Take up as positive. ${NOAIR} What is its velocity ${S(t)} s later? Include the sign.`, unit: MS, answer: v, sf: 3,
      traps: [{ value: U + g * t, msg: "With up positive, a = −9.80 m s⁻²: gravity reduces the upward velocity." }], solution: [`Up positive. ${vec("v")} = ${vec("v", "0")} + ${vec("a")}${i("t")} = ${S(U)} + (−9.80)(${S(t)})`, `${i("v")} = ${S(v)} ${MS}: ${v > 0 ? "still moving up" : "now moving down"}`] };
  });
}

// ---------- independence and components ----------
const PATH_MC = [
  { html: `Ignoring air resistance, which way does the acceleration of a projectile point at the top of its path?`, options: ["Straight down", "Zero: it has stopped", "Along the path (horizontally)", "Up"], why: ["", "Only the vertical velocity is zero at the top. Gravity still acts, so the acceleration is 9.80 m s⁻² down.", "The only force is weight, which acts straight down, so the acceleration points straight down everywhere.", "Gravity pulls down, never up."], sol: ["The only force on the projectile is its weight, which acts vertically down, so a = g = 9.80 m s⁻² downwards at every point, including the top."] },
  { html: `Ignoring air resistance, what happens to the horizontal component of a projectile's velocity during its flight?`, options: ["It stays constant", "It decreases to zero at the top", "It decreases steadily", "It increases as the projectile falls"], why: ["", "That's the vertical component.", "No horizontal force acts, so nothing slows it down horizontally.", "Gravity acts vertically, so it can't change the horizontal component."], sol: ["The only force is weight, which is vertical. With no horizontal force there is no horizontal acceleration (Newton's first law), so v<sub>H</sub> stays constant."] },
  { html: `Which direction does a projectile's velocity vector point at any point on its path?`, options: ["Along the path, as a tangent to it", "Straight down", "Towards the launch point", "Horizontally, always"], why: ["", "That's the acceleration, not the velocity.", "Velocity shows the direction of motion at that instant.", "Only at the top is it horizontal."], sol: ["Velocity is the direction of motion at that instant, so it is drawn as a tangent to the path: up and forwards on the way up, horizontal at the top, down and forwards on the way down."] },
  { html: `What forces act on a ball once it has left the thrower's hand, ignoring air resistance?`, options: ["Only its weight", "Its weight and the force of the throw", "The force of the throw only", "No forces: it is in flight"], why: ["", "The throwing force stops the moment the ball leaves the hand. Its effect is the ball's velocity, which isn't a force.", "Once released, nothing is pushing it forwards: it keeps moving forwards because of inertia.", "Gravity still acts on it: that's why it falls."], sol: ["After release only gravity acts (we ignore air resistance). The ball keeps moving forwards by inertia, not because a forward force acts on it."] },
  { html: `Two identical balls leave the same table edge at the same instant: one is dropped, the other launched horizontally at 3.00 m s⁻¹. Ignoring air resistance, which lands first?`, options: ["They land at the same time", "The dropped ball", "The launched ball", "It depends on their masses"], why: ["", "Both start with zero vertical velocity and have the same vertical acceleration, so they fall for the same time.", "The horizontal velocity doesn't change the vertical motion.", "g is the same for every mass."], sol: ["Vertically, both start at v<sub>V</sub> = 0 and accelerate at 9.80 m s⁻² down, so they take the same time to fall. The horizontal motion is independent of the vertical motion."] },
];
function pathMCQ() { const q = pick(PATH_MC); return mc({ skill: "pathmc", html: q.html, options: q.options, why: q.why, solution: q.sol }); }
function indepQ() {
  return retry(() => {
    const V = val(2, 9), t = pick([0.1, 0.2, 0.3, 0.4, 0.5]), k = pick(["x", "y", "vy"]);
    const lead = `A ball is launched horizontally at ${S(V)} ${MS} from a high cliff. ${NOAIR}`;
    if (k === "x") return { skill: "indep", html: `${lead} How far has it moved horizontally after ${t.toFixed(3)} s?`, unit: "m", answer: V * t, sf: 3,
      traps: [{ value: V * t + 0.5 * g * t * t, msg: "Horizontally there is no acceleration: s = v<sub>H</sub> t." }], solution: [`Horizontally ${i("a")} = 0, so ${i("s")} = ${vH}${i("t")}`, `${i("s")} = ${S(V)} × ${t.toFixed(3)} = ${S(V * t)} m`] };
    if (k === "y") return { skill: "indep", html: `${lead} How far has it fallen after ${t.toFixed(3)} s?`, unit: "m", answer: 0.5 * g * t * t, sf: 3,
      traps: [{ value: V * t, msg: "That's the horizontal distance. Vertically the ball starts from rest: s = ½at²." }, { value: g * t * t, msg: "You left out the ½." }], solution: [`Up positive: vertically ${v0} = 0, ${i("a")} = −9.80 ${MS2}`, `${i("s")} = ½${i("at")}<sup>2</sup> = ½(−9.80)(${t.toFixed(3)})<sup>2</sup> = −${S(0.5 * g * t * t)} m`, `So it has fallen ${S(0.5 * g * t * t)} m (below the launch point)`] };
    return { skill: "indep", html: `${lead} What is the size of its vertical velocity after ${t.toFixed(3)} s?`, unit: MS, answer: g * t, sf: 3,
      traps: [{ value: V + g * t, msg: "The horizontal velocity doesn't add to the vertical velocity. Treat them separately." }], solution: [`Up positive: ${i("v")} = ${v0} + ${i("at")} = 0 + (−9.80)(${t.toFixed(3)}) = −${S(g * t)} ${MS}`, `${vV} = ${S(g * t)} ${MS} downwards (the horizontal component is still ${S(V)} ${MS})`] };
  });
}
function compQ() {
  return retry(() => {
    const ctx = pick(["A soccer ball is kicked", "A javelin is released", "A golf ball leaves the club", "A netball is thrown"]);
    const v = val(8, 40), a = val(15, 75), k = pick(["h", "v", "h", "v", "back"]);
    if (k === "h") return { skill: "comp", html: `${ctx} at ${S(v)} ${MS} at ${S(a)}° above the horizontal. Find the horizontal component of its initial velocity, ${vH}.`, unit: MS, answer: v * Math.cos(rad(a)), sf: 3,
      traps: [{ value: v * Math.sin(rad(a)), msg: "That's v sin θ, the vertical component. With θ to the horizontal, v<sub>H</sub> = v cos θ." }], solution: [`${vH} = ${i("v")} cos ${th} = ${S(v)} cos ${S(a)}°`, `${vH} = ${S(v * Math.cos(rad(a)))} ${MS}`] };
    if (k === "v") return { skill: "comp", html: `${ctx} at ${S(v)} ${MS} at ${S(a)}° above the horizontal. Find the vertical component of its initial velocity, ${vV}.`, unit: MS, answer: v * Math.sin(rad(a)), sf: 3,
      traps: [{ value: v * Math.cos(rad(a)), msg: "That's v cos θ, the horizontal component. v<sub>V</sub> = v sin θ." }], solution: [`${vV} = ${i("v")} sin ${th} = ${S(v)} sin ${S(a)}°`, `${vV} = ${S(v * Math.sin(rad(a)))} ${MS} upwards`] };
    const h = roundSF(v * Math.cos(rad(a)), 3), w = roundSF(v * Math.sin(rad(a)), 3);
    if (Math.random() < 0.5) return { skill: "comp", html: `${ctx} with ${vH} = ${S(h)} ${MS} and ${vV} = ${S(w)} ${MS} upwards.${fig(velTriangle({ down: false }))} Find the magnitude of its velocity.`, unit: MS, answer: Math.hypot(h, w), sf: 3,
      traps: [{ value: h + w, msg: "The components are perpendicular: combine them with Pythagoras." }], solution: [`${i("v")} = √(${vH}<sup>2</sup> + ${vV}<sup>2</sup>) = √(${S(h)}<sup>2</sup> + ${S(w)}<sup>2</sup>) = ${S(Math.hypot(h, w))} ${MS}`] };
    return { skill: "comp", html: `${ctx} with ${vH} = ${S(h)} ${MS} and ${vV} = ${S(w)} ${MS} upwards.${fig(velTriangle({ down: false }))} Find the launch angle ${th} above the horizontal.`, unit: "°", answer: deg(Math.atan(w / h)), sf: 3,
      traps: [{ value: deg(Math.atan(h / w)), msg: "That's the angle to the vertical. tan θ = v<sub>V</sub> ⁄ v<sub>H</sub> for θ to the horizontal." }], solution: [`tan ${th} = ${frac(vV, vH)} = ${frac(S(w), S(h))}`, `${th} = ${S(deg(Math.atan(w / h)))}° above the horizontal`] };
  });
}

// ---------- horizontal launch ----------
function horizQ() {
  return retry(() => {
    const c = pick([["A stone is thrown horizontally from the top of a cliff", 15, 60, 5, 20], ["A marble rolls off a bench", 0.6, 1.3, 1, 4], ["A package is released from a drone flying horizontally", 20, 90, 6, 20], ["A tennis ball is served horizontally", 2.2, 3.0, 18, 26]]);
    const h = val(c[1], c[2]), V = val(c[3], c[4]), T = Math.sqrt((2 * h) / g), k = pick(["t", "r", "vv", "r"]);
    const lead = `${c[0]} ${S(h)} m above level ground, at ${S(V)} ${MS}. ${NOAIR}`;
    if (k === "t") return { skill: "horiz", html: `${lead} How long is it in the air?`, unit: "s", answer: T, sf: 3,
      traps: [{ value: Math.sqrt(h / g), msg: "You left out the ½: s = ½at², so t = √(2s ⁄ a)." }, { value: h / V, msg: "The time of flight depends only on the vertical motion: the fall from rest through the height." }],
      solution: [`Down positive. Launched horizontally, so vertically ${v0} = 0, ${i("a")} = 9.80 ${MS2}, ${i("s")} = ${S(h)} m`, `${i("s")} = ½${i("at")}<sup>2</sup>, so ${i("t")} = √(${frac(`2 × ${S(h)}`, "9.80")}) = ${S(T)} s`] };
    if (k === "r") return { skill: "horiz", html: `${lead} How far from the point directly below the launch does it land?`, unit: "m", answer: V * T, sf: 3,
      traps: [{ value: V * Math.sqrt(h / g), msg: "Check the time: t = √(2s ⁄ a)." }], solution: [`Down positive: ${i("t")} = √(${frac(`2 × ${S(h)}`, "9.80")}) = ${S(T)} s`, `Horizontally ${i("a")} = 0: range = ${vH}${i("t")} = ${S(V)} × ${S(T)} = ${S(V * T)} m`] };
    return { skill: "horiz", html: `${lead} Taking up as positive, what is the vertical component of its velocity just before it lands? Include the sign.`, unit: MS, answer: -g * T, sf: 3,
      traps: [{ value: g * T, msg: "With up positive, a downward velocity is negative." }, { value: -Math.hypot(V, g * T), msg: "That's the size of the whole velocity. Only the vertical component is asked for." }],
      solution: [`Up positive: ${v0} = 0, ${i("a")} = −9.80 ${MS2}, ${i("s")} = −${S(h)} m`, `${i("v")}<sup>2</sup> = ${v0}<sup>2</sup> + 2${i("as")} = 2(−9.80)(−${S(h)}), so ${i("v")} = −${S(g * T)} ${MS} (downwards)`] };
  });
}

// ---------- angled launch, same launch and landing height ----------
function angQ() {
  return retry(() => {
    const ctx = pick(["A golf ball is struck from level ground", "A football is kicked from the ground", "A water jet leaves a nozzle at ground level", "A shot from a toy launcher leaves the floor"]);
    const v = val(8, 35), a = val(20, 70), V = v * Math.sin(rad(a)), H = v * Math.cos(rad(a)), T = (2 * V) / g, k = pick(["t", "h", "r", "top"]);
    const lead = `${ctx} at ${S(v)} ${MS} at ${S(a)}° above the horizontal, and lands at the same height. ${NOAIR}`;
    const res = `${vV} = ${S(v)} sin ${S(a)}° = ${S(V)} ${MS}`;
    if (k === "t") return { skill: "ang", html: `${lead} Find its time of flight.`, unit: "s", answer: T, sf: 3,
      traps: [{ value: V / g, msg: "That's the time to the top. The flight is symmetrical: double it." }, { value: (2 * v) / g, msg: "Use the vertical component, v sin θ, not the launch speed." }],
      solution: [`Up positive. ${res}`, `At the top ${vV} = 0: 0 = ${S(V)} + (−9.80)${i("t")}, so ${i("t")}<sub>up</sub> = ${S(V / g)} s`, `Symmetrical flight: ${i("t")} = 2 × ${S(V / g)} = ${S(T)} s`] };
    if (k === "top") return { skill: "ang", html: `${lead} How long does it take to reach its maximum height?`, unit: "s", answer: V / g, sf: 3,
      traps: [{ value: T, msg: "That's the whole flight. The top is halfway in time." }, { value: v / g, msg: "Use v<sub>V</sub> = v sin θ." }], solution: [`Up positive. ${res}`, `At the top ${vV} = 0: 0 = ${S(V)} + (−9.80)${i("t")}, so ${i("t")} = ${S(V / g)} s`] };
    if (k === "h") return { skill: "ang", html: `${lead} Find its maximum height.`, unit: "m", answer: (V * V) / (2 * g), sf: 3,
      traps: [{ value: (v * v) / (2 * g), msg: "Use only the vertical component, v sin θ." }, { value: (V * V) / g, msg: "Divide by 2a, i.e. 2 × 9.80." }],
      solution: [`Up positive. ${res}`, `${vV} = 0 at the top: 0 = ${S(V)}<sup>2</sup> + 2(−9.80)${i("s")}`, `${i("s")} = ${frac(`${S(V)}<sup>2</sup>`, "19.6")} = ${S((V * V) / (2 * g))} m`] };
    return { skill: "ang", html: `${lead} Find its horizontal range.`, unit: "m", answer: H * T, sf: 3,
      traps: [{ value: v * T, msg: "Horizontally use v<sub>H</sub> = v cos θ, not the launch speed." }, { value: H * (V / g), msg: "Use the whole time of flight, not the time to the top." }],
      solution: [`Up positive. ${vH} = ${S(v)} cos ${S(a)}° = ${S(H)} ${MS}; ${res}`, `Time of flight (it leaves with +${vV} and lands with −${vV}): ${i("t")} = ${frac(`2 × ${S(V)}`, "9.80")} = ${S(T)} s`, `range = ${vH}${i("t")} = ${S(H)} × ${S(T)} = ${S(H * T)} m`] };
  });
}

// ---------- velocity at any moment ----------
function velAtQ() {
  return retry(() => {
    const horiz = Math.random() < 0.5, v = val(8, 30), a = horiz ? 0 : val(25, 65);
    const H = v * Math.cos(rad(a)), V0 = v * Math.sin(rad(a));
    const tmax = horiz ? 2.5 : (2 * V0) / g * 0.95, t = val(0.4, Math.max(0.5, tmax));
    if (t > tmax) return null;
    const Vt = V0 - g * t, sp = Math.hypot(H, Vt), ang = deg(Math.atan(Math.abs(Vt) / H)), dir = Vt >= 0 ? "above" : "below";
    if (Math.abs(Vt) < 0.3) return null;
    const lead = horiz ? `A ball is launched horizontally at ${S(v)} ${MS} from a high cliff.` : `A ball is launched at ${S(v)} ${MS} at ${S(a)}° above the horizontal from level ground.`;
    const steps = [horiz ? `Up positive. ${vH} = ${S(v)} ${MS} (constant)` : `Up positive. ${vH} = ${S(v)} cos ${S(a)}° = ${S(H)} ${MS} (constant); ${vV} at launch = ${S(v)} sin ${S(a)}° = ${S(V0)} ${MS}`,
      `${vV} = ${horiz ? "0" : S(V0)} + (−9.80)(${S(t)}) = ${S(Vt)} ${MS} (${Vt >= 0 ? "upwards" : "downwards"})`];
    const pic = fig(velTriangle({ down: Vt < 0 }));
    if (Math.random() < 0.55) return { skill: "velat", html: `${lead} ${NOAIR} Find its speed ${S(t)} s after launch.`, unit: MS, answer: sp, sf: 3,
      traps: [{ value: Math.abs(Vt), msg: "That's only the vertical component. Combine it with v<sub>H</sub> using Pythagoras." }, { value: H + Math.abs(Vt), msg: "The components are perpendicular: use Pythagoras, not addition." }],
      solution: [...steps, `${pic}${i("v")} = √(${S(H)}<sup>2</sup> + ${S(Math.abs(Vt))}<sup>2</sup>) = ${S(sp)} ${MS}`] };
    return { skill: "velat", html: `${lead} ${NOAIR} ${S(t)} s after launch, what angle does its velocity make with the horizontal? (Give the size of the angle; the solution says whether it is above or below.)`, unit: "°", answer: ang, sf: 3,
      traps: [{ value: 90 - ang, msg: "That's the angle to the vertical. tan θ = v<sub>V</sub> ⁄ v<sub>H</sub> for the angle to the horizontal." }],
      solution: [...steps, `${pic}tan ${th} = ${frac(S(Math.abs(Vt)), S(H))}, so ${th} = ${S(ang)}° ${dir} the horizontal`] };
  });
}

// ---------- launch angle, speed and height ----------
const ANGLE_MC = [
  { html: `A projectile is launched and lands at the same height. Ignoring air resistance, which launch angle gives the greatest range for a given launch speed?`, options: ["45°", "30°", "60°", "90°"], why: ["", "A lower angle gives more horizontal speed but much less time in the air.", "A higher angle gives more time in the air but much less horizontal speed.", "Straight up gives zero range."], sol: ["Range = v<sub>H</sub> × time of flight. Raising the angle increases the time of flight (bigger v<sub>V</sub>) but decreases v<sub>H</sub>. At 45° the two components are equal and their product, and so the range, is greatest."] },
  { html: `A projectile is launched and lands at the same height, ignoring air resistance. At the same launch speed, a projectile launched at 25° lands in the same place as one launched at…`, options: ["65°", "50°", "35°", "75°"], why: ["", "That's double the angle. The other angle adds to 90° with 25°.", "Angles with the same range add to 90°.", "Angles with the same range add to 90°, not 100°."], sol: ["Complementary angles (θ and 90° − θ) give the same range when the projectile lands at its launch height: 90° − 25° = 65°. The steeper shot goes higher and stays up longer but moves sideways more slowly."] },
  { html: `A ball is launched at the same angle but with twice the launch speed (same launch and landing height, no air resistance). What happens to its time of flight?`, options: ["It doubles", "It stays the same", "It quadruples", "It halves"], why: ["", "Doubling the speed doubles v<sub>V</sub>, which controls the time of flight.", "That's what happens to the range and maximum height (both depend on v²).", "A faster launch stays up longer, not shorter."], sol: ["Time of flight = 2v<sub>V</sub> ⁄ g and v<sub>V</sub> = v sin θ, so doubling v doubles the time of flight. (The range and maximum height both quadruple.)"] },
  { html: `Ignoring air resistance, a ball is launched horizontally. Which change makes it stay in the air longer?`, options: ["Launching it from higher up", "Launching it faster", "Using a heavier ball", "None of these change the time"], why: ["", "Launched horizontally, the speed is all horizontal: it doesn't change the vertical motion.", "g is the same for all masses (ignoring air resistance).", "The launch height does change it: t = √(2h ⁄ g)."], sol: ["Launched horizontally, v<sub>V</sub> starts at zero, so the time to fall depends only on the height: t = √(2h ⁄ g). A greater height means a longer time."] },
  { html: `A shot-putter releases the shot about 2 m above the ground, where it lands. Compared with 45°, the launch angle for maximum range is…`, options: ["less than 45°", "exactly 45°", "more than 45°", "90°"], why: ["", "45° is best only when the projectile lands at its launch height.", "A higher angle wastes speed on height the shot already has.", "That gives zero range."], sol: ["When the launch is above the landing height, the projectile already has extra time to fall, so it pays to put more of the speed into the horizontal component: the best angle is less than 45°. The greater the launch height, the smaller the best angle."] },
  { html: `The launch angle is increased from 30° to 60° at the same speed (launched and landing at the same height, ignoring air resistance). What happens to the maximum height?`, options: ["It increases", "It stays the same", "It decreases", "It doubles exactly"], why: ["", "The range stays the same for these complementary angles, but not the height.", "A steeper launch has a bigger v<sub>V</sub>, so it rises higher.", "Max height depends on (v sin θ)², and sin² 60° ⁄ sin² 30° = 3, not 2."], sol: ["Maximum height depends on v<sub>V</sub> = v sin θ. At 60°, v<sub>V</sub> is bigger than at 30°, so it rises higher (three times as high: (sin 60°)² ⁄ (sin 30°)² = 3)."] },
];
function angleMCQ() { const q = pick(ANGLE_MC); return mc({ skill: "anglemc", html: q.html, options: q.options, why: q.why, solution: q.sol }); }
function compAngleQ() {
  return retry(() => {
    const a = pick([15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70, 75]) + pick([0, 0.5]), v = val(10, 30);
    return { skill: "compangle", html: `A ball launched at ${S(v)} ${MS} at ${a}° above the horizontal lands at its launch height. ${NOAIR} At what other launch angle, with the same speed, would it land in exactly the same place?`, unit: "°", answer: 90 - a, sf: null, tol: 0.003,
      traps: [{ value: 180 - a, msg: "The angles that give the same range add to 90°, not 180°." }, { value: 2 * a, msg: "The other angle is 90° − θ." }],
      solution: [`Launch angles that add to 90° (complementary angles) give the same range when the launch and landing heights are equal.`, `90° − ${a}° = ${90 - a}°`, trajectoryNote(v, a)] };
  });
}
function trajectoryNote(v, a) { return fig(trajectories([{ v, th: a, label: `${a}°`, col: "amber" }, { v, th: 90 - a, label: `${90 - a}°`, col: "teal" }]), "Same speed, complementary angles: same range, different heights and flight times."); }
function rangeGivenTQ() {
  return retry(() => {
    const v = val(10, 22), a = val(25, 50), h = val(1.5, 2.3), V = v * Math.sin(rad(a)), H = v * Math.cos(rad(a));
    const T = (V + Math.sqrt(V * V + 2 * g * h)) / g, Tg = roundSF(T, 3);
    return { skill: "rangeT", html: `A shot put is released ${S(h)} m above the ground at ${S(v)} ${MS} at ${S(a)}° above the horizontal. It is in the air for ${S(Tg)} s. ${NOAIR} How far does it travel horizontally?`, unit: "m", answer: H * Tg, sf: 3,
      traps: [{ value: v * Tg, msg: "Horizontally use v<sub>H</sub> = v cos θ." }, { value: H * (2 * V) / g, msg: "The flight time is given (the launch and landing heights differ), so use it directly." }],
      solution: [`The flight time is given, so you don't need the vertical motion.`, `${vH} = ${S(v)} cos ${S(a)}° = ${S(H)} ${MS}, constant`, `range = ${vH}${i("t")} = ${S(H)} × ${S(Tg)} = ${S(H * Tg)} m`] };
  });
}

// ---------- multi-image representations ----------
function multiQ() {
  return retry(() => {
    const k = pick(["vh", "g", "err"]), dt = pick([0.02, 0.025, 0.04, 0.05]), n = pick([5, 6, 8, 10]);
    if (k === "vh") { const gap = val(2, 9); return { skill: "multi", html: `A multi-image photograph of a ball launched horizontally was taken with images every ${dt} s. Neighbouring images are ${S(gap)} cm apart horizontally all the way across. Find the ball's horizontal velocity in ${MS}.`, unit: MS, answer: gap / 100 / dt, sf: 3,
      traps: [{ value: gap / dt, msg: "Convert cm to m first (÷ 100)." }, { value: (gap / 100) * dt, msg: "Velocity = distance ÷ time." }],
      solution: [`Equal horizontal spacing means ${vH} is constant.`, `${vH} = ${frac(`${S(gap / 100)} m`, `${dt} s`)} = ${S(gap / 100 / dt)} ${MS}`] }; }
    const t = n * dt, gExp = roundSF(g * rnd.sf(0.93, 1.07, 3), 3), d = 0.5 * gExp * t * t, dcm = roundSF(d * 100, 3), gcalc = (2 * dcm / 100) / (t * t);
    if (k === "g") return { skill: "multi", html: `In a multi-image photograph taken every ${dt} s, a ball is dropped from rest; the first image is taken at the instant it is released. It falls ${S(dcm)} cm between the first image and the image ${n} intervals later.${fig(twoBalls(7, dt))} Calculate the acceleration due to gravity from this data.`, unit: MS2, answer: gcalc, sf: 3,
      traps: [{ value: (2 * dcm) / (t * t), msg: "Convert cm to m first (÷ 100)." }, { value: (dcm / 100) / (t * t), msg: "s = ½at², so a = 2s ⁄ t²." }],
      solution: [`Down positive. Time: ${i("t")} = ${n} × ${dt} = ${S(t)} s; distance ${i("s")} = ${S(dcm / 100)} m; from rest at the first image, ${v0} = 0`, `${i("s")} = ½${i("at")}<sup>2</sup>, so ${i("a")} = ${frac(`2${i("s")}`, `${i("t")}<sup>2</sup>`)} = ${frac(`2 × ${S(dcm / 100)}`, `${S(t)}<sup>2</sup>`)} = ${S(gcalc)} ${MS2}`] };
    const gm = roundSF(g * rnd.sf(0.9, 1.1, 3), 3); if (Math.abs(gm - 9.8) < 0.05) return null;
    return { skill: "multi", html: `Students analysing a multi-image photograph obtain ${S(gm)} ${MS2} for the acceleration due to gravity. The accepted value is 9.80 ${MS2}. Calculate their percentage error (size only).`, unit: "%", answer: (Math.abs(gm - 9.8) / 9.8) * 100, sf: null, tol: 0.02,
      traps: [{ value: (Math.abs(gm - 9.8) / gm) * 100, msg: "Divide by the accepted value, 9.80, not the measured value." }],
      solution: [`% error = ${frac("|measured − accepted|", "accepted")} × 100`, `= ${frac(`|${S(gm)} − 9.80|`, "9.80")} × 100 = ${num((Math.abs(gm - 9.8) / 9.8) * 100, 2)}%`] };
  });
}
const MONKEY_MC = [
  { html: `A dart is aimed directly at a monkey hanging from a branch. The monkey lets go at the instant the dart is fired. Ignoring air resistance, what happens (assuming the dart reaches the monkey's line before either hits the ground)?`, options: ["The dart hits the monkey", "The dart passes below the monkey", "The dart passes above the monkey", "It depends on the dart's speed"], why: ["", "Both fall the same distance in the same time, so the dart stays in line with the monkey.", "The monkey falls exactly as far as the dart does, so it doesn't escape upwards.", "Any speed works (as long as the dart reaches the monkey before they hit the ground): both fall ½gt² in the same time."], sol: ["Without gravity the dart would fly along the line of aim and hit the monkey. With gravity both the dart and the monkey fall ½gt² below where they would have been, so the dart still hits."] },
  { html: `In a multi-image photograph of a projectile, the vertical gaps between images grow as it falls. What does this show?`, options: ["The projectile accelerates downwards", "The horizontal velocity is increasing", "The acceleration is increasing", "Air resistance is acting"], why: ["", "The horizontal gaps show the horizontal velocity; the vertical gaps show the vertical motion.", "Gaps growing by the same amount each time show a constant acceleration.", "Growing gaps happen with or without air resistance: they show gravity speeding it up."], sol: ["Equal time intervals with growing vertical distances mean the vertical velocity is increasing: the projectile accelerates downwards at a constant 9.80 m s⁻² (the gaps grow by equal amounts)."] },
];
function monkeyMCQ() { const q = pick(MONKEY_MC); return mc({ skill: "monkey", html: q.html, options: q.options, why: q.why, solution: q.sol }); }

// ---------- drag and terminal velocity ----------
const DRAG_MC = [
  { html: `How does the drag force on a moving body change if its speed increases (other things unchanged)?`, options: ["It increases", "It decreases", "It stays the same", "It becomes zero"], why: ["", "Faster movement through the medium means more collisions with the medium each second.", "Drag depends strongly on speed.", "Drag is only zero when the body isn't moving relative to the medium."], sol: ["A faster body pushes more of the medium aside each second, harder, so the drag force increases with speed."] },
  { html: `A skydiver spreads out (larger cross-sectional area) instead of diving head first. What happens to the drag force at the same speed?`, options: ["It increases", "It decreases", "It stays the same", "It reverses direction"], why: ["", "A larger area pushes more air out of the way.", "Area does affect drag.", "Drag always opposes the motion."], sol: ["A larger cross-sectional area means the body collides with more of the medium each second, so the drag force is larger at the same speed."] },
  { html: `The same ball moves at the same speed through water and through air. Where is the drag force greater, and why?`, options: ["In water, because water is denser", "In air, because air is less dense", "The same, because the ball and speed are the same", "In air, because air is a gas"], why: ["", "A less dense medium gives less drag.", "Drag also depends on the density of the medium.", "Being a gas means fewer particles per volume, so less drag."], sol: ["Water is much denser than air, so the ball collides with much more mass of medium each second: the drag force is greater in water."] },
  { html: `A skydiver falls at terminal velocity. Which statement is correct?`, options: ["The drag force equals the weight, so the net force is zero", "The net force is downwards", "The skydiver's weight is zero", "The drag force is greater than the weight"], why: ["", "If there were a net downward force the skydiver would still be speeding up.", "Weight doesn't change: drag has grown to match it.", "Then the skydiver would slow down."], sol: ["At terminal velocity the drag force has grown until it equals the weight in size. The net force is zero, so the acceleration is zero and the velocity is constant (Newton's first law)."] },
  { html: `Why does a racing car have a maximum speed on a straight track, even at full throttle?`, options: ["Drag increases with speed until it balances the maximum driving force", "The engine stops working at high speed", "Its mass increases with speed", "Friction with the road becomes zero"], why: ["", "The engine still provides its maximum driving force.", "Its mass doesn't change.", "That would make the car skid, not set its top speed."], sol: ["As speed rises, air resistance rises. At top speed the drag (plus other resistance) equals the maximum driving force, so the net force is zero and the car stops accelerating: a terminal velocity."] },
  { html: `Just after a skydiver jumps from a plane (still slow), how does their acceleration compare with g?`, options: ["Almost equal to g, then decreasing", "Zero", "Greater than g", "Equal to g the whole way down"], why: ["", "They speed up straight away: weight is the only significant force at first.", "Drag opposes the motion, so it can only reduce the acceleration.", "Drag grows with speed, so the acceleration gets smaller until it reaches zero."], sol: ["At first the speed is low, so drag is small and the acceleration is close to 9.80 m s⁻². As speed rises, drag grows, the net force shrinks and so does the acceleration, until it is zero at terminal velocity."] },
];
function dragMCQ() { const q = pick(DRAG_MC); return mc({ skill: "dragmc", html: q.html, options: q.options, why: q.why, solution: q.sol }); }
// ---------- air resistance and projectiles ----------
const AIR_MC = [
  { html: `How does air resistance affect the horizontal component of a projectile's velocity?`, options: ["It decreases during the flight", "It stays constant", "It increases", "It becomes zero at the top"], why: ["", "That's only true without air resistance.", "Drag opposes motion, so it can only slow the projectile.", "It decreases gradually, but isn't zero at the top."], sol: ["Drag acts opposite to the velocity, so it has a horizontal component pointing backwards. That decelerates the projectile horizontally, so v<sub>H</sub> decreases throughout the flight."] },
  { html: `Compared with the same launch with no air resistance, what happens to the maximum height and range when air resistance acts?`, options: ["Both decrease", "Both increase", "Height decreases but range is unchanged", "Height is unchanged but range decreases"], why: ["", "Drag removes energy: it can only reduce them.", "Drag acts horizontally too, so the range also decreases.", "On the way up, drag adds to gravity in slowing the rise, so the height also decreases."], sol: ["On the way up, drag acts downwards as well as backwards, so the projectile slows more quickly and reaches a lower maximum height. It also loses horizontal speed throughout, so the range is shorter. The path is no longer a symmetrical parabola: it comes down more steeply."] },
  { html: `With air resistance, how does the time for a projectile to rise to its maximum height compare with the time to fall back down?`, options: ["The time to fall is longer than the time to rise", "They are equal", "The time to rise is longer", "It depends only on the launch angle"], why: ["", "That's only true without air resistance.", "On the way up drag adds to gravity (bigger deceleration); on the way down it opposes gravity (smaller acceleration).", "Air resistance changes the comparison whatever the angle."], sol: ["Rising, drag acts downwards with gravity, so the projectile decelerates at more than 9.80 m s⁻² and the rise is quick. Falling, drag acts upwards against gravity, so it accelerates at less than 9.80 m s⁻² and the fall takes longer."] },
  { html: `With air resistance, what is the size of a projectile's vertical acceleration on the way up?`, options: ["More than 9.80 m s⁻²", "Exactly 9.80 m s⁻²", "Less than 9.80 m s⁻²", "Zero"], why: ["", "That's without air resistance.", "That's on the way down, when drag acts upwards.", "Gravity still acts."], sol: ["On the way up the projectile moves upwards, so drag points downwards, the same way as weight. The net downward force is bigger than the weight, so the deceleration is more than 9.80 m s⁻²."] },
  { html: `A golf ball has dimples. What is their main purpose?`, options: ["To reduce drag so the ball travels further", "To make the ball heavier", "To increase drag so the ball stops quickly", "To make the ball spin less"], why: ["", "Dimples remove material, if anything.", "Golfers want distance, not less.", "Dimples are about the airflow around the ball."], sol: ["Dimples make a thin turbulent layer of air cling to the ball, which shrinks the low-pressure wake behind it and reduces drag. With backspin they also help produce lift. This is an example of scientists and engineers using aerodynamics (shape, texture and spin) to change a projectile's path."] },
];
function airMCQ() { const q = pick(AIR_MC); return mc({ skill: "airmc", html: q.html, options: q.options, why: q.why, solution: q.sol }); }

// ---------- putting it together: sport contexts ----------
function sportQ() {
  return retry(() => {
    const c = pick(["tennis", "golf", "basketball"]);
    if (c === "tennis") { const kmh = val(70, 95), h = val(2.3, 2.9), V = kmh / 3.6, T = Math.sqrt((2 * h) / g), k = pick(["r", "angle"]);
      const lead = `A tennis player serves the ball horizontally at ${S(kmh)} km h${u("^-1")} from ${S(h)} m above the court. ${NOAIR}`;
      if (k === "r") return { skill: "sport", html: `${lead} How far does the ball travel horizontally before it hits the court?`, unit: "m", answer: V * T, sf: 3,
        traps: [{ value: kmh * T, msg: "Convert km h⁻¹ to m s⁻¹ first (÷ 3.6)." }], solution: [`Down positive. ${S(kmh)} ÷ 3.6 = ${S(V)} ${MS} horizontally; vertically ${v0} = 0, ${i("a")} = 9.80 ${MS2}`, `${i("t")} = √(${frac(`2 × ${S(h)}`, "9.80")}) = ${S(T)} s`, `range = ${S(V)} × ${S(T)} = ${S(V * T)} m`] };
      const vy = g * T; return { skill: "sport", html: `${lead} At what angle below the horizontal is the ball moving when it hits the court?`, unit: "°", answer: deg(Math.atan(vy / V)), sf: 3,
        traps: [{ value: deg(Math.atan(V / vy)), msg: "tan θ = v<sub>V</sub> ⁄ v<sub>H</sub> for the angle to the horizontal." }], solution: [`Down positive. ${vH} = ${S(V)} ${MS}; ${i("t")} = √(${frac(`2 × ${S(h)}`, "9.80")}) = ${S(T)} s`, `${vV} = 0 + 9.80 × ${S(T)} = ${S(vy)} ${MS} down`, `tan ${th} = ${frac(S(vy), S(V))}, ${th} = ${S(deg(Math.atan(vy / V)))}° below the horizontal`] }; }
    if (c === "golf") { const v = val(30, 60), a = val(12, 40), V = v * Math.sin(rad(a)), H = v * Math.cos(rad(a)), T = (2 * V) / g;
      return { skill: "sport", html: `A golf ball leaves the tee at ${S(v)} ${MS} at ${S(a)}° above the horizontal and lands on the fairway at the same height. ${NOAIR} How far down the fairway does it land?`, unit: "m", answer: H * T, sf: 3,
        traps: [{ value: v * T, msg: "Horizontally use v<sub>H</sub> = v cos θ." }], solution: [`Up positive. ${vH} = ${S(v)} cos ${S(a)}° = ${S(H)} ${MS}, ${vV} = ${S(v)} sin ${S(a)}° = ${S(V)} ${MS}`, `It leaves with +${vV} and lands with −${vV}: ${i("t")} = ${frac(`2 × ${S(V)}`, "9.80")} = ${S(T)} s`, `range = ${S(H)} × ${S(T)} = ${S(H * T)} m (real golf balls go less far: air resistance)`] }; }
    const v = val(7, 9.5), a = val(45, 58), V = v * Math.sin(rad(a)), t = val(0.3, (V / g) * 0.9), vv = V - g * t, H = v * Math.cos(rad(a));
    return { skill: "sport", html: `A basketball is released at ${S(v)} ${MS} at ${S(a)}° above the horizontal. ${NOAIR} How fast is it moving ${S(t)} s after release?`, unit: MS, answer: Math.hypot(H, vv), sf: 3,
      traps: [{ value: Math.abs(vv), msg: "Combine both components with Pythagoras." }], solution: [`Up positive. ${vH} = ${S(v)} cos ${S(a)}° = ${S(H)} ${MS}; ${vV} = ${S(V)} + (−9.80)(${S(t)}) = ${S(vv)} ${MS}`, `${i("v")} = √(${S(H)}<sup>2</sup> + ${S(vv)}<sup>2</sup>) = ${S(Math.hypot(H, vv))} ${MS}`] };
  });
}

export const GENERATORS = { vecadd: vecAddQ, deltav: deltaVQ, suvat: suvatQ, pathmc: pathMCQ, indep: indepQ, comp: compQ, horiz: horizQ, ang: angQ, velat: velAtQ, anglemc: angleMCQ, compangle: compAngleQ, rangeT: rangeGivenTQ, multi: multiQ, monkey: monkeyMCQ, dragmc: dragMCQ, airmc: airMCQ, sport: sportQ };

// ---------- lessons ----------
// Writing style (Version B, chosen by Angus): plain words first, the physics word straight after. Short sentences,
// one idea each. "words" lists the terms a lesson relies on; exam() gives the wording SACE rewards.
const eqs = `<table class="data"><caption>Constant acceleration formulae (your formula sheet)</caption><thead><tr><th>Formula</th><th>Leaves out</th></tr></thead><tbody>
  <tr><td>${vec("v")} = ${vec("v", "0")} + ${vec("a")}${i("t")}</td><td>${i("s")}</td></tr><tr><td>${vec("s")} = ${vec("v", "0")}${i("t")} + ½${vec("a")}${i("t")}<sup>2</sup></td><td>${i("v")}</td></tr><tr><td>${i("v")}<sup>2</sup> = ${v0}<sup>2</sup> + 2${i("as")}</td><td>${i("t")}</td></tr></tbody></table>`;
const cases = `<table class="data"><caption>The three types of launch</caption><thead><tr><th></th><th>Launched horizontally</th><th>At an angle, lands at launch height</th><th>At an angle, from a height</th></tr></thead><tbody>
  <tr><td>Starting up-and-down velocity (${v0})</td><td>0</td><td>${i("v")} sin ${th} up</td><td>${i("v")} sin ${th} up</td></tr>
  <tr><td>Time of flight</td><td>${i("s")} = ½${i("at")}<sup>2</sup> with the height</td><td>2 × time to the top (${vV} = 0 at the top)</td><td>usually given in the question</td></tr>
  <tr><td>Maximum height</td><td>the launch height</td><td>${i("v")}<sup>2</sup> = ${v0}<sup>2</sup> + 2${i("as")} with ${vV} = 0</td><td>higher above the ground than the same launch from ground level (not calculated in this course)</td></tr>
  <tr><td>Range</td><td colspan="3">range = ${vH} × time of flight, because ${vH} doesn't change</td></tr></tbody></table>`;

export const UNIT = {
  id: "s2-projectile", course: "S2", number: "1.1", title: "Projectile motion",
  blurb: "Topic 1: Motion and relativity. How gravity shapes the path of anything thrown, kicked or launched, and how the air changes it. Assessed in SAT 1 and the Practical Design Investigation.",
  intentions: [
    "Use vectors and the constant acceleration formulae to describe motion.",
    "Treat a projectile's sideways (horizontal) motion and its up-and-down (vertical) motion separately.",
    "Calculate how long a projectile is in the air, how high it goes, how far it travels and its velocity.",
    "Explain how the launch angle, speed and height change a projectile's flight, using diagrams and multi-images.",
    "Explain drag, terminal velocity and how air resistance changes a projectile's flight.",
  ],
  lessons: [
    { id: "vectors", title: "Vectors and constant acceleration", li: [0], solo: "U", outline: [0, 1, 8], skills: ["vecadd", "deltav", "suvat"],
      sc: ["I can add and subtract two vectors at right angles to find the size and direction of the result.", "I can choose the right constant acceleration formula and use it with a stated sign convention."],
      words: [["Vector", `A quantity with a size and a direction, like 20 ${MS} north.`], ["Scalar", `A quantity with a size only, like a speed of 20 ${MS} or a time of 3.0 s.`], ["Magnitude", "The size of a vector, without its direction."], ["Resultant", "The single vector you get when you add vectors together."], ["Displacement", `How far, and in which direction, something ends up from where it started (${i("s")}).`]],
      notes: `
<p>Some quantities need a direction to make sense. "20 ${MS}" doesn't tell you where a car is heading, but "20 ${MS} north" does. Quantities with a direction are <b>vectors</b>: displacement, velocity and acceleration. Quantities with no direction, like distance, speed and time, are <b>scalars</b>.</p>
<p>On your formula sheet, an arrow on a symbol means the vector (${vec("v")}). The symbol without an arrow (${i("v")}) means just its size, called its <b>magnitude</b>.</p>
<h3>Adding vectors</h3>
<p>Draw the first arrow. Start the second arrow where the first one ends (<b>head to tail</b>). The answer, called the <b>resultant</b>, is the arrow from the very start to the very end.</p>
${fig(velTriangle({ hLab: "35.0 m s⁻¹ east", vLab: "220 m s⁻¹ north", rLab: "resultant", down: false, ratio: 0.85 }), "Two arrows at right angles, drawn head to tail, make a right-angled triangle.")}
<p>When the two arrows are at right angles, they make a right-angled triangle, so:</p>
<ul><li>use <b>Pythagoras</b> for the size of the resultant</li><li>use <b>tan</b> for its angle, and say which direction you measured from, for example "9.04° east of north".</li></ul>
<p>You can also use a <b>scale diagram</b>. Draw each arrow to scale (for example 1 cm for every 10 ${MS}), then measure the resultant with a ruler and its angle with a protractor.</p>
<h3>Subtracting vectors</h3>
<p>The change in velocity is the final velocity minus the starting velocity: Δ${vec("v")} = ${vec("v")} − ${vec("v", "0")}. To subtract a vector, flip it around and add it: Δ${vec("v")} = ${vec("v")} + (−${vec("v", "0")}).</p>
${fig(deltaV(), `Flip ${vec("v", "0")} around and add it to ${vec("v")} to find the change in velocity, Δ${vec("v")}.`)}
<p>So velocity can change even when speed doesn't. A car going round a corner at a steady 15 ${MS} has changed direction, so its velocity has changed.</p>
<h3>The three formulae</h3>
<p>When acceleration is constant, three formulae on your sheet connect five quantities: displacement ${i("s")}, starting velocity ${v0}, final velocity ${i("v")}, acceleration ${i("a")} and time ${i("t")}. Each formula leaves one quantity out. Pick the one that leaves out the quantity you don't know and don't need.</p>
<p>For motion in a straight line, choose one direction to be positive and give every quantity a + or − sign to match. This choice is your <b>sign convention</b>. ${i("v")}<sup>2</sup> = ${v0}<sup>2</sup> + 2${i("as")} has no arrows on the sheet because it uses sizes only, but you still give ${i("s")} and ${i("a")} their signs.</p>
${eqs}
${exam(`State your sign convention in your first line: "Taking up as positive, ${v0} = +14.0 ${MS} and ${i("a")} = −9.80 ${MS2}."`)}`,
      example: { q: `A ball is thrown straight up at 14.0 ${MS}. Find its maximum height. ${NOAIR}`, steps: [`Up positive: ${v0} = +14.0 ${MS}, ${i("a")} = −9.80 ${MS2}, and ${i("v")} = 0 at the top. We don't know or need ${i("t")}, so use the formula without it.`, `${i("v")}<sup>2</sup> = ${v0}<sup>2</sup> + 2${i("as")}: 0 = 14.0<sup>2</sup> + 2(−9.80)${i("s")}`, `${i("s")} = 10.0 m above the launch point`] },
      learned: `To add vectors, put them <b>head to tail</b>. When they're at right angles, use Pythagoras for the size and tan for the direction. Choosing a positive direction lets you use the formulae with ordinary + and − signs. Projectile motion uses both of these skills together.` },
    { id: "independence", title: "Horizontal and vertical motion are independent", li: [1], solo: "U", outline: [5, 6, 10, 11], skills: ["pathmc", "indep"],
      sc: [`I can explain why a projectile's sideways speed (${vH}) stays the same when there's no air resistance.`, "I can draw arrows for the velocity, acceleration and force at any point on a projectile's path."],
      words: [["Projectile", "Anything thrown, kicked or launched that then flies with only gravity acting on it."], ["Velocity", `Speed with a direction, like 12 ${MS} upwards.`], ["Component", `One part of a velocity. Any velocity can be split into a sideways part, ${vH} (H for horizontal), and an up-and-down part, ${vV} (V for vertical).`], ["Acceleration", "How quickly the velocity changes each second."], ["Weight", "The force of gravity on an object. It always points straight down."]],
      notes: `
<p>Once a ball leaves your hand, only one force acts on it (if we ignore the air): its <b>weight</b>. Weight points straight down and is the same size for the whole flight.</p>
<p>Because the force never changes, the acceleration never changes either. A projectile always accelerates at <b>9.80 ${MS2} downwards</b>: on the way up, at the very top, and on the way down.</p>
<h3>The key idea</h3>
<p>Gravity pulls <b>down</b>. It doesn't push or pull sideways at all. So:</p>
<ul>
  <li><b>Sideways</b>, nothing speeds the ball up or slows it down. Its sideways speed, ${vH}, stays the same for the whole flight.</li>
  <li><b>Up and down</b>, gravity changes the speed by 9.80 ${MS} every second.</li>
</ul>
${fig(twoBalls(), "Two balls let go at the same moment: one dropped, one pushed sideways. They're at the same height in every image, so the sideways push didn't change how they fall. The pushed ball moves the same distance sideways between images, so v<sub>H</sub> doesn't change.")}
<p>So a projectile is really <b>two simple motions at the same time</b>: a steady glide sideways and a fall up-and-down. We work them out separately.</p>
<p>The one thing they share is <b>time</b>. The ball spends exactly as long moving sideways as it does moving up and down. Time is the link between the two halves of every projectile problem.</p>
${exam(`"The only force is weight, which acts vertically. There is no horizontal force, so there is no horizontal acceleration and ${vH} is constant."`)}
<h3>Drawing arrows on the path</h3>
${fig(pathVectors({ comps: true }), "Orange: velocity. Grey: the sideways part, which never changes. Teal: the up-and-down part, which shrinks to zero at the top (C) and then grows downwards. Red: acceleration, the same everywhere.")}
<ul>
  <li><b>Velocity</b> points the way the ball is moving at that moment, along the curve. (The exam word for "along the curve" is <b>tangent</b> to the path.)</li>
  <li><b>Displacement</b> points in a straight line from the launch point to where the projectile is now. It is not along the curve.</li>
  <li><b>Acceleration</b> and <b>force</b> always point straight down, with the same length everywhere.</li>
  <li><b>Displacement</b> is a vector too: an arrow from the launch point to where the projectile is now. Its sideways part is the distance across; its up-and-down part is the height above or below the launch point.</li>
  <li><b>At the top</b> the ball has stopped going up (${vV} = 0), but it's still moving sideways, so its velocity is <b>not</b> zero. Its acceleration isn't zero either: gravity never switches off.</li>
</ul>`,
      example: { q: `A ball is launched horizontally at 4.00 ${MS}. Where is it 0.200 s later? ${NOAIR}`, steps: [`Up positive. Split it into sideways and up-and-down.`, `<b>Sideways:</b> steady speed, so distance = speed × time. ${i("s")} = ${vH}${i("t")} = 4.00 × 0.200 = 0.800 m`, `<b>Up and down:</b> it starts with no up-and-down speed (${v0} = 0) and falls, so ${i("a")} = −9.80 ${MS2}. ${i("s")} = ½(−9.80)(0.200)<sup>2</sup> = −0.196 m`, `It is 0.800 m across and 0.196 m below where it started (the minus sign means below).`] },
      learned: `Gravity only pulls down, so <b>a projectile glides sideways at a steady speed while it falls</b>, and the two motions don't affect each other. Time links them. Every projectile problem in this subtopic is built on this idea.` },
    { id: "components", title: "Resolving the launch velocity", li: [1], solo: "M", outline: [7], skills: ["comp"],
      sc: [`I can split a velocity into its components using ${vH} = ${i("v")} cos ${th} and ${vV} = ${i("v")} sin ${th}.`, "I can put two components back together to find the size and direction of a velocity."],
      words: [["Component", `The sideways part (${vH}) or the up-and-down part (${vV}) of a velocity.`], ["Resolve", "Split a velocity into its two components."], ["Horizontal", "Sideways, level with the ground."], ["Vertical", "Straight up or straight down."], [`Launch angle, ${th}`, "The angle the launch velocity makes with the horizontal (measured up from the ground)."]],
      notes: `
<p>To work out the sideways and up-and-down motions separately, you first need to know how much of the launch speed goes each way. Splitting a velocity into these two parts is called <b>resolving</b> it, and the two parts are its <b>components</b>.</p>
<p>From your formula sheet: ${vH} = ${i("v")} cos ${th} and ${vV} = ${i("v")} sin ${th}, where ${th} is the angle measured up from the horizontal.</p>
${fig(velTriangle({ down: false }), "v is the long side (hypotenuse). v<sub>H</sub> is next to θ, so it uses cos. v<sub>V</sub> is opposite θ, so it uses sin.")}
<p><b>Why cos for sideways?</b> The launch velocity is the long side of a right-angled triangle (the hypotenuse). The sideways part sits next to the angle ${th} (the adjacent side), so it uses cos. The up-and-down part sits opposite ${th}, so it uses sin.</p>
<p>If a question gives the angle from the <b>vertical</b> instead, take it away from 90° first.</p>
<h3>Putting components back together</h3>
<p>To go the other way, use Pythagoras and tan: ${i("v")} = √(${vH}<sup>2</sup> + ${vV}<sup>2</sup>) and tan ${th} = ${frac(vV, vH)}.</p>
<p>A good habit: after resolving, put the components back together and check you get the original speed. Make sure your calculator is in <b>degrees</b>.</p>
<p>A steeper angle sends more of the speed upwards (a higher, longer flight) and less sideways (slower across the ground). At 45°, the two components are equal.</p>
${exam(`Show the formula with the numbers in: "${vH} = 18.0 cos 35.0° = 14.7 ${MS}". Markers give marks for working, not just the answer.`)}`,
      example: { q: `A soccer ball is kicked at 18.0 ${MS} at 35.0° above the horizontal. Find its components.`, steps: [`Sideways: ${vH} = 18.0 cos 35.0° = 14.7 ${MS}`, `Up and down: ${vV} = 18.0 sin 35.0° = 10.3 ${MS} upwards`, `Check: √(14.7<sup>2</sup> + 10.3<sup>2</sup>) = 18.0 ${MS}, the original speed.`] },
      learned: `Resolving splits one angled velocity into <b>two separate starting velocities</b>: ${vH} for the sideways motion and ${vV} for the up-and-down motion. It's the first line of every angled-launch problem.` },
    { id: "horizontal-launch", title: "Projectiles launched horizontally", li: [2], solo: "M", outline: [8, 12, 13, 15], skills: ["horiz", "indep"],
      sc: ["I can calculate how long a horizontally launched projectile is in the air from its launch height.", "I can calculate how far it travels and how fast it is moving downwards when it lands, sticking to one sign convention."],
      words: [["Launched horizontally", "Thrown straight out sideways, with no upward or downward speed at the start."], ["Time of flight", "How long the projectile is in the air."], ["Range", "How far it travels sideways before it lands."], ["Sign convention", "Your choice of which direction, up or down, counts as positive."]],
      notes: `
<p>"Launched horizontally" means thrown straight out sideways, like a ball rolling off a table. At the start there is <b>no up-and-down speed</b>: vertically, ${v0} = 0. All of the launch speed is sideways, so ${vH} equals the launch speed.</p>
<p>Up and down, the projectile simply falls from rest, exactly like something you drop.</p>
${fig(trajectories([{ v: 8, th: 0, h: 20, label: "", col: "amber" }]), "Thrown sideways from 20.0 m at 8.00 m s⁻¹: it lands 16.2 m out after 2.02 s.")}
<h3>How long is it in the air?</h3>
<p>The <b>time of flight</b> comes from the fall. Use ${vec("s")} = ${vec("v", "0")}${i("t")} + ½${vec("a")}${i("t")}<sup>2</sup> with ${v0} = 0. That leaves ${i("s")} = ½${i("at")}<sup>2</sup>, so ${i("t")} = √(${frac(`2${i("s")}`, i("a"))}). This rearranged version isn't on the formula sheet, so build it from the sheet each time.</p>
<h3>How far does it go?</h3>
<p>The <b>range</b> comes from the sideways motion. Sideways speed doesn't change, so range = ${vH}${i("t")}.</p>
<h3>Choosing up or down as positive</h3>
<p>You can pick either direction as positive, as long as you stick with it for the whole problem.</p>
<ul><li><b>Down positive</b> is handy for horizontal launches. Everything after launch moves down, so ${i("s")}, ${i("a")} and ${vV} are all positive.</li><li><b>Up positive</b> makes ${i("a")} = −9.80 ${MS2}, and the displacement and vertical velocity negative.</li></ul>
<p>Both give the same answer in words. Never mix them in one problem: ${i("s")} = +20.0 m with ${i("a")} = −9.80 ${MS2} gives a negative ${i("t")}<sup>2</sup>, which is impossible.</p>
${exam(`Start with a line like "Taking down as positive: ${v0} = 0, ${i("a")} = +9.80 ${MS2}, ${i("s")} = +20.0 m." Give final directions in words, for example "7.07 ${MS} downwards".`)}
${cases}`,
      example: { q: `A stone is thrown horizontally at 8.00 ${MS} from a cliff 20.0 m high. ${NOAIR} Find the time of flight and the range.`, steps: [`Down positive. Up and down: ${v0} = 0, ${i("a")} = 9.80 ${MS2}, ${i("s")} = 20.0 m`, `${i("t")} = √(${frac("2 × 20.0", "9.80")}) = 2.02 s`, `Sideways: range = 8.00 × 2.02 = 16.2 m from the base of the cliff`] },
      learned: `For a horizontal launch, <b>the height alone decides how long it's in the air</b>. The launch speed then decides how far it goes in that time. Throwing faster makes it land further away, but not sooner.` },
    { id: "angled-launch", title: "Angled launch to the same height", li: [2], solo: "M", outline: [8, 12, 14, 15], skills: ["ang", "comp"],
      sc: ["I can calculate the time to the top, the time of flight and the maximum height when a projectile lands at the same height it was launched from.", `I can calculate the range as ${vH} × time of flight.`],
      words: [["Maximum height", `The highest point of the flight, where the projectile stops going up for an instant (${vV} = 0).`], ["Time to the top", "How long it takes to reach the maximum height."], ["Symmetrical", "The same on both sides: the way down mirrors the way up."]],
      notes: `
<p>Now the projectile is launched at an angle and lands at the same height it started, like a golf ball on flat ground. First split the launch velocity: ${vH} = ${i("v")} cos ${th}, which stays the same, and ${vV} = ${i("v")} sin ${th}, which is the starting vertical velocity. Take <b>up as positive</b>, so ${i("a")} = −9.80 ${MS2}.</p>
${fig(pathVectors({ v: 16, th: 50, comps: true, showA: false }), "Without air resistance the path is symmetrical: the time up equals the time down.")}
<h3>Time to the top</h3>
<p>At the highest point the projectile stops going up for an instant, so ${vV} = 0 there. Use ${vec("v")} = ${vec("v", "0")} + ${vec("a")}${i("t")} vertically: 0 = ${i("v")} sin ${th} − 9.80${i("t")}.</p>
<h3>Time of flight</h3>
<p>Without air resistance the flight is <b>symmetrical</b>: the way down mirrors the way up. So the total time is <b>twice the time to the top</b>. (Another way to see it: it leaves going up at ${vV} and lands going down at the same speed.)</p>
<h3>Maximum height</h3>
<p>Use ${i("v")}<sup>2</sup> = ${v0}<sup>2</sup> + 2${i("as")} vertically, with ${i("v")} = 0 at the top and ${v0} = ${i("v")} sin ${th}. This gives ${i("s")} = ${frac(`${vV}<sup>2</sup>`, "2 × 9.80")}.</p>
<h3>Range</h3>
<p>range = ${vH} × time of flight.</p>
<p><b>Two common mistakes:</b> using the launch speed instead of a component, and using the time to the top instead of the whole flight time.</p>
${exam(`Write "At maximum height ${vV} = 0" whenever you use the top of the flight. It tells the marker why you've put 0 into the formula.`)}`,
      example: { q: `A golf ball is hit from level ground at 25.0 ${MS} at 35.0° and lands at the same height. ${NOAIR} Find its maximum height, time of flight and range.`, steps: [`Up positive. Components: ${vH} = 25.0 cos 35.0° = 20.5 ${MS}; ${vV} = 25.0 sin 35.0° = 14.3 ${MS}`, `${vV} = 0 at the top: 0 = 14.3<sup>2</sup> + 2(−9.80)${i("s")}, so ${i("s")} = 10.5 m`, `0 = 14.3 − 9.80${i("t")}: time to the top = 1.46 s, so time of flight = 2.93 s`, `range = ${vH}${i("t")} = 20.48 × 2.926 = 59.9 m (rounding first, 20.5 × 2.93, would give 60.1 m)`] },
      learned: `An angled launch is <b>an upward throw and a sideways glide happening together</b>. The up-and-down part (with ${vV} = 0 at the top) gives the time and the height. The sideways part turns that time into a distance.` },
    { id: "velocity-any-time", title: "Velocity at any moment", li: [2], solo: "R", outline: [9, 16], skills: ["velat"],
      sc: ["I can find both components of a projectile's velocity at any time after launch.", "I can combine them to give the size and direction of the velocity."],
      words: [["Instant", "One particular moment in time."], ["Direction of a velocity", "For a projectile, the angle above or below the horizontal that it is moving at."], ["Scale diagram", "A drawing where every arrow is a set length per unit, so you can measure the answer."]],
      notes: `
<p>To find how fast a projectile is going at a particular moment, and in which direction, put its two components back together.</p>
<ul><li>${vH} never changes.</li><li>${vV} at time ${i("t")} comes from ${vec("v")} = ${vec("v", "0")} + ${vec("a")}${i("t")}, using the up-and-down numbers only.</li></ul>
${fig(velTriangle({ down: true }), "On the way down, v<sub>V</sub> points down, so the velocity points below the horizontal.")}
<h3>Step by step</h3>
<ol><li>Sideways: ${vH} = ${i("v")} cos ${th} (or just the launch speed for a horizontal launch).</li>
<li>Up and down, up positive: ${vV} = ${i("v")} sin ${th} − 9.80${i("t")}. A positive answer means it's still going up. A negative answer means it's coming down.</li>
<li>Sketch the two components head to tail as a right-angled triangle.</li>
<li>Size: ${i("v")} = √(${vH}<sup>2</sup> + ${vV}<sup>2</sup>).</li>
<li>Direction: tan ${th} = ${frac(`|${vV}|`, vH)}. Say whether it's above or below the horizontal.</li></ol>
<p>You could also draw the triangle to scale and measure it (a <b>scale diagram</b>), but trigonometry is more precise, so it's what tests usually expect.</p>
<p>This lesson joins up three earlier ones: splitting into components (lesson 3), ${vH} staying the same while ${vV} changes (lesson 2), and adding vectors (lesson 1). The same steps give the velocity just before it lands.</p>
${exam(`Give both the size and the direction: "59.3 ${MS} at 6.84° below the horizontal". A size on its own is a speed, not a velocity.`)}`,
      example: { q: `A ball is launched horizontally at 58.9 ${MS} from a high platform and lands 0.721 s later. ${NOAIR} Find its velocity when it lands.`, steps: [`Down positive. Sideways: ${vH} = 58.9 ${MS} (doesn't change)`, `Up and down: ${vV} = 0 + 9.80 × 0.721 = 7.07 ${MS} down`, `Size: ${i("v")} = √(58.9<sup>2</sup> + 7.07<sup>2</sup>) = 59.3 ${MS}`, `Direction: tan ${th} = ${frac("7.07", "58.9")}, so ${th} = 6.84° below the horizontal`] },
      learned: `The velocity at any moment is <b>the steady ${vH} added to the changing ${vV}</b>. It always points along the path: above the horizontal on the way up, level at the top, below on the way down.` },
    { id: "angle-speed-height", title: "Launch angle, speed and height", li: [3], solo: "R", outline: [15, 17, 18, 19], skills: ["anglemc", "compangle", "rangeT"],
      sc: ["I can explain in words why 45° gives the greatest range when a projectile lands at its launch height.", "I can describe which pairs of launch angles give the same range.", "I can explain how launch height, speed and angle change the time of flight, maximum height and range, and calculate a range when the flight time is given."],
      words: [["Complementary angles", "Two angles that add to 90°, like 30° and 60°."], ["Trade-off", "When improving one thing makes another thing worse."], ["Qualitative", "Explained in words, without calculating."], ["Variable", "Something in an experiment that can change, like the launch angle or the range."]],
      notes: `
<p>Range = ${vH} × time of flight. Anything that changes the launch changes both of these, and the range depends on the balance between them.</p>
${fig(trajectories([{ v: 15, th: 30, label: "30°", col: "teal" }, { v: 15, th: 45, label: "45°", col: "amber" }, { v: 15, th: 60, label: "60°", col: "red" }]), "Same speed: 45° goes furthest, and 30° and 60° land in the same place.")}
<h3>Launch angle</h3>
<p>A steeper launch sends more of the speed upwards, so the projectile goes higher and stays up longer. But less speed goes sideways, so it moves across the ground more slowly. It's a <b>trade-off</b>.</p>
<ul><li>At <b>45°</b>, the sideways and upward parts are equal and the range is greatest (when it lands at the same height it was launched from).</li>
<li>Two angles that add to 90° (<b>complementary angles</b>, like 30° and 60°) give the same range. The steeper one stays up longer but moves sideways more slowly, and the two effects cancel exactly.</li></ul>
<h3>Launch speed</h3>
<p>Launching faster at the same angle increases both components. The projectile stays up longer, goes higher and travels further.</p>
<h3>Launch height</h3>
<p>Launching from higher up gives the projectile more time to fall, so it stays up longer and travels further. Its highest point is also higher above the ground, because the launch height is added on.</p>
<p>This changes the best angle. When the launch point is above the ground (a shot put or javelin leaves the hand at about head height), the best angle is <b>less than 45°</b>. The projectile already gets extra time in the air from the height, so it's better to put more of the speed into moving sideways. The higher the launch, the smaller the best angle.</p>
${fig(trajectories([{ v: 12, th: 45, h: 2.2, label: "45°", col: "amber" }, { v: 12, th: 40, h: 2.2, label: "40°", col: "teal" }]), "Launched 2.2 m above the ground at 12 m s⁻¹, a 40° launch (teal) goes slightly further than 45° (orange).")}
<h3>When the time of flight is given</h3>
<p>Some questions tell you how long the projectile is in the air, for example a launch from a height. Then you only need the sideways motion: range = ${vH}${i("t")}.</p>
<p>You can test all of this with a projectile launcher. Change one <b>variable</b> (the angle or the height), keep everything else the same, and measure the range. This is a common design for the Practical Design Investigation (PDI).</p>
${exam(`In "explain" questions, name both effects of the change: "A larger angle increases ${vV}, so the time of flight increases, but it decreases ${vH}, so the projectile moves sideways more slowly."`)}`,
      example: { q: `A shot put is released 2.10 m above the ground at 13.0 ${MS} at 38.0° and is in the air for 1.86 s. ${NOAIR} How far does it travel?`, steps: [`The time of flight is given, so only the sideways motion is needed (no sign convention required).`, `${vH} = 13.0 cos 38.0° = 10.24 ${MS}, which doesn't change (keep it unrounded)`, `range = ${vH}${i("t")} = 10.24 × 1.86 = 19.1 m`] },
      learned: `Range is <b>a trade-off between time in the air (from ${vV} and the launch height) and sideways speed (${vH})</b>. That's why 45° is best at equal heights, why complementary angles tie, and why a raised launch needs an angle below 45°.` },
    { id: "multi-image", title: "Multi-image representations", li: [3], solo: "R", outline: [20], skills: ["multi", "monkey"],
      sc: [`I can use a multi-image to show that ${vH} stays the same and that the up-and-down motion speeds up.`, "I can calculate velocities and g from a multi-image, and judge the result using percentage error."],
      words: [["Multi-image representation", "A picture showing an object at several positions, taken at equal time gaps, like a strobe photo or overlaid video frames."], [`Time interval, Δ${i("t")}`, "The time between one image and the next."], ["Accepted value", `The value scientists agree on, like ${i("g")} = 9.80 ${MS2}.`], ["Percentage error", "How far your result is from the accepted value, as a percentage."]],
      notes: `
<p>A <b>multi-image representation</b> shows a moving object at several moments, with the <b>same time gap</b> Δ${i("t")} between each image. It might be a strobe photo or video frames laid over each other. Because the time gaps are equal, you can measure the motion straight off the picture.</p>
${fig(twoBalls(7, 0.05, 2.2), "Images every 0.05 s. The sideways gaps are equal, the downward gaps grow, and the two balls stay level.")}
<h3>Sideways</h3>
<p>Equal gaps mean the object moves the same distance in each time interval, so ${vH} stays the same. Work it out with ${vH} = gap ÷ Δ${i("t")}.</p>
<h3>Up and down</h3>
<p>The gaps get bigger by the same amount each time, which shows a steady downward acceleration. For a ball dropped from rest that has fallen a distance ${i("s")} after ${i("n")} intervals: ${i("t")} = ${i("n")}Δ${i("t")} and ${i("a")} = ${frac(`2${i("s")}`, `${i("t")}<sup>2</sup>`)}. Convert centimetres to metres first.</p>
<h3>How good is the result?</h3>
<p>Compare your value with the <b>accepted value</b> using percentage error = ${frac("|measured − accepted|", "accepted")} × 100. A small percentage error means your result is accurate. Reading positions off blurry images is a common source of uncertainty.</p>
${fig(monkeyHunter(), "The monkey and the hunter: gravity pulls the dart and the monkey down by ½gt² in the same time.")}
<h3>The monkey and the hunter</h3>
<p>This is the classic test of the idea that sideways and up-and-down motions don't affect each other. A dart is aimed straight at a monkey hanging from a branch. The monkey lets go at the exact moment the dart is fired.</p>
<p>Without gravity, the dart would fly along the line it was aimed. With gravity, the dart and the monkey both fall the same distance, ½${i("gt")}<sup>2</sup>, in the same time. So the dart still hits the monkey, whatever its speed, as long as it reaches the monkey before both hit the ground.</p>
<p>Video analysis of sport, like a shot put throw, works the same way as a multi-image.</p>
${exam(`Point to the evidence in the image: "The horizontal gaps are equal, so ${vH} is constant. The vertical gaps increase by equal amounts, so the vertical acceleration is constant."`)}`,
      example: { q: `In a multi-image taken every 0.0200 s, a ball dropped from rest at the first image falls 24.0 cm in 11 intervals. The accepted value of ${i("g")} is 9.80 ${MS2}. Find its acceleration and the percentage error.`, steps: [`Down positive. ${i("t")} = 11 × 0.0200 = 0.220 s; ${i("s")} = 0.240 m; ${v0} = 0 (dropped at the first image)`, `${i("a")} = ${frac("2 × 0.240", "0.220<sup>2</sup>")} = 9.92 ${MS2}`, `% error = ${frac("|9.92 − 9.80|", "9.80")} × 100 = 1.2%`] },
      learned: `A multi-image shows <b>positions at equal times</b>: the spacing tells you the velocity, and how the spacing changes tells you the acceleration. Measuring it lets you prove from evidence that the two motions are independent, and even find ${i("g")}.` },
    { id: "drag", title: "Drag and terminal velocity", li: [4], solo: "M", outline: [21, 22, 23, 24], skills: ["dragmc"],
      sc: ["I can explain how speed, cross-sectional area and the density of the medium change the drag force.", "I can explain terminal velocity as the point where drag balances the driving force so the net force is zero, and give examples."],
      words: [["Medium", "The substance something moves through, like air or water."], ["Drag", "The push back from the medium that acts against a moving object."], ["Cross-sectional area", "The area of the object facing the way it's moving."], ["Density", "How much mass is packed into a space. Water is much denser than air."], ["Net force", "All the forces on an object added together."], ["Terminal velocity", "The steady top speed reached when drag balances the driving force."]],
      notes: `
<p>Anything moving through air or water bumps into the particles of that substance and pushes them out of the way. The substance (the <b>medium</b>) pushes back. This push is the <b>drag force</b>, and it always acts <b>against the direction of motion</b>.</p>
<h3>What makes drag bigger?</h3>
<ul><li><b>Speed.</b> Moving faster means hitting more particles each second, and hitting them harder.</li>
<li><b>Cross-sectional area.</b> A bigger area facing the motion meets more of the medium. A skydiver lying flat feels more drag than one diving head first.</li>
<li><b>Density of the medium.</b> Water is much denser than air, so drag in water is much greater.</li></ul>
<p>Shape and surface texture matter too, which is why cars and planes are <b>streamlined</b>.</p>
${fig(fbd([{ dir: "down", len: 95, label: "weight", col: "ink" }, { dir: "up", len: 95, label: "drag", col: "teal" }], { body: "skydiver" }), "At terminal velocity, drag equals weight, so the net force is zero.")}
<h3>Terminal velocity</h3>
<p>Follow a skydiver after they jump:</p>
<ol><li>At first they're slow, so drag is small. They speed up at almost 9.80 ${MS2}.</li>
<li>As they speed up, drag grows. The <b>net force</b> (weight minus drag) gets smaller, so they speed up less quickly.</li>
<li>Eventually drag is as big as their weight. The net force is zero, so the acceleration is zero. They now fall at a steady speed: their <b>terminal velocity</b>.</li>
<li>Opening the parachute suddenly makes the area much bigger. Drag is now bigger than weight, so they slow down until drag and weight balance again, at a new, lower terminal velocity.</li></ol>
${fig(graph({ xlab: "time t (s)", ylab: "speed (m s⁻¹)", xmax: 30, ymax: 60, xstep: 5, ystep: 10, series: [{ pts: Array.from({ length: 61 }, (_, k) => { const t = k * 0.5; return [t, t < 18 ? 55 * Math.tanh((9.8 * t) / 55) : 6 + (55 * Math.tanh((9.8 * 18) / 55) - 6) * Math.exp(-(t - 18) * 1.5)]; }) }] }), "A skydive: speed rises to a terminal velocity, then drops to a lower terminal velocity after the parachute opens at 18 s.")}
<p>Terminal velocity also explains a <b>racing car's top speed</b>. At full power, drag grows with speed until it balances the biggest driving force the engine can give, so the car can't go any faster.</p>
<p>You can measure terminal velocity in the lab by dropping a ball bearing into a thick liquid such as glycerol, or by dropping coffee filters or cupcake cases and changing their mass.</p>
${exam(`"At terminal velocity, drag equals weight, so the net force is zero. The acceleration is therefore zero and the velocity is constant."`)}`,
      example: { q: `A skydiver falls at terminal velocity. Explain how the drag force on them compares with their weight.`, steps: [`Terminal velocity means a steady speed, so the acceleration is zero.`, `No acceleration means no net force (Newton's first law): the forces must balance.`, `The only forces are weight (down) and drag (up), so drag is equal in size to the weight and points the opposite way.`] },
      learned: `Drag <b>gets bigger with speed, area and the density of the medium</b>, and always acts against the motion. When it grows enough to balance the driving force (weight, or an engine), the net force is zero and the object moves at terminal velocity.` },
    { id: "air-resistance", title: "Air resistance and projectiles", li: [4], solo: "R", outline: [25, 26], skills: ["airmc"],
      sc: ["I can describe and explain how air resistance changes both velocity components, the maximum height and the range.", "I can explain why, with air resistance, a projectile takes longer to fall from its highest point than to rise to it."],
      words: [["Air resistance", "Drag from the air."], ["Decelerate", "Slow down."], ["Aerodynamics", "Designing a shape, surface or spin to control how the air pushes on an object."]],
      notes: `
<p>Up to now we've ignored the air. In real life, <b>air resistance</b> (drag from the air) acts on every projectile, always <b>opposite to the way it's moving</b>. So drag has a sideways part, which always points backwards, and an up-and-down part, which points down while the projectile rises and up while it falls.</p>
${fig(trajectories([{ v: 20, th: 45, label: "no air resistance", col: "amber" }, { v: 20, th: 45, drag: 0.02, label: "with air resistance", col: "teal", dash: "" }]), "Same launch. With air resistance the projectile doesn't go as high, lands closer, and comes down more steeply.")}
<h3>Sideways</h3>
<p>${vH} no longer stays the same. Drag pushes backwards, so the projectile <b>decelerates</b> sideways for the whole flight.</p>
<h3>Going up</h3>
<p>On the way up, drag points down, adding to the weight. The projectile slows down faster than 9.80 ${MS2}, so it stops rising sooner and the <b>maximum height is lower</b>.</p>
<h3>Coming down</h3>
<p>On the way down, drag points up, working against the weight. The projectile speeds up more slowly than 9.80 ${MS2}, so the <b>fall takes longer than the rise</b>. The path is no longer symmetrical.</p>
<h3>Range</h3>
<p>A lower maximum height means less time in the air, and the sideways speed keeps dropping. Both make the <b>range shorter</b>. The projectile also comes down more steeply than it went up, and the best angle for maximum range is less than 45°.</p>
<h3>Aerodynamics</h3>
<p>Engineers and athletes use <b>aerodynamics</b> (shape, surface texture and spin) to control these effects. Dimples on a golf ball reduce drag. Backspin creates lift, keeping a ball up longer. Streamlined javelins and cars reduce drag. Spin makes a soccer ball curve.</p>
${exam(`Link each effect to the direction of the drag: "On the way up, drag acts downwards, with the weight, so the net force is greater than ${i("mg")} and the deceleration is greater than ${i("g")}."`)}`,
      example: { q: `Explain why a ball thrown upwards takes longer to come down than to go up, when air resistance acts.`, steps: [`Going up, drag acts down, with the weight. The net force is bigger than ${i("mg")}, so the deceleration is bigger than ${i("g")} and the ball stops rising quickly.`, `Coming down, drag acts up, against the weight. The net force is smaller than ${i("mg")}, so the acceleration is smaller than ${i("g")}.`, `It falls the same height with a smaller acceleration, so the fall takes longer.`] },
      learned: `Air resistance <b>always acts against the velocity</b>. It slows the sideways motion, adds to gravity on the way up and works against gravity on the way down. That one idea explains why a real projectile doesn't go as high, lands closer, falls more steeply and takes longer to come down than to go up.` },
    { id: "putting-together", title: "Putting it together: projectiles in sport", li: [2, 3], solo: "E", outline: [8, 12, 13, 14, 15, 16, 19], skills: ["sport", "horiz", "ang", "velat", "rangeT"],
      sc: ["I can work out which type of launch an unfamiliar problem is and choose a method.", "I can solve problems with several steps and judge whether the answer is realistic, including the effect of air resistance."],
      words: [["Context", "The real-life situation a question is set in, like a tennis serve."], ["Evaluate", "Make a judgement using evidence, such as your calculated answer."]],
      notes: `
<p>SAT 1 and the exam ask projectile questions in new situations: tennis serves, golf drives, basketball shots, aerial skiing, a discus world record. The physics never changes. The skill is <b>working out which type of launch you have</b>, then planning before you calculate.</p>
${fig(pathVectors({ v: 25, th: 35, comps: false }), "Before calculating, sketch the path and mark what you know at launch, at the top and at landing.")}
<h3>Plan before you calculate</h3>
<ol><li>Sketch the path and state your sign convention.</li>
<li>Decide which type it is: launched horizontally, launched at an angle and landing at the same height, or flight time given.</li>
<li>Split the launch velocity into ${vH} and ${vV}.</li>
<li>Use the up-and-down motion to find the time and the height. Use the sideways motion to find the distance.</li>
<li>If you need a velocity, combine the components and give the direction in words.</li></ol>
<h3>Check your answer makes sense</h3>
<p>Real projectiles feel air resistance, so real distances are shorter than calculated ones. A golf drive you calculate as 200 m that really travels 180 m isn't a mistake: drag shortened it.</p>
<p>Questions often ask you to <b>evaluate</b> ("Is the serve in?", "Is the record broken?"). Compare your number with the one in the question and say clearly what it means.</p>
${exam(`Finish a judgement question with a full sentence: "The ball lands 18.0 m from the server, which is less than the 18.3 m to the service line, so the serve is in."`)}
${cases}`,
      example: { q: `A tennis ball is served horizontally at 90.0 km h${u("^-1")} from 2.55 m above the court. The service line is 18.3 m away, and the net, 11.9 m away, is 0.914 m high. Does the serve clear the net and land in? ${NOAIR}`, steps: [`Down positive. Convert the speed: 90.0 ÷ 3.6 = 25.0 ${MS} sideways. Up and down: ${v0} = 0, ${i("a")} = 9.80 ${MS2}`, `Time to fall 2.55 m: ${i("t")} = √(${frac("2 × 2.55", "9.80")}) = 0.721 s, so range = 25.0 × 0.721 = 18.0 m. That's inside the 18.3 m service line.`, `At the net: ${i("t")} = ${frac("11.9", "25.0")} = 0.476 s. It has fallen ½(9.80)(0.476)<sup>2</sup> = 1.11 m, so it is still 1.44 m up and clears the net. The serve is in.`, `Is that realistic? Real first serves go about 200 km h${u("^-1")}. Hit horizontally at that speed, the ball would land about 40 m away, far past the 23.8 m court. Fast serves only land in because they are hit downwards.`] },
      learned: `Every projectile problem is <b>the same two separate motions, linked by time</b>. Only the situation changes. Planning first (which type, which sign convention, which components) turns an unfamiliar question into a familiar one.` },
  ],
};
