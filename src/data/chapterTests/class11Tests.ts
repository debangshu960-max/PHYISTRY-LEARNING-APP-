import { ChapterGeneratorFn, fmt, numericMcq, textMcq } from './types';

function pick<T>(arr: T[], idx: number): T {
  return arr[idx % arr.length];
}

export const CLASS11_GENERATORS: Record<string, ChapterGeneratorFn> = {
  // 1. Units and Measurements
  'c11-01': (i, _src, diff, rng) => {
    const type = i % 9;
    if (type === 0) {
      const a = 1 + (i % 4);
      const b = 1 + ((i + 1) % 3);
      const c = 1 + (i % 2);
      const pA = 1 + (i % 3);
      const pB = 1 + ((i + 2) % 3);
      const pC = 2;
      const err = a * pA + b * pB + c * pC;
      const mcq = numericMcq(rng, err, '%', [0.5, 1.25, 0.75, 1.5], 0);
      return {
        concept: 'Percentage Error Propagation',
        question: `A physical quantity Z = A^${a} B^${b} / C^${c}. If percentage errors in A, B and C are ${pA}%, ${pB}% and ${pC}% respectively, the maximum percentage error in Z is:`,
        ...mcq,
        explanation: `ΔZ/Z × 100 = ${a}(${pA}%) + ${b}(${pB}%) + ${c}(${pC}%) = ${a * pA + b * pB + c * pC}%.`
      };
    }
    if (type === 1) {
      const r = 1 + (i % 4);
      const m = 1 + ((i + 1) % 3);
      const err = m + 3 * r;
      const mcq = numericMcq(rng, err, '%', [0.6, 1.4, 0.8, 1.25], 0);
      return {
        concept: 'Density Measurement Error',
        question: `Errors in the measurement of mass and radius of a solid sphere are ${m}% and ${r}% respectively. The maximum percentage error in measuring its density is:`,
        ...mcq,
        explanation: `ρ = M / ((4/3)πr³). Hence %Δρ = %ΔM + 3(%Δr) = ${m}% + 3(${r}%) = ${err}%.`
      };
    }
    if (type === 2) {
      const pitch = pick([0.5, 1, 2], i);
      const divs = pick([50, 100], i);
      const lc = pitch / divs;
      const mcq = numericMcq(rng, lc, 'mm', [0.5, 2, 10, 0.1], 3);
      return {
        concept: 'Screw Gauge Least Count',
        question: `A screw gauge has a pitch of ${pitch} mm and ${divs} divisions on its circular scale. Its least count is:`,
        ...mcq,
        explanation: `Least Count = Pitch / Number of circular divisions = ${pitch} / ${divs} = ${fmt(lc, 3)} mm.`
      };
    }
    if (type === 3) {
      const items = [
        ['Universal gravitational constant G', '[M⁻¹ L³ T⁻²]', '[M L³ T⁻²]', '[M⁻¹ L² T⁻²]', '[M⁻¹ L³ T⁻¹]'],
        ['Planck constant h', '[M L² T⁻¹]', '[M L² T⁻²]', '[M L T⁻¹]', '[M L³ T⁻¹]'],
        ['Coefficient of viscosity η', '[M L⁻¹ T⁻¹]', '[M L T⁻¹]', '[M L⁻¹ T⁻²]', '[M L⁻² T⁻¹]'],
        ['Surface tension T', '[M L⁰ T⁻²]', '[M L T⁻²]', '[M L⁻¹ T⁻²]', '[M L² T⁻²]'],
        ['Young modulus Y', '[M L⁻¹ T⁻²]', '[M L T⁻²]', '[M L⁻² T⁻²]', '[M L⁻¹ T⁻¹]'],
        ['Angular momentum L', '[M L² T⁻¹]', '[M L T⁻¹]', '[M L² T⁻²]', '[M L⁻¹ T⁻²]']
      ];
      const it = pick(items, i);
      const mcq = textMcq(rng, it[1], it[2], it[3], it[4]);
      return {
        concept: 'Dimensional Formula',
        question: `The dimensional formula of ${it[0]} is:`,
        ...mcq,
        explanation: `From the defining relation, the SI unit yields ${it[1]}.`
      };
    }
    if (type === 4) {
      const sfs = [
        ['0.00450', '3', '5', '4', '2'],
        ['2.0400', '5', '3', '4', '2'],
        ['6.020 × 10²³', '4', '3', '2', '5'],
        ['0.000703', '3', '6', '4', '7'],
        ['3400 (no decimal)', '2', '4', '3', '1']
      ];
      const it = pick(sfs, i);
      const mcq = textMcq(rng, it[1], it[2], it[3], it[4]);
      return {
        concept: 'Significant Figures',
        question: `The number of significant figures in ${it[0]} is:`,
        ...mcq,
        explanation: `Applying standard significant-figure rules gives ${it[1]} significant digits.`
      };
    }
    if (type === 5) {
      const n = 10 + (i % 4) * 10;
      const ms = pick([0.5, 1], i);
      const lc = ms / n;
      const mcq = numericMcq(rng, lc, 'mm', [2, 0.5, 5, 0.2], 3);
      return {
        concept: 'Vernier Caliper Least Count',
        question: `In a vernier caliper, ${n} vernier scale divisions coincide with ${n - 1} main scale divisions. If 1 MSD = ${ms} mm, the least count is:`,
        ...mcq,
        explanation: `LC = 1 MSD − 1 VSD = MSD / N = ${ms} / ${n} = ${fmt(lc, 3)} mm.`
      };
    }
    if (type === 6) {
      const k = 2 + (i % 3);
      const mcq = textMcq(
        rng,
        diff === 'Hard' ? '[F A T²]' : '[F V T]',
        '[F A T]',
        '[F A⁻¹ T]',
        '[F A T⁻¹]'
      );
      return {
        concept: 'Alternative Fundamental Units',
        question:
          diff === 'Hard'
            ? `If Force (F), Acceleration (A) and Time (T) are chosen as fundamental quantities (case ${k}), the dimensions of Energy are:`
            : `If Force (F), Velocity (V) and Time (T) are taken as fundamental units (case ${k}), the dimensions of Work are:`,
        ...mcq,
        explanation:
          diff === 'Hard'
            ? `Energy = F × distance, and distance ~ A T². Thus [E] = [F A T²].`
            : `Work = F × displacement = F × (V T), hence [W] = [F V T].`
      };
    }
    if (type === 7) {
      const l = 2 + (i % 4);
      const t = 1 + (i % 3);
      const err = l + 2 * t;
      const mcq = numericMcq(rng, err, '%', [0.5, 1.5, 0.75, 1.3], 0);
      return {
        concept: 'Simple Pendulum g Error',
        question: `In measuring g using a simple pendulum, percentage errors in length L and time period T are ${l}% and ${t}% respectively. The maximum percentage error in g is:`,
        ...mcq,
        explanation: `g = 4π²L / T². Therefore %Δg = %ΔL + 2(%ΔT) = ${l}% + 2(${t}%) = ${err}%.`
      };
    }
    const val = 10 + (i % 5) * 5;
    const conv = val * 1000;
    const mcq = numericMcq(rng, conv, 'kg/m³', [0.1, 0.01, 10, 100], 0);
    return {
      concept: 'Unit Conversion (CGS to SI)',
      question: `Convert a density of ${val} g/cm³ into SI units (kg/m³):`,
      ...mcq,
      explanation: `1 g/cm³ = 1000 kg/m³. Therefore ${val} g/cm³ = ${conv} kg/m³.`
    };
  },

  // 2. Motion in a Straight Line
  'c11-02': (i, _src, diff, rng) => {
    const type = i % 9;
    if (type === 0) {
      const u = 10 + (i % 5) * 5;
      const a = 2 + (i % 4);
      const t = 4 + (i % 3);
      const v = u + a * t;
      const mcq = numericMcq(rng, v, 'm/s', [0.8, 1.2, 0.5, 1.5], 1);
      return {
        concept: 'First Kinematic Equation',
        question: `A particle starts with initial velocity ${u} m/s and moves with uniform acceleration ${a} m/s². Its velocity after ${t} s is:`,
        ...mcq,
        explanation: `v = u + at = ${u} + (${a})(${t}) = ${v} m/s.`
      };
    }
    if (type === 1) {
      const u = 10 + (i % 6) * 4;
      const h = (u * u) / 20;
      const mcq = numericMcq(rng, h, 'm', [2, 0.5, 1.5, 0.75], 1);
      return {
        concept: 'Free Fall Max Height',
        question: `A ball is thrown vertically upward with speed ${u} m/s. Taking g = 10 m/s², the maximum height attained is:`,
        ...mcq,
        explanation: `At peak v = 0, so H = u² / (2g) = ${u * u} / 20 = ${fmt(h, 1)} m.`
      };
    }
    if (type === 2) {
      const v1 = 20 + (i % 3) * 20;
      const v2 = 30 + (i % 4) * 10;
      const avg = (2 * v1 * v2) / (v1 + v2);
      const mcq = numericMcq(rng, avg, 'km/h', [1.1, 0.9, 1.25, 0.8], 1);
      return {
        concept: 'Average Speed (Equal Distances)',
        question: `A car covers the first half of a journey at ${v1} km/h and the second half at ${v2} km/h. Its average speed is:`,
        ...mcq,
        explanation: `For equal distances, v_avg = 2v₁v₂ / (v₁ + v₂) = 2(${v1})(${v2}) / (${v1 + v2}) = ${fmt(avg, 1)} km/h.`
      };
    }
    if (type === 3) {
      const a = 2 + (i % 4) * 2;
      const n = 3 + (i % 5);
      const sn = 0.5 * a * (2 * n - 1);
      const mcq = numericMcq(rng, sn, 'm', [0.5, 2, 1.3, 0.75], 1);
      return {
        concept: 'Distance in nth Second',
        question: `A body starts from rest with uniform acceleration ${a} m/s². Distance travelled in the ${n}th second is:`,
        ...mcq,
        explanation: `sₙ = u + (a/2)(2n − 1) = (${a}/2)(${2 * n - 1}) = ${fmt(sn, 1)} m.`
      };
    }
    if (type === 4) {
      const u = 12 + (i % 5) * 4;
      const d = 18 + (i % 3) * 6;
      const ratio = 4;
      const mcq = numericMcq(rng, d * ratio, 'm', [0.5, 0.25, 1.5, 2], 0);
      return {
        concept: 'Stopping Distance Scaling',
        question: `A car moving at ${u} m/s stops in ${d} m under constant braking deceleration. If its speed is doubled, the minimum stopping distance becomes:`,
        ...mcq,
        explanation: `Stopping distance s = u²/(2a) ∝ u². Doubling speed multiplies distance by 4: 4 × ${d} = ${d * 4} m.`
      };
    }
    if (type === 5) {
      const c = 2 + (i % 4);
      const t = 2 + (i % 3);
      const acc = 6 * c * t;
      const mcq = numericMcq(rng, acc, 'm/s²', [0.5, 2, 1.5, 0.33], 1);
      return {
        concept: 'Calculus Acceleration',
        question: `Position of a particle varies as x = ${c}t³ + 4t (x in m, t in s). Its acceleration at t = ${t} s is:`,
        ...mcq,
        explanation: `v = dx/dt = ${3 * c}t² + 4, a = dv/dt = ${6 * c}t. At t = ${t} s, a = ${acc} m/s².`
      };
    }
    if (type === 6) {
      const va = 40 + (i % 3) * 10;
      const vb = 25 + (i % 4) * 5;
      const vrel = va + vb;
      const mcq = numericMcq(rng, vrel, 'km/h', [0.5, 0.3, 1.25, 0.8], 0);
      return {
        concept: 'Relative Velocity in 1D',
        question: `Train A moves east at ${va} km/h and train B moves west at ${vb} km/h. The speed of B relative to A is:`,
        ...mcq,
        explanation: `Opposite directions add up: |v_BA| = ${va} + ${vb} = ${vrel} km/h.`
      };
    }
    if (type === 7) {
      const h = 45 + (i % 3) * 35;
      const t = Math.sqrt((2 * h) / 10);
      const mcq = numericMcq(rng, t, 's', [0.5, 2, 1.4, 0.7], 2);
      return {
        concept: 'Time of Free Fall',
        question: `A stone is dropped from rest from a tower of height ${h} m (g = 10 m/s²). Time taken to hit the ground is:`,
        ...mcq,
        explanation: `h = ½gt² ⇒ t = √(2h/g) = √(${2 * h}/10) = ${fmt(t, 2)} s.`
      };
    }
    const mcq = textMcq(
      rng,
      diff === 'Hard' ? 'Displacement is zero while distance is non-zero' : 'Slope of v-t graph gives instantaneous acceleration',
      'Speed can be negative during reverse motion',
      'Area under a-t graph directly gives position x',
      'Average speed is always less than magnitude of average velocity'
    );
    return {
      concept: 'Motion Graphs & Definitions',
      question:
        diff === 'Hard'
          ? `A particle thrown upward returns to the launch point after 6 s. Which statement is physically accurate?`
          : `Which statement about rectilinear motion graphs is strictly correct?`,
      ...mcq,
      explanation:
        diff === 'Hard'
          ? `On returning to its starting position, net displacement is 0 while total distance is 2H.`
          : `Acceleration is defined as dv/dt, which is the tangent slope of the v-t graph.`
    };
  },

  // 3. Motion in a Plane
  'c11-03': (i, _src, diff, rng) => {
    const type = i % 8;
    if (type === 0) {
      const u = 20 + (i % 5) * 10;
      const rMax = (u * u) / 10;
      const mcq = numericMcq(rng, rMax, 'm', [0.5, 2, 0.75, 1.5], 0);
      return {
        concept: 'Maximum Horizontal Range',
        question: `A projectile is launched with speed ${u} m/s (g = 10 m/s²). The maximum horizontal range achievable is:`,
        ...mcq,
        explanation: `R_max = u²/g at θ = 45° = ${u * u}/10 = ${rMax} m.`
      };
    }
    if (type === 1) {
      const u = 20 + (i % 4) * 10;
      const tFlight = (2 * u * 0.5) / 10; // sin30 = 0.5
      const mcq = numericMcq(rng, tFlight, 's', [2, 0.5, 1.5, 1.73], 1);
      return {
        concept: 'Time of Flight',
        question: `A ball is projected at speed ${u} m/s making 30° with the horizontal (g = 10 m/s²). Its time of flight is:`,
        ...mcq,
        explanation: `T = 2u sin30° / g = 2(${u})(0.5) / 10 = ${fmt(tFlight, 1)} s.`
      };
    }
    if (type === 2) {
      const v = 4 + (i % 5) * 2;
      const r = 2 + (i % 4) * 2;
      const ac = (v * v) / r;
      const mcq = numericMcq(rng, ac, 'm/s²', [0.5, 2, 1.5, 0.25], 1);
      return {
        concept: 'Centripetal Acceleration',
        question: `A particle moves in a circle of radius ${r} m at constant speed ${v} m/s. Magnitude of its centripetal acceleration is:`,
        ...mcq,
        explanation: `a_c = v² / r = ${v * v} / ${r} = ${fmt(ac, 1)} m/s² directed radially inward.`
      };
    }
    if (type === 3) {
      const a = 3 + (i % 4);
      const b = 4 + (i % 3);
      const mag = Math.sqrt(a * a + b * b);
      const mcq = numericMcq(rng, mag, 'units', [0.5, 1.4, 2, 0.7], 2);
      return {
        concept: 'Perpendicular Vector Addition',
        question: `Two perpendicular vectors have magnitudes ${a} and ${b} units. The magnitude of their resultant vector is:`,
        ...mcq,
        explanation: `R = √(${a}² + ${b}²) = √(${a * a + b * b}) = ${fmt(mag, 2)} units.`
      };
    }
    if (type === 4) {
      const u = 20 + (i % 4) * 10;
      const h = (u * u * 0.25) / 20;
      const mcq = numericMcq(rng, h, 'm', [2, 4, 0.5, 1.5], 1);
      return {
        concept: 'Projectile Max Height',
        question: `A projectile is fired at ${u} m/s at 30° above horizontal (g = 10 m/s²). Maximum height reached is:`,
        ...mcq,
        explanation: `H = u² sin²30° / (2g) = (${u * u} × 0.25) / 20 = ${fmt(h, 1)} m.`
      };
    }
    if (type === 5) {
      const vr = 3 + (i % 4);
      const vb = 4 + (i % 3);
      const w = 120 + (i % 3) * 60;
      const t = w / vb;
      const drift = vr * t;
      const mcq = numericMcq(rng, drift, 'm', [0.5, 2, 1.5, 0.75], 1);
      return {
        concept: 'River-Boat Drift',
        question: `A swimmer crosses a ${w} m wide river straight north at ${vb} m/s while river flows east at ${vr} m/s. Downstream drift is:`,
        ...mcq,
        explanation: `Time to cross t = ${w}/${vb} = ${fmt(t, 1)} s. Drift = v_r × t = ${vr} × ${fmt(t, 1)} = ${fmt(drift, 1)} m.`
      };
    }
    if (type === 6) {
      const angle = 20 + (i % 5) * 8;
      const comp = 90 - angle;
      const mcq = numericMcq(rng, comp, '°', [0.5, 1.2, 0.8, 1.5], 0);
      return {
        concept: 'Complementary Range Angles',
        question: `A projectile launched at ${angle}° gives range R. Which other launch angle with the same speed yields the identical horizontal range?`,
        ...mcq,
        explanation: `Complementary angles θ and (90° − θ) give equal range: 90° − ${angle}° = ${comp}°.`
      };
    }
    const mcq = textMcq(
      rng,
      diff === 'Hard' ? 'Speed is minimum and velocity is perpendicular to acceleration' : 'Horizontal velocity remains constant throughout flight',
      'Acceleration becomes zero at the topmost point',
      'Kinetic energy becomes zero at maximum height for θ = 45°',
      'Direction of velocity stays constant along the parabola'
    );
    return {
      concept: 'Projectile Topmost Point',
      question: `For an oblique projectile (ignoring air drag), which statement is true at the highest point of its trajectory?`,
      ...mcq,
      explanation: `At peak, v_y = 0 so speed is minimum (u cosθ), purely horizontal, and perpendicular to g.`
    };
  },

  // 4. Laws of Motion
  'c11-04': (i, _src, _diff, rng) => {
    const type = i % 8;
    if (type === 0) {
      const m1 = 2 + (i % 4);
      const m2 = m1 + 2 + (i % 3);
      const a = ((m2 - m1) / (m1 + m2)) * 10;
      const mcq = numericMcq(rng, a, 'm/s²', [0.5, 2, 1.5, 0.75], 2);
      return {
        concept: 'Atwood Machine Acceleration',
        question: `Masses ${m1} kg and ${m2} kg are connected by a massless string over a smooth pulley (g = 10 m/s²). Acceleration of the system is:`,
        ...mcq,
        explanation: `a = ((m₂ − m₁)/(m₁ + m₂))g = (${m2 - m1}/${m1 + m2}) × 10 = ${fmt(a, 2)} m/s².`
      };
    }
    if (type === 1) {
      const m = 4 + (i % 5) * 2;
      const mu = pick([0.2, 0.3, 0.4, 0.5], i);
      const fMax = mu * m * 10;
      const mcq = numericMcq(rng, fMax, 'N', [0.5, 2, 1.5, 0.25], 1);
      return {
        concept: 'Limiting Static Friction',
        question: `A block of mass ${m} kg rests on a horizontal floor with static friction coefficient μ_s = ${mu} (g = 10 m/s²). Maximum static friction force is:`,
        ...mcq,
        explanation: `f_max = μ_s N = μ_s mg = ${mu} × ${m} × 10 = ${fmt(fMax, 1)} N.`
      };
    }
    if (type === 2) {
      const m = 50 + (i % 4) * 10;
      const a = 2 + (i % 3);
      const n = m * (10 + a);
      const mcq = numericMcq(rng, n, 'N', [0.8, 1.2, 0.6, 1.4], 0);
      return {
        concept: 'Apparent Weight in Lift',
        question: `A ${m} kg person stands in a lift accelerating upward at ${a} m/s² (g = 10 m/s²). Apparent weight shown by the scale is:`,
        ...mcq,
        explanation: `N = m(g + a) = ${m}(10 + ${a}) = ${n} N.`
      };
    }
    if (type === 3) {
      const m = 2 + (i % 4);
      const f = 12 + (i % 5) * 6;
      const a = f / m;
      const mcq = numericMcq(rng, a, 'm/s²', [0.5, 2, 1.5, 0.33], 2);
      return {
        concept: 'Newton Second Law',
        question: `A net force of ${f} N acts on a ${m} kg block on a frictionless surface. Its acceleration is:`,
        ...mcq,
        explanation: `a = F / m = ${f} / ${m} = ${fmt(a, 2)} m/s².`
      };
    }
    if (type === 4) {
      const r = 40 + (i % 4) * 20;
      const mu = pick([0.25, 0.4, 0.5], i);
      const v = Math.sqrt(mu * r * 10);
      const mcq = numericMcq(rng, v, 'm/s', [0.5, 2, 1.4, 0.7], 2);
      return {
        concept: 'Safe Turn Speed on Flat Road',
        question: `A car takes a flat circular turn of radius ${r} m with road friction μ = ${mu} (g = 10 m/s²). Maximum safe speed is:`,
        ...mcq,
        explanation: `v_max = √(μRg) = √(${mu} × ${r} × 10) = ${fmt(v, 2)} m/s.`
      };
    }
    if (type === 5) {
      const f = 20 + (i % 4) * 10;
      const dt = 0.2 + (i % 3) * 0.1;
      const j = f * dt;
      const mcq = numericMcq(rng, j, 'N·s', [0.5, 2, 5, 0.2], 1);
      return {
        concept: 'Impulse-Momentum Theorem',
        question: `A constant force of ${f} N acts on a cricket ball for ${fmt(dt, 1)} s. Magnitude of impulse delivered is:`,
        ...mcq,
        explanation: `Impulse J = F·Δt = ${f} × ${fmt(dt, 1)} = ${fmt(j, 1)} N·s.`
      };
    }
    if (type === 6) {
      const m1 = 4 + (i % 3) * 2;
      const m2 = 6 + (i % 3) * 2;
      const f = 20 + (i % 3) * 10;
      const contact = (f * m2) / (m1 + m2);
      const mcq = numericMcq(rng, contact, 'N', [0.5, 1.5, 0.75, 2], 1);
      return {
        concept: 'Contact Force Between Blocks',
        question: `Blocks of mass ${m1} kg and ${m2} kg touch on a smooth floor. A horizontal push ${f} N is applied on the ${m1} kg block. Normal contact force between them is:`,
        ...mcq,
        explanation: `a = F/(m₁+m₂). Contact force on ${m2} kg = m₂·a = ${m2}×${f}/${m1 + m2} = ${fmt(contact, 1)} N.`
      };
    }
    const mcq = textMcq(
      rng,
      'Static friction is self-adjusting up to μ_s N',
      'Static friction always equals μ_s N even at rest',
      'Kinetic friction is always greater than limiting static friction',
      'Friction acts only on moving objects'
    );
    return {
      concept: 'Nature of Friction',
      question: `Which statement accurately describes static friction on a dry surface?`,
      ...mcq,
      explanation: `Static friction matches the applied tangential force until the threshold f_max = μ_s N.`
    };
  },

  // 5. Work, Energy and Power
  'c11-05': (i, _src, _diff, rng) => {
    const type = i % 8;
    if (type === 0) {
      const f = 20 + (i % 5) * 10;
      const s = 5 + (i % 4) * 3;
      const w = f * s * 0.5; // cos 60 = 0.5
      const mcq = numericMcq(rng, w, 'J', [2, 0.5, 1.73, 1.5], 0);
      return {
        concept: 'Work Done by Constant Force',
        question: `A force of ${f} N drags a crate ${s} m along a floor at 60° above horizontal. Work done by the force is:`,
        ...mcq,
        explanation: `W = F s cos60° = ${f} × ${s} × 0.5 = ${w} J.`
      };
    }
    if (type === 1) {
      const k = 200 + (i % 4) * 200;
      const x = 0.1 + (i % 3) * 0.1;
      const u = 0.5 * k * x * x;
      const mcq = numericMcq(rng, u, 'J', [2, 0.5, 4, 0.25], 2);
      return {
        concept: 'Spring Potential Energy',
        question: `A spring of force constant k = ${k} N/m is compressed by ${fmt(x, 1)} m. Elastic potential energy stored is:`,
        ...mcq,
        explanation: `U = ½kx² = 0.5 × ${k} × (${fmt(x, 1)})² = ${fmt(u, 2)} J.`
      };
    }
    if (type === 2) {
      const pPct = pick([10, 20, 50, 100], i);
      const factor = (1 + pPct / 100) ** 2 - 1;
      const kPct = factor * 100;
      const mcq = numericMcq(rng, kPct, '%', [0.5, 1.5, 0.8, 2], 0);
      return {
        concept: 'KE vs Momentum Percentage Change',
        question: `If the linear momentum of a body increases by ${pPct}%, its kinetic energy increases by:`,
        ...mcq,
        explanation: `K = p²/(2m). Ratio = (${1 + pPct / 100})² = ${fmt(1 + factor, 2)}, an increase of ${fmt(kPct, 0)}%.`
      };
    }
    if (type === 3) {
      const m = 1000 + (i % 3) * 500;
      const v = 1.5 + (i % 3) * 0.5;
      const fr = 2000 + (i % 3) * 1000;
      const pKw = ((m * 10 + fr) * v) / 1000;
      const mcq = numericMcq(rng, pKw, 'kW', [0.5, 1.25, 0.8, 1.5], 2);
      return {
        concept: 'Power of Motor Lift',
        question: `A ${m} kg elevator rises at steady speed ${fmt(v, 1)} m/s against ${fr} N friction (g = 10 m/s²). Power delivered by motor is:`,
        ...mcq,
        explanation: `F = mg + f = ${m * 10 + fr} N. P = Fv = ${fmt(pKw, 2)} kW.`
      };
    }
    if (type === 4) {
      const l = 1 + (i % 4) * 0.5;
      const vmin = Math.sqrt(5 * 10 * l);
      const mcq = numericMcq(rng, vmin, 'm/s', [0.8, 1.2, 0.6, 1.4], 2);
      return {
        concept: 'Vertical Circular Motion',
        question: `A stone tied to a light string of length ${fmt(l, 1)} m is whirled in a vertical circle (g = 10 m/s²). Minimum speed at lowest point to complete the loop is:`,
        ...mcq,
        explanation: `v_min = √(5gL) = √(5 × 10 × ${fmt(l, 1)}) = ${fmt(vmin, 2)} m/s.`
      };
    }
    if (type === 5) {
      const m = 2 + (i % 4);
      const v = 4 + (i % 4) * 2;
      const k = 0.5 * m * v * v;
      const mcq = numericMcq(rng, k, 'J', [0.5, 2, 1.5, 0.25], 0);
      return {
        concept: 'Kinetic Energy Calculation',
        question: `A body of mass ${m} kg moves with velocity ${v} m/s. Its translational kinetic energy is:`,
        ...mcq,
        explanation: `K = ½mv² = 0.5 × ${m} × ${v * v} = ${k} J.`
      };
    }
    if (type === 6) {
      const m1 = 2 + (i % 3);
      const u1 = 6 + (i % 4) * 2;
      const m2 = m1;
      const vf = (m1 * u1) / (m1 + m2);
      const mcq = numericMcq(rng, vf, 'm/s', [2, 0.5, 1.5, 0.75], 1);
      return {
        concept: 'Perfectly Inelastic Collision',
        question: `A ${m1} kg mass moving at ${u1} m/s sticks to an identical ${m2} kg mass at rest. Their common speed immediately after collision is:`,
        ...mcq,
        explanation: `By momentum conservation, v_f = (${m1}×${u1})/(${m1 + m2}) = ${fmt(vf, 1)} m/s.`
      };
    }
    const mcq = textMcq(
      rng,
      'Linear momentum is conserved, kinetic energy is not conserved',
      'Both linear momentum and kinetic energy are conserved',
      'Neither momentum nor kinetic energy is conserved',
      'Kinetic energy increases in an unassisted collision'
    );
    return {
      concept: 'Collision Conservation Laws',
      question: `In an inelastic collision between two isolated bodies, which statement is true?`,
      ...mcq,
      explanation: `External impulse is zero so linear momentum is always conserved, while part of KE converts to heat/sound.`
    };
  },

  // 6. System of Particles and Rotational Motion
  'c11-06': (i, _src, _diff, rng) => {
    const type = i % 8;
    if (type === 0) {
      const bodies: [string, number, string][] = [
        ['thin uniform ring (axis through center ⊥ plane)', 1, 'MR²'],
        ['thin uniform disc (axis through center ⊥ plane)', 0.5, '½MR²'],
        ['solid sphere (diameter)', 0.4, '(2/5)MR²'],
        ['hollow sphere (diameter)', 0.667, '(2/3)MR²']
      ];
      const b = pick(bodies, i);
      const m = 2 + (i % 4) * 2;
      const r = 1 + (i % 2);
      const moi = b[1] * m * r * r;
      const mcq = numericMcq(rng, moi, 'kg·m²', [0.5, 2, 1.25, 0.75], 2);
      return {
        concept: 'Moment of Inertia',
        question: `Moment of inertia of a ${b[0]} of mass ${m} kg and radius ${r} m is:`,
        ...mcq,
        explanation: `I = ${b[2]} = ${b[1]} × ${m} × ${r}² = ${fmt(moi, 2)} kg·m².`
      };
    }
    if (type === 1) {
      const m = 2 + (i % 4) * 2;
      const r = 0.5 + (i % 3) * 0.5;
      const iAxis = 0.5 * m * r * r + m * r * r; // Disc tangent ⊥ plane = 3/2 MR²
      const mcq = numericMcq(rng, iAxis, 'kg·m²', [0.33, 0.67, 1.33, 2], 2);
      return {
        concept: 'Parallel Axis Theorem',
        question: `Using parallel axis theorem, moment of inertia of a uniform disc (M = ${m} kg, R = ${fmt(r, 1)} m) about a tangent perpendicular to its plane is:`,
        ...mcq,
        explanation: `I = I_cm + MR² = (1/2)MR² + MR² = (3/2)MR² = ${fmt(iAxis, 2)} kg·m².`
      };
    }
    if (type === 2) {
      const rollingBodies: [string, number][] = [
        ['solid sphere', 2 / 5],
        ['solid disc', 1 / 2],
        ['hollow sphere', 2 / 3],
        ['thin ring', 1]
      ];
      const k2r2 = pick(rollingBodies, i);
      const acc = (10 * 0.5) / (1 + k2r2[1]); // sin30 = 0.5
      const mcq = numericMcq(rng, acc, 'm/s²', [0.7, 1.3, 0.5, 1.5], 2);
      return {
        concept: 'Pure Rolling Down Incline',
        question: `A ${k2r2[0]} rolls without slipping down a 30° incline (g = 10 m/s²). Its linear acceleration is:`,
        ...mcq,
        explanation: `a = g sin30° / (1 + K²/R²) = 5 / (1 + ${fmt(k2r2[1], 2)}) = ${fmt(acc, 2)} m/s².`
      };
    }
    if (type === 3) {
      const iVal = 2 + (i % 4) * 2;
      const omega = 3 + (i % 5);
      const kRot = 0.5 * iVal * omega * omega;
      const mcq = numericMcq(rng, kRot, 'J', [2, 0.5, 1.5, 0.25], 0);
      return {
        concept: 'Rotational Kinetic Energy',
        question: `A flywheel with moment of inertia ${iVal} kg·m² rotates at ${omega} rad/s. Its rotational kinetic energy is:`,
        ...mcq,
        explanation: `K_rot = ½Iω² = 0.5 × ${iVal} × ${omega}² = ${kRot} J.`
      };
    }
    if (type === 4) {
      const w1 = 2 + (i % 4);
      const factor = pick([2, 3, 4], i);
      const w2 = w1 * factor;
      const mcq = numericMcq(rng, w2, 'rad/s', [0.5, 1.5, 2, 0.25], 0);
      return {
        concept: 'Angular Momentum Conservation',
        question: `A figure skater spinning at ${w1} rad/s pulls her arms in, reducing her moment of inertia to 1/${factor} of its initial value. Her new angular speed is:`,
        ...mcq,
        explanation: `I₁ω₁ = I₂ω₂ ⇒ ω₂ = ${factor}ω₁ = ${w2} rad/s.`
      };
    }
    if (type === 5) {
      const r = 0.2 + (i % 4) * 0.2;
      const f = 10 + (i % 5) * 5;
      const tau = r * f;
      const mcq = numericMcq(rng, tau, 'N·m', [0.5, 2, 1.5, 0.25], 1);
      return {
        concept: 'Torque Calculation',
        question: `A perpendicular force of ${f} N acts at distance ${fmt(r, 1)} m from the hinge of a door. Torque produced is:`,
        ...mcq,
        explanation: `τ = r F sin90° = ${fmt(r, 1)} × ${f} = ${fmt(tau, 1)} N·m.`
      };
    }
    if (type === 6) {
      const mcq = textMcq(
        rng,
        'Solid sphere, Disc, Hollow sphere, Ring',
        'Ring, Disc, Hollow sphere, Solid sphere',
        'Disc, Solid sphere, Ring, Hollow sphere',
        'All four reach simultaneously'
      );
      return {
        concept: 'Rolling Race Order',
        question: `A solid sphere, uniform disc, hollow sphere and thin ring are released from rest down the same incline (pure rolling). Order of reaching the bottom first to last is:`,
        ...mcq,
        explanation: `Smaller K²/R² means larger acceleration: solid sphere (0.4) > disc (0.5) > hollow sphere (0.67) > ring (1).`
      };
    }
    const m1 = 2;
    const m2 = 4;
    const x2 = 3 + (i % 4) * 3;
    const xcm = (m1 * 0 + m2 * x2) / (m1 + m2);
    const mcq = numericMcq(rng, xcm, 'm', [0.5, 1.5, 0.75, 2], 1);
    return {
      concept: 'Center of Mass Position',
      question: `Masses ${m1} kg at x = 0 and ${m2} kg at x = ${x2} m form a system. The x-coordinate of their center of mass is:`,
      ...mcq,
      explanation: `x_cm = (m₁x₁ + m₂x₂)/(m₁ + m₂) = (0 + ${m2 * x2}) / ${m1 + m2} = ${fmt(xcm, 1)} m.`
    };
  },

  // 7. Gravitation
  'c11-07': (i, _src, _diff, rng) => {
    const type = i % 7;
    if (type === 0) {
      const h = 64 * (1 + (i % 4)); // R=6400 km -> 1% steps
      const dropPct = (2 * h) / 64;
      const mcq = numericMcq(rng, dropPct, '%', [0.5, 2, 1.5, 0.75], 1);
      return {
        concept: 'Variation of g with Altitude',
        question: `At an altitude of ${h} km above Earth surface (R = 6400 km), percentage decrease in acceleration due to gravity g is nearly:`,
        ...mcq,
        explanation: `For h ≪ R, %Δg ≈ (2h/R)×100 = 2 × ${h} / 64 = ${fmt(dropPct, 1)}%.`
      };
    }
    if (type === 1) {
      const d = 640 * (1 + (i % 4));
      const dropPct = (d / 6400) * 100;
      const mcq = numericMcq(rng, dropPct, '%', [2, 0.5, 1.5, 0.75], 1);
      return {
        concept: 'Variation of g with Depth',
        question: `At a depth of ${d} km below Earth surface (R = 6400 km), percentage reduction in g is:`,
        ...mcq,
        explanation: `g_d = g(1 − d/R). Percentage reduction = (d/R)×100 = ${fmt(dropPct, 1)}%.`
      };
    }
    if (type === 2) {
      const ratio = 1 + (i % 3); // R2 = ratio * R1
      const t2 = Math.pow(ratio, 1.5);
      const mcq = numericMcq(rng, t2, 'T', [0.5, 1.4, 2, 0.7], 2);
      return {
        concept: 'Kepler Third Law',
        question: `A planet orbits a star at ${ratio} times Earth orbital radius (Earth period = T). Its orbital period is:`,
        ...mcq,
        explanation: `T² ∝ r³ ⇒ T₂ = (${ratio})^(3/2) T = ${fmt(t2, 2)} T.`
      };
    }
    if (type === 3) {
      const k = 100 + (i % 4) * 50;
      const mcq = numericMcq(rng, -2 * k, 'MJ', [0.5, -0.5, 1, 2], 0);
      return {
        concept: 'Satellite Energy Relations',
        question: `An orbiting satellite has kinetic energy +${k} MJ. Its gravitational potential energy is:`,
        ...mcq,
        explanation: `For circular orbit, U = −2K = −2(${k}) = ${-2 * k} MJ.`
      };
    }
    if (type === 4) {
      const mFactor = pick([2, 4, 8], i);
      const rFactor = pick([2, 1, 2], i);
      const ve = 11.2 * Math.sqrt(mFactor / rFactor);
      const mcq = numericMcq(rng, ve, 'km/s', [0.5, 1.4, 2, 0.7], 1);
      return {
        concept: 'Escape Velocity Scaling',
        question: `A planet has mass ${mFactor}× Earth mass and radius ${rFactor}× Earth radius (v_e,Earth = 11.2 km/s). Escape velocity from this planet is:`,
        ...mcq,
        explanation: `v_e = √(2GM/R) = 11.2 × √(${mFactor}/${rFactor}) = ${fmt(ve, 1)} km/s.`
      };
    }
    if (type === 5) {
      const v0 = 7.9;
      const ve = v0 * Math.SQRT2;
      const mcq = numericMcq(rng, ve, 'km/s', [0.5, 2, 1.25, 0.8], 1);
      return {
        concept: 'Orbital vs Escape Speed',
        question: `If orbital speed near a planet surface is ${v0} km/s, escape speed from its surface is:`,
        ...mcq,
        explanation: `v_e = √2 · v_o = 1.414 × ${v0} ≈ ${fmt(ve, 1)} km/s.`
      };
    }
    const mcq = textMcq(
      rng,
      'Independent of launch angle and mass of the projectile',
      'Directly proportional to mass of the escaping body',
      'Minimum only for vertical 90° launches',
      'Zero at the equator due to rotation'
    );
    return {
      concept: 'Escape Velocity Properties',
      question: `Escape velocity from the surface of a non-rotating planet is:`,
      ...mcq,
      explanation: `v_e = √(2GM/R) depends strictly on planet mass M and radius R.`
    };
  },

  // 8. Mechanical Properties of Solids
  'c11-08': (i, _src, _diff, rng) => {
    const type = i % 6;
    if (type === 0) {
      const stress = 2 + (i % 5); // ×10^7 N/m²
      const y = 20; // ×10^10 N/m² -> 2×10^11
      const strain = (stress * 1e7) / (y * 1e10);
      const mcq = numericMcq(rng, strain * 10000, '×10⁻⁴', [0.5, 2, 1.5, 0.25], 2);
      return {
        concept: 'Hooke Law Strain',
        question: `A steel wire (Y = 2 × 10¹¹ Pa) experiences a tensile stress of ${stress} × 10⁷ Pa. Its longitudinal strain is:`,
        ...mcq,
        explanation: `Strain = Stress / Y = (${stress} × 10⁷) / (2 × 10¹¹) = ${fmt(strain * 10000, 2)} × 10⁻⁴.`
      };
    }
    if (type === 1) {
      const f = 100 + (i % 4) * 50;
      const dl = 2 + (i % 3) * 2; // mm
      const w = 0.5 * f * dl * 1e-3;
      const mcq = numericMcq(rng, w, 'J', [2, 0.5, 4, 0.25], 2);
      return {
        concept: 'Elastic Energy Stored in Wire',
        question: `A wire extends by ${dl} mm when stretched by a force of ${f} N. Elastic potential energy stored in the wire is:`,
        ...mcq,
        explanation: `U = ½ F ΔL = 0.5 × ${f} × ${dl} × 10⁻³ = ${fmt(w, 2)} J.`
      };
    }
    if (type === 2) {
      const s = 1 + (i % 4);
      const mcq = numericMcq(rng, (s * s) / 4, 'kJ/m³', [2, 0.5, 4, 1.5], 2);
      return {
        concept: 'Elastic Energy Density',
        question: `A steel rod (Y = 2 × 10¹¹ Pa) carries stress ${s} × 10⁷ Pa. Energy stored per unit volume is:`,
        ...mcq,
        explanation: `u = σ²/(2Y) = (${s}×10⁷)² / (4×10¹¹) = ${fmt((s * s) / 4, 2)} kJ/m³.`
      };
    }
    if (type === 3) {
      const rScale = 2;
      const dl = 8 + (i % 3) * 4;
      const nextDl = dl / (rScale * rScale);
      const mcq = numericMcq(rng, nextDl, 'mm', [2, 0.5, 4, 0.25], 1);
      return {
        concept: 'Wire Elongation Scaling',
        question: `A wire extends by ${dl} mm under load F. Another wire of the same material and length but double the radius under the same load extends by:`,
        ...mcq,
        explanation: `ΔL = FL/(πr²Y) ∝ 1/r². Doubling r reduces ΔL by factor 4: ${dl}/4 = ${fmt(nextDl, 1)} mm.`
      };
    }
    if (type === 4) {
      const dp = 2 + (i % 4); // MPa
      const dvPct = 0.1;
      const bGpa = (dp * 1e6) / (dvPct / 100) / 1e9;
      const mcq = numericMcq(rng, bGpa, 'GPa', [0.5, 2, 10, 0.1], 1);
      return {
        concept: 'Bulk Modulus',
        question: `Applying excess pressure of ${dp} MPa reduces a liquid volume by ${dvPct}%. Its bulk modulus is:`,
        ...mcq,
        explanation: `B = ΔP / (ΔV/V) = (${dp}×10⁶) / 0.001 = ${fmt(bGpa, 1)} GPa.`
      };
    }
    const mcq = textMcq(
      rng,
      'Steel is more elastic than rubber because Y_steel ≫ Y_rubber',
      'Rubber is more elastic because it stretches more easily',
      'Poisson ratio can exceed 0.5 for common metals',
      'Shear modulus is non-zero for ideal inviscid liquids'
    );
    return {
      concept: 'Elasticity Misconceptions',
      question: `In physics, which statement comparing elasticity of materials is correct?`,
      ...mcq,
      explanation: `Elasticity measures resistance to deformation (Young modulus Y), which is far higher for steel than rubber.`
    };
  },

  // 9. Mechanical Properties of Fluids
  'c11-09': (i, _src, _diff, rng) => {
    const type = i % 7;
    if (type === 0) {
      const r = 1 + (i % 4); // cm
      const t = 0.03;
      const dp = (4 * t) / (r * 0.01);
      const mcq = numericMcq(rng, dp, 'Pa', [0.5, 2, 1.5, 0.25], 1);
      return {
        concept: 'Excess Pressure in Soap Bubble',
        question: `A soap bubble of radius ${r} cm has surface tension ${t} N/m. Excess pressure inside the bubble is:`,
        ...mcq,
        explanation: `ΔP = 4T / R = (4 × ${t}) / ${fmt(r * 0.01, 2)} = ${fmt(dp, 1)} Pa.`
      };
    }
    if (type === 1) {
      const h = 5 + (i % 4) * 5;
      const v = Math.sqrt(2 * 10 * h);
      const mcq = numericMcq(rng, v, 'm/s', [0.5, 2, 1.4, 0.7], 2);
      return {
        concept: 'Torricelli Efflux Speed',
        question: `A small hole is punched at depth ${h} m below the open surface of a wide water tank (g = 10 m/s²). Speed of efflux is:`,
        ...mcq,
        explanation: `v = √(2gh) = √(2 × 10 × ${h}) = ${fmt(v, 2)} m/s.`
      };
    }
    if (type === 2) {
      const v1 = 2 + (i % 3);
      const rRatio = 2;
      const v2 = v1 * rRatio * rRatio;
      const mcq = numericMcq(rng, v2, 'm/s', [0.5, 0.25, 1.5, 2], 1);
      return {
        concept: 'Equation of Continuity',
        question: `Water flows at ${v1} m/s through a wide pipe. Where the pipe radius halves, flow speed becomes:`,
        ...mcq,
        explanation: `A₁v₁ = A₂v₂ ⇒ v₂ = (r₁/r₂)² v₁ = 4 × ${v1} = ${v2} m/s.`
      };
    }
    if (type === 3) {
      const r1 = 1;
      const r2 = 2;
      const vt1 = 2 + (i % 4);
      const vt2 = vt1 * (r2 / r1) ** 2;
      const mcq = numericMcq(rng, vt2, 'm/s', [0.5, 2, 0.25, 1.5], 0);
      return {
        concept: 'Stokes Law Terminal Velocity',
        question: `A sphere of radius 1 mm reaches terminal speed ${vt1} m/s in oil. A sphere of the same material with radius 2 mm reaches terminal speed:`,
        ...mcq,
        explanation: `v_t ∝ r². Doubling radius multiplies terminal speed by 4: 4 × ${vt1} = ${vt2} m/s.`
      };
    }
    if (type === 4) {
      const h1 = 4 + (i % 3) * 2;
      const h2 = h1 * 2;
      const mcq = numericMcq(rng, h2, 'cm', [0.5, 4, 1.5, 0.25], 0);
      return {
        concept: 'Jurin Capillary Law',
        question: `Water rises to height ${h1} cm in a capillary tube. In a tube of half the radius, water rises to:`,
        ...mcq,
        explanation: `h = 2T cosθ / (rρg) ⇒ h·r = constant. Halving r doubles h to ${h2} cm.`
      };
    }
    if (type === 5) {
      const n = pick([8, 27, 64], i);
      const ratio = Math.round(Math.pow(n, 1 / 3));
      const mcq = numericMcq(rng, ratio, '×', [2, 0.5, 1.5, 3], 0);
      return {
        concept: 'Coalescing & Splitting Drops',
        question: `When a big liquid drop splits into ${n} identical tiny droplets, total surface area increases by a factor of:`,
        ...mcq,
        explanation: `Area ratio = n^(1/3) = (${n})^(1/3) = ${ratio}×.`
      };
    }
    const mcq = textMcq(
      rng,
      'Conservation of mechanical energy per unit volume',
      'Conservation of mass along a tube',
      'Conservation of angular momentum',
      'Conservation of charge density'
    );
    return {
      concept: 'Bernoulli Principle Basis',
      question: `Bernoulli theorem for steady, incompressible, non-viscous flow is a statement of:`,
      ...mcq,
      explanation: `P + ½ρv² + ρgh = constant expresses energy conservation per unit volume.`
    };
  },

  // 10. Thermal Properties of Matter
  'c11-10': (i, _src, _diff, rng) => {
    const type = i % 6;
    if (type === 0) {
      const t1 = 300 + (i % 3) * 150;
      const t2 = t1 * 2;
      const ratio = 16;
      const mcq = numericMcq(rng, ratio, '×', [0.5, 0.25, 0.125, 2], 0);
      return {
        concept: 'Stefan-Boltzmann Law',
        question: `When absolute temperature of a blackbody doubles from ${t1} K to ${t2} K, its total radiated power becomes:`,
        ...mcq,
        explanation: `P = σAT⁴ ∝ T⁴. Doubling T multiplies radiated power by 2⁴ = 16×.`
      };
    }
    if (type === 1) {
      const l1 = 500 + (i % 4) * 100;
      const t1 = 6000;
      const t2 = 3000;
      const l2 = l1 * (t1 / t2);
      const mcq = numericMcq(rng, l2, 'nm', [0.5, 1.5, 0.25, 2], 0);
      return {
        concept: 'Wien Displacement Law',
        question: `A star at 6000 K peaks at wavelength ${l1} nm. A cooler star at 3000 K peaks at wavelength:`,
        ...mcq,
        explanation: `λ_m T = constant ⇒ λ₂ = ${l1} × (6000/3000) = ${l2} nm.`
      };
    }
    if (type === 2) {
      const a = 1 + (i % 3);
      const mcq = textMcq(rng, '1 : 2 : 3', '1 : 3 : 2', '1 : 4 : 9', '1 : 1 : 1');
      return {
        concept: 'Thermal Expansion Coefficients',
        question: `For an isotropic solid (case ${a}), ratio of linear (α), superficial (β) and cubical (γ) expansion coefficients is:`,
        ...mcq,
        explanation: `β = 2α and γ = 3α, hence α : β : γ = 1 : 2 : 3.`
      };
    }
    if (type === 3) {
      const m = 1 + (i % 3);
      const dt = 20 + (i % 4) * 10;
      const q = m * 4200 * dt;
      const mcq = numericMcq(rng, q / 1000, 'kJ', [0.5, 2, 1.5, 0.25], 1);
      return {
        concept: 'Calorimetry Heat Gain',
        question: `Heat required to raise the temperature of ${m} kg of water (c = 4200 J/kg·K) by ${dt}°C is:`,
        ...mcq,
        explanation: `Q = mcΔT = ${m} × 4200 × ${dt} = ${fmt(q / 1000, 1)} kJ.`
      };
    }
    if (type === 4) {
      const r1 = 2 + (i % 3);
      const r2 = 4 + (i % 2) * 2;
      const rSeries = r1 + r2;
      const mcq = numericMcq(rng, rSeries, 'K/W', [0.5, 1.5, 0.75, 2], 1);
      return {
        concept: 'Thermal Resistance in Series',
        question: `Two slabs of thermal resistances ${r1} K/W and ${r2} K/W are placed in series. Equivalent thermal resistance is:`,
        ...mcq,
        explanation: `In series, R_eq = R₁ + R₂ = ${r1} + ${r2} = ${rSeries} K/W.`
      };
    }
    const mcq = textMcq(
      rng,
      '−40°',
      '0°',
      '32°',
      '−273°'
    );
    return {
      concept: 'Celsius & Fahrenheit Scales',
      question: `At what temperature do Celsius and Fahrenheit thermometers show the exact same numerical reading?`,
      ...mcq,
      explanation: `Setting C = F in C/5 = (F − 32)/9 gives 9C = 5C − 160 ⇒ C = −40°.`
    };
  },

  // 11. Thermodynamics
  'c11-11': (i, _src, _diff, rng) => {
    const type = i % 6;
    if (type === 0) {
      const tSource = 600 + (i % 3) * 200;
      const tSink = 300 + (i % 2) * 100;
      const eta = (1 - tSink / tSource) * 100;
      const mcq = numericMcq(rng, eta, '%', [0.5, 1.25, 0.75, 1.5], 1);
      return {
        concept: 'Carnot Engine Efficiency',
        question: `A Carnot engine operates between source temperature ${tSource} K and sink temperature ${tSink} K. Its efficiency is:`,
        ...mcq,
        explanation: `η = (1 − T₂/T₁)×100 = (1 − ${tSink}/${tSource})×100 = ${fmt(eta, 1)}%.`
      };
    }
    if (type === 1) {
      const q = 500 + (i % 5) * 100;
      const w = 200 + (i % 4) * 50;
      const du = q - w;
      const mcq = numericMcq(rng, du, 'J', [1.4, 0.5, 2, 0.7], 0);
      return {
        concept: 'First Law of Thermodynamics',
        question: `A gas absorbs ${q} J of heat and does ${w} J of work on its surroundings. Change in its internal energy ΔU is:`,
        ...mcq,
        explanation: `ΔQ = ΔU + ΔW ⇒ ΔU = ${q} − ${w} = ${du} J.`
      };
    }
    if (type === 2) {
      const mcq = textMcq(
        rng,
        'Zero (ΔV = 0)',
        'nRT ln(V₂/V₁)',
        'PΔV',
        '−nC_vΔT'
      );
      return {
        concept: 'Isochoric Process Work',
        question: `Work done by an ideal gas during an isochoric (constant volume) heating process is:`,
        ...mcq,
        explanation: `Since W = ∫P dV and dV = 0 in an isochoric process, W = 0.`
      };
    }
    if (type === 3) {
      const p = 2 + (i % 4); // ×10^5 Pa
      const dv = 0.02 + (i % 3) * 0.01;
      const w = p * 1e5 * dv;
      const mcq = numericMcq(rng, w / 1000, 'kJ', [0.5, 2, 1.5, 0.25], 1);
      return {
        concept: 'Isobaric Expansion Work',
        question: `A gas expands at constant pressure ${p} × 10⁵ Pa by ΔV = ${fmt(dv, 2)} m³. Work done by the gas is:`,
        ...mcq,
        explanation: `W = PΔV = ${p}×10⁵ × ${fmt(dv, 2)} = ${fmt(w / 1000, 1)} kJ.`
      };
    }
    if (type === 4) {
      const t1 = 300;
      const t2 = 250 + (i % 2) * 10;
      const cop = t2 / (t1 - t2);
      const mcq = numericMcq(rng, cop, '', [0.5, 2, 1.25, 0.8], 1);
      return {
        concept: 'Refrigerator COP',
        question: `An ideal Carnot refrigerator maintains its interior at ${t2} K in a room at ${t1} K. Its coefficient of performance is:`,
        ...mcq,
        explanation: `COP = T₂ / (T₁ − T₂) = ${t2} / (${t1 - t2}) = ${fmt(cop, 1)}.`
      };
    }
    const mcq = textMcq(
      rng,
      'γ times steeper than the isothermal curve',
      'Equal in slope to the isothermal curve',
      'Less steep than the isothermal curve',
      'Always horizontal on a PV diagram'
    );
    return {
      concept: 'Adiabatic vs Isothermal Slope',
      question: `At the same point on a PV diagram, the slope of an adiabatic curve is:`,
      ...mcq,
      explanation: `(dP/dV)_adiabatic = −γP/V = γ × (dP/dV)_isothermal.`
    };
  },

  // 12. Kinetic Theory
  'c11-12': (i, _src, _diff, rng) => {
    const type = i % 5;
    if (type === 0) {
      const gases = [
        ['Monatomic (He/Ar)', '5/3', '7/5', '4/3', '3/2'],
        ['Rigid Diatomic (N₂/O₂)', '7/5', '5/3', '4/3', '9/7'],
        ['Non-linear Polyatomic', '4/3', '5/3', '7/5', '3/2']
      ];
      const g = pick(gases, i);
      const mcq = textMcq(rng, g[1], g[2], g[3], g[4]);
      return {
        concept: 'Specific Heat Ratio γ',
        question: `For a ${g[0]} ideal gas, adiabatic index γ = C_p / C_v equals:`,
        ...mcq,
        explanation: `γ = 1 + 2/f yields ${g[1]}.`
      };
    }
    if (type === 1) {
      const tScale = pick([4, 9, 16], i);
      const vScale = Math.sqrt(tScale);
      const mcq = numericMcq(rng, vScale, '×', [2, 0.5, 4, 1.5], 0);
      return {
        concept: 'RMS Speed Temperature Scaling',
        question: `If absolute temperature of an ideal gas is increased to ${tScale} times its initial value, v_rms becomes:`,
        ...mcq,
        explanation: `v_rms ∝ √T ⇒ v_rms becomes √${tScale} = ${vScale}×.`
      };
    }
    if (type === 2) {
      const n = 2 + (i % 3);
      const mcq = textMcq(
        rng,
        `v_mp < v_avg < v_rms (case ${n})`,
        'v_rms < v_avg < v_mp',
        'v_avg < v_mp < v_rms',
        'All three speeds are identical'
      );
      return {
        concept: 'Maxwell Speed Hierarchy',
        question: `Correct increasing order of molecular speeds for an ideal gas at temperature T is:`,
        ...mcq,
        explanation: `Ratio is √2 : √(8/π) : √3 ≈ 1.414 : 1.596 : 1.732.`
      };
    }
    if (type === 3) {
      const dof = pick([3, 5, 6], i);
      const eCoeff = dof / 2;
      const mcq = numericMcq(rng, eCoeff, 'RT', [0.5, 2, 1.33, 0.67], 1);
      return {
        concept: 'Equipartition of Energy',
        question: `Average internal energy of 1 mole of ideal gas with ${dof} degrees of freedom at temperature T is:`,
        ...mcq,
        explanation: `U = (f/2)RT = ${fmt(eCoeff, 1)} RT.`
      };
    }
    const mcq = textMcq(
      rng,
      'λ ∝ 1 / (n d²)',
      'λ ∝ n d²',
      'λ ∝ T²',
      'λ is independent of molecular diameter d'
    );
    return {
      concept: 'Mean Free Path',
      question: `Mean free path λ of gas molecules with number density n and diameter d obeys:`,
      ...mcq,
      explanation: `λ = 1 / (√2 π n d²).`
    };
  },

  // 13. Oscillations
  'c11-13': (i, _src, _diff, rng) => {
    const type = i % 6;
    if (type === 0) {
      const lScale = pick([4, 9, 16], i);
      const tScale = Math.sqrt(lScale);
      const mcq = numericMcq(rng, tScale, 'T', [2, 0.5, 4, 1.5], 0);
      return {
        concept: 'Simple Pendulum Length Scaling',
        question: `If length of a simple pendulum is made ${lScale} times its initial length (period T), the new time period becomes:`,
        ...mcq,
        explanation: `T = 2π√(L/g) ∝ √L ⇒ new period = √${lScale} T = ${tScale} T.`
      };
    }
    if (type === 1) {
      const a = 2 + (i % 4); // cm
      const w = 5 + (i % 5); // rad/s
      const vmax = a * w;
      const mcq = numericMcq(rng, vmax, 'cm/s', [0.5, 2, 1.5, 0.25], 0);
      return {
        concept: 'Max Velocity in SHM',
        question: `A particle performs SHM with amplitude ${a} cm and angular frequency ${w} rad/s. Its maximum speed is:`,
        ...mcq,
        explanation: `v_max = ωA = ${w} × ${a} = ${vmax} cm/s at mean position x = 0.`
      };
    }
    if (type === 2) {
      const a = 2 + (i % 3); // cm
      const w = 4 + (i % 4);
      const amax = w * w * a;
      const mcq = numericMcq(rng, amax, 'cm/s²', [0.5, 2, 1.5, 0.25], 0);
      return {
        concept: 'Max Acceleration in SHM',
        question: `Amplitude of SHM is ${a} cm and ω = ${w} rad/s. Magnitude of maximum acceleration is:`,
        ...mcq,
        explanation: `a_max = ω²A = ${w * w} × ${a} = ${amax} cm/s² at extreme positions.`
      };
    }
    if (type === 3) {
      const k1 = 100 + (i % 3) * 100;
      const k2 = 200 + (i % 2) * 100;
      const kEq = k1 + k2;
      const mcq = numericMcq(rng, kEq, 'N/m', [0.5, 0.25, 1.5, 2], 0);
      return {
        concept: 'Parallel Springs Equivalent k',
        question: `Two springs of constants ${k1} N/m and ${k2} N/m are attached in parallel to a block. Equivalent force constant is:`,
        ...mcq,
        explanation: `In parallel, k_eq = k₁ + k₂ = ${k1 + k2} N/m.`
      };
    }
    if (type === 4) {
      const f = 2 + (i % 5);
      const mcq = numericMcq(rng, 2 * f, 'Hz', [0.5, 1, 4, 1.5], 0);
      return {
        concept: 'Frequency of SHM Energy',
        question: `A particle oscillates in SHM with frequency ${f} Hz. Its kinetic energy oscillates with frequency:`,
        ...mcq,
        explanation: `KE reaches peak twice per cycle (at +v_max and −v_max), so f_KE = 2f = ${2 * f} Hz.`
      };
    }
    const mcq = textMcq(
      rng,
      'x = ±A / √2',
      'x = ±A / 2',
      'x = 0',
      'x = ±A'
    );
    return {
      concept: 'KE = PE Position in SHM',
      question: `At what displacement from mean position does kinetic energy equal potential energy in SHM?`,
      ...mcq,
      explanation: `½k(A² − x²) = ½kx² ⇒ 2x² = A² ⇒ x = ±A/√2.`
    };
  },

  // 14. Waves
  'c11-14': (i, _src, _diff, rng) => {
    const type = i % 6;
    if (type === 0) {
      const f1 = 256 + (i % 5) * 4;
      const f2 = f1 + 3 + (i % 4);
      const beats = Math.abs(f2 - f1);
      const mcq = numericMcq(rng, beats, 'beats/s', [2, 0.5, 1.5, 3], 0);
      return {
        concept: 'Beat Frequency',
        question: `Two tuning forks of frequencies ${f1} Hz and ${f2} Hz are sounded together. Beat frequency heard is:`,
        ...mcq,
        explanation: `f_beat = |f₁ − f₂| = ${beats} Hz.`
      };
    }
    if (type === 1) {
      const f = 200 + (i % 5) * 50;
      const lam = 1 + (i % 3) * 0.5;
      const v = f * lam;
      const mcq = numericMcq(rng, v, 'm/s', [0.5, 2, 1.5, 0.25], 0);
      return {
        concept: 'Wave Speed Relation',
        question: `A travelling wave has frequency ${f} Hz and wavelength ${fmt(lam, 1)} m. Its wave speed is:`,
        ...mcq,
        explanation: `v = fλ = ${f} × ${fmt(lam, 1)} = ${v} m/s.`
      };
    }
    if (type === 2) {
      const t = 100 + (i % 4) * 44;
      const mu = 0.01;
      const v = Math.sqrt(t / mu);
      const mcq = numericMcq(rng, v, 'm/s', [0.5, 2, 0.1, 1.5], 0);
      return {
        concept: 'Speed on Stretched String',
        question: `A string of linear mass density 0.01 kg/m is held at tension ${t} N. Transverse wave speed on the string is:`,
        ...mcq,
        explanation: `v = √(T/μ) = √(${t}/0.01) = ${fmt(v, 0)} m/s.`
      };
    }
    if (type === 3) {
      const mcq = textMcq(rng, '2 : 1', '1 : 2', '1 : 3', '3 : 1');
      return {
        concept: 'Open vs Closed Organ Pipe',
        question: `Ratio of fundamental frequency of an open organ pipe to a closed organ pipe of the same length is:`,
        ...mcq,
        explanation: `f_open = v/(2L), f_closed = v/(4L) ⇒ ratio = 2 : 1.`
      };
    }
    if (type === 4) {
      const l = 0.5 + (i % 3) * 0.5;
      const v = 340;
      const f1 = v / (2 * l);
      const mcq = numericMcq(rng, f1, 'Hz', [0.5, 2, 1.5, 0.75], 0);
      return {
        concept: 'Open Pipe Fundamental',
        question: `Speed of sound is 340 m/s. Fundamental frequency of an open organ pipe of length ${fmt(l, 1)} m is:`,
        ...mcq,
        explanation: `f₁ = v / (2L) = 340 / ${2 * l} = ${f1} Hz.`
      };
    }
    const mcq = textMcq(
      rng,
      'Odd harmonics only (1 : 3 : 5)',
      'Even harmonics only (2 : 4 : 6)',
      'All integral harmonics (1 : 2 : 3)',
      'Zero overtones possible'
    );
    return {
      concept: 'Closed Organ Pipe Harmonics',
      question: `Which harmonics are produced by an organ pipe closed at one end?`,
      ...mcq,
      explanation: `Boundary conditions (node at closed end, antinode at open end) allow only odd harmonics 1, 3, 5...`
    };
  }
};
