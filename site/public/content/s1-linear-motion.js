// Stage 1 Physics, Topic 1: Linear motion and forces.
// Formula sheet: v = s/t, a = Δv/Δt, v = v0 + at, s = v0t + ½at², v² = v0² + 2as, a = F/m, g = 9.80 m s⁻².
import { rnd, roundSF, u, i, sub, frac, num, sci, MS, MS2, val, show, retry } from "./kit.js";
import { fig, numberLine, graph, strobe, fbd, stopping, thirdLawPair } from "./diagrams.js";

const v0 = sub("v", "0"), g = 9.8;
const pick = rnd.pick;
const S = (x) => show(x, 3);

// ---------- generators ----------
function speedQ() {
  return retry(() => {
    const ctx = pick([["A cyclist", 3, 15], ["A train", 15, 40], ["A runner", 2.5, 8.5], ["A drone", 4, 20]]);
    const v = val(ctx[1], ctx[2]), t = val(20, 300), s = roundSF(v * t, 3);
    const k = pick(["v", "s", "t"]);
    const giv = { v: `travels at a constant ${S(v)} ${MS}`, s: `travels ${S(s)} m`, t: `for ${S(t)} s` };
    if (k === "v") return { skill: "speed", html: `${ctx[0]} travels ${S(s)} m in ${S(t)} s at a constant velocity. Calculate its speed using ${i("v")} = ${frac(i("s"), i("t"))}. Give your answer to 3 significant figures.`, unit: MS, answer: s / t, sf: 3,
      traps: [{ value: t / s, msg: "Your fraction is upside down: speed is distance divided by time." }, { value: s * t, msg: "Speed is distance ÷ time, not distance × time." }],
      solution: [`${i("v")} = ${frac(i("s"), i("t"))} = ${frac(S(s), S(t))}`, `${i("v")} = ${S(s / t)} ${MS}`] };
    if (k === "s") return { skill: "speed", html: `${ctx[0]} ${giv.v} for ${S(t)} s. How far does it travel? Give your answer to 3 significant figures.`, unit: "m", answer: v * t, sf: 3,
      traps: [{ value: v / t, msg: "Rearrange v = s ⁄ t by multiplying both sides by t: s = vt." }],
      solution: [`${i("s")} = ${i("vt")}`, `${i("s")} = ${S(v)} × ${S(t)} = ${S(v * t)} m`] };
    return { skill: "speed", html: `${ctx[0]} ${giv.v}. How long does it take to travel ${S(s)} m? Give your answer to 3 significant figures.`, unit: "s", answer: s / v, sf: 3,
      traps: [{ value: s * v, msg: "Time = distance ÷ speed. You multiplied." }, { value: v / s, msg: "Your fraction is upside down: t = s ⁄ v." }],
      solution: [`${i("t")} = ${frac(i("s"), i("v"))}`, `${i("t")} = ${frac(S(s), S(v))} = ${S(s / v)} s`] };
  });
}
function dispQ() {
  return retry(() => {
    const a = val(20, 90), b = val(10, 95), t = val(30, 200);
    if (Math.abs(a - b) < 3) return null; // keep the displacement clearly non-zero
    const d = roundSF(a - b, 3), dist = a + b;
    const pic = fig(numberLine([{ d: a, label: `${S(a)} m east` }, { d: -b, label: `${S(b)} m west` }], "m", "east"));
    const k = pick(["disp", "dist", "avgv"]);
    const lead = `A student walks ${S(a)} m east, then ${S(b)} m west, taking ${S(t)} s in total. Take east as positive.`;
    if (k === "dist") return { skill: "disp", html: `${lead}${pic} What total distance does the student walk?`, unit: "m", answer: dist, sf: 3,
      traps: [{ value: Math.abs(d), msg: "That's the size of the displacement. Distance is the total path length: add both legs." }],
      solution: [`Distance is a scalar: add every leg.`, `distance = ${S(a)} + ${S(b)} = ${S(dist)} m`] };
    if (k === "disp") return { skill: "disp", html: `${lead}${pic} What is the student's displacement? Use a negative answer for west.`, unit: "m", answer: a - b, sf: 3,
      traps: [{ value: dist, msg: "That's the distance. Displacement is the change in position: east positive, west negative." }],
      solution: [`East positive: ${i("s")} = (+${S(a)}) + (−${S(b)})`, `${i("s")} = ${S(a - b)} m, so ${S(Math.abs(a - b))} m ${a - b >= 0 ? "east" : "west"} of the start`] };
    return { skill: "disp", html: `${lead}${pic} Calculate the student's average velocity. Use a negative answer for west.`, unit: MS, answer: (a - b) / t, sf: 3,
      traps: [{ value: dist / t, msg: "That's the average speed (distance ÷ time). Average velocity uses displacement." }],
      solution: [`Displacement = ${S(a)} − ${S(b)} = ${S(a - b)} m`, `average velocity = ${frac("displacement", "time")} = ${frac(S(a - b), S(t))} = ${S((a - b) / t)} ${MS}`] };
  });
}
function accelQ() {
  return retry(() => {
    const brake = Math.random() < 0.4;
    const u0 = brake ? val(12, 30) : val(0.5, 12), a = brake ? -val(1.2, 6) : val(0.5, 4.5);
    const tmax = brake ? Math.min(12, (0.85 * u0) / -a) : 12; // a braking car must still be moving at the end
    if (tmax < 2) return null;
    const t = val(1.5, tmax), v = roundSF(u0 + a * t, 3);
    const k = pick(["a", "a", "v", "t"]);
    const ctx = brake ? "A car brakes uniformly" : "A car speeds up uniformly";
    if (k === "a") return { skill: "accel", html: `${ctx} from ${S(u0)} ${MS} to ${S(v)} ${MS} in ${S(t)} s. Calculate its acceleration using ${i("a")} = ${frac(`Δ${i("v")}`, `Δ${i("t")}`)}. Take the direction of motion as positive, so a slowing car has a negative acceleration.`, unit: MS2, answer: (v - u0) / t, sf: 3,
      traps: [{ value: (u0 - v) / t, msg: "The change in velocity is final minus initial: Δv = v − v₀." }, { value: v / t, msg: "Use the change in velocity (v − v₀), not the final velocity alone." }],
      solution: [`Δ${i("v")} = ${i("v")} − ${v0} = ${S(v)} − ${S(u0)} = ${S(v - u0)} ${MS}`, `${i("a")} = ${frac(S(v - u0), S(t))} = ${S((v - u0) / t)} ${MS2}`] };
    const dir = "Take the direction of motion as positive, so a slowing car has a negative acceleration.";
    if (k === "v") return { skill: "accel", html: `${ctx}: it starts at ${S(u0)} ${MS} and accelerates at ${S(a)} ${MS2} for ${S(t)} s. ${dir} Find its final velocity using ${i("v")} = ${v0} + ${i("at")}.`, unit: MS, answer: u0 + a * t, sf: 3,
      traps: [{ value: a * t, msg: "You left out the starting velocity v₀." }],
      solution: [`${i("v")} = ${v0} + ${i("at")} = ${S(u0)} + (${S(a)})(${S(t)})`, `${i("v")} = ${S(u0 + a * t)} ${MS}`] };
    return { skill: "accel", html: `${ctx} from ${S(u0)} ${MS} to ${S(v)} ${MS}, with an acceleration of ${S(a)} ${MS2}. ${dir} How long does this take?`, unit: "s", answer: (v - u0) / a, sf: 3,
      traps: [{ value: v / a, msg: "Use the change in velocity: t = (v − v₀) ⁄ a." }],
      solution: [`${i("t")} = ${frac(`${i("v")} − ${v0}`, i("a"))} = ${frac(`${S(v)} − ${S(u0)}`, S(a))}`, `${i("t")} = ${S((v - u0) / a)} s`] };
  });
}
function suvatQ() {
  return retry(() => {
    const u0 = val(2, 15), a = val(0.8, 4.5), t = val(3, 12);
    const v = roundSF(u0 + a * t, 3), s = roundSF(u0 * t + 0.5 * a * t * t, 3);
    const k = pick(["s1", "v2", "a2", "t1"]);
    const intro = "An electric scooter accelerates uniformly in a straight line.";
    if (k === "s1") return { skill: "suvat", html: `${intro} It starts at ${S(u0)} ${MS} and accelerates at ${S(a)} ${MS2} for ${S(t)} s. How far does it travel in this time?`, unit: "m", answer: u0 * t + 0.5 * a * t * t, sf: 3,
      traps: [{ value: u0 * t + a * t * t, msg: "The second term is ½at²: you left out the ½." }, { value: u0 * t, msg: "That's how far it would go without accelerating. Add ½at²." }],
      solution: [`Known: ${v0}, ${i("a")}, ${i("t")}. Wanted: ${i("s")}. Not needed: ${i("v")}, so use ${i("s")} = ${v0}${i("t")} + ½${i("at")}<sup>2</sup>.`, `${i("s")} = (${S(u0)})(${S(t)}) + ½(${S(a)})(${S(t)})<sup>2</sup> = ${S(u0 * t + 0.5 * a * t * t)} m`] };
    if (k === "v2") return { skill: "suvat", html: `${intro} It starts at ${S(u0)} ${MS} and accelerates at ${S(a)} ${MS2} over ${S(s)} m. What is its final speed?`, unit: MS, answer: Math.sqrt(u0 * u0 + 2 * a * s), sf: 3,
      traps: [{ value: u0 * u0 + 2 * a * s, msg: "That's v². Take the square root." }],
      solution: [`Known: ${v0}, ${i("a")}, ${i("s")}. Not needed: ${i("t")}, so use ${i("v")}<sup>2</sup> = ${v0}<sup>2</sup> + 2${i("as")}.`, `${i("v")} = √(${S(u0)}<sup>2</sup> + 2 × ${S(a)} × ${S(s)}) = ${S(Math.sqrt(u0 * u0 + 2 * a * s))} ${MS}`] };
    if (k === "a2") return { skill: "suvat", html: `${intro} Its speed increases from ${S(u0)} ${MS} to ${S(v)} ${MS} over a distance of ${S(s)} m. Find its acceleration.`, unit: MS2, answer: (v * v - u0 * u0) / (2 * s), sf: 3,
      traps: [{ value: (v - u0) / (2 * s), msg: "Square each velocity before subtracting: a = (v² − v₀²) ⁄ 2s." }, { value: (v * v - u0 * u0) / s, msg: "Divide by 2s, not s." }],
      solution: [`Known: ${v0}, ${i("v")}, ${i("s")}. Not needed: ${i("t")}: use ${i("v")}<sup>2</sup> = ${v0}<sup>2</sup> + 2${i("as")}.`, `${i("a")} = ${frac(`${S(v)}<sup>2</sup> − ${S(u0)}<sup>2</sup>`, `2 × ${S(s)}`)} = ${S((v * v - u0 * u0) / (2 * s))} ${MS2}`] };
    return { skill: "suvat", html: `${intro} Its speed increases from ${S(u0)} ${MS} to ${S(v)} ${MS} with an acceleration of ${S(a)} ${MS2}. How long does it take?`, unit: "s", answer: (v - u0) / a, sf: 3,
      traps: [{ value: v / a, msg: "Use the change in velocity: t = (v − v₀) ⁄ a." }],
      solution: [`Known: ${v0}, ${i("v")}, ${i("a")}. Not needed: ${i("s")}: use ${i("v")} = ${v0} + ${i("at")}.`, `${i("t")} = ${frac(`${S(v)} − ${S(u0)}`, S(a))} = ${S((v - u0) / a)} s`] };
  });
}
function fallQ() {
  return retry(() => {
    const k = pick(["dropT", "dropV", "upH", "upT"]);
    const giv = `Take up as positive, use ${i("g")} = 9.80 ${MS2} and ignore air resistance.`;
    if (k === "dropT" || k === "dropV") {
      const h = val(5, 60), T = Math.sqrt((2 * h) / g), V = Math.sqrt(2 * g * h);
      if (k === "dropT") return { skill: "fall", html: `A stone is dropped from rest from a bridge ${S(h)} m above a river. ${giv} How long does it take to reach the water?`, unit: "s", answer: T, sf: 3,
        traps: [{ value: Math.sqrt(h / g), msg: "You dropped the ½: s = ½at² so t = √(2s ⁄ a)." }, { value: (2 * h) / g, msg: "That's t². Take the square root." }],
        solution: [`Up positive: ${v0} = 0, ${i("a")} = −9.80 ${MS2}, ${i("s")} = −${S(h)} m`, `${i("s")} = ½${i("at")}<sup>2</sup>, so ${i("t")} = √(${frac(`2${i("s")}`, i("a"))}) = √(${frac(`2(−${S(h)})`, "−9.80")}) = ${S(T)} s (the two negatives cancel)`] };
      return { skill: "fall", html: `A stone is dropped from rest from a bridge ${S(h)} m above a river. ${giv} How fast is it moving just before it hits the water?`, unit: MS, answer: V, sf: 3,
        traps: [{ value: 2 * g * h, msg: "That's v². Take the square root." }],
        solution: [`Up positive: ${v0} = 0, ${i("a")} = −9.80 ${MS2}, ${i("s")} = −${S(h)} m`, `${i("v")}<sup>2</sup> = 0 + 2(−9.80)(−${S(h)}), so ${i("v")} = −√(${S(2 * g * h)}) = −${S(V)} ${MS}: the negative root, because it is moving down`, `Answer: it is moving at ${S(V)} ${MS} (downwards)`] };
    }
    const U = val(5, 25), H = (U * U) / (2 * g), Tt = U / g;
    if (k === "upH") return { skill: "fall", html: `A ball is thrown vertically upwards at ${S(U)} ${MS}. ${giv} What is its maximum height above the launch point?`, unit: "m", answer: H, sf: 3,
      traps: [{ value: (U * U) / g, msg: "Divide by 2a: s = v₀² ⁄ (2 × 9.80)." }],
      solution: [`At the top ${i("v")} = 0. Up positive: ${v0} = ${S(U)} ${MS}, ${i("a")} = −9.80 ${MS2}`, `0 = ${S(U)}<sup>2</sup> + 2(−9.80)${i("s")}, so ${i("s")} = ${S(H)} m`] };
    return { skill: "fall", html: `A ball is thrown vertically upwards at ${S(U)} ${MS}. ${giv} How long does it take to reach its highest point?`, unit: "s", answer: Tt, sf: 3,
      traps: [{ value: 2 * Tt, msg: "That's the time to go up and come back down. The top is halfway." }],
      solution: [`At the top ${i("v")} = 0: 0 = ${S(U)} + (−9.80)${i("t")}`, `${i("t")} = ${S(Tt)} s`] };
  });
}
// Velocity–time graph read from a diagram in the question.
function vtGraphQ() {
  const V = pick([4, 6, 8, 10, 12, 15, 16, 20]), t1 = pick([2, 3, 4, 5]), t2 = pick([3, 4, 5, 6]), t3 = pick([2, 3, 4]);
  const T = t1 + t2 + t3, pts = [[0, 0], [t1, V], [t1 + t2, V], [T, 0]];
  const ys = [2, 4, 5].filter((st) => V % st === 0 && V / st <= 8).pop() || 1; // gridlines land exactly on the top speed
  const pic = (shade) => fig(graph({ xlab: "time t (s)", ylab: "velocity v (m s⁻¹)", xmax: T, ymax: V + ys, xstep: 1, ystep: ys, series: [{ pts, shade }] }));
  const k = pick(["a1", "a3", "area"]);
  if (k === "a1") return { skill: "vtgraph", html: `The velocity–time graph shows a lift moving upwards (up positive).${pic(false)} What is the acceleration during the first ${t1} s?`, unit: MS2, answer: V / t1, sf: null,
    traps: [{ value: t1 / V, msg: "Gradient is rise ÷ run: change in velocity ÷ change in time." }],
    solution: [`Acceleration is the gradient of a velocity–time graph.`, `${i("a")} = ${frac("rise", "run")} = ${frac(`${V} − 0`, `${t1} − 0`)} = ${num(V / t1, 3)} ${MS2}`] };
  if (k === "a3") return { skill: "vtgraph", html: `The velocity–time graph shows a lift moving upwards (up positive).${pic(false)} What is the acceleration in the final stage, from ${t1 + t2} s to ${T} s? Include the sign.`, unit: MS2, answer: -V / t3, sf: null,
    traps: [{ value: V / t3, msg: "The velocity is decreasing, so the gradient (and the acceleration) is negative." }],
    solution: [`Gradient = ${frac("rise", "run")} = ${frac(`0 − ${V}`, `${T} − ${t1 + t2}`)}`, `${i("a")} = ${num(-V / t3, 3)} ${MS2}: the lift is slowing down`] };
  const area = 0.5 * t1 * V + t2 * V + 0.5 * t3 * V;
  return { skill: "vtgraph", html: `The velocity–time graph shows a lift moving upwards (up positive).${pic(true)} How far does the lift travel in the whole ${T} s?`, unit: "m", answer: area, sf: null,
    traps: [{ value: V * T, msg: "Only the middle section is a rectangle. The first and last sections are triangles: area = ½ × base × height." }],
    solution: [`Displacement is the area under a velocity–time graph.`, `Area = ½(${t1})(${V}) + (${t2})(${V}) + ½(${t3})(${V})`, `= ${num(area, 3)} m`] };
}
// Position–time graph: velocity from the gradient.
function stGraphQ() {
  const t1 = pick([2, 3, 4, 5]), s1 = pick([8, 12, 16]), t2 = pick([2, 3, 4]), back = pick([0, s1 / 2]);
  const pts = [[0, 0], [t1, s1], [t1 + t2, s1], [t1 + t2 + pick([2, 3]), back]];
  const T = pts[3][0];
  const pic = fig(graph({ xlab: "time t (s)", ylab: "position s (m)", xmax: T, ymax: s1 + 4, xstep: 1, ystep: 2, series: [{ pts }] }));
  const k = pick(["first", "middle", "last"]);
  if (k === "first") return { skill: "stgraph", html: `The position–time graph shows a robot moving along a straight track (forwards positive).${pic} What is its velocity during the first ${t1} s?`, unit: MS, answer: s1 / t1, sf: null,
    traps: [{ value: t1 / s1, msg: "Velocity is the gradient: change in position ÷ change in time." }],
    solution: [`Velocity is the gradient of a position–time graph.`, `${i("v")} = ${frac(`${s1} − 0`, `${t1} − 0`)} = ${num(s1 / t1, 3)} ${MS}`] };
  if (k === "middle") return { skill: "stgraph", html: `The position–time graph shows a robot moving along a straight track (forwards positive).${pic} What is its velocity between ${t1} s and ${t1 + t2} s?`, unit: MS, answer: 0, sf: null, tol: 0.01,
    traps: [{ value: s1, msg: "That's its position. A flat line on a position–time graph means the position isn't changing." }],
    solution: [`The line is flat (gradient 0): the position isn't changing.`, `${i("v")} = 0 ${MS}: the robot is stationary.`] };
  return { skill: "stgraph", html: `The position–time graph shows a robot moving along a straight track (forwards positive).${pic} What is its velocity in the last section, from ${t1 + t2} s to ${T} s? Include the sign.`, unit: MS, answer: (back - s1) / (T - t1 - t2), sf: null,
    traps: [{ value: (s1 - back) / (T - t1 - t2), msg: "The position is decreasing, so the robot moves backwards: the velocity is negative." }],
    solution: [`${i("v")} = ${frac(`${back} − ${s1}`, `${T} − ${t1 + t2}`)}`, `${i("v")} = ${num((back - s1) / (T - t1 - t2), 3)} ${MS} (moving backwards)`] };
}
function weightQ() {
  return retry(() => {
    // Realistic masses for each context: a backpack, a box, an astronaut.
    const k = pick(["W", "m", "moon"]), m = k === "W" ? val(1, 15) : k === "moon" ? val(55, 120) : val(0.5, 90);
    if (k === "W") return { skill: "weight", html: `A student's backpack has a mass of ${S(m)} kg. Using ${i("g")} = 9.80 ${MS2}, what is its weight?`, unit: "N", answer: m * g, sf: 3,
      traps: [{ value: m / g, msg: "Weight = mass × g. You divided." }],
      solution: [`Weight is the gravitational force: ${i("F")} = ${i("mg")} (from ${i("a")} = ${frac(i("F"), i("m"))} with ${i("a")} = ${i("g")})`, `${i("F")} = ${S(m)} × 9.80 = ${S(m * g)} N`] };
    if (k === "m") { const W = roundSF(m * g, 3); return { skill: "weight", html: `A box has a weight of ${S(W)} N on Earth, where ${i("g")} = 9.80 ${MS2}. What is its mass?`, unit: "kg", answer: W / g, sf: 3,
      traps: [{ value: W * g, msg: "Mass = weight ÷ g. You multiplied." }],
      solution: [`${i("m")} = ${frac(i("F"), i("g"))} = ${frac(S(W), "9.80")} = ${S(W / g)} kg`] }; }
    return { skill: "weight", html: `An astronaut has a mass of ${S(m)} kg. What is the astronaut's weight on the Moon, where the gravitational field strength is ${i("g")} = 1.62 ${MS2}?`, unit: "N", answer: m * 1.62, sf: 3,
      traps: [{ value: m * g, msg: "That's the weight on Earth. On the Moon use g = 1.62 m s⁻²." }, { value: m, msg: "That's the mass, which is the same everywhere. Weight depends on g." }],
      solution: [`Mass doesn't change; weight depends on ${i("g")}.`, `${i("F")} = ${i("mg")} = ${S(m)} × 1.62 = ${S(m * 1.62)} N`] };
  });
}
function fmaQ() {
  return retry(() => {
    const k = pick(["a", "F", "net"]), m = val(0.5, 1500);
    if (k === "a") { const F = val(2, 9000); if (F / m > 20 || F / m < 0.05) return null; /* keep accelerations everyday-sized */ return { skill: "fma", html: `A net force of ${S(F)} N acts on a ${S(m)} kg object. Using ${i("a")} = ${frac(i("F"), i("m"))}, find its acceleration.`, unit: MS2, answer: F / m, sf: 3,
      traps: [{ value: m / F, msg: "Acceleration = force ÷ mass. Your fraction is upside down." }, { value: F * m, msg: "Divide the force by the mass." }],
      solution: [`${i("a")} = ${frac(i("F"), i("m"))} = ${frac(S(F), S(m))} = ${S(F / m)} ${MS2}`] }; }
    if (k === "F") { const a = val(0.2, 9); if (m * a > 15000) return null; return { skill: "fma", html: `What net force is needed to give a ${S(m)} kg object an acceleration of ${S(a)} ${MS2}?`, unit: "N", answer: m * a, sf: 3,
      traps: [{ value: a / m, msg: "Rearrange a = F ⁄ m by multiplying both sides by m: F = ma." }],
      solution: [`${i("F")} = ${i("ma")} = ${S(m)} × ${S(a)} = ${S(m * a)} N`] }; }
    const mc = val(600, 1800), thrust = val(1500, 6000), drag = roundSF(thrust * rnd.sf(0.2, 0.8, 2), 3);
    const pic = fig(fbd([{ dir: "right", len: 110, label: `driving force ${S(thrust)} N`, col: "amber" }, { dir: "left", len: 110 * drag / thrust, label: `resistance ${S(drag)} N`, col: "red" }, { dir: "up", len: 60, label: "normal force", col: "teal" }, { dir: "down", len: 60, label: "weight", col: "ink" }], { body: "car", w: 560 }));
    return { skill: "fma", html: `The force diagram shows a ${S(mc)} kg car on a level road. The vertical forces balance.${pic} Find the car's acceleration.`, unit: MS2, answer: (thrust - drag) / mc, sf: 3,
      traps: [{ value: thrust / mc, msg: "Use the net force: driving force minus resistance." }, { value: (thrust + drag) / mc, msg: "The forces act in opposite directions, so subtract them to find the net force." }],
      solution: [`Net force = ${S(thrust)} − ${S(drag)} = ${S(thrust - drag)} N forwards`, `${i("a")} = ${frac(i("F"), i("m"))} = ${frac(S(thrust - drag), S(mc))} = ${S((thrust - drag) / mc)} ${MS2}`] };
  });
}
function stopQ() {
  return retry(() => {
    const kmh = pick([40, 50, 60, 70, 80, 90, 100, 110]), tr = val(0.7, 2.0), dec = val(5, 8.5);
    const v = kmh / 3.6, dr = v * tr, db = (v * v) / (2 * dec), tot = dr + db;
    const pic = fig(stopping(dr, db));
    return { skill: "stop", html: `A driver travelling at ${kmh} km h${u("^-1")} sees a hazard. Their reaction time is ${S(tr)} s, then the car brakes with a constant deceleration of ${S(dec)} ${MS2} until it stops.${pic} Find the total stopping distance.`, unit: "m", answer: tot, sf: 3,
      traps: [{ value: db, msg: "That's only the braking distance. Add the distance travelled during the reaction time." }, { value: dr, msg: "That's only the reaction distance. Add the braking distance." }, { value: kmh * tr + (kmh * kmh) / (2 * dec), msg: "Convert the speed to m s⁻¹ first (divide by 3.6)." }],
      solution: [`${kmh} km h${u("^-1")} ÷ 3.6 = ${S(v)} ${MS}`, `Reaction distance (constant speed): ${i("s")} = ${i("vt")} = ${S(v)} × ${S(tr)} = ${S(dr)} m`, `Braking distance: 0 = ${S(v)}<sup>2</sup> + 2(−${S(dec)})${i("s")}, so ${i("s")} = ${S(db)} m`, `Stopping distance = ${S(dr)} + ${S(db)} = ${S(tot)} m`] };
  });
}

export const GENERATORS = { speed: speedQ, disp: dispQ, accel: accelQ, suvat: suvatQ, fall: fallQ, vtgraph: vtGraphQ, stgraph: stGraphQ, weight: weightQ, fma: fmaQ, stop: stopQ };

// ---------- lessons ----------
const eqTable = `<table class="data"><caption>The equations of motion (all on your formula sheet)</caption><thead><tr><th>Equation</th><th>Leaves out</th></tr></thead><tbody>
  <tr><td>${i("v")} = ${v0} + ${i("at")}</td><td>${i("s")}</td></tr><tr><td>${i("s")} = ${v0}${i("t")} + ½${i("at")}<sup>2</sup></td><td>${i("v")}</td></tr><tr><td>${i("v")}<sup>2</sup> = ${v0}<sup>2</sup> + 2${i("as")}</td><td>${i("t")}</td></tr></tbody></table>`;

export const UNIT = {
  id: "s1-motion", course: "S1", number: 1, title: "Linear motion and forces",
  blurb: "How things move in a straight line, how to calculate and graph that motion, and how forces change it.",
  intentions: [
    "Describe motion using distance, displacement, speed, velocity and acceleration, telling scalars from vectors.",
    "Solve problems with the equations of motion for constant acceleration, including free fall.",
    "Construct and interpret position–time, velocity–time and acceleration–time graphs.",
    "Apply Newton’s three laws, using force diagrams, to explain and predict motion.",
  ],
  lessons: [
    { id: "displacement", title: "Distance, displacement and speed", li: [0], solo: "U", skills: ["disp", "speed"],
      sc: ["I can explain the difference between distance (a scalar) and displacement (a vector).", "I can calculate speed, distance or time using " + i("v") + " = " + frac(i("s"), i("t")) + "."],
      notes: `
<p>A <b>scalar</b> has size only; a <b>vector</b> has size and direction. Distance and speed are scalars. Displacement and velocity are vectors, so their direction matters.</p>
<p><b>Distance</b> is the total length of the path travelled. <b>Displacement</b> is the change in position: a straight line from start to finish, with a direction. If you walk 40 m east and then 30 m west, you have walked a distance of 70 m but your displacement is only 10 m east.</p>
${fig(numberLine([{ d: 40, label: "40 m east" }, { d: -30, label: "30 m west" }]), "Taking east as positive: displacement = (+40) + (−30) = +10 m, so 10 m east.")}
<p>To give a direction with a sign, <b>choose a positive direction first and say what it is</b>. A negative answer then means the opposite direction. The sign only has meaning once the positive direction is stated.</p>
<p><b>Average speed</b> = distance ÷ time; <b>average velocity</b> = displacement ÷ time. For motion at constant velocity in a straight line they're the same size, and your formula sheet gives ${i("v")} = ${frac(i("s"), i("t"))}. All quantities must be in SI units: metres and seconds.</p>`,
      example: { q: `A student walks 40.0 m east then 30.0 m west in 50.0 s. Find their average speed and average velocity.`, steps: [`Distance = 40.0 + 30.0 = 70.0 m, so average speed = ${frac("70.0", "50.0")} = 1.40 ${MS}`, `East positive: displacement = +40.0 − 30.0 = +10.0 m`, `Average velocity = ${frac("10.0", "50.0")} = 0.200 ${MS} east`] },
      learned: `Distance and speed ignore direction; <b>displacement and velocity include it</b>, so they can be smaller than distance and speed, or negative. Choosing and stating a positive direction is what gives the sign its meaning.` },
    { id: "acceleration", title: "Velocity and acceleration", li: [0], solo: "U", skills: ["accel"],
      sc: ["I can explain acceleration as the rate of change of velocity.", "I can calculate acceleration, final velocity or time, including negative accelerations."],
      notes: `
<p><b>Acceleration</b> is how quickly velocity changes: ${i("a")} = ${frac(`Δ${i("v")}`, `Δ${i("t")}`)}, where Δ (delta) means "change in", always final minus initial. Its unit is m s${u("^-2")}: metres per second, per second. An acceleration of 3 ${MS2} means the velocity changes by 3 ${MS} every second.</p>
${fig(graph({ xlab: "time t (s)", ylab: "velocity v (m s⁻¹)", xmax: 5, ymax: 16, xstep: 1, ystep: 4, series: [{ pts: [[0, 2], [5, 14]] }], triangle: { x1: 1, x2: 4, y1: 4.4, y2: 11.6, rise: "Δv = 7.2", run: "Δt = 3" } }), "Constant acceleration is a straight line on a velocity–time graph. Its gradient, Δv ÷ Δt, is the acceleration: 7.2 ÷ 3 = 2.4 m s⁻².")}
<p>Acceleration is a vector. If you take the direction of motion as positive, a speeding-up object has positive acceleration and a slowing object has <b>negative acceleration</b>. "Deceleration" just means acceleration opposite to the motion.</p>
<p>Rearranging ${i("a")} = ${frac(`${i("v")} − ${v0}`, i("t"))} gives ${i("v")} = ${v0} + ${i("at")}, the first equation of motion on your formula sheet. ${v0} is the initial velocity; ${i("v")} is the velocity after time ${i("t")}.</p>
${fig(graph({ xlab: "time t (s)", ylab: "velocity v (m s⁻¹)", xmax: 6, ymax: 14, xstep: 1, ystep: 2, series: [{ pts: [[0, 2], [6, 12]], label: "speeding up", col: "amber" }, { pts: [[0, 6], [6, 6]], label: "constant velocity", col: "ink" }, { pts: [[0, 12], [6, 3]], label: "slowing down", col: "teal" }] }), "Steeper means a bigger acceleration. Flat means zero acceleration; sloping down means the acceleration is negative.")}
<p>The velocity at a particular instant is the <b>instantaneous velocity</b>, the reading on a speedometer. It can differ from the average velocity over a whole trip.</p>`,
      example: { q: `A car brakes from 25.0 ${MS} to 10.0 ${MS} in 5.00 s. Find its acceleration.`, steps: [`Direction of motion positive: Δ${i("v")} = 10.0 − 25.0 = −15.0 ${MS}`, `${i("a")} = ${frac("−15.0", "5.00")} = −3.00 ${MS2}`, `The negative sign means the acceleration is opposite to the motion: the car is slowing.`] },
      learned: `Acceleration is the <b>rate of change of velocity</b>: change in velocity (final − initial) divided by time. Its sign tells you whether it acts with or against your positive direction, which is why a braking car has a negative acceleration.` },
    { id: "equations", title: "The equations of motion", li: [1], solo: "M", skills: ["suvat", "accel"],
      sc: ["I can list the five quantities (" + i("s") + ", " + v0 + ", " + i("v") + ", " + i("a") + ", " + i("t") + ") for a problem.", "I can choose the equation that leaves out the quantity I don’t know and don’t need.", "I can solve constant-acceleration problems with clear working."],
      notes: `
<p>When acceleration is <b>constant</b>, five quantities describe the motion: displacement ${i("s")}, initial velocity ${v0}, final velocity ${i("v")}, acceleration ${i("a")} and time ${i("t")}. Each equation on your formula sheet links four of them and leaves one out.</p>
${eqTable}
<p><b>The method:</b> (1) sketch and choose a positive direction; (2) list the three quantities you know, with signs; (3) name the one you want; (4) the fifth is the one you don't need, so choose the equation that leaves it out; (5) rearrange, substitute with units, and give the answer to sensible significant figures.</p>
${fig(graph({ xlab: "time t (s)", ylab: "velocity v (m s⁻¹)", xmax: 6, ymax: 14, xstep: 1, ystep: 2, series: [{ pts: [[0, 2], [6, 12]], shade: true }] }), "The shaded area under a velocity–time graph is the displacement. s = v₀t + ½at² is the rectangle (v₀t) plus the triangle (½at²).")}
<p>These equations only work when the acceleration is constant. If it changes, split the motion into stages and treat each stage separately, carrying the final velocity of one stage into the next as its ${v0}.</p>`,
      example: { q: `A scooter accelerates from 4.00 ${MS} at 1.50 ${MS2} for 6.00 s. How far does it travel?`, steps: [`Known: ${v0} = 4.00 ${MS}, ${i("a")} = 1.50 ${MS2}, ${i("t")} = 6.00 s. Want ${i("s")}. Don't need ${i("v")}.`, `${i("s")} = ${v0}${i("t")} + ½${i("at")}<sup>2</sup> = (4.00)(6.00) + ½(1.50)(6.00)<sup>2</sup>`, `${i("s")} = 24.0 + 27.0 = 51.0 m`] },
      learned: `Every constant-acceleration problem uses five quantities, and each equation leaves one out. <b>Identifying the quantity you neither know nor need tells you which equation to use</b>, so you never have to guess.` },
    { id: "free-fall", title: "Free fall and vertical motion", li: [1], solo: "M", skills: ["fall"],
      sc: ["I can state that a free-falling object accelerates at 9.80 m s<sup>−2</sup> downwards, whatever its mass.", "I can solve vertical motion problems with a stated sign convention.", "I can describe how air resistance changes a fall, including terminal velocity."],
      notes: `
<p>Near Earth's surface, an object moving only under gravity is in <b>free fall</b>. Ignoring air resistance, every free-falling object accelerates at ${i("g")} = 9.80 ${MS2} <b>downwards</b>, whatever its mass, whether it's going up, coming down, or momentarily stopped at the top.</p>
${fig(strobe(7, 0.1), "A dropped ball photographed every 0.100 s. The gaps grow each time because the ball speeds up by 0.980 m s⁻¹ every 0.100 s.")}
<p>Choose up as positive and keep it for the whole problem: then ${i("a")} = −9.80 ${MS2}, a fall below the start is a negative displacement, and downward velocities are negative. The same equations of motion apply, since the acceleration is constant.</p>
<p>At the <b>top</b> of a vertical throw, the velocity is zero for an instant, but the acceleration is still 9.80 ${MS2} down: that's what turns the object around. Without air resistance the motion is symmetrical: the time up equals the time down.</p>
<p><b>Air resistance</b> grows with speed. A falling skydiver speeds up until air resistance equals their weight; the net force is then zero, so they stop accelerating and fall at a constant <b>terminal velocity</b>. Free fall is a good model only while air resistance is small compared with weight.</p>
${fig(fbd([{ dir: "down", len: 90, label: "weight", col: "ink" }, { dir: "up", len: 90, label: "air resistance", col: "teal" }], { body: "skydiver" }), "At terminal velocity, air resistance balances weight: zero net force, so zero acceleration.")}`,
      example: { q: `A ball is thrown straight up at 14.0 ${MS}. Find its maximum height.`, steps: [`Up positive: ${v0} = +14.0 ${MS}, ${i("a")} = −9.80 ${MS2}, ${i("v")} = 0 at the top`, `${i("v")}<sup>2</sup> = ${v0}<sup>2</sup> + 2${i("as")}: 0 = 14.0<sup>2</sup> + 2(−9.80)${i("s")}`, `${i("s")} = 10.0 m above the launch point`] },
      learned: `Free fall is <b>constant acceleration of 9.80 m s<sup>−2</sup> downwards</b>, so the equations of motion apply with a sign convention. Mass doesn't change the fall; air resistance does, and when it balances weight the object falls at terminal velocity.` },
    { id: "motion-graphs", title: "Motion graphs", li: [2], solo: "R", skills: ["stgraph", "vtgraph"],
      sc: ["I can find velocity from the gradient of a position–time graph, including instantaneous velocity from a tangent.", "I can find acceleration from the gradient of a velocity–time graph.", "I can find displacement from the area under a velocity–time graph."],
      notes: `
<p>Motion graphs show the same motion in different ways, and they're linked: <b>the gradient of each graph is the next graph down</b>.</p>
${fig(graph({ xlab: "time t (s)", ylab: "position s (m)", xmax: 8, ymax: 16, xstep: 1, ystep: 4, series: [{ pts: [[0, 0], [1, 0.5], [2, 2], [3, 4.5], [4, 8], [5, 11], [6, 13], [7, 14], [8, 14]] }], tangent: { x: 3, y: 4.5, slope: 3, dx: 1.4 } }), "Position–time: a curve means the velocity is changing. The gradient of the tangent at 3 s is the instantaneous velocity there (3 m s⁻¹).")}
<p><b>Position–time (s–t):</b> the gradient is the velocity. A straight line means constant velocity; a flat line means stationary; a curve means accelerating. For a curve, draw a <b>tangent</b> (a straight line just touching the curve) and find its gradient to get the <b>instantaneous velocity</b>.</p>
<p><b>Velocity–time (v–t):</b> the gradient is the acceleration, and the <b>area under the line is the displacement</b> (split it into rectangles and triangles). A line below the time axis means moving backwards.</p>
${fig(graph({ xlab: "time t (s)", ylab: "velocity v (m s⁻¹)", xmax: 10, ymax: 12, xstep: 1, ystep: 2, series: [{ pts: [[0, 0], [3, 9], [7, 9], [10, 0]], shade: true }] }), "Velocity–time: gradient = acceleration; shaded area = displacement = ½(3)(9) + (4)(9) + ½(3)(9) = 63 m.")}
<p><b>Acceleration–time (a–t):</b> for constant acceleration it's a horizontal line, and the area under it is the change in velocity.</p>
<p>The gradient is always "rise ÷ run" using values read from the axes, with units: metres ÷ seconds gives m s${u("^-1")}.</p>`,
      example: { q: `A v–t graph rises in a straight line from 0 to 12.0 ${MS} in 4.00 s, then stays flat for 6.00 s. Find the acceleration and the displacement.`, steps: [`Acceleration = gradient = ${frac("12.0 − 0", "4.00 − 0")} = 3.00 ${MS2}`, `Displacement = area = ½(4.00)(12.0) + (6.00)(12.0)`, `= 24.0 + 72.0 = 96.0 m`] },
      learned: `Graphs link the quantities of motion: <b>gradient of s–t = velocity, gradient of v–t = acceleration, area under v–t = displacement</b>. That means one graph lets you find quantities you weren't given directly.` },
    { id: "newton-1-2", title: "Newton’s first and second laws", li: [3], solo: "M", skills: ["weight", "fma"],
      sc: ["I can use inertia to explain Newton’s first law.", "I can calculate force, mass or acceleration using " + i("a") + " = " + frac(i("F"), i("m")) + ", using the net force.", "I can explain the difference between mass and weight, and calculate weight."],
      notes: `
<p>A <b>force</b> is a push or pull that can change an object's motion. Forces are vectors, measured in newtons (N).</p>
<p><b>Newton's first law:</b> an object stays at rest, or keeps moving at constant velocity, unless an <b>unbalanced (net) force</b> acts on it. Objects resist changes to their motion; this is <b>inertia</b>, and more mass means more inertia. It's why passengers lurch forwards when a bus brakes: their bodies keep moving.</p>
<p><b>Newton's second law:</b> a net force makes an object accelerate in the direction of the net force: ${i("a")} = ${frac(i("F"), i("m"))} on your formula sheet, or ${i("F")} = ${i("ma")}. ${i("F")} must be the <b>net force</b>: add the forces as vectors first, taking one direction as positive.</p>
${fig(fbd([{ dir: "right", len: 120, label: "driving force 3000 N", col: "amber" }, { dir: "left", len: 60, label: "resistance 1500 N", col: "red" }, { dir: "up", len: 60, label: "normal force", col: "teal" }, { dir: "down", len: 60, label: "weight", col: "ink" }], { body: "car", w: 560 }), "Vertical forces balance; horizontally the net force is 3000 − 1500 = 1500 N forwards.")}
${fig(fbd([{ dir: "right", len: 90, label: "driving force 1500 N", col: "amber" }, { dir: "left", len: 90, label: "resistance 1500 N", col: "red" }], { body: "car", w: 560, h: 200 }), "Balanced forces: zero net force, so the car keeps a constant velocity (Newton's first law). It does not need a net force to keep moving.")}
<p><b>Mass</b> (kg) is the amount of matter and is the same everywhere. <b>Weight</b> (N) is the gravitational force on that mass. Applying ${i("a")} = ${frac(i("F"), i("m"))} to free fall, where ${i("a")} = ${i("g")}, gives <b>weight = ${i("mg")}</b>. This isn't printed separately on the formula sheet, but it comes straight from it. On the Moon, ${i("g")} is 1.62 ${MS2}, so the same mass weighs less.</p>`,
      example: { q: `A 1200 kg car has a driving force of 3000 N and resistance of 1500 N. Find its acceleration.`, steps: [`Forward positive: net force = 3000 − 1500 = 1500 N`, `${i("a")} = ${frac(i("F"), i("m"))} = ${frac("1500", "1200")}`, `${i("a")} = 1.25 ${MS2} forwards`] },
      learned: `Motion only changes when there's a <b>net force</b>; without one, inertia keeps things doing what they were doing. The net force sets the acceleration through ${i("a")} = ${frac(i("F"), i("m"))}, and weight is just that law applied to gravity: ${i("F")} = ${i("mg")}.` },
    { id: "force-diagrams", title: "Force diagrams and Newton’s third law", li: [3], solo: "R", skills: ["fma", "weight"],
      sc: ["I can draw a force diagram showing every force on one object, including the normal force.", "I can identify Newton’s third law force pairs and explain why they don’t cancel.", "I can use a force diagram to find the net force and the acceleration."],
      notes: `
<p>A <b>force diagram</b> (free-body diagram) shows one object as a box or dot, with an arrow for every force acting <b>on</b> it: starting at the object, pointing in the force's direction, longer for bigger forces, and labelled.</p>
${fig(fbd([{ dir: "up", len: 80, label: "normal force (table on book)", col: "teal" }, { dir: "down", len: 80, label: "weight (Earth on book)", col: "ink" }], { body: "book", w: 560 }), "A book resting on a table: the normal force balances the weight, so the net force is zero and the book stays at rest.")}
<p>The <b>normal force</b> is the push of a surface on an object, at right angles to the surface. It's why you don't fall through the floor.</p>
<p><b>Newton's third law:</b> when two objects interact, they exert forces on each other that are <b>equal in size and opposite in direction</b>. Each pair is the same type of force acting on <b>different objects</b>: Earth pulls the book down (weight), and the book pulls Earth up just as hard.</p>
${fig(thirdLawPair(), "Two skaters push apart. Each push acts on the other skater, so each skater moves off in the opposite direction.")}
<p>Third-law pairs never cancel, because they act on different objects. On a force diagram of one object you only ever see one force from each pair. The book's weight and the normal force are equal here, but they are <b>not</b> a third-law pair: they act on the same object, and they're different types of force.</p>
<p>Rockets use the third law: the rocket pushes exhaust gas backwards, so the gas pushes the rocket forwards. It works in space, with nothing to push against.</p>`,
      example: { q: `A 0.500 kg book is pushed along a table with 4.00 N while friction is 1.50 N. Find its acceleration.`, steps: [`Vertical: normal force balances weight (0.500 × 9.80 = 4.90 N each)`, `Horizontal, direction of push positive: net force = 4.00 − 1.50 = 2.50 N`, `${i("a")} = ${frac("2.50", "0.500")} = 5.00 ${MS2}`] },
      learned: `A force diagram isolates <b>one object</b>, so you can add only the forces acting on it to find the net force. Third-law pairs act on <b>two different objects</b>, which is why they never cancel each other out.` },
    { id: "stopping", title: "Putting it together: stopping distances", li: [1, 2, 3], solo: "E", skills: ["stop", "suvat", "fma", "vtgraph"],
      sc: ["I can split a real situation into stages: constant velocity, then constant acceleration.", "I can calculate a stopping distance and explain how speed, reaction time and road conditions affect it."],
      notes: `
<p>Road safety is the whole topic in one problem. When a driver sees a hazard, the car keeps moving at constant velocity during the <b>reaction time</b> (Newton's first law: nothing has changed the motion yet). Then the brakes give a constant negative acceleration until it stops.</p>
${fig(stopping(20, 35), "Stopping distance = reaction distance (constant velocity) + braking distance (constant deceleration).")}
<p><b>Reaction distance</b> = speed × reaction time (constant velocity, ${i("s")} = ${i("vt")}). <b>Braking distance</b> comes from ${i("v")}<sup>2</sup> = ${v0}<sup>2</sup> + 2${i("as")} with ${i("v")} = 0. Convert km h${u("^-1")} to m s${u("^-1")} first by dividing by 3.6.</p>
${fig(graph({ xlab: "time t (s)", ylab: "velocity v (m s⁻¹)", xmax: 6, ymax: 20, xstep: 1, ystep: 4, series: [{ pts: [[0, 16.7], [1.2, 16.7], [4.3, 0]], shade: true }] }), "The same stop as a velocity–time graph: the shaded area is the stopping distance.")}
<p>Because braking distance depends on ${v0}<sup>2</sup>, doubling the speed makes the braking distance <b>four times</b> as long. Tiredness, alcohol and phones lengthen the reaction time; wet roads reduce the friction, so the deceleration is smaller (${i("a")} = ${frac(i("F"), i("m"))}) and the braking distance longer.</p>`,
      example: { q: `A car at 60 km h${u("^-1")} has a 1.50 s reaction time and decelerates at 7.00 ${MS2}. Find the stopping distance.`, steps: [`60 ÷ 3.6 = 16.7 ${MS}`, `Reaction distance = 16.7 × 1.50 = 25.0 m`, `Braking: 0 = 16.7<sup>2</sup> + 2(−7.00)${i("s")}, so ${i("s")} = 19.8 m`, `Stopping distance = 25.0 + 19.8 = 44.8 m`] },
      learned: `Real problems come in <b>stages</b>, each with its own physics: constant velocity, then constant acceleration. Recognising the stages and linking them (the speed at the end of one is the start of the next) is how you apply this topic to new situations, like explaining why speed limits near schools are so low.` },
  ],
};
