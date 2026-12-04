// Stage 2 Physics, Subtopic 1.1: Projectile motion. Every Science Understanding dot point in the SACE outline is
// covered; each lesson's `outline` lists the dot points it teaches (see reference/stage-2-coverage.md).
// Notation follows the 2025 Stage 2 formula sheet: arrows on vectors, v₀ (not u), s, v<sub>H</sub> = v cos θ, v<sub>V</sub> = v sin θ,
// θ measured to the horizontal, g = 9.80 m s⁻², units with spaces and negative indices.
import { rnd, roundSF, u, i, sub, frac, num, MS, MS2, val, show, retry, vec, mc } from "./kit.js";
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
const eqs = `<table class="data"><caption>Constant acceleration formulae (your formula sheet)</caption><thead><tr><th>Formula</th><th>Leaves out</th></tr></thead><tbody>
  <tr><td>${vec("v")} = ${vec("v", "0")} + ${vec("a")}${i("t")}</td><td>${i("s")}</td></tr><tr><td>${vec("s")} = ${vec("v", "0")}${i("t")} + ½${vec("a")}${i("t")}<sup>2</sup></td><td>${i("v")}</td></tr><tr><td>${i("v")}<sup>2</sup> = ${v0}<sup>2</sup> + 2${i("as")}</td><td>${i("t")}</td></tr></tbody></table>`;
const cases = `<table class="data"><caption>The three launch cases</caption><thead><tr><th></th><th>Launched horizontally</th><th>Angled, lands at launch height</th><th>Angled, from a height</th></tr></thead><tbody>
  <tr><td>Vertical ${v0}</td><td>0</td><td>${i("v")} sin ${th} up</td><td>${i("v")} sin ${th} up</td></tr>
  <tr><td>Time of flight</td><td>${i("s")} = ½${i("at")}<sup>2</sup> with the height</td><td>2 × time to top (${vV} = 0 at the top)</td><td>usually given in the question</td></tr>
  <tr><td>Maximum height</td><td>the launch height</td><td>${i("v")}<sup>2</sup> = ${v0}<sup>2</sup> + 2${i("as")} with ${vV} = 0</td><td>higher above the ground than the same launch from ground level (not calculated in this course)</td></tr>
  <tr><td>Range</td><td colspan="3">range = ${vH} × time of flight, because ${vH} is constant</td></tr></tbody></table>`;

export const UNIT = {
  id: "s2-projectile", course: "S2", number: "1.1", title: "Projectile motion",
  blurb: "Topic 1: Motion and relativity. How the constant pull of gravity shapes the path of anything thrown, kicked or launched, and how air changes it. Assessed in SAT 1 and the Practical Design Investigation.",
  intentions: [
    "Use vectors and the constant acceleration formulae to describe motion.",
    "Analyse projectile motion by treating the horizontal and vertical components independently.",
    "Calculate the time of flight, maximum height, range and velocity of a projectile.",
    "Explain how launch angle, speed and height affect a projectile's flight, using diagrams and multi-image representations.",
    "Explain drag, terminal velocity and the effects of air resistance on a projectile.",
  ],
  lessons: [
    { id: "vectors", title: "Vectors and constant acceleration", li: [0], solo: "U", outline: [0, 1, 8], skills: ["vecadd", "deltav", "suvat"],
      sc: ["I can add and subtract perpendicular vectors to find a magnitude and direction.", "I can choose and use the constant acceleration formulae with a stated sign convention."],
      notes: `
<p>Displacement, velocity and acceleration are <b>vectors</b>: they have a magnitude and a direction. On your formula sheet a vector has an arrow (${vec("v")}); without the arrow (${i("v")}) the symbol means the magnitude only. Distance, speed and time are scalars.</p>
<p><b>Adding vectors:</b> draw them head to tail; the resultant goes from the first tail to the last head. When two vectors are perpendicular, use Pythagoras for the magnitude and tan for the direction, and say what the angle is measured from (for example "9.04° east of north"). You can also find the result with a <b>scale diagram</b>: draw each vector to scale, measure the resultant's length with a ruler and its angle with a protractor.</p>
${fig(velTriangle({ hLab: "35.0 m s⁻¹ east", vLab: "220 m s⁻¹ north", rLab: "resultant", down: false, ratio: 0.85 }), "Perpendicular vectors added head to tail form a right-angled triangle.")}
<p><b>Subtracting vectors:</b> a change in velocity is Δ${vec("v")} = ${vec("v")} − ${vec("v", "0")} = ${vec("v")} + (−${vec("v", "0")}). Reverse the initial velocity and add it. A car going round a corner at constant speed still has a change in velocity, because its direction changed.</p>
${fig(deltaV(), `Reverse ${vec("v", "0")} and add it to ${vec("v")} to find the change in velocity Δ${vec("v")}.`)}
<p>When acceleration is constant, three formulae on your sheet link the five quantities ${i("s")}, ${v0}, ${i("v")}, ${i("a")} and ${i("t")}. Each leaves one quantity out: choose the one that leaves out the quantity you don't know and don't need. In one dimension, choose a positive direction and use signs; ${i("v")}<sup>2</sup> = ${v0}<sup>2</sup> + 2${i("as")} has no arrows on the sheet because it uses magnitudes, but you still give ${i("s")} and ${i("a")} their signs.</p>
${eqs}`,
      example: { q: `A ball is thrown vertically up at 14.0 ${MS}. Find its maximum height. ${NOAIR}`, steps: [`Up positive: ${v0} = +14.0 ${MS}, ${i("a")} = −9.80 ${MS2}, ${i("v")} = 0 at the top. Don't need ${i("t")}.`, `${i("v")}<sup>2</sup> = ${v0}<sup>2</sup> + 2${i("as")}: 0 = 14.0<sup>2</sup> + 2(−9.80)${i("s")}`, `${i("s")} = 10.0 m above the launch point`] },
      learned: `Vectors combine by direction, not just size: <b>head to tail, with Pythagoras and tan when they're perpendicular</b>. A stated sign convention turns the vector formulae into ordinary arithmetic in one dimension. Projectile motion is these two skills used together.` },
    { id: "independence", title: "Horizontal and vertical motion are independent", li: [1], solo: "U", outline: [5, 6, 10, 11], skills: ["pathmc", "indep"],
      sc: ["I can explain why, without air resistance, the horizontal component of velocity is constant.", "I can draw and label the velocity, acceleration and force vectors at any point on a projectile's path."],
      notes: `
<p>Near Earth's surface a projectile experiences a <b>constant gravitational force</b>, its weight, which acts straight down. Ignoring air resistance it is the only force, so the projectile has a <b>constant acceleration of 9.80 ${MS2} downwards</b> at every point of its path, including the top.</p>
<p>A force can only change the velocity component in its own direction. Weight is vertical, so there is <b>no horizontal force and no horizontal acceleration</b>: the horizontal component of velocity ${vH} stays constant (Newton's first law). The vertical component changes at 9.80 ${MS} every second.</p>
${fig(twoBalls(), "Released together: both balls are level in every image (same vertical motion), and the launched ball's horizontal gaps are equal (constant v<sub>H</sub>).")}
<p>So a projectile is <b>two motions at once</b>: constant velocity horizontally and constant acceleration vertically. <b>Time is the only quantity they share</b>, which is why we treat them separately and link them through ${i("t")}.</p>
${fig(pathVectors({ comps: true }), "Velocity (orange) is along the path; its horizontal part (grey) never changes; its vertical part (teal) shrinks, is zero at C, then grows downwards. The acceleration (red) is the same at every point.")}
<p><b>Drawing vectors on a path:</b> velocity is a tangent to the path, pointing the way the projectile moves. Acceleration and the force (weight) point straight down, equal in length at every point. The <b>displacement</b> is a vector too: an arrow from the launch point to the projectile's position at that moment, whose horizontal and vertical parts are the distance across and the height above or below the launch point. At the top, ${vV} = 0 but the velocity equals ${vH}: it is not zero, and neither is the acceleration.</p>`,
      example: { q: `A ball is launched horizontally at 4.00 ${MS}. Where is it 0.200 s later? ${NOAIR}`, steps: [`Up positive. Horizontally (${i("a")} = 0): ${i("s")} = ${vH}${i("t")} = 4.00 × 0.200 = 0.800 m`, `Vertically (${v0} = 0, ${i("a")} = −9.80 ${MS2}): ${i("s")} = ½(−9.80)(0.200)<sup>2</sup> = −0.196 m`, `0.800 m across and 0.196 m below the launch point`] },
      learned: `With only gravity acting, <b>a projectile moves at constant velocity sideways while accelerating at 9.80 m s<sup>−2</sup> downwards</b>, and the two motions don't affect each other. Time links them. Every projectile calculation in this subtopic is built on that idea.` },
    { id: "components", title: "Resolving the launch velocity", li: [1], solo: "M", outline: [7], skills: ["comp"],
      sc: ["I can resolve a velocity into " + vH + " = " + i("v") + " cos " + th + " and " + vV + " = " + i("v") + " sin " + th + ".", "I can combine components to find the magnitude and direction of a velocity."],
      notes: `
<p>To treat the two motions separately, first split the launch velocity into its <b>components</b>. From your formula sheet: ${vH} = ${i("v")} cos ${th} and ${vV} = ${i("v")} sin ${th}, where <b>${th} is the angle to the horizontal</b>.</p>
${fig(velTriangle({ down: false }), "v is the hypotenuse; v<sub>H</sub> is adjacent to θ (cos); v<sub>V</sub> is opposite θ (sin).")}
<p>Why cos for horizontal? In the right-angled triangle, ${vH} is the side adjacent to ${th} and ${i("v")} is the hypotenuse, so cos ${th} = ${frac(vH, i("v"))}. If a question gives the angle to the <b>vertical</b>, subtract it from 90° first, or swap sin and cos.</p>
<p>Going the other way, combine the components: ${i("v")} = √(${vH}<sup>2</sup> + ${vV}<sup>2</sup>) and tan ${th} = ${frac(vV, vH)}. A quick check after resolving: the components recombined should give back the original speed. Your calculator must be in <b>degrees</b> mode.</p>
<p>A bigger angle puts more of the speed into ${vV} (higher, longer flight) and less into ${vH} (slower sideways). At 45°, ${vH} = ${vV}.</p>`,
      example: { q: `A soccer ball is kicked at 18.0 ${MS} at 35.0° above the horizontal. Find its components.`, steps: [`${vH} = 18.0 cos 35.0° = 14.7 ${MS}`, `${vV} = 18.0 sin 35.0° = 10.3 ${MS} upwards`, `Check: √(14.7<sup>2</sup> + 10.3<sup>2</sup>) = 18.0 ${MS}`] },
      learned: `Resolving turns one angled velocity into <b>two independent starting velocities</b>: ${vH} for the sideways motion and ${vV} for the up-and-down motion. That's the first line of every angled-launch problem.` },
    { id: "horizontal-launch", title: "Projectiles launched horizontally", li: [2], solo: "M", outline: [8, 12, 13, 15], skills: ["horiz", "indep"],
      sc: ["I can calculate the time of flight of a horizontally launched projectile from its launch height.", "I can calculate its range and its vertical velocity on landing, using either sign convention consistently."],
      notes: `
<p>"Launched horizontally" means the launch velocity has <b>no vertical component</b>: vertically ${v0} = 0, and ${vH} equals the launch speed. Vertically, the projectile falls from rest exactly like a dropped object.</p>
${fig(trajectories([{ v: 8, th: 0, h: 20, label: "", col: "amber" }]), "Launched horizontally from 20.0 m at 8.00 m s⁻¹: it lands 16.2 m out after 2.02 s.")}
<p><b>Time of flight</b> comes from the vertical motion: ${vec("s")} = ${vec("v", "0")}${i("t")} + ½${vec("a")}${i("t")}<sup>2</sup> with ${v0} = 0 gives ${i("s")} = ½${i("at")}<sup>2</sup>, so ${i("t")} = √(${frac(`2${i("s")}`, i("a"))}). This rearranged form isn't on the formula sheet: build it each time.</p>
<p><b>Range</b> comes from the horizontal motion: with ${i("a")} = 0, range = ${vH}${i("t")}.</p>
<p><b>Two sign conventions.</b> <b>Down as positive</b> suits horizontal launches: everything after launch moves down, so ${i("s")}, ${i("a")} and ${vV} are all positive. <b>Up as positive</b> gives ${i("a")} = −9.80 ${MS2} and a negative displacement and vertical velocity. Both give the same answer in words. Choose one, state it in your first line, and never mix them in one problem: ${i("s")} = +20.0 m with ${i("a")} = −9.80 ${MS2} gives a negative ${i("t")}<sup>2</sup>.</p>
${cases}`,
      example: { q: `A stone is thrown horizontally at 8.00 ${MS} from a cliff 20.0 m high. ${NOAIR} Find the time of flight and the range.`, steps: [`Down positive. Vertically: ${v0} = 0, ${i("a")} = 9.80 ${MS2}, ${i("s")} = 20.0 m`, `${i("t")} = √(${frac("2 × 20.0", "9.80")}) = 2.02 s`, `Horizontally: range = 8.00 × 2.02 = 16.2 m from the base`] },
      learned: `For a horizontal launch, <b>the height alone sets the time of flight</b>, and the launch speed then sets how far it goes in that time. A faster launch lands further away, but not sooner.` },
    { id: "angled-launch", title: "Angled launch to the same height", li: [2], solo: "M", outline: [8, 12, 14, 15], skills: ["ang", "comp"],
      sc: ["I can calculate the time to the top, the time of flight and the maximum height when the launch and landing heights are equal.", "I can calculate the range as " + vH + " × time of flight."],
      notes: `
<p>For a projectile launched at an angle that lands at its launch height, resolve first: ${vH} = ${i("v")} cos ${th} (constant) and ${vV} = ${i("v")} sin ${th} (the vertical ${v0}). Take <b>up as positive</b>, so ${i("a")} = −9.80 ${MS2}.</p>
${fig(pathVectors({ v: 16, th: 50, comps: true, showA: false }), "Without air resistance the path is a symmetrical parabola: the time up equals the time down.")}
<p><b>Time to the top:</b> at maximum height ${vV} = 0, so ${vec("v")} = ${vec("v", "0")} + ${vec("a")}${i("t")} gives 0 = ${i("v")} sin ${th} − 9.80${i("t")}.</p>
<p><b>Time of flight:</b> the motion is symmetrical (no air resistance), so the total time is twice the time to the top. Equivalently, it leaves with +${vV} and lands with −${vV}.</p>
<p><b>Maximum height:</b> ${i("v")}<sup>2</sup> = ${v0}<sup>2</sup> + 2${i("as")} vertically with ${i("v")} = 0 and ${v0} = ${i("v")} sin ${th}, giving ${i("s")} = ${frac(`${vV}<sup>2</sup>`, "2 × 9.80")}.</p>
<p><b>Range:</b> range = ${vH} × time of flight. Common errors: using the launch speed instead of a component, and using the time to the top instead of the whole flight.</p>`,
      example: { q: `A golf ball is struck from level ground at 25.0 ${MS} at 35.0° and lands at the same height. ${NOAIR} Find its maximum height, time of flight and range.`, steps: [`Up positive. ${vH} = 25.0 cos 35.0° = 20.5 ${MS}; ${vV} = 25.0 sin 35.0° = 14.3 ${MS} (keep the unrounded values in your calculator)`, `0 = 14.3<sup>2</sup> + 2(−9.80)${i("s")}, so ${i("s")} = 10.5 m`, `0 = 14.3 − 9.80${i("t")}: ${i("t")}<sub>up</sub> = 1.46 s, so time of flight = 2.93 s`, `range = ${vH}${i("t")} = 20.48 × 2.926 = 59.9 m (rounding first, 20.5 × 2.93, would give 60.1 m)`] },
      learned: `An angled launch is <b>a vertical throw and a horizontal glide happening together</b>: the vertical part (with ${vV} = 0 at the top) gives the time and height, and the horizontal part turns that time into a range.` },
    { id: "velocity-any-time", title: "Velocity at any moment", li: [2], solo: "R", outline: [9, 16], skills: ["velat"],
      sc: ["I can find both velocity components at any time after launch.", "I can combine them by vector addition to give the magnitude and direction of the velocity."],
      notes: `
<p>At any moment, the projectile's velocity is the <b>vector sum of its two components</b>. ${vH} never changes. ${vV} at time ${i("t")} comes from ${vec("v")} = ${vec("v", "0")} + ${vec("a")}${i("t")} vertically.</p>
${fig(velTriangle({ down: true }), "On the way down, v<sub>V</sub> points down: the velocity is below the horizontal.")}
<p><b>The method:</b> (1) ${vH} = ${i("v")} cos ${th} (or the launch speed for a horizontal launch); (2) up positive, ${vV} = ${i("v")} sin ${th} − 9.80${i("t")}: a positive answer means still rising, a negative one means falling; (3) draw the vector triangle; (4) magnitude ${i("v")} = √(${vH}<sup>2</sup> + ${vV}<sup>2</sup>); (5) direction tan ${th} = ${frac(`|${vV}|`, vH)}, stated as "above" or "below the horizontal".</p>
<p>You can also find the velocity with a <b>scale diagram</b>: draw ${vH} and ${vV} to scale head to tail and measure the resultant. Trigonometry is more precise, so it's usually preferred in tests.</p>
<p>This links lesson 3 (components), lesson 2 (${vH} constant, ${vV} changing) and vector addition from lesson 1. The same method gives the velocity at landing.</p>`,
      example: { q: `A ball is launched horizontally at 58.9 ${MS} from a high platform and lands 0.721 s later. ${NOAIR} Find its velocity on impact.`, steps: [`Down positive. ${vH} = 58.9 ${MS} (constant)`, `${vV} = 0 + 9.80 × 0.721 = 7.07 ${MS} down`, `${i("v")} = √(58.9<sup>2</sup> + 7.07<sup>2</sup>) = 59.3 ${MS}`, `tan ${th} = ${frac("7.07", "58.9")}, ${th} = 6.84° below the horizontal`] },
      learned: `Velocity at any instant is <b>the constant ${vH} added, as a vector, to the changing ${vV}</b>. Its direction is the tangent to the path: above the horizontal while rising, horizontal at the top, below while falling.` },
    { id: "angle-speed-height", title: "Launch angle, speed and height", li: [3], solo: "R", outline: [15, 17, 18, 19], skills: ["anglemc", "compangle", "rangeT"],
      sc: ["I can explain qualitatively why 45° gives the maximum range when the launch and landing heights are equal.", "I can describe the relationship between launch angles that give the same range.", "I can explain how launch height, speed and angle affect the time of flight, maximum height and range, and calculate a range when the flight time is given."],
      notes: `
<p>Range = ${vH} × time of flight. Changing the launch changes both factors, and the range depends on how they trade off.</p>
${fig(trajectories([{ v: 15, th: 30, label: "30°", col: "teal" }, { v: 15, th: 45, label: "45°", col: "amber" }, { v: 15, th: 60, label: "60°", col: "red" }]), "Same speed: 45° goes furthest; 30° and 60° land in the same place.")}
<p><b>Angle.</b> A steeper launch gives a bigger ${vV}, so a longer flight and a greater maximum height, but a smaller ${vH}. At 45° the components are equal and the range is greatest (for equal launch and landing heights). <b>Complementary angles</b>, ${th} and 90° − ${th}, give the same range: the steeper one stays up longer but moves sideways more slowly, and the effects cancel exactly.</p>
<p><b>Speed.</b> A faster launch at the same angle increases both components: longer time of flight, greater maximum height and greater range.</p>
<p><b>Launch height.</b> Launching from higher up gives more time to fall, so a longer time of flight and range, and a greater maximum height above the ground (the launch height is added on). When the launch point is above the landing point (a shot put, a javelin), the angle for maximum range is <b>less than 45°</b>: the projectile already has extra fall time, so more of the speed is better spent horizontally. The greater the height, the smaller the best angle.</p>
${fig(trajectories([{ v: 12, th: 45, h: 2.2, label: "45°", col: "amber" }, { v: 12, th: 40, h: 2.2, label: "40°", col: "teal" }]), "Launched 2.2 m above the ground at 12 m s⁻¹, a 40° launch (teal) goes slightly further than 45° (orange).")}
<p><b>When the flight time is given</b> (for example a launch from a height, which you don't need to analyse vertically in this course), the range is still simply ${vH} × ${i("t")}.</p>
<p>A projectile launcher lets you investigate these effects experimentally: change one variable (angle or height), keep the others constant, and measure the range. This is a common Practical Design Investigation (PDI) design.</p>`,
      example: { q: `A shot is released 2.10 m above the ground at 13.0 ${MS} at 38.0° and is in the air for 1.86 s. ${NOAIR} How far does it travel?`, steps: [`The flight time is given, so only the horizontal motion is needed (no sign convention required).`, `${vH} = 13.0 cos 38.0° = 10.24 ${MS}, constant (keep it unrounded)`, `range = ${vH}${i("t")} = 10.24 × 1.86 = 19.1 m`] },
      learned: `Range is <b>a trade-off between time in the air (set by ${vV} and height) and horizontal speed (${vH})</b>. That's why 45° is best at equal heights, why complementary angles tie, and why a raised launch favours an angle below 45°.` },
    { id: "multi-image", title: "Multi-image representations", li: [3], solo: "R", outline: [20], skills: ["multi", "monkey"],
      sc: ["I can use a multi-image representation to show that " + vH + " is constant and that the vertical motion accelerates.", "I can calculate velocities and the acceleration due to gravity from a multi-image representation, and evaluate the result with a percentage error."],
      notes: `
<p>A <b>multi-image representation</b> (strobe photograph, or video frames overlaid) shows an object's position at <b>equal time intervals</b> Δ${i("t")}. It turns a motion into data you can measure.</p>
${fig(twoBalls(7, 0.05, 2.2), "Images every 0.05 s. Horizontal gaps are equal; vertical gaps grow; the two balls stay level.")}
<p><b>Horizontally:</b> equal gaps mean equal distances in equal times, so ${vH} is constant: ${vH} = gap ÷ Δ${i("t")}.</p>
<p><b>Vertically:</b> the gaps grow by the same amount each interval, showing a constant downward acceleration. For a ball dropped from rest, the distance fallen after ${i("n")} intervals gives ${i("a")} = ${frac(`2${i("s")}`, `${i("t")}<sup>2</sup>`)} with ${i("t")} = ${i("n")}Δ${i("t")}. Convert centimetres to metres first.</p>
<p><b>Evaluating:</b> compare an experimental value with the accepted value using percentage error = ${frac("|measured − accepted|", "accepted")} × 100. A small error suggests an accurate result; reading positions off blurred images is a common source of uncertainty.</p>
${fig(monkeyHunter(), "The monkey and the hunter: gravity pulls the dart and the monkey down by ½gt² in the same time.")}
<p><b>The monkey and the hunter</b> is the classic test of independence. A dart is aimed straight at a monkey, which drops at the instant the dart is fired. Without gravity the dart would travel along the line of aim; with gravity both fall the same ½${i("gt")}<sup>2</sup> in the same time, so the dart hits, whatever its speed (as long as it reaches the monkey before they hit the ground). Video analysis of sports such as shot put works the same way as a multi-image.</p>`,
      example: { q: `In a multi-image taken every 0.0200 s, a ball dropped from rest at the first image falls 24.0 cm in 11 intervals. The accepted value of ${i("g")} is 9.80 ${MS2}. Find the acceleration and the percentage error.`, steps: [`Down positive. ${i("t")} = 11 × 0.0200 = 0.220 s; ${i("s")} = 0.240 m; ${v0} = 0`, `${i("a")} = ${frac("2 × 0.240", "0.220<sup>2</sup>")} = 9.92 ${MS2}`, `% error = ${frac("|9.92 − 9.80|", "9.80")} × 100 = 1.2%`] },
      learned: `A multi-image is <b>a set of positions at equal times</b>, so spacing is velocity and changing spacing is acceleration. Measuring it lets you prove independence (and find ${i("g")}) from evidence rather than taking it on trust.` },
    { id: "drag", title: "Drag and terminal velocity", li: [4], solo: "M", outline: [21, 22, 23, 24], skills: ["dragmc"],
      sc: ["I can explain how speed, cross-sectional area and the density of the medium affect the drag force.", "I can explain terminal velocity as the point where drag makes the net force zero, and describe where it happens."],
      notes: `
<p>A body moving through a <b>medium</b> (air, water) collides with the medium's particles and pushes them aside. The medium pushes back: the <b>drag force</b>, which always <b>opposes the motion</b> of the body through the medium.</p>
<p><b>What affects drag:</b> <b>speed</b> (faster means more, and harder, collisions each second, so more drag); <b>cross-sectional area</b> (a bigger area facing the motion meets more of the medium); and the <b>density of the medium</b> (water is far denser than air, so drag in water is far greater). Shape and surface texture matter too, which is why cars and planes are streamlined.</p>
${fig(fbd([{ dir: "down", len: 95, label: "weight", col: "ink" }, { dir: "up", len: 95, label: "drag", col: "teal" }], { body: "skydiver" }), "At terminal velocity, drag equals weight: zero net force.")}
<p><b>Terminal velocity.</b> A falling skydiver starts slowly, so drag is small and the acceleration is close to ${i("g")}. As they speed up, drag grows, the net force shrinks and so does the acceleration. When drag equals the weight in size, the <b>net force is zero</b>: the acceleration is zero and the skydiver falls at a constant terminal velocity. Opening the parachute suddenly increases the area, so drag exceeds weight, the skydiver slows, and a new, lower terminal velocity is reached.</p>
${fig(graph({ xlab: "time t (s)", ylab: "speed (m s⁻¹)", xmax: 30, ymax: 60, xstep: 5, ystep: 10, series: [{ pts: Array.from({ length: 61 }, (_, k) => { const t = k * 0.5; return [t, t < 18 ? 55 * Math.tanh((9.8 * t) / 55) : 6 + (55 * Math.tanh((9.8 * 18) / 55) - 6) * Math.exp(-(t - 18) * 1.5)]; }) }] }), "A skydive: speed rises to a terminal velocity, then drops to a lower terminal velocity after the parachute opens at 18 s.")}
<p>Terminal velocity also sets the <b>top speed of a racing car</b>: at full throttle, drag rises with speed until it balances the maximum driving force.</p>
<p>In the lab you can measure terminal velocity by dropping a ball bearing into a viscous liquid such as glycerol, or by dropping coffee filters or cupcake cases and varying their mass.</p>`,
      example: { q: `A skydiver falls at terminal velocity. Explain how the drag force on them compares with their weight.`, steps: [`At terminal velocity the velocity is constant, so the acceleration is zero.`, `Zero acceleration means zero net force (Newton's first law), so the forces on the skydiver must balance.`, `The only forces are weight (down) and drag (up), so the drag force is equal in size to the weight and opposite in direction.`] },
      learned: `Drag <b>grows with speed, area and the medium's density</b>, and always opposes motion. When it grows enough to balance the driving force (weight, or an engine), the net force is zero and the body moves at terminal velocity.` },
    { id: "air-resistance", title: "Air resistance and projectiles", li: [4], solo: "R", outline: [25, 26], skills: ["airmc"],
      sc: ["I can describe and explain the effects of air resistance on both velocity components, the maximum height and the range.", "I can explain why, with air resistance, a projectile takes longer to fall from its maximum height than to rise to it."],
      notes: `
<p>Everything so far ignored air resistance. In reality drag acts on a projectile <b>opposite to its velocity</b>, so it has a horizontal part (always backwards) and a vertical part (down on the way up, up on the way down).</p>
${fig(trajectories([{ v: 20, th: 45, label: "no air resistance", col: "amber" }, { v: 20, th: 45, drag: 0.02, label: "with air resistance", col: "teal", dash: "" }]), "Same launch. With air resistance the projectile rises less, travels less far, and comes down more steeply.")}
<p><b>Horizontal component:</b> no longer constant. The backward drag decelerates it, so ${vH} decreases throughout the flight.</p>
<p><b>Vertical component and maximum height:</b> on the way up, drag points down, adding to the weight. The upward deceleration is more than 9.80 ${MS2}, so ${vV} reaches zero sooner and the <b>maximum height is lower</b>.</p>
<p><b>Time up versus time down:</b> rising, the deceleration is more than ${i("g")}, so the rise is quick. Falling, drag points up, opposing the weight, so the acceleration is less than ${i("g")} and the fall takes <b>longer</b> than the rise. The path is no longer symmetrical.</p>
<p><b>Range:</b> less height means less time in the air, and ${vH} keeps falling, so the <b>range is shorter</b>. The projectile comes down more steeply than it went up. The angle for maximum range is also less than 45°.</p>
<p>Engineers use <b>aerodynamics</b> (shape, texture and spin) to control these effects: dimples on a golf ball reduce drag, backspin produces lift, streamlined javelins and cars reduce drag, and spin makes a soccer ball swerve.</p>`,
      example: { q: `Explain why a ball thrown upwards takes longer to come down than to go up, when air resistance acts.`, steps: [`Going up, drag acts down with the weight: net force bigger than ${i("mg")}, deceleration bigger than ${i("g")}, so the ball stops rising quickly.`, `Coming down, drag acts up against the weight: net force smaller than ${i("mg")}, acceleration smaller than ${i("g")}.`, `It falls the same height with a smaller acceleration, so the fall takes longer.`] },
      learned: `Air resistance <b>always opposes the velocity</b>, so it steals horizontal speed, adds to gravity going up and fights it coming down. That single idea explains the lower height, shorter range, steeper fall and longer descent of a real projectile.` },
    { id: "putting-together", title: "Putting it together: projectiles in sport", li: [2, 3], solo: "E", outline: [8, 12, 13, 14, 15, 16, 19], skills: ["sport", "horiz", "ang", "velat", "rangeT"],
      sc: ["I can choose the right case and method for an unfamiliar projectile problem.", "I can solve multi-step problems and evaluate whether the answer is realistic, including the effect of air resistance."],
      notes: `
<p>SAT 1 and the exam set projectile questions in new contexts: tennis serves, golf drives, basketball shots, aerial skiing, a discus world record. The physics is always the same; the skill is <b>recognising which case you have</b> and planning before calculating.</p>
${fig(pathVectors({ v: 25, th: 35, comps: false }), "Before calculating, sketch the path and mark what you know at launch, at the top and at landing.")}
<p><b>Plan:</b> (1) Sketch the path and state your sign convention. (2) Is it launched horizontally, at an angle to the same height, or with the flight time given? (3) Resolve the launch velocity. (4) Use the vertical motion for time and height; the horizontal motion for distance. (5) For a velocity, combine components by vector addition and give a direction in words.</p>
<p><b>Evaluate:</b> real answers include air resistance, so a calculated golf drive of 200 m that really travels 180 m isn't a mistake: drag shortens the range. Questions often ask you to judge something ("Is the serve in?", "Is the record broken?"): compare your number with the given one and say what it means.</p>
${cases}`,
      example: { q: `A tennis ball is served horizontally at 90.0 km h${u("^-1")} from 2.55 m above the court. The service line is 18.3 m away, and the net, 11.9 m away, is 0.914 m high. Does the serve clear the net and land in? ${NOAIR}`, steps: [`Down positive. 90.0 ÷ 3.6 = 25.0 ${MS} horizontally; vertically ${v0} = 0, ${i("a")} = 9.80 ${MS2}`, `Time to fall 2.55 m: ${i("t")} = √(${frac("2 × 2.55", "9.80")}) = 0.721 s, so range = 25.0 × 0.721 = 18.0 m, inside the 18.3 m service line`, `At the net: ${i("t")} = ${frac("11.9", "25.0")} = 0.476 s, it has fallen ½(9.80)(0.476)<sup>2</sup> = 1.11 m, so it is 1.44 m up: it clears the net. The serve is in.`, `Evaluate: real first serves travel at about 200 km h${u("^-1")}. Served horizontally at that speed the ball would land about 40 m away, far beyond the 23.8 m court: fast serves land in because they are hit downwards, not horizontally.`] },
      learned: `Every projectile problem is <b>the same two independent motions linked by time</b>; only the context changes. Planning first (case, convention, components) is what turns an unfamiliar question into a familiar one.` },
  ],
};
