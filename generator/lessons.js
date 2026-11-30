// Content for Subtopic 1.1 lessons 1–4. Notation follows the SACE Stage 2 Physics formula sheet.
// Markup: $..$ math (italic letters, ~ = vector arrow, _ sub, ^ sup), ^{..} / _{..} in text, **bold**.

const L1 = {
  num: 1,
  file: "L01 Vectors",
  title: "Vectors: the language of motion",
  subtitle: "Scalars and vectors, vector addition and subtraction, components",
  intentions: [
    "Distinguish between scalar and vector quantities",
    "Write vectors using formula sheet notation",
    "Add and subtract vectors in one and two dimensions",
    "Resolve a vector into horizontal and vertical components",
  ],
  success: [
    "I can sort quantities into scalars and vectors",
    "I can add two perpendicular vectors and state the magnitude and direction",
    "I can use $v_H = v cos θ$ and $v_V = v sin θ$",
    "I can find $Δv~$ by vector subtraction",
  ],
  formulas: ["$v_H = v cos θ$", "$v_V = v sin θ$", "$θ$ = angle to horizontal"],
  slides: [
    { type: "title" },
    { type: "intentions" },
    {
      type: "compare", title: "Scalars and vectors",
      left: { head: "Scalar", sub: "magnitude only", items: ["distance", "speed", "mass $m$", "time $t$", "kinetic energy $E_K$"] },
      right: { head: "Vector", sub: "magnitude and direction", items: ["displacement $s~$", "velocity $v~$", "acceleration $a~$", "force $F~$", "momentum $p~$"] },
      notes: "Start with a quick sort: call out quantities and have students show S or V on mini whiteboards. Point out that weight is a force, so it is a vector. Speed is the magnitude of velocity; distance is not always the magnitude of displacement.",
    },
    {
      type: "cards", title: "Formula sheet notation",
      lead: "Vectors are indicated by arrows. If only the magnitude of a vector quantity is used, the arrow is not used.",
      cards: [
        { big: "$v~$", text: "a vector: has magnitude and direction, e.g. 15.0 m s^{−1} north" },
        { big: "$v$", text: "magnitude only, e.g. 15.0 m s^{−1}" },
        { big: "+ / −", text: "in one dimension, a sign shows direction once you choose which way is positive" },
      ],
      notes: "This wording is taken directly from the top of the SACE formula sheet. Have students find it on their own copy. Units are written with spaces and negative indices, as on the sheet: m s^{−1}, m s^{−2}.",
    },
    {
      type: "workedImage", title: "Adding vectors in one dimension", image: "number_line.png",
      problem: "A student walks 25.0 m east, then 40.0 m west. Find the distance travelled and the displacement.",
      steps: [
        "Choose east as positive",
        "Distance (scalar) = 25.0 + 40.0 = 65.0 m",
        "Displacement: $s~$ = (+25.0) + (−40.0) = −15.0 m",
        "Answer: displacement is 15.0 m west",
      ],
      notes: "Emphasise that the sign is only meaningful once a positive direction is chosen and stated. The final answer should state direction in words. Read the number line with the class: each arrow starts where the previous one finished (head to tail), and the resultant runs from the start (0) to where the student ends up (−15). The distance (65.0 m) is the total length of both arrows, ignoring direction; the displacement (15.0 m west) is only the resultant arrow. This is the one-dimensional version of the head-to-tail addition on the next slide, and the same sign convention idea returns for vertical motion in Lesson 2 (up as positive).",
    },
    {
      type: "workedImage", title: "Adding perpendicular vectors", image: "plane.png",
      problem: "A plane flies at 220 m s^{−1} north in a crosswind of 35.0 m s^{−1} east. Find its resultant velocity.",
      steps: [
        "Draw the vectors head to tail",
        "Magnitude: $v$ = √(220^{2} + 35.0^{2}) = 223 m s^{−1}",
        "Direction: tan $θ$ = 35.0 ⁄ 220, so $θ$ = 9.04°",
        "Answer: 223 m s^{−1} at 9.04° east of north",
      ],
      notes: "Stress that a vector answer needs both magnitude and direction. The angle is measured from north here, so say 'east of north'. Students often state only the magnitude.",
    },
    {
      type: "bulletsImage", title: "Resolving into components", image: "components.png",
      bullets: [
        "Any vector can be replaced by two perpendicular components",
        "From the formula sheet: $v_H = v cos θ$ and $v_V = v sin θ$",
        "$θ$ is the angle to the horizontal",
        "The components can be treated separately, which is the key idea for projectiles",
      ],
      notes: "Link to Stage 1 trigonometry. Make sure students use the angle to the horizontal, as the formula sheet defines it. If an angle is given from the vertical, the formulas change: see the next slide.",
    },
    {
      type: "bulletsImage", title: "When the angle is given from the vertical", image: "components_vertical.png",
      bullets: [
        "Some questions give the angle from the vertical; we call it $φ$ (phi) so it is not confused with $θ$",
        "The side next to $φ$ is now vertical: $v_V = v cos φ$",
        "The side opposite $φ$ is horizontal: $v_H = v sin φ$",
        "Or convert first: $θ$ = 90° − $φ$, then use the formula sheet as printed",
      ],
      notes: "Why this slide matters: the formula sheet prints v_H = v cos θ and v_V = v sin θ with θ defined as the angle to the horizontal. Neither v_H = v sin φ nor v_V = v cos φ is on the sheet; students must work them out from the triangle each time. The rule that always works is 'cos goes with the side next to the angle, sin goes with the side opposite'. When the angle is measured from the vertical, the vertical side is next to it, so the vertical component gets cos and the horizontal component gets sin, the opposite of the formula sheet. The two approaches agree because sin φ = cos(90° − φ) = cos θ. Example: 10.0 m s^{−1} at 30.0° from the vertical gives v_H = 10.0 sin 30.0° = 5.00 m s^{−1} and v_V = 10.0 cos 30.0° = 8.66 m s^{−1}; converting first, θ = 60.0° and v_H = 10.0 cos 60.0° = 5.00 m s^{−1}, the same. φ is our label, not a formula sheet symbol, so students should define it in their working (for example 'φ = angle from the vertical'). Common error: using the formula sheet expressions with the angle from the vertical, which swaps the components. Safest habit to recommend: convert to the angle to the horizontal first. This appears again with angled launches (Lessons 6–8) and with banked curves and forces on slopes later in the course.",
    },
    {
      type: "worked", title: "Worked example: components",
      problem: "A soccer ball is kicked at 18.0 m s^{−1} at 35.0° above the horizontal. Find the horizontal and vertical components of its initial velocity.",
      steps: [
        "$v_H = v cos θ$ = 18.0 cos 35.0° = 14.7 m s^{−1}",
        "$v_V = v sin θ$ = 18.0 sin 35.0° = 10.3 m s^{−1} (upwards)",
        "Check: √(14.7^{2} + 10.3^{2}) = 18.0 m s^{−1}",
      ],
      notes: "Check calculators are in degree mode. Show the check step: recombining the components should return the original magnitude.",
    },
    {
      type: "workedImage", title: "Subtracting vectors: change in velocity", image: "subtraction.png",
      problem: "A car travelling at 15.0 m s^{−1} east turns a corner and travels at 15.0 m s^{−1} north. Find the change in velocity.",
      steps: [
        "$Δv~ = v~ − v~_0 = v~ + (−v~_0)$",
        "Reverse $v~_0$ and add it head to tail",
        "Magnitude: √(15.0^{2} + 15.0^{2}) = 21.2 m s^{−1}",
        "Answer: 21.2 m s^{−1} at 45.0° west of north",
      ],
      notes: "The speed has not changed, but the velocity has, so the car accelerated. This is the idea behind centripetal acceleration in Subtopic 1.3. The same subtraction appears for change in momentum in Subtopic 1.2.",
    },
    {
      type: "check", title: "Check for understanding",
      questions: [
        "Is weight a scalar or a vector? Explain.",
        "A ball moving at 5.0 m s^{−1} east is caught and stopped. What is $Δv~$?",
        "A velocity of 10.0 m s^{−1} is directed 30.0° above the horizontal. Find $v_H$.",
      ],
      notes: "Answers: 1. Vector: weight is a force acting downwards. 2. Δv = 0 − (+5.0) = −5.0 m s^{−1}, so 5.0 m s^{−1} west. 3. v_H = 10.0 cos 30.0° = 8.66 m s^{−1}.",
    },
    {
      type: "summary", title: "Key ideas",
      bullets: [
        "Vectors have magnitude and direction and are written with an arrow: $v~$",
        "Add vectors head to tail; use Pythagoras and tan for right angles",
        "$Δv~ = v~ − v~_0$: reverse the initial vector, then add",
        "$v_H = v cos θ$ and $v_V = v sin θ$, with $θ$ the angle to the horizontal",
      ],
      next: "Next lesson: motion with constant acceleration",
    },
  ],
  worksheet: [
    {
      head: "A. Scalar or vector?",
      intro: "Complete the table. For each vector, write the symbol with its arrow, as on your formula sheet.",
      table: {
        cols: ["Quantity", "Scalar or vector?", "Symbol (with arrow if a vector)"],
        widths: [3200, 2800, 3026],
        rows: [["distance"], ["displacement"], ["speed"], ["velocity"], ["mass"], ["time"], ["acceleration"], ["force"], ["kinetic energy"], ["momentum"], ["weight"]],
      },
    },
    {
      head: "B. Vectors in one dimension",
      intro: "The number line shows question 1, taking east as positive. Use it to check your answer.",
      image: { file: "number_line.png", w: 440 },
      qs: [
        { q: "A student walks 25.0 m east, then 40.0 m west. Find (a) the distance travelled and (b) the displacement.", lines: 4 },
        { q: "A ball travelling at 6.00 m s^{−1} to the right hits a wall and rebounds at 4.00 m s^{−1} to the left. Taking right as positive, find the change in velocity, $Δv~$.", lines: 4 },
      ],
    },
    {
      head: "C. Adding perpendicular vectors",
      intro: "Draw a vector diagram for each question. Give the magnitude and direction of each answer.",
      qs: [
        { q: "A plane flies at 220 m s^{−1} north in a crosswind of 35.0 m s^{−1} east. Find the resultant velocity of the plane.", lines: 6 },
        { q: "A hiker walks 3.20 km south, then 4.50 km west. Find the hiker's displacement.", lines: 6 },
      ],
    },
    {
      head: "D. Resolving into components",
      intro: "Use $v_H = v cos θ$ and $v_V = v sin θ$, where $θ$ is the angle to the horizontal.",
      image: { file: "components.png", w: 300 },
      qs: [
        { q: "A soccer ball is kicked at 18.0 m s^{−1} at 35.0° above the horizontal. Find $v_H$ and $v_V$.", lines: 4 },
        { q: "A javelin is released at 28.0 m s^{−1} at 40.0° above the horizontal. Find $v_H$ and $v_V$.", lines: 4 },
        { q: "A golf ball leaves the club with $v_H$ = 42.0 m s^{−1} and $v_V$ = 15.0 m s^{−1}. Find the magnitude of its velocity and the angle to the horizontal.", lines: 5 },
        { q: "Explain why the horizontal and vertical components are equal when $θ$ = 45°.", lines: 3 },
      ],
    },
    {
      head: "E. Vector subtraction",
      intro: "Use $Δv~ = v~ − v~_0 = v~ + (−v~_0)$. Draw the vector diagram for each question.",
      qs: [
        { q: "A car travelling at 15.0 m s^{−1} east turns a corner and then travels at 15.0 m s^{−1} north. Find the change in velocity, $Δv~$.", lines: 6 },
        { q: "An ice hockey puck moving at 4.00 m s^{−1} east is struck and then moves at 3.00 m s^{−1} north. Find $Δv~$.", lines: 6 },
      ],
    },
    {
      head: "Extension",
      qs: [
        { q: "A ball moving at 5.00 m s^{−1} is deflected through 60.0° without changing speed. Draw the vector diagram for $Δv~$, show that it forms an equilateral triangle, and state the magnitude of $Δv~$.", lines: 6 },
      ],
    },
  ],
  answers: [
    ["A", "Scalars: distance, speed, mass $m$, time $t$, kinetic energy $E_K$. Vectors: displacement $s~$, velocity $v~$, acceleration $a~$, force $F~$, momentum $p~$, weight (a force, $F~$). Distance and speed have no formula sheet symbol."],
    ["B1", "(a) Distance = 25.0 + 40.0 = 65.0 m. (b) East positive: $s~$ = +25.0 + (−40.0) = −15.0 m, so 15.0 m west."],
    ["B2", "$Δv~ = v~ − v~_0$ = (−4.00) − (+6.00) = −10.0 m s^{−1}, so 10.0 m s^{−1} to the left."],
    ["C1", "$v$ = √(220^{2} + 35.0^{2}) = 223 m s^{−1}; tan $θ$ = 35.0 ⁄ 220, $θ$ = 9.04°. Answer: 223 m s^{−1} at 9.04° east of north."],
    ["C2", "$s$ = √(3.20^{2} + 4.50^{2}) = 5.52 km; tan $θ$ = 4.50 ⁄ 3.20, $θ$ = 54.6°. Answer: 5.52 km at 54.6° west of south."],
    ["D1", "$v_H$ = 18.0 cos 35.0° = 14.7 m s^{−1}; $v_V$ = 18.0 sin 35.0° = 10.3 m s^{−1} upwards."],
    ["D2", "$v_H$ = 28.0 cos 40.0° = 21.4 m s^{−1}; $v_V$ = 28.0 sin 40.0° = 18.0 m s^{−1} upwards."],
    ["D3", "$v$ = √(42.0^{2} + 15.0^{2}) = 44.6 m s^{−1}; tan $θ$ = 15.0 ⁄ 42.0, $θ$ = 19.7° above the horizontal."],
    ["D4", "cos 45° = sin 45°, so $v cos θ$ = $v sin θ$. The vector is the diagonal of a square, so both sides are equal."],
    ["E1", "$Δv~ = v~ + (−v~_0)$: 15.0 m s^{−1} north plus 15.0 m s^{−1} west. $Δv$ = √(15.0^{2} + 15.0^{2}) = 21.2 m s^{−1} at 45.0° west of north (north-west)."],
    ["E2", "3.00 m s^{−1} north plus 4.00 m s^{−1} west. $Δv$ = √(3.00^{2} + 4.00^{2}) = 5.00 m s^{−1}; tan $θ$ = 4.00 ⁄ 3.00, $θ$ = 53.1° west of north."],
    ["Ext", "$v~_0$ and $v~$ both have magnitude 5.00 m s^{−1} with 60.0° between them. Placed tail to tail, $Δv~$ joins the heads, forming a triangle with two equal sides and a 60.0° angle between them, so all angles are 60.0° and it is equilateral. $Δv$ = 5.00 m s^{−1}."],
  ],
};

const L2 = {
  num: 2,
  file: "L02 Constant acceleration",
  title: "Motion with constant acceleration",
  subtitle: "Review of the constant acceleration formulae and vertical motion",
  intentions: [
    "Recall the constant acceleration formulae as they appear on the formula sheet",
    "Apply a sign convention to vector quantities in one dimension",
    "Solve problems for objects moving vertically under gravity",
  ],
  success: [
    "I can choose a formula by identifying the quantity I don't know and don't need",
    "I can solve vertical motion problems taking up as positive, so $a$ = −9.80 m s^{−2}",
    "I can explain why $v$ = 0 but $a~$ is not zero at maximum height",
  ],
  formulas: ["$v~ = v~_0 + a~t$", "$s~ = v~_0t + ½a~t^2$", "$v^2 = v_0^2 + 2as$", "$a~ = Δv~ ⁄ Δt$", "$g$ = 9.80 m s^{−2}"],
  slides: [
    { type: "title" },
    { type: "intentions" },
    {
      type: "formulas", title: "The constant acceleration formulae",
      lead: "Exactly as they appear on your formula sheet. They only apply when acceleration is constant.",
      items: [
        { f: "$v~ = v~_0 + a~t$", tag: "no $s$" },
        { f: "$s~ = v~_0t + ½a~t^2$", tag: "no $v$" },
        { f: "$v^2 = v_0^2 + 2as$", tag: "no $t$" },
      ],
      notes: "Each formula leaves out one of the five quantities. Students pick the formula that leaves out the quantity they neither know nor need. The third formula has no arrows on the sheet because it uses magnitudes; in one dimension we still use signs for s and a.",
    },
    {
      type: "symbols", title: "What the symbols mean",
      items: [
        ["$s~$", "displacement"], ["$v~_0$", "initial velocity"], ["$v~$", "velocity at time $t$"], ["$a~$", "acceleration"], ["$t$", "time"],
      ],
      foot: "The SACE sheet uses $s$ for displacement and $v_0$ for initial velocity, not $x$, $d$ or $u$.",
      notes: "Students coming from other textbooks may use u for initial velocity. Insist on formula sheet symbols in all working, as markers expect them.",
    },
    {
      type: "steps", title: "A method for every problem",
      items: [
        "Sketch the situation and choose a positive direction",
        "List the knowns: $s$, $v_0$, $v$, $a$, $t$, with signs",
        "Identify the unknown and the quantity you don't need",
        "Choose the formula, rearrange, then substitute with units",
        "Answer with sensible significant figures, units and direction",
      ],
      notes: "Model this structure on the board for every worked example this week. It also suits the SAT, where clear working earns marks.",
    },
    {
      type: "workedImage", title: "Worked example: a car accelerating", image: "car_vt.png",
      problem: "A car speeds up uniformly from 12.0 m s^{−1} to 27.0 m s^{−1} in 6.00 s. Find its acceleration and the distance it travels.",
      steps: [
        "Knowns: $v_0$ = 12.0 m s^{−1}, $v$ = 27.0 m s^{−1}, $t$ = 6.00 s",
        "$v = v_0 + at$, so $a$ = (27.0 − 12.0) ⁄ 6.00 = 2.50 m s^{−2}",
        "$s = v_0t + ½at^2$ = 12.0 × 6.00 + ½ × 2.50 × 6.00^{2}",
        "$s$ = 117 m",
      ],
      notes: "Ask students to check the distance using v^2 = v_0^2 + 2as as well. Both routes give 117 m. The velocity–time graph gives a third check. 'Uniformly' means constant acceleration, so the graph is a straight line. Its gradient is Δv ⁄ Δt = 15.0 ⁄ 6.00 = 2.50 m s^{−2}, which is a = Δv ⁄ Δt from the formula sheet. The area under the line is the displacement: here a trapezium, ½(12.0 + 27.0)(6.00) = 117 m. The area rule is not on the formula sheet; it follows from displacement = average velocity × time, and for constant acceleration the average velocity is halfway between v_0 and v. Common error: students find the area of the triangle only (45.0 m) and forget the rectangle underneath, which is the distance the car would have covered at a steady 12.0 m s^{−1}. Graph analysis like this is used again in the practice investigation (Lessons 15–16).",
    },
    {
      type: "bulletsImage", title: "Vertical motion under gravity", image: "vertical.png",
      bullets: [
        "Near Earth's surface, $a~ = g~$ = 9.80 m s^{−2} downwards",
        "Taking up as positive: $a$ = −9.80 m s^{−2}",
        "At maximum height $v$ = 0, but $a~$ is still 9.80 m s^{−2} downwards",
        "Without air resistance the motion is symmetrical: same speed at the same height on the way up and down",
      ],
      notes: "Common misconception: 'the acceleration is zero at the top'. Ask: if a were zero at the top, what would the ball do next? It would stay there.",
    },
    {
      type: "worked", title: "Worked example: thrown upwards",
      problem: "A ball is thrown vertically upwards at 14.0 m s^{−1}. Find the time to reach maximum height and the maximum height.",
      steps: [
        "Up positive: $v_0$ = +14.0 m s^{−1}, $v$ = 0, $a$ = −9.80 m s^{−2}",
        "$v = v_0 + at$: 0 = 14.0 + (−9.80)$t$, so $t$ = 1.43 s",
        "$v^2 = v_0^2 + 2as$: 0 = 14.0^{2} + 2(−9.80)$s$",
        "$s$ = 10.0 m above the launch point",
      ],
      notes: "By symmetry the ball returns to the hand after 2 × 1.43 = 2.86 s, moving at 14.0 m s^{−1} downwards.",
    },
    {
      type: "workedImage", title: "Worked example: dropped from a bridge", image: "bridge.png",
      problem: "A stone is dropped from a bridge and hits the water 2.40 s later. Find the height of the bridge and the stone's velocity on impact.",
      steps: [
        "Up positive: $v_0$ = 0, $a$ = −9.80 m s^{−2}, $t$ = 2.40 s",
        "$s = v_0t + ½at^2$ = ½(−9.80)(2.40)^{2} = −28.2 m",
        "$v = v_0 + at$ = (−9.80)(2.40) = −23.5 m s^{−1}",
        "Height 28.2 m; velocity 23.5 m s^{−1} downwards",
      ],
      notes: "The negative signs mean below the starting point and downwards. Convert signs back into words in the final answer. Point to the diagram: the orange arrow fixes up as positive, so the displacement arrow (bridge to water) and the velocity arrow both point the negative way. 'Dropped' means released from rest, so v_0 = 0; questions rarely say this explicitly. We assume no air resistance, so a = −9.80 m s^{−2} for the whole fall. The height of the bridge is a distance (a positive size); the displacement is −28.2 m. Students should give the height as 28.2 m, not −28.2 m.",
    },
    {
      type: "check", title: "True or false?",
      questions: [
        "At the top of its flight, a ball's acceleration is zero.",
        "A falling object's velocity changes by 9.80 m s^{−1} every second.",
        "Choosing down as positive gives a different final answer.",
      ],
      notes: "1. False: a = 9.80 m s^{−2} downwards throughout. 2. True (ignoring air resistance). 3. False: the signs change but the physical answer is the same.",
    },
    {
      type: "summary", title: "Key ideas",
      bullets: [
        "Three formulae; each leaves out one of $s$, $v$ or $t$",
        "Choose a positive direction and keep signs consistent",
        "Taking up as positive, $a$ = −9.80 m s^{−2} for free fall",
        "At maximum height $v$ = 0 but $a~$ is not zero",
      ],
      next: "Next lesson: horizontal and vertical motion are independent",
    },
  ],
  worksheet: [
    {
      head: "A. Choosing a formula",
      intro: "For each formula, state which of $s$, $v_0$, $v$, $a$, $t$ it does not contain.",
      table: {
        cols: ["Formula", "Quantity not in the formula"],
        widths: [4513, 4513],
        rows: [["$v~ = v~_0 + a~t$"], ["$s~ = v~_0t + ½a~t^2$"], ["$v^2 = v_0^2 + 2as$"]],
      },
    },
    {
      head: "B. Horizontal motion",
      qs: [
        { q: "A car speeds up uniformly from 12.0 m s^{−1} to 27.0 m s^{−1} in 6.00 s. Find (a) its acceleration and (b) the distance it travels in this time.", lines: 6 },
        { q: "A cyclist travelling at 9.00 m s^{−1} brakes uniformly and stops in 15.0 m. Find (a) the acceleration and (b) the time taken to stop.", lines: 6 },
      ],
    },
    {
      head: "C. Vertical motion",
      intro: "Take up as positive and use $a$ = −9.80 m s^{−2}. Ignore air resistance.",
      qs: [
        { q: "A stone is dropped from a bridge and hits the water 2.40 s later. Find (a) the height of the bridge above the water and (b) the velocity of the stone just before it hits the water.", lines: 6 },
        { q: "A ball is thrown vertically upwards at 14.0 m s^{−1}. Find (a) the time to reach maximum height, (b) the maximum height, (c) the total time until it returns to the thrower's hand and (d) its velocity when it returns.", lines: 8 },
        { q: "A ball is thrown vertically upwards at 8.00 m s^{−1} from a balcony 12.0 m above the ground. Find (a) the time it takes to hit the ground and (b) its speed just before it lands.", lines: 8 },
        { q: "A student says, \"At its highest point the ball has stopped, so its acceleration is zero.\" Explain what is wrong with this statement.", lines: 4 },
      ],
    },
    {
      head: "D. Spot the error",
      qs: [
        { q: "A student takes up as positive. For a ball thrown up at 10.0 m s^{−1}, they write $v = v_0 + at$ = 10.0 + 9.80 × 1.00 = 19.8 m s^{−1} after 1.00 s. Identify the error and give the correct velocity.", lines: 4 },
      ],
    },
    {
      head: "Extension",
      qs: [
        { q: "A rock is thrown vertically downwards at 5.00 m s^{−1} from the top of a 30.0 m cliff. Find the speed at which it hits the ground and the time it takes.", lines: 6 },
      ],
    },
  ],
  answers: [
    ["A", "$v~ = v~_0 + a~t$: no $s$. $s~ = v~_0t + ½a~t^2$: no $v$. $v^2 = v_0^2 + 2as$: no $t$."],
    ["B1", "(a) $a$ = (27.0 − 12.0) ⁄ 6.00 = 2.50 m s^{−2}. (b) $s$ = 12.0 × 6.00 + ½ × 2.50 × 6.00^{2} = 117 m."],
    ["B2", "(a) 0 = 9.00^{2} + 2$a$(15.0), so $a$ = −2.70 m s^{−2} (2.70 m s^{−2} opposite to the motion). (b) $t$ = (0 − 9.00) ⁄ (−2.70) = 3.33 s."],
    ["C1", "(a) $s$ = ½(−9.80)(2.40)^{2} = −28.2 m, so the bridge is 28.2 m above the water. (b) $v$ = (−9.80)(2.40) = −23.5 m s^{−1}, so 23.5 m s^{−1} downwards."],
    ["C2", "(a) $t$ = (0 − 14.0) ⁄ (−9.80) = 1.43 s. (b) 0 = 14.0^{2} + 2(−9.80)$s$, so $s$ = 10.0 m. (c) 2 × 1.43 = 2.86 s. (d) 14.0 m s^{−1} downwards."],
    ["C3", "(a) $s$ = −12.0 m: −12.0 = 8.00$t$ − 4.90$t^2$, so 4.90$t^2$ − 8.00$t$ − 12.0 = 0, giving $t$ = 2.58 s (taking the positive root). (b) $v^2$ = 8.00^{2} + 2(−9.80)(−12.0) = 299.2, so $v$ = 17.3 m s^{−1} (downwards)."],
    ["C4", "The velocity is zero for an instant, but the velocity is still changing. Gravity still acts, so $a~$ = 9.80 m s^{−2} downwards at the top."],
    ["D", "With up positive, $a$ must be −9.80 m s^{−2}. Correct: $v$ = 10.0 + (−9.80)(1.00) = 0.200 m s^{−1} upwards."],
    ["Ext", "Up positive: $v_0$ = −5.00 m s^{−1}, $s$ = −30.0 m. $v^2$ = (−5.00)^{2} + 2(−9.80)(−30.0) = 613, so $v$ = 24.8 m s^{−1} downwards. $t$ = (−24.8 − (−5.00)) ⁄ (−9.80) = 2.02 s."],
  ],
};

const L3 = {
  num: 3,
  file: "L03 Independence of motion",
  title: "Horizontal and vertical motion are independent",
  subtitle: "Why projectiles can be split into two separate motions",
  intentions: [
    "Explain why the horizontal and vertical motion of a projectile can be treated independently",
    "Draw force, velocity and acceleration vectors on the path of a projectile",
    "Interpret multi-image representations of projectile motion",
  ],
  success: [
    "I can explain that, without air resistance, only gravity acts, so $v_H$ is constant",
    "I can draw $v~$ along the path and $a~$ downwards at any point",
    "I can use a multi-image to show constant horizontal velocity and vertical acceleration",
  ],
  formulas: ["$v_H = v cos θ$", "$v_V = v sin θ$", "$v~ = v~_0 + a~t$", "$s~ = v~_0t + ½a~t^2$", "$g$ = 9.80 m s^{−2}"],
  slides: [
    { type: "title" },
    { type: "intentions" },
    {
      type: "predict", title: "Predict: which lands first?", image: "two_balls_setup.png",
      problem: "Two identical balls leave the same height at the same instant. Ball 1 is dropped. Ball 2 is launched horizontally.",
      options: ["Ball 1 lands first", "Ball 2 lands first", "They land at the same time"],
      notes: "Run a two-ball drop demonstration (or flick a coin off a ruler while another drops). Collect predictions first: a show of hands or mini whiteboards. Listen for the sound of both landing together. The diagram deliberately shows only the starting positions: both balls at the same height, Ball 2 moving horizontally (orange arrow), Ball 1 released from rest. It shows no paths or landing points, so it does not give the answer away. 'Dropped' means released from rest (zero initial velocity); 'launched horizontally' means the initial velocity has no vertical component. Answer (reveal on the next slide): C, they land at the same time, assuming no air resistance.",
    },
    {
      type: "bulletsImage", title: "They land together", image: "strobe.png",
      bullets: [
        "At every instant both balls are at the same height",
        "Horizontal spacing is constant, so $v_H$ is constant",
        "Vertical spacing grows, so the ball accelerates down at 9.80 m s^{−2}",
        "The horizontal motion does not affect the vertical motion",
      ],
      notes: "This is a multi-image representation: images taken at equal time intervals. The outline expects students to analyse these. Ask: what would the image look like if the launched ball were faster? Wider horizontal spacing, same vertical positions.",
    },
    {
      type: "compare", title: "Why? Only one force acts",
      left: { head: "Horizontal", sub: "no force", items: ["$F$ = 0, so $a$ = 0", "$v_H$ stays constant", "constant velocity"] },
      right: { head: "Vertical", sub: "weight acts", items: ["$F~ = ma~$, with $a~ = g~$", "$a$ = −9.80 m s^{−2} (up positive)", "use the constant acceleration formulae"] },
      foot: "Time $t$ is the only quantity shared by both motions.",
      notes: "With no air resistance the only force is the projectile's weight, which is vertical. A force can only change the velocity component in its own direction. Air resistance is added in lesson 10.",
    },
    {
      type: "bulletsImage", title: "Vectors along the path", image: "trajectory_vectors.png",
      bullets: [
        "$v~$ points along the path (tangent) at every point",
        "$a~ = g~$ points straight down everywhere, even at the top",
        "At the top, $v_V$ = 0 but $v = v_H$, which is not zero",
        "Speed is least at the top and equal at equal heights",
      ],
      notes: "Students often draw a 'force of the throw' along the path. Ask what is pushing the ball once it has left the hand. Only gravity acts (ignoring air resistance).",
    },
    {
      type: "bulletsImage", title: "The monkey and the hunter", image: "monkey.png",
      bullets: [
        "A dart is aimed straight at a monkey hanging from a branch",
        "The monkey lets go at the instant the dart is fired",
        "Both fall the same vertical distance in the same time",
        "So the dart hits the monkey, whatever its launch speed (if it reaches the monkey before the ground)",
      ],
      notes: "The subject outline lists this as a possible context. Without gravity the dart would travel along the line of aim; with gravity both the dart and the monkey fall ½gt^{2} below where they would have been. Demonstrations and simulations are widely available.",
    },
    {
      type: "workedImage", title: "Worked example: two motions, one time", image: "two_motions.png",
      problem: "A ball is launched horizontally at 4.00 m s^{−1}. Find its horizontal displacement, vertical velocity and vertical displacement after 0.200 s.",
      steps: [
        "Horizontal ($a$ = 0): $s$ = $v_H t$ = 4.00 × 0.200 = 0.800 m",
        "Vertical ($v_0$ = 0): $v = v_0 + at$ = (−9.80)(0.200) = −1.96 m s^{−1}",
        "Vertical: $s = v_0t + ½at^2$ = ½(−9.80)(0.200)^{2} = −0.196 m",
        "0.800 m across; 1.96 m s^{−1} downwards; 0.196 m below the start",
      ],
      notes: "Horizontally, s = v_0t + ½at^2 with a = 0 becomes s = v_H t. Keep the two columns of working separate. Next lesson extends this to find time of flight and range. Up is positive throughout (as in Lessons 1–3), and we assume no air resistance. The diagram is a multi-image: the ball's position every 0.100 s. Point out that each horizontal step is the same (0.400 m every 0.100 s, because v_H is constant) while each vertical step is bigger than the last (because the ball is accelerating downwards). The labelled values at 0.200 s are the answers to this example: 0.800 m across and 0.196 m below the start. 'Launched horizontally' means the vertical v_0 is zero, which is why the vertical working starts from v_0 = 0. Neither s = v_H t nor s = ½at^{2} is printed on the formula sheet; both come from s = v_0t + ½at^{2}.",
    },
    {
      type: "check", title: "True or false?",
      questions: [
        "At the top of its path, a projectile's acceleration is zero.",
        "A heavier ball launched horizontally lands sooner than a lighter one.",
        "Without air resistance, $v_H$ decreases as the projectile moves.",
        "At the highest point, the projectile's speed is zero.",
      ],
      notes: "All false. 1. a = 9.80 m s^{−2} down. 2. g is the same for all masses. 3. No horizontal force, so v_H is constant. 4. Speed at the top equals v_H.",
    },
    {
      type: "summary", title: "Key ideas",
      bullets: [
        "Without air resistance, the only force on a projectile is its weight",
        "Horizontally: no force, so $v_H$ is constant",
        "Vertically: $a~ = g~$, 9.80 m s^{−2} downwards, everywhere on the path",
        "Treat the two motions separately; time links them",
      ],
      next: "Next lesson: projectiles launched horizontally",
    },
  ],
  worksheet: [
    {
      head: "A. The two-ball demonstration",
      qs: [
        { q: "Two identical balls leave a table at the same height at the same instant. One is dropped and one is launched horizontally. Which lands first? Explain your answer using forces.", lines: 5 },
      ],
    },
    {
      head: "B. Vectors along the path",
      intro: "The diagram shows the path of a projectile with no air resistance. A is the launch point, C is the highest point and E is just before landing.",
      image: { file: "trajectory_blank.png", w: 520 },
      qs: [
        { q: "On the diagram, draw and label the velocity vector $v~$ and the acceleration vector $a~$ at each of the points A to E.", lines: 0 },
        { q: "Complete the table. Use: constant, increasing, decreasing, zero, up or down.", lines: 0, table: {
          cols: ["Point", "$v_H$", "$v_V$ (size and direction)", "$a~$ (size and direction)"],
          widths: [1300, 2300, 2700, 2726],
          rows: [["A"], ["B"], ["C"], ["D"], ["E"]],
        } },
        { q: "Explain why the projectile's speed at C is not zero.", lines: 3 },
      ],
    },
    {
      head: "C. Multi-image representation",
      intro: "The image shows two balls photographed every 0.10 s. One was dropped; the other was launched horizontally at the same instant.",
      image: { file: "strobe.png", w: 300 },
      qs: [
        { q: "Describe the horizontal spacing of the launched ball's images. What does this tell you about $v_H$?", lines: 3 },
        { q: "Describe the vertical spacing of the images. What does this tell you about the vertical motion?", lines: 3 },
        { q: "Explain how the image shows that the horizontal motion does not affect the vertical motion.", lines: 3 },
      ],
    },
    {
      head: "D. Two motions, one time",
      intro: "A ball is launched horizontally at 4.00 m s^{−1}. Take up as positive and ignore air resistance. The diagram shows the ball every 0.100 s, with the values at 0.200 s from the worked example labelled.",
      image: { file: "two_motions.png", w: 440 },
      qs: [
        { q: "Complete the table.", lines: 0, table: {
          cols: ["$t$ (s)", "horizontal displacement (m)", "vertical velocity (m s^{−1})", "vertical displacement (m)"],
          widths: [1300, 2600, 2600, 2526],
          rows: [["0"], ["0.100"], ["0.200"], ["0.300"], ["0.400"]],
        } },
        { q: "Use your table to explain why the path of the ball is curved rather than straight.", lines: 3 },
      ],
    },
    {
      head: "E. The monkey and the hunter",
      qs: [
        { q: "A hunter aims a dart directly at a monkey hanging from a branch. The monkey lets go at the instant the dart is fired. Explain why the dart still hits the monkey.", lines: 5 },
      ],
    },
    {
      head: "F. True or false?",
      intro: "Write T or F and correct each false statement.",
      qs: [
        { q: "At the top of its path, a projectile's acceleration is zero.", lines: 2 },
        { q: "A heavier ball launched horizontally lands sooner than a lighter one.", lines: 2 },
        { q: "Without air resistance, $v_H$ decreases as the projectile moves.", lines: 2 },
        { q: "At the highest point, the projectile's speed is zero.", lines: 2 },
      ],
    },
  ],
  answers: [
    ["A", "They land at the same time. The only force on each ball is its weight, which is vertical, so both have the same vertical acceleration (9.80 m s^{−2} down) from the same initial vertical velocity (zero). The horizontal velocity does not change the vertical motion."],
    ["B1", "$v~$ is drawn along the path (tangent) at each point: up and to the right at A and B, horizontal at C, down and to the right at D and E. $a~$ is drawn straight down, the same length, at every point."],
    ["B2", "$v_H$ is constant at every point. $v_V$: A largest, up; B decreasing, up; C zero; D increasing, down; E largest, down. $a~$: 9.80 m s^{−2} down at every point."],
    ["B3", "At C only the vertical component is zero. The horizontal component is unchanged, so the speed is $v = v_H$."],
    ["C1", "Equal horizontal spacing, so equal horizontal distance in each 0.10 s: $v_H$ is constant."],
    ["C2", "The vertical gaps increase each interval, so the ball moves faster downwards each interval: it accelerates downwards."],
    ["C3", "The launched ball is level with the dropped ball in every image, so both have the same vertical motion even though only one moves sideways."],
    ["D1", "Horizontal: 0, 0.400, 0.800, 1.20, 1.60 m. Vertical velocity: 0, −0.980, −1.96, −2.94, −3.92 m s^{−1}. Vertical displacement: 0, −0.0490, −0.196, −0.441, −0.784 m."],
    ["D2", "Horizontal displacement increases by equal amounts each interval, but vertical displacement increases by larger amounts each interval, so the path bends downwards (a parabola)."],
    ["E", "Without gravity the dart would travel along the line of aim and hit the monkey. With gravity, both the dart and the monkey fall the same vertical distance (½$gt^2$) in the same time, so the dart is still level with the monkey when it reaches it."],
    ["F", "All false. 1. $a~$ = 9.80 m s^{−2} downwards everywhere. 2. $g$ is the same for all masses, so they land together. 3. There is no horizontal force, so $v_H$ is constant. 4. At the top the speed equals $v_H$, not zero."],
  ],
};


const L4 = {
  num: 4,
  file: "L04 Horizontal launch",
  title: "Projectiles launched horizontally",
  subtitle: "Time of flight and range, with either sign convention",
  intentions: [
    "Apply the independence of horizontal and vertical motion to a projectile launched horizontally",
    "Calculate the time of flight from the launch height, and the range from the time of flight",
    "Use either sign convention (up as positive or down as positive) and keep it consistent",
  ],
  success: [
    "I can state that a horizontally launched projectile starts with zero vertical velocity",
    "I can find $t$ from the vertical motion, then use it in $s = v_H t$ for the range",
    "I can solve the same problem taking up as positive and taking down as positive, and get the same physical answer",
  ],
  formulas: ["$s~ = v~_0t + ½a~t^2$", "$v~ = v~_0 + a~t$", "$v_H = v cos θ$", "$g$ = 9.80 m s^{−2}"],
  slides: [
    { type: "title" },
    { type: "intentions" },
    {
      type: "predict", title: "Predict: same bench, different speeds",
      problem: "Two identical balls roll off the same bench at the same instant. Ball 1 leaves at 2 m s^{−1}, Ball 2 at 4 m s^{−1}. Ignore air resistance.",
      options: ["Ball 2 lands first and twice as far away", "They land together; Ball 2 lands twice as far away", "They land together, at the same place"],
      notes: "Answer: B. Collect predictions first (hands up or mini whiteboards), then ask students to justify them using the coin drop from orientation and Lesson 3. Both balls leave the bench with zero vertical velocity and the same downward acceleration, so they fall for the same time. In that time Ball 2 travels twice as far horizontally because its horizontal velocity is twice as big and stays constant. A common wrong answer is A: students think the faster ball 'flies' and so stays up longer, or falls faster. If you have a projectile launcher or two marbles on a ramp, run it now.",
    },
    {
      type: "bulletsImage", title: "What we know at launch", image: "horizontal_launch.png",
      bullets: [
        "Launched horizontally: no vertical component of initial velocity, so vertical $v_0$ = 0",
        "So the whole launch speed is horizontal: $v_H$ = launch speed, and it stays constant (no air resistance)",
        "Vertically, the projectile falls from rest with $a$ = 9.80 m s^{−2} downwards, exactly like a dropped object",
        "The height it falls decides the time of flight; the horizontal speed then decides the range",
      ],
      notes: "Make the first point explicit, because questions rarely state it: the word 'horizontally' is the clue that the vertical component of the initial velocity is zero. In Lesson 1 terms, θ = 0°, so v_H = v cos 0° = v and v_V = v sin 0° = 0. Assumptions for the whole lesson: no air resistance, Earth's surface (g = 9.80 m s^{−2}), and the ground is level below the launch point. 'Range' means the horizontal displacement from the launch point to where the projectile lands. Some textbooks label it s_H; the formula sheet has no subscript for it, so students should write the word 'horizontally' or 'range' before that line of working.",
    },
    {
      type: "compare", title: "Two columns of working",
      left: { head: "Vertical", sub: "find the time first", items: ["$v_0$ = 0, $a$ = 9.80 m s^{−2} down", "$s = v_0t + ½at^2$ becomes $s = ½at^2$", "rearrange: $t$ = √(2$s$ ⁄ $a$)"] },
      right: { head: "Horizontal", sub: "then use the time", items: ["$a$ = 0, so $v_H$ is constant", "$s = v_0t + ½at^2$ becomes $s = v_H t$", "range = $v_H$ × time of flight"] },
      foot: "Time $t$ is the only quantity the two columns share.",
      notes: "Neither s = ½at^{2} nor s = v_H t is printed on the formula sheet: both come from s = v_0t + ½at^{2}, which is. Show the substitution each time (v_0 = 0 vertically; a = 0 horizontally) so students see where they come from and can rebuild them in a test. The same applies to t = √(2s ⁄ a). Keep the two columns physically separate on the board; mixing horizontal and vertical values in one equation is the most common error in this topic (for example, putting the launch speed in as the vertical v_0).",
    },
    {
      type: "steps", title: "Method for a horizontal launch",
      items: [
        "Sketch the path; state which direction you take as positive",
        "Vertical: list $v_0$ = 0, $a$ and $s$ (the height) with signs",
        "Find the time of flight from $s = ½at^2$",
        "Horizontal: range = $v_H t$",
        "Answer in words, with units and a direction where needed",
      ],
      notes: "Step 1 matters for marks: SACE markers look for a stated sign convention, and a clear one protects students from sign errors. Step 5: a final answer such as 'v = −22.1 m s^{−1}' is only meaningful once the convention is known, so students always translate it back into words ('22.1 m s^{−1} downwards').",
    },
    {
      type: "bulletsImage", title: "Two sign conventions", image: "conventions.png",
      bullets: [
        "Up as positive: $a$ = −9.80 m s^{−2}, and a projectile that falls has $s$ negative",
        "Down as positive: $a$ = +9.80 m s^{−2}, and the fall is $s$ positive",
        "Both are correct. They describe the same motion and give the same answer in words",
        "Choose one, state it, and keep it for the whole problem",
      ],
      notes: "Lessons 2 and 3 used up as positive throughout. From this lesson students also meet down as positive, because many textbooks (including the class text) switch to it for horizontal launches without saying so. Name the switch explicitly. The real error to watch for is mixing conventions inside one problem: for example s = +20.0 m (down positive) with a = −9.80 m s^{−2} (up positive), which gives a negative t^{2}. Signs only have meaning once a positive direction has been chosen; the physics does not depend on that choice.",
    },
    {
      type: "worked", title: "Worked example: down as positive",
      problem: "A ball rolls off a desk 0.800 m high at 2.50 m s^{−1}. Find how long it is in the air and how far from the base of the desk it lands.",
      steps: [
        "Down positive. Vertical: $v_0$ = 0, $a$ = +9.80 m s^{−2}, $s$ = +0.800 m",
        "$s = ½at^2$, so $t$ = √(2 × 0.800 ⁄ 9.80) = 0.404 s",
        "Horizontal: $s = v_H t$ = 2.50 × 0.404 = 1.01 m",
        "In the air for 0.404 s; lands 1.01 m from the base",
      ],
      notes: "This is the challenge question from the orientation holiday practice set, so some students will have tried it. Down as positive is convenient here because everything after launch moves downwards, so no negative signs appear. Keep the unrounded time (0.40406…) in the calculator for the range; rounding t to 0.40 first gives 1.00 m.",
    },
    {
      type: "worked", title: "Same problem: up as positive",
      problem: "The same ball: rolls off a desk 0.800 m high at 2.50 m s^{−1}. This time take up as positive.",
      steps: [
        "Up positive. Vertical: $v_0$ = 0, $a$ = −9.80 m s^{−2}, $s$ = −0.800 m",
        "$s = ½at^2$: −0.800 = ½(−9.80)$t^2$, so $t$ = 0.404 s",
        "Horizontal: $s = v_H t$ = 2.50 × 0.404 = 1.01 m",
        "Same answer: 0.404 s and 1.01 m from the base",
      ],
      notes: "Put this slide next to the previous one (or split the board) so students see that the two negatives cancel: s and a are both negative, so t^{2} = 2s ⁄ a is positive. Ask: 'Why did we get the same time?' Because the sign convention is a choice about how we describe the motion, not a change to the motion. Time is a scalar and has no sign.",
    },
    {
      type: "worked", title: "Worked example: off a cliff",
      problem: "A stone is thrown horizontally at 8.00 m s^{−1} from the top of a cliff 45.0 m high. Find the time of flight, how far from the base it lands, and its vertical velocity just before landing.",
      steps: [
        "Down positive: $v_0$ = 0, $a$ = 9.80 m s^{−2}, $s$ = 45.0 m",
        "$t$ = √(2 × 45.0 ⁄ 9.80) = 3.03 s",
        "Range: $s = v_H t$ = 8.00 × 3.03 = 24.2 m",
        "Vertical: $v = v_0 + at$ = 9.80 × 3.03 = 29.7 m s^{−1}",
        "3.03 s; 24.2 m from the base; $v_V$ = 29.7 m s^{−1} downwards",
      ],
      notes: "The vertical velocity just before landing is only one component of the stone's velocity. The full velocity (magnitude and direction) combines it with v_H = 8.00 m s^{−1} by vector addition, as in Lesson 1; that is the focus of Lesson 5 and Lesson 8. If a student asks, the answer is 30.8 m s^{−1} at 74.9° below the horizontal.",
    },
    {
      type: "check", title: "Check for understanding",
      questions: [
        "A ball is launched horizontally at 5.00 m s^{−1} and falls 1.80 m. How long is it in the air?",
        "How far does it travel horizontally?",
        "Taking up as positive, what are the signs of $s$ and $a$ for its vertical motion?",
      ],
      notes: "Answers: 1. t = √(2 × 1.80 ⁄ 9.80) = 0.606 s. 2. s = 5.00 × 0.606 = 3.03 m. 3. Both negative: s = −1.80 m and a = −9.80 m s^{−2}. Use mini whiteboards. If many students get Q1 wrong, check whether they used 5.00 m s^{−1} as the vertical v_0.",
    },
    {
      type: "summary", title: "Key ideas",
      bullets: [
        "Launched horizontally: vertical $v_0$ = 0 and $v_H$ = launch speed",
        "Vertical motion gives the time: $t$ = √(2$s$ ⁄ $a$)",
        "Horizontal motion gives the range: $s = v_H t$",
        "Up or down as positive: state it, keep it, answer in words",
      ],
      next: "Next lesson: horizontal launch problems, including the velocity on landing",
    },
  ],
  worksheet: [
    {
      head: "A. Predict and explain",
      qs: [
        { q: "Two identical balls roll off the same bench at the same instant, one at 2.00 m s^{−1} and one at 4.00 m s^{−1}. Which lands first, and how do the distances from the bench compare? Explain using the horizontal and vertical motion separately.", lines: 5 },
      ],
    },
    {
      head: "B. Choosing a sign convention",
      intro: "A ball is launched horizontally from a 1.50 m high bench. Complete the table for its vertical motion, from launch until just before it lands. Use +, − or 0.",
      table: {
        cols: ["Vertical quantity", "Up as positive", "Down as positive"],
        widths: [3600, 2713, 2713],
        rows: [["initial vertical velocity $v_0$ (m s^{−1})"], ["acceleration $a$ (m s^{−2})"], ["vertical displacement $s$ (m)"], ["vertical velocity $v$ just before landing"]],
      },
    },
    {
      head: "C. Time of flight and range",
      intro: "Take down as positive for this section. State it in your working. Ignore air resistance and use $g$ = 9.80 m s^{−2}.",
      image: { file: "horizontal_launch.png", w: 340 },
      qs: [
        { q: "A marble rolls off a bench 0.950 m high at 3.20 m s^{−1}. Find (a) the time it is in the air and (b) how far from the base of the bench it lands.", lines: 6 },
        { q: "A stone is thrown horizontally at 12.0 m s^{−1} from the top of a cliff 25.0 m high. Find (a) the time of flight, (b) how far from the base of the cliff it lands and (c) its vertical velocity just before it lands.", lines: 8 },
        { q: "A rescue plane flying horizontally at 55.0 m s^{−1}, 1.20 × 10^{2} m above the sea, drops a supply package. How far before it is directly above a boat must the plane release the package?", lines: 7 },
      ],
    },
    {
      head: "D. Same problem, two conventions",
      qs: [
        { q: "Solve question 3 (a) and (c) again, this time taking up as positive. Show the sign of every vertical quantity.", lines: 6 },
        { q: "Explain why both conventions give the same time of flight, even though the signs of $s$ and $a$ are different.", lines: 3 },
      ],
    },
    {
      head: "E. Spot the error",
      qs: [
        { q: "A student finds the time for a ball launched horizontally from 20.0 m to reach the ground. They write: $s$ = 20.0 m, $a$ = −9.80 m s^{−2}, so $t^2$ = 2$s$ ⁄ $a$ = 2(20.0) ⁄ (−9.80) = −4.08 s^{2}, and their calculator gives an error. Identify the mistake and find the correct time.", lines: 5 },
      ],
    },
    {
      head: "F. Reasoning",
      qs: [
        { q: "Two balls are launched horizontally from the same 1.25 m high table, one at 3.00 m s^{−1} and one at 6.00 m s^{−1}. Calculate the time of flight and range of each. What does doubling the launch speed do to each quantity?", lines: 7 },
        { q: "The 3.00 m s^{−1} ball is now launched from a height four times greater (5.00 m). Calculate its time of flight and range, and describe how each has changed. Explain why using $t$ = √(2$s$ ⁄ $a$).", lines: 6 },
      ],
    },
    {
      head: "Extension",
      qs: [
        { q: "A ball rolls off a table 1.20 m high and lands 0.900 m from the base of the table. Find the speed at which it left the table. (This is one way to measure a launch speed in a practical investigation.)", lines: 6 },
      ],
    },
  ],
  answers: [
    ["A", "They land at the same time. Both start with zero vertical velocity and have the same downward acceleration (9.80 m s^{−2}), so they fall the same height in the same time. Horizontally there is no force, so each keeps its launch speed; the 4.00 m s^{−1} ball travels twice as far in that time."],
    ["B", "Up as positive: $v_0$ 0; $a$ −; $s$ −; $v$ −. Down as positive: $v_0$ 0; $a$ +; $s$ +; $v$ +."],
    ["C1", "Down positive. (a) $t$ = √(2 × 0.950 ⁄ 9.80) = 0.440 s. (b) $s = v_H t$ = 3.20 × 0.440 = 1.41 m from the base."],
    ["C2", "Down positive. (a) $t$ = √(2 × 25.0 ⁄ 9.80) = 2.26 s. (b) $s$ = 12.0 × 2.26 = 27.1 m from the base. (c) $v = v_0 + at$ = 0 + 9.80 × 2.26 = 22.1 m s^{−1} downwards."],
    ["C3", "Down positive: $t$ = √(2 × 120 ⁄ 9.80) = 4.95 s. The package keeps the plane's horizontal velocity, so it travels $s$ = 55.0 × 4.95 = 272 m horizontally while falling. Release it 272 m before the boat."],
    ["D1", "Up positive: $v_0$ = 0, $a$ = −9.80 m s^{−2}, $s$ = −25.0 m. (a) −25.0 = ½(−9.80)$t^2$, $t$ = 2.26 s. (c) $v$ = 0 + (−9.80)(2.26) = −22.1 m s^{−1}, so 22.1 m s^{−1} downwards."],
    ["D2", "In $t^2$ = 2$s$ ⁄ $a$, $s$ and $a$ change sign together, so their ratio is unchanged. The convention only changes how the motion is described, not the motion itself, and time is a scalar with no sign."],
    ["E", "The student mixed conventions: $s$ = +20.0 m treats down as positive, but $a$ = −9.80 m s^{−2} treats up as positive. Down positive: $t$ = √(2 × 20.0 ⁄ 9.80) = 2.02 s. (Up positive, $s$ = −20.0 m and $a$ = −9.80 m s^{−2}, gives the same.)"],
    ["F1", "Down positive: both $t$ = √(2 × 1.25 ⁄ 9.80) = 0.505 s. Ranges: 3.00 × 0.505 = 1.52 m and 6.00 × 0.505 = 3.03 m. Doubling the speed leaves the time unchanged and doubles the range."],
    ["F2", "$t$ = √(2 × 5.00 ⁄ 9.80) = 1.01 s; range = 3.00 × 1.01 = 3.03 m. Both have doubled. $t$ depends on √$s$, so four times the height gives √4 = 2 times the time, and with $v_H$ unchanged the range doubles too."],
    ["Ext", "Down positive: $t$ = √(2 × 1.20 ⁄ 9.80) = 0.495 s. Horizontally $v_H$ = $s$ ⁄ $t$ = 0.900 ⁄ 0.495 = 1.82 m s^{−1}."],
  ],
};

module.exports = [L1, L2, L3, L4];
