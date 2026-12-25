import {
  QuestionTemplate,
  fmtNum,
  makeAR,
  makeStmt,
  numOpts,
  pick,
  placeOptions
} from './genHelpers';

const G = 10;

export const CLASS11_TEMPLATES_A: QuestionTemplate[] = [
  // ===================== c11-01: Units & Measurements =====================
  {
    id: 'c11-01-e1',
    chapterId: 'c11-01',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const a = 1 + (v % 4);
      const b = 1 + ((Math.floor(v / 4)) % 3);
      const c = 1 + ((Math.floor(v / 12)) % 3);
      const pA = 1 + (v % 3);
      const pB = 1 + ((v + 1) % 3);
      const pC = 1 + ((v + 2) % 3);
      const ans = a * pA + b * pB + c * pC;
      return {
        question: `In an experiment, a physical quantity Z is given by Z = A^${a} B^${b} / C^${c}. If the percentage errors in A, B, and C are ${pA}%, ${pB}%, and ${pC}% respectively, what is the maximum percentage error in Z?`,
        ...numOpts(ans, [a * pA + b * pB - c * pC, pA + pB + pC, ans + 2, Math.max(1, ans - 2)], '%', 0, seed),
        solution: `Max % error in Z = ${a}(${pA}%) + ${b}(${pB}%) + ${c}(${pC}%) = ${a * pA} + ${b * pB} + ${c * pC} = ${ans}%.`
      };
    }
  },
  {
    id: 'c11-01-e2',
    chapterId: 'c11-01',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const val = [12, 15, 18, 24, 25, 36, 40, 48, 50, 60, 72, 80, 90, 100][v % 14];
      const d = 1 + (Math.floor(v / 14) % 5);
      const actual = val * d * 0.5;
      const err = 0.01 * (1 + (v % 9));
      const reading = actual + err * d;
      const pct = (err * d / reading) * 100;
      const n = 2 + (v % 5);
      const side = (10 + v * 0.5);
      const volErr = 3 * (0.2 + (v % 5) * 0.1);
      if (v % 2 === 0) {
        const ls = 10 + (v % 6) * 2;
        const msd = 0.5 + (Math.floor(v / 6) % 2) * 0.5;
        const vsdCount = 10 + (Math.floor(v / 12) % 4) * 10;
        const lc = msd / vsdCount;
        const cm = fmtNum(lc, 4);
        return {
          question: `A vernier callipers has 1 main scale division (MSD) = ${fmtNum(msd, 1)} mm and ${vsdCount} vernier scale divisions (VSD) coincide with ${vsdCount - 1} MSD. For measuring a block of length ${ls} mm, what is the least count of the instrument?`,
          ...numOpts(lc, [msd / (vsdCount - 1), lc * 2, lc * 10, lc * 0.5], 'mm', 4, seed),
          solution: `Least count LC = 1 MSD − 1 VSD = 1 MSD / N = ${fmtNum(msd, 1)} / ${vsdCount} = ${cm} mm.`
        };
      }
      const r = 1 + (v % 8) * 0.5;
      const pR = 0.5 + (Math.floor(v / 8) % 6) * 0.5;
      const ans = 3 * pR;
      return {
        question: `The radius of a solid sphere of nominal size ${fmtNum(r, 1)} cm is measured with a percentage error of ${fmtNum(pR, 1)}%. What is the percentage error in determining its volume (using ${n} repeated trials)?`,
        ...numOpts(ans, [pR, 2 * pR, 4 * pR, ans + volErr * 0 + 1], '%', 1, seed),
        solution: `Volume V = (4/3)πr³. Therefore ΔV/V × 100% = 3(Δr/r × 100%) = 3 × ${fmtNum(pR, 1)}% = ${fmtNum(ans, 1)}%.`
      };
    }
  },
  {
    id: 'c11-01-m1',
    chapterId: 'c11-01',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const m = 2 + (v % 9);
      const u = 10 + (Math.floor(v / 9) % 8) * 2;
      const l = 1 + (Math.floor(v / 72) % 4);
      const n1 = 50 + (v % 10) * 10;
      const screwP = 0.5 + (Math.floor(v / 10) % 2) * 0.5;
      const msr = 2 + (v % 7);
      const csr = 12 + ((v * 7) % 35);
      const zeroErr = ((v % 5) - 2) * 0.01;
      const lc = screwP / n1;
      const reading = msr + csr * lc - zeroErr;
      const wrongNoZero = msr + csr * lc;
      const wrongSign = msr + csr * lc + zeroErr;
      void m; void u; void l;
      return {
        question: `A screw gauge of pitch ${fmtNum(screwP, 1)} mm has ${n1} circular scale divisions and zero error ${zeroErr >= 0 ? '+' : ''}${fmtNum(zeroErr, 2)} mm. While measuring a wire, MSR = ${msr} mm and CSR = ${csr}. What is the true diameter?`,
        ...numOpts(reading, [wrongNoZero, wrongSign, reading + 0.1, reading - 0.1], 'mm', 4, seed),
        solution: `LC = ${fmtNum(screwP, 1)}/${n1} = ${fmtNum(lc, 4)} mm. Observed = ${msr} + ${csr}×${fmtNum(lc, 4)} = ${fmtNum(wrongNoZero, 4)} mm. True = Observed − (zero error) = ${fmtNum(reading, 4)} mm.`
      };
    }
  },
  {
    id: 'c11-01-m2',
    chapterId: 'c11-01',
    difficulty: 'Medium',
    format: 'Assertion-Reason',
    make: (v, seed) => {
      const cases = [
        ['Adding two measurements 12.4 m and 3.26 m gives 15.7 m after rounding for significant figures.', 'In addition, the final result retains as many decimal places as the number with the fewest decimal places.', 0, '12.4 + 3.26 = 15.66 m. Fewest decimal places is 1 (from 12.4), so it rounds to 15.7 m. Both A and R are true, and R explains A.'],
        ['The product 2.5 × 1.25 is reported as 3.1 to correct significant figures.', 'In multiplication, the answer should have the same number of decimal places as the least accurate number.', 2, '2.5 has 2 significant figures, so 3.125 rounds to 3.1. Reason confuses decimal places with significant figures, so R is false.'],
        ['A dimensionally correct equation like v = u + (1/2)at is always physically exact.', 'Dimensionless numerical constants cannot be verified by dimensional analysis.', 3, 'Dimensional analysis cannot catch wrong numerical factors (like 1/2 instead of 1), so A is false while R is true.'],
        ['Changing the unit of speed from m/s to km/h increases its numerical value by a factor of 3.6.', 'In any physical measurement, the product n·u (numerical value × unit) remains constant.', 0, '1 m/s = 3.6 km/h because km/h is a smaller unit of speed, keeping n·u invariant.']
      ];
      const base = pick(cases, v);
      const qNum = 10 + v;
      if (v >= cases.length) {
        const len = 1.2 + (v % 15) * 0.1;
        const dm = 0.01 * (1 + (v % 4));
        const pct = ((dm / len) * 100);
        return makeAR(
          `A rod measured as (${fmtNum(len, 2)} ± ${fmtNum(dm, 2)}) m has a relative percentage error of ${fmtNum(pct, 2)}%.`,
          'Relative error equals ΔL / L and multiplying by 100 converts it to percentage error.',
          0,
          `ΔL/L × 100 = (${fmtNum(dm, 2)}/${fmtNum(len, 2)}) × 100 = ${fmtNum(pct, 2)}%. Both A and R are true, and R explains A.`
        );
      }
      void seed; void qNum;
      return makeAR(base[0] as string, base[1] as string, base[2] as 0 | 1 | 2 | 3, base[3] as string);
    }
  },
  {
    id: 'c11-01-h1',
    chapterId: 'c11-01',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const mFactor = 2 + (v % 5);
      const lFactor = 2 + (Math.floor(v / 5) % 4);
      const tFactor = 2 + (Math.floor(v / 20) % 3);
      // Force [MLT^-2] in new unit system: new unit of force = mFactor * lFactor / tFactor^2 N
      const forceNew = (mFactor * lFactor) / (tFactor * tFactor);
      const energyVal = (v % 7 + 2) * 10;
      const energyFactor = (mFactor * lFactor * lFactor) / (tFactor * tFactor);
      if (v % 2 === 0) {
        return {
          question: `In a new system of units, the unit of mass is ${mFactor} kg, the unit of length is ${lFactor} m, and the unit of time is ${tFactor} s. What is the magnitude of 1 N (newton) expressed in this new system?`,
          ...numOpts(1 / forceNew, [forceNew, mFactor * lFactor * tFactor, 1 / (mFactor * lFactor)], 'new units', 3, seed),
          solution: `1 new unit of force = (${mFactor} kg)(${lFactor} m)/(${tFactor} s)² = ${fmtNum(forceNew, 3)} N. Therefore 1 N = 1 / ${fmtNum(forceNew, 3)} = ${fmtNum(1 / forceNew, 3)} new units.`
        };
      }
      return {
        question: `In a new unit system where 1 mass unit = ${mFactor} kg, 1 length unit = ${lFactor} m, and 1 time unit = ${tFactor} s, what is the value of ${energyVal} J in the new unit of energy?`,
        ...numOpts(energyVal / energyFactor, [energyVal * energyFactor, energyVal / forceNew, energyVal / (mFactor * lFactor)], 'new units', 3, seed),
        solution: `[Energy] = [ML²T⁻²]. 1 new energy unit = ${mFactor}×${lFactor}²/${tFactor}² = ${fmtNum(energyFactor, 3)} J. So ${energyVal} J = ${energyVal}/${fmtNum(energyFactor, 3)} = ${fmtNum(energyVal / energyFactor, 3)} new units.`
      };
    }
  },
  {
    id: 'c11-01-h2',
    chapterId: 'c11-01',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      // Pendulum g = 4π²L / T²
      const L = 80 + (v % 9) * 5; // cm
      const dL = 0.1 + (Math.floor(v / 9) % 3) * 0.1; // cm
      const nOsc = 20 + (Math.floor(v / 27) % 4) * 10;
      const T = 2; // s
      const dt = 1; // s total watch resolution
      const pctL = (dL / L) * 100;
      const pctT = (dt / (nOsc * T)) * 100;
      const ans = pctL + 2 * pctT;
      return {
        question: `A simple pendulum of length ${L} cm (resolution ${fmtNum(dL, 1)} cm) completes ${nOsc} oscillations of period ${T} s measured by a stopwatch of resolution ${dt} s. What is the maximum percentage error in measuring g?`,
        ...numOpts(ans, [pctL + pctT, pctL + 0.5 * pctT, 2 * pctL + pctT, ans + 1], '%', 2, seed),
        solution: `g = 4π²L/T² ⇒ Δg/g = ΔL/L + 2(Δt/t_total) = (${fmtNum(dL, 1)}/${L})×100% + 2×(${dt}/${nOsc * T})×100% = ${fmtNum(pctL, 2)}% + ${fmtNum(2 * pctT, 2)}% = ${fmtNum(ans, 2)}%.`
      };
    }
  },

  // ===================== c11-02: Motion in a Straight Line =====================
  {
    id: 'c11-02-e1',
    chapterId: 'c11-02',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const u = 5 + (v % 10) * 2;
      const a = 1 + (Math.floor(v / 10) % 5);
      const t = 2 + (Math.floor(v / 50) % 6);
      const s = u * t + 0.5 * a * t * t;
      return {
        question: `A car starts with an initial velocity of ${u} m/s and accelerates uniformly at ${a} m/s² for ${t} s along a straight road. What distance does it cover in this time?`,
        ...numOpts(s, [u * t + a * t * t, u * t, 0.5 * a * t * t, s + u], 'm', 1, seed),
        solution: `s = ut + ½at² = (${u})(${t}) + ½(${a})(${t}²) = ${u * t} + ${fmtNum(0.5 * a * t * t, 1)} = ${fmtNum(s, 1)} m.`
      };
    }
  },
  {
    id: 'c11-02-e2',
    chapterId: 'c11-02',
    difficulty: 'Easy',
    format: 'Graph',
    make: (v, seed) => {
      const v0 = 4 + (v % 8) * 2;
      const t1 = 2 + (Math.floor(v / 8) % 4);
      const t2 = t1 + 2 + (Math.floor(v / 32) % 4);
      const disp = 0.5 * v0 * t1 + v0 * (t2 - t1);
      return {
        question: `A velocity-time (v–t) graph shows a particle starting from rest, rising linearly to ${v0} m/s in ${t1} s, and then continuing at constant speed ${v0} m/s until t = ${t2} s. What is the total displacement from t = 0 to t = ${t2} s?`,
        ...numOpts(disp, [v0 * t2, 0.5 * v0 * t2, v0 * t1 + v0 * (t2 - t1), disp - v0], 'm', 1, seed),
        solution: `Displacement equals the area under the v–t graph: triangle area ½(${t1})(${v0}) + rectangle area (${t2 - t1})(${v0}) = ${fmtNum(0.5 * v0 * t1, 1)} + ${v0 * (t2 - t1)} = ${fmtNum(disp, 1)} m.`
      };
    }
  },
  {
    id: 'c11-02-m1',
    chapterId: 'c11-02',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const v1 = 20 + (v % 8) * 5;
      const v2 = 30 + (Math.floor(v / 8) % 8) * 5;
      const vAvg = (2 * v1 * v2) / (v1 + v2);
      const wrongAvg = (v1 + v2) / 2;
      return {
        question: `A cyclist covers the first half of a straight journey at constant speed ${v1} km/h and the second half at ${v2} km/h. What is the average speed for the entire journey?`,
        ...numOpts(vAvg, [wrongAvg, Math.sqrt(v1 * v2), (v1 * v2) / (v1 + v2), vAvg + 4], 'km/h', 2, seed),
        solution: `For equal distances, v_avg = 2v₁v₂ / (v₁ + v₂) = 2(${v1})(${v2}) / (${v1} + ${v2}) = ${fmtNum(vAvg, 2)} km/h.`
      };
    }
  },
  {
    id: 'c11-02-m2',
    chapterId: 'c11-02',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const u = 10 + (v % 10) * 5;
      const h = (u * u) / (2 * G);
      const tTotal = (2 * u) / G;
      if (v % 2 === 0) {
        return {
          question: `A ball is thrown vertically upward with speed ${u} m/s (g = 10 m/s²). What maximum height does it reach above the launch point?`,
          ...numOpts(h, [2 * h, u / G, u * u / G, h + 10], 'm', 2, seed),
          solution: `At maximum height v = 0, so H = u² / (2g) = ${u}² / 20 = ${fmtNum(h, 2)} m.`
        };
      }
      return {
        question: `A stone is projected straight upward at ${u} m/s (g = 10 m/s²). What is its total time of flight before returning to the launch level?`,
        ...numOpts(tTotal, [u / G, tTotal * 2, h / u, tTotal + 1], 's', 1, seed),
        solution: `Total time of flight T = 2u / g = (2 × ${u}) / 10 = ${fmtNum(tTotal, 1)} s.`
      };
    }
  },
  {
    id: 'c11-02-h1',
    chapterId: 'c11-02',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const u = 4 + (v % 6) * 2;
      const a = 2 + (Math.floor(v / 6) % 4) * 2;
      const n = 3 + (Math.floor(v / 24) % 5);
      const sn = u + (a / 2) * (2 * n - 1);
      return {
        question: `A body moves along a straight line with initial velocity ${u} m/s and uniform acceleration ${a} m/s². What distance does it travel specifically during the ${n}th second of its motion?`,
        ...numOpts(sn, [u * n + 0.5 * a * n * n, u + a * n, (a / 2) * (2 * n - 1), sn + a], 'm', 1, seed),
        solution: `Distance in nth second: s_n = u + (a/2)(2n − 1) = ${u} + (${a}/2)(${2 * n - 1}) = ${u} + ${fmtNum((a / 2) * (2 * n - 1), 1)} = ${fmtNum(sn, 1)} m.`
      };
    }
  },
  {
    id: 'c11-02-h2',
    chapterId: 'c11-02',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const b = 2 + (v % 6);
      const c = 1 + (Math.floor(v / 6) % 4);
      const t = 1 + (Math.floor(v / 24) % 4);
      // x(t) = b t^2 - c t^3 => v = 2bt - 3ct^2, a = 2b - 6ct
      const acc = 2 * b - 6 * c * t;
      return {
        question: `A particle’s position along the x-axis varies as x(t) = ${b}t² − ${c}t³ (x in metres, t in seconds). What is its instantaneous acceleration at t = ${t} s?`,
        ...numOpts(acc, [2 * b * t - 3 * c * t * t, 2 * b - 3 * c * t, acc + 2 * b, -acc], 'm/s²', 1, seed),
        solution: `v = dx/dt = ${2 * b}t − ${3 * c}t². a = dv/dt = ${2 * b} − ${6 * c}t. At t = ${t} s, a = ${2 * b} − ${6 * c * t} = ${acc} m/s².`
      };
    }
  },

  // ===================== c11-03: Motion in a Plane =====================
  {
    id: 'c11-03-e1',
    chapterId: 'c11-03',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const a = 3 + (v % 6);
      const b = 4 + (Math.floor(v / 6) % 6);
      const mag = Math.hypot(a, b);
      return {
        question: `A vector is written as A = ${a}î + ${b}ĵ. What is the magnitude |A| of this vector?`,
        ...numOpts(mag, [a + b, Math.abs(a - b), a * a + b * b, mag + 1], 'units', 2, seed),
        solution: `|A| = √(${a}² + ${b}²) = √(${a * a + b * b}) = ${fmtNum(mag, 2)} units.`
      };
    }
  },
  {
    id: 'c11-03-e2',
    chapterId: 'c11-03',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const speed = 10 + (v % 8) * 5;
      const r = 2 + (Math.floor(v / 8) % 6) * 2;
      const ac = (speed * speed) / r;
      return {
        question: `A particle moves uniformly in a horizontal circle of radius ${r} m at constant speed ${speed} m/s. What is the magnitude of its centripetal acceleration?`,
        ...numOpts(ac, [speed / r, (speed * speed) / (2 * r), 2 * ac, speed * r], 'm/s²', 2, seed),
        solution: `a_c = v² / r = (${speed})² / ${r} = ${speed * speed} / ${r} = ${fmtNum(ac, 2)} m/s².`
      };
    }
  },
  {
    id: 'c11-03-m1',
    chapterId: 'c11-03',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const u = 10 + v * 1.5;
      const angle = pick([30, 45, 60], v);
      const rad = (angle * Math.PI) / 180;
      const range = (u * u * Math.sin(2 * rad)) / G;
      return {
        question: `A projectile is launched from level ground with speed ${fmtNum(u, 1)} m/s at an angle of ${angle}° above the horizontal (g = 10 m/s²). What is its horizontal range?`,
        ...numOpts(range, [range / 2, (u * u) / G * (angle === 45 ? 0.5 : 1), range * 1.41, range + 10], 'm', 2, seed),
        solution: `R = u² sin(2θ) / g = (${fmtNum(u, 1)}² × sin ${2 * angle}°) / 10 = ${fmtNum(range, 2)} m.`
      };
    }
  },
  {
    id: 'c11-03-m2',
    chapterId: 'c11-03',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const vb = 4 + (v % 7);
      const vr = 2 + (Math.floor(v / 7) % 5);
      const width = 40 + (Math.floor(v / 35) % 4) * 20;
      const time = width / vb;
      const drift = vr * time;
      return {
        question: `A swimmer who can swim at ${vb} m/s in still water crosses a ${width} m wide river flowing at ${vr} m/s by heading straight perpendicular to the current. How far downstream does the swimmer drift?`,
        ...numOpts(drift, [time, width * (vb / vr), drift * 2, drift / 2], 'm', 2, seed),
        solution: `Crossing time t = width / v_b = ${width} / ${vb} = ${fmtNum(time, 2)} s. Downstream drift = v_r × t = ${vr} × ${fmtNum(time, 2)} = ${fmtNum(drift, 2)} m.`
      };
    }
  },
  {
    id: 'c11-03-h1',
    chapterId: 'c11-03',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const u = 12 + (v % 9) * 4;
      const angle = [30, 45, 60][Math.floor(v / 9) % 3];
      const rad = (angle * Math.PI) / 180;
      const H = (u * u * Math.sin(rad) ** 2) / (2 * G);
      const R = (u * u * Math.sin(2 * rad)) / G;
      const ratio = R / H;
      const vTop = u * Math.cos(rad);
      if (v % 2 === 0) {
        return {
          question: `A projectile is launched at ${u} m/s at ${angle}° above horizontal (g = 10 m/s²). What is its minimum speed during the flight?`,
          ...numOpts(vTop, [u * Math.sin(rad), u, 0, u * 0.5], 'm/s', 2, seed),
          solution: `The speed is minimum at the highest point where v_y = 0 and equals v_x = u cos ${angle}° = ${u} × cos ${angle}° = ${fmtNum(vTop, 2)} m/s.`
        };
      }
      return {
        question: `A projectile is fired at ${u} m/s at elevation angle ${angle}° (g = 10 m/s²). What is the ratio of its horizontal range R to its maximum height H?`,
        ...numOpts(ratio, [ratio / 2, ratio * 2, 1 / ratio, ratio + 1], '', 2, seed),
        solution: `R / H = 4 cot θ = 4 cot ${angle}° = ${fmtNum(ratio, 2)}.`
      };
    }
  },
  {
    id: 'c11-03-h2',
    chapterId: 'c11-03',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const ax = 1 + (v % 5);
      const ay = 2 + (Math.floor(v / 5) % 5);
      const bx = 2 + (Math.floor(v / 25) % 4);
      const by = -(1 + (v % 4));
      const dot = ax * bx + ay * by;
      const crossZ = ax * by - ay * bx;
      if (v % 2 === 0) {
        return {
          question: `Two vectors in the xy-plane are P = ${ax}î + ${ay}ĵ and Q = ${bx}î ${by >= 0 ? '+' : '−'} ${Math.abs(by)}ĵ. What is their scalar (dot) product P·Q?`,
          ...numOpts(dot, [crossZ, ax * bx - ay * by, dot + 4, dot - 3], '', 0, seed),
          solution: `P·Q = (${ax})(${bx}) + (${ay})(${by}) = ${ax * bx} ${ay * by >= 0 ? '+' : '−'} ${Math.abs(ay * by)} = ${dot}.`
        };
      }
      return {
        question: `Given P = ${ax}î + ${ay}ĵ and Q = ${bx}î ${by >= 0 ? '+' : '−'} ${Math.abs(by)}ĵ, what is the z-component of the cross product P × Q?`,
        ...numOpts(crossZ, [-crossZ, dot, ax * bx + ay * by, crossZ + 2], '', 0, seed),
        solution: `(P × Q)_z = P_x Q_y − P_y Q_x = (${ax})(${by}) − (${ay})(${bx}) = ${crossZ}.`
      };
    }
  },

  // ===================== c11-04: Laws of Motion =====================
  {
    id: 'c11-04-e1',
    chapterId: 'c11-04',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const m = 2 + (v % 9);
      const F = 10 + (Math.floor(v / 9) % 10) * 5;
      const a = F / m;
      return {
        question: `A constant net force of ${F} N acts on a block of mass ${m} kg resting on a smooth horizontal floor. What acceleration does the block acquire?`,
        ...numOpts(a, [F * m, m / F, a + 2, a * 0.5], 'm/s²', 2, seed),
        solution: `By Newton’s second law, a = F / m = ${F} / ${m} = ${fmtNum(a, 2)} m/s².`
      };
    }
  },
  {
    id: 'c11-04-e2',
    chapterId: 'c11-04',
    difficulty: 'Easy',
    format: 'Statement',
    make: (v, seed) => {
      const mu = 0.15 + (v % 10) * 0.05;
      const m = 2 + (Math.floor(v / 10) % 12);
      const fmax = mu * m * G;
      const push = Math.max(1, Math.round(fmax * (v % 2 === 0 ? 0.6 : 1.4)));
      void seed;
      if (v % 2 === 0) {
        return makeStmt(
          `A ${m} kg block sits on a rough surface (μ_s = ${fmtNum(mu, 2)}, g = 10 m/s²). A horizontal push of ${push} N keeps it at rest because static friction equals ${push} N.`,
          `The limiting static friction for this block is ${fmtNum(fmax, 1)} N.`,
          0,
          `Limiting friction f_max = μ_s mg = ${fmtNum(mu, 2)} × ${m} × 10 = ${fmtNum(fmax, 1)} N. Since push (${push} N) ≤ f_max, static friction adjusts to ${push} N. Both statements are correct.`
        );
      }
      return makeStmt(
        `A ${m} kg block on a surface with μ_s = ${fmtNum(mu, 2)} (g = 10 m/s²) pushed by ${push} N experiences a static friction greater than ${fmtNum(fmax, 1)} N.`,
        `Static friction is a self-adjusting force that cannot exceed μ_s N = ${fmtNum(fmax, 1)} N.`,
        3,
        `Since ${push} N > f_max (${fmtNum(fmax, 1)} N), the block slides and friction cannot exceed μ_s N. Statement I is incorrect, Statement II is correct.`
      );
    }
  },
  {
    id: 'c11-04-m1',
    chapterId: 'c11-04',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const m1 = 2 + (v % 5);
      const m2 = m1 + 1 + (Math.floor(v / 5) % 5);
      const a = ((m2 - m1) / (m1 + m2)) * G;
      return {
        question: `Two masses ${m1} kg and ${m2} kg are connected by a light inextensible string passing over a smooth massless pulley (Atwood machine, g = 10 m/s²). What is the acceleration of the system?`,
        ...numOpts(a, [((m2 + m1) / (m2 - m1)) * G * 0.1, ((m2 - m1) / m2) * G, a / 2, a * 2], 'm/s²', 2, seed),
        solution: `a = (m₂ − m₁)g / (m₁ + m₂) = (${m2} − ${m1})×10 / (${m1} + ${m2}) = ${fmtNum(a, 2)} m/s².`
      };
    }
  },
  {
    id: 'c11-04-m2',
    chapterId: 'c11-04',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const m = 40 + (v % 9) * 5;
      const a = 1 + (Math.floor(v / 9) % 5);
      const up = v % 2 === 0;
      const apparent = up ? m * (G + a) : m * (G - a);
      return {
        question: `A student of mass ${m} kg stands on a weighing machine inside an elevator accelerating ${up ? 'upward' : 'downward'} at ${a} m/s² (g = 10 m/s²). What reading in newton does the machine show?`,
        ...numOpts(apparent, [m * G, up ? m * (G - a) : m * (G + a), m * a, apparent + 50], 'N', 0, seed),
        solution: `For ${up ? 'upward' : 'downward'} acceleration, N = m(g ${up ? '+' : '−'} a) = ${m}(10 ${up ? '+' : '−'} ${a}) = ${apparent} N.`
      };
    }
  },
  {
    id: 'c11-04-h1',
    chapterId: 'c11-04',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const r = 40 + (v % 8) * 10;
      const mu = 0.2 + (Math.floor(v / 8) % 6) * 0.1;
      const vmax = Math.sqrt(mu * G * r);
      return {
        question: `What is the maximum safe speed with which a car can negotiate a flat unbanked circular turn of radius ${r} m if the coefficient of static friction between tyres and road is ${fmtNum(mu, 1)}? (g = 10 m/s²)`,
        ...numOpts(vmax, [mu * G * r, Math.sqrt(G * r / mu), vmax * 2, vmax / 2], 'm/s', 2, seed),
        solution: `Static friction provides centripetal force: mv²/r ≤ μmg ⇒ v_max = √(μgr) = √(${fmtNum(mu, 1)} × 10 × ${r}) = ${fmtNum(vmax, 2)} m/s.`
      };
    }
  },
  {
    id: 'c11-04-h2',
    chapterId: 'c11-04',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const m1 = 2 + (v % 4);
      const m2 = 3 + (Math.floor(v / 4) % 4);
      const F = 20 + (Math.floor(v / 16) % 6) * 10;
      const a = F / (m1 + m2);
      const contact = m2 * a;
      return {
        question: `Two blocks of masses m₁ = ${m1} kg and m₂ = ${m2} kg sit in contact on a frictionless horizontal table. A horizontal force F = ${F} N pushes m₁ from the left. What normal contact force does m₁ exert on m₂?`,
        ...numOpts(contact, [F, m1 * a, F * (m2 / m1), contact + 5], 'N', 2, seed),
        solution: `Common acceleration a = F/(m₁+m₂) = ${F}/${m1 + m2} = ${fmtNum(a, 2)} m/s². Contact force on m₂ is N = m₂a = ${m2}×${fmtNum(a, 2)} = ${fmtNum(contact, 2)} N.`
      };
    }
  },

  // ===================== c11-05: Work, Energy & Power =====================
  {
    id: 'c11-05-e1',
    chapterId: 'c11-05',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const m = 2 + (v % 8);
      const speed = 4 + (Math.floor(v / 8) % 9) * 2;
      const ke = 0.5 * m * speed * speed;
      return {
        question: `What is the kinetic energy of a particle of mass ${m} kg moving with a speed of ${speed} m/s?`,
        ...numOpts(ke, [m * speed * speed, m * speed, 0.5 * m * speed, ke * 2], 'J', 1, seed),
        solution: `K = ½mv² = ½ × ${m} × (${speed})² = ${fmtNum(ke, 1)} J.`
      };
    }
  },
  {
    id: 'c11-05-e2',
    chapterId: 'c11-05',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const F = 10 + (v % 9) * 5;
      const d = 2 + (Math.floor(v / 9) % 8);
      const ang = [0, 60][Math.floor(v / 72) % 2];
      const w = F * d * (ang === 0 ? 1 : 0.5);
      return {
        question: `A constant force of ${F} N pulls a crate through a displacement of ${d} m along a flat floor at an angle of ${ang}° to the horizontal. How much work is done by this force?`,
        ...numOpts(w, [F * d * (ang === 0 ? 0.5 : 1), F + d, w * 2, w / 2], 'J', 1, seed),
        solution: `W = Fd cos θ = ${F} × ${d} × cos ${ang}° = ${fmtNum(w, 1)} J.`
      };
    }
  },
  {
    id: 'c11-05-m1',
    chapterId: 'c11-05',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const k = 100 + (v % 8) * 50;
      const x = 0.1 + (Math.floor(v / 8) % 5) * 0.05;
      const pe = 0.5 * k * x * x;
      return {
        question: `An ideal spring of force constant ${k} N/m is compressed by ${fmtNum(x * 100, 0)} cm from its natural length. How much elastic potential energy is stored in it?`,
        ...numOpts(pe, [k * x * x, k * x, pe * 2, pe * 0.5], 'J', 3, seed),
        solution: `U = ½kx² = ½ × ${k} × (${fmtNum(x, 2)})² = ${fmtNum(pe, 3)} J.`
      };
    }
  },
  {
    id: 'c11-05-m2',
    chapterId: 'c11-05',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const m = 200 + (v % 8) * 100;
      const h = 10 + (Math.floor(v / 8) % 6) * 5;
      const t = 10 + (Math.floor(v / 48) % 4) * 5;
      const power = (m * G * h) / t;
      return {
        question: `A water pump lifts ${m} kg of water vertically through a height of ${h} m in ${t} s (g = 10 m/s²). What is its minimum output power?`,
        ...numOpts(power, [m * G * h, power * 2, power / 2, (m * h) / t], 'W', 0, seed),
        solution: `Power P = mgh / t = (${m} × 10 × ${h}) / ${t} = ${fmtNum(power, 0)} W.`
      };
    }
  },
  {
    id: 'c11-05-h1',
    chapterId: 'c11-05',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const m = 1 + (v % 6);
      const u = 4 + (Math.floor(v / 6) % 7) * 2;
      const m2 = 1 + (Math.floor(v / 42) % 5);
      // Perfectly inelastic collision: loss = (1/2) * m*m2/(m+m2) * u^2
      const loss = 0.5 * ((m * m2) / (m + m2)) * u * u;
      return {
        question: `A ball of mass ${m} kg moving at ${u} m/s collides head-on with a stationary ball of mass ${m2} kg and sticks to it. How much kinetic energy is lost in the collision?`,
        ...numOpts(loss, [0.5 * m * u * u, loss * 2, loss / 2, 0.5 * (m + m2) * u * u], 'J', 2, seed),
        solution: `In a perfectly inelastic collision with stationary target, ΔK = ½[m₁m₂/(m₁+m₂)]u² = ½[${m * m2}/${m + m2}](${u}²) = ${fmtNum(loss, 2)} J.`
      };
    }
  },
  {
    id: 'c11-05-h2',
    chapterId: 'c11-05',
    difficulty: 'Hard',
    format: 'Conceptual',
    make: (v, seed) => {
      const pct = 5 + v * 2;
      const factor = 1 + pct / 100;
      if (v % 2 === 0) {
        const kePct = (factor * factor - 1) * 100;
        return {
          question: `If the linear momentum of a moving body is increased by ${pct}%, by what percentage does its kinetic energy increase?`,
          ...numOpts(kePct, [pct, 2 * pct, Math.sqrt(factor) * 100 - 100, kePct + 10], '%', 1, seed),
          solution: `K = p²/(2m) ⇒ K₂/K₁ = (${fmtNum(factor, 2)})² = ${fmtNum(factor * factor, 4)}. Thus % increase = (${fmtNum(factor * factor, 4)} − 1)×100% = ${fmtNum(kePct, 1)}%.`
        };
      }
      const pPct = (Math.sqrt(factor) - 1) * 100;
      return {
        question: `If the kinetic energy of a body is increased by ${pct}%, by what percentage does its linear momentum increase?`,
        ...numOpts(pPct, [pct, pct / 2, (factor * factor - 1) * 100, pPct + 8], '%', 2, seed),
        solution: `p = √(2mK) ⇒ p₂/p₁ = √(${fmtNum(factor, 2)}) = ${fmtNum(Math.sqrt(factor), 4)}. Thus % increase = ${fmtNum(pPct, 2)}%.`
      };
    }
  },

  // ===================== c11-06: Rotational Motion =====================
  {
    id: 'c11-06-e1',
    chapterId: 'c11-06',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const M = 2 + (v % 8);
      const R = 1 + (Math.floor(v / 8) % 5) * 0.5;
      const shapes: Array<[string, number, string]> = [
        ['solid cylinder', 0.5, '½MR²'],
        ['solid sphere', 0.4, '(2/5)MR²'],
        ['hollow thin ring', 1, 'MR²'],
        ['thin spherical shell', 2 / 3, '(2/3)MR²']
      ];
      const [name, k, form] = pick(shapes, Math.floor(v / 40));
      const I = k * M * R * R;
      return {
        question: `What is the moment of inertia of a uniform ${name} of mass ${M} kg and radius ${fmtNum(R, 1)} m about its symmetry axis?`,
        ...numOpts(I, [M * R * R * (k === 1 ? 0.5 : 1), I * 2, I * 0.5, k * M * R], 'kg·m²', 3, seed),
        solution: `For a ${name}, I = ${form} = ${fmtNum(k, 2)} × ${M} × (${fmtNum(R, 1)})² = ${fmtNum(I, 3)} kg·m².`
      };
    }
  },
  {
    id: 'c11-06-e2',
    chapterId: 'c11-06',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const F = 10 + (v % 8) * 5;
      const r = 0.2 + (Math.floor(v / 8) % 6) * 0.1;
      const tau = F * r;
      return {
        question: `A perpendicular force of ${F} N is applied to a spanner at a distance of ${fmtNum(r * 100, 0)} cm from the pivot nut. What torque is produced about the nut?`,
        ...numOpts(tau, [F * r * 100, F / r, tau * 0.5, tau * 2], 'N·m', 2, seed),
        solution: `τ = rF sin 90° = ${fmtNum(r, 2)} × ${F} = ${fmtNum(tau, 2)} N·m.`
      };
    }
  },
  {
    id: 'c11-06-m1',
    chapterId: 'c11-06',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const w1 = 2 + v * 0.5;
      const rRatio = pick([1.5, 2, 2.5, 3, 4], v); // I reduces by rRatio^2
      const w2 = w1 * rRatio * rRatio;
      return {
        question: `A spinning skater with angular speed ${fmtNum(w1, 1)} rad/s pulls her arms in, reducing her radius of gyration by a factor of ${fmtNum(rRatio, 1)}. Assuming no external torque, what is her new angular speed?`,
        ...numOpts(w2, [w1 * rRatio, w1 / rRatio, w1 / (rRatio * rRatio), w2 + 2], 'rad/s', 2, seed),
        solution: `Iω = constant and I ∝ k². Reducing k by ${fmtNum(rRatio, 1)} divides I by ${fmtNum(rRatio * rRatio, 2)}, so ω₂ = ${fmtNum(w1, 1)} × ${fmtNum(rRatio * rRatio, 2)} = ${fmtNum(w2, 2)} rad/s.`
      };
    }
  },
  {
    id: 'c11-06-m2',
    chapterId: 'c11-06',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const M = 1 + (v % 10);
      const L = 1 + Math.floor(v / 10) * 0.5 + (v % 3) * 0.5;
      const Iend = (M * L * L) / 3;
      return {
        question: `A uniform thin rod of mass ${M} kg and length ${fmtNum(L, 1)} m is rotated about an axis passing through one end perpendicular to its length. What is its moment of inertia?`,
        ...numOpts(Iend, [(M * L * L) / 12, M * L * L, (M * L * L) / 6, Iend * 2], 'kg·m²', 2, seed),
        solution: `By parallel axis theorem, I = ML²/12 + M(L/2)² = ML²/3 = (${M} × ${fmtNum(L, 1)}²)/3 = ${fmtNum(Iend, 2)} kg·m².`
      };
    }
  },
  {
    id: 'c11-06-h1',
    chapterId: 'c11-06',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const shapes: Array<[string, number]> = [
        ['solid sphere', 2 / 5],
        ['solid cylinder', 1 / 2],
        ['hollow thin cylinder', 1],
        ['spherical shell', 2 / 3]
      ];
      const [name, c] = pick(shapes, v);
      const angle = 20 + (v % 45);
      const sinVal = Math.sin((angle * Math.PI) / 180);
      const acc = (G * sinVal) / (1 + c);
      return {
        question: `A uniform ${name} rolls down a rough inclined plane of angle ${angle}° without slipping (g = 10 m/s²). What is its linear acceleration down the incline?`,
        ...numOpts(acc, [G * sinVal, acc * 1.5, acc * 0.7, (G * sinVal) / c], 'm/s²', 2, seed),
        solution: `For pure rolling, a = g sin θ / (1 + I/MR²) = (10 × ${fmtNum(sinVal, 3)}) / (1 + ${fmtNum(c, 2)}) = ${fmtNum(acc, 2)} m/s².`
      };
    }
  },
  {
    id: 'c11-06-h2',
    chapterId: 'c11-06',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const tau = 10 + (v % 8) * 5;
      const I = 2 + (Math.floor(v / 8) % 5);
      const t = 2 + (Math.floor(v / 40) % 4);
      const alpha = tau / I;
      const w = alpha * t;
      const theta = 0.5 * alpha * t * t;
      return {
        question: `A wheel of moment of inertia ${I} kg·m² starts from rest under a constant torque of ${tau} N·m. What is its rotational kinetic energy at t = ${t} s?`,
        ...numOpts(0.5 * I * w * w, [I * w * w, tau * w, 0.5 * tau * theta, tau * t], 'J', 1, seed),
        solution: `α = τ/I = ${tau}/${I} = ${fmtNum(alpha, 2)} rad/s². ω = αt = ${fmtNum(w, 2)} rad/s. K_rot = ½Iω² = ½(${I})(${fmtNum(w, 2)})² = ${fmtNum(0.5 * I * w * w, 1)} J.`
      };
    }
  },

  // ===================== c11-07: Gravitation =====================
  {
    id: 'c11-07-e1',
    chapterId: 'c11-07',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const massRatio = 2 + (v % 5);
      const rRatio = 1 + (Math.floor(v / 5) % 3);
      const gp = (massRatio / (rRatio * rRatio)) * G;
      return {
        question: `A planet has ${massRatio} times the mass of Earth and ${rRatio} times the radius of Earth. Taking Earth’s surface gravity g = 10 m/s², what is the gravity on the planet’s surface?`,
        ...numOpts(gp, [(massRatio / rRatio) * G, massRatio * rRatio * G, gp / 2, gp * 2], 'm/s²', 2, seed),
        solution: `g_p = g(M_p/M_E)(R_E/R_p)² = 10 × ${massRatio} / ${rRatio}² = ${fmtNum(gp, 2)} m/s².`
      };
    }
  },
  {
    id: 'c11-07-e2',
    chapterId: 'c11-07',
    difficulty: 'Easy',
    format: 'Assertion-Reason',
    make: (v, seed) => {
      const depth = 100 + v * 25;
      void seed;
      return makeAR(
        `Moving ${depth} km below Earth’s surface decreases the acceleration due to gravity g linearly with depth.`,
        `Inside a uniform spherical Earth of radius R, g(d) = g(1 − d/R) because only the inner sphere of radius (R − d) pulls the mass net inward.`,
        0,
        `By Newton’s shell theorem, outer shells exert zero net force inside, giving g(d) = g(1 − d/R). Both A and R are true, and R explains A.`
      );
    }
  },
  {
    id: 'c11-07-m1',
    chapterId: 'c11-07',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const T1 = 1 + (v % 4);
      const ratio = 2 + (Math.floor(v / 4) % 4);
      const T2 = T1 * Math.pow(ratio, 1.5);
      return {
        question: `A satellite orbiting at radius R has a time period of ${T1} hour(s). What will be its time period if its circular orbital radius is increased to ${ratio}R?`,
        ...numOpts(T2, [T1 * ratio, T1 * ratio * ratio, T1 * Math.sqrt(ratio), T2 * 0.5], 'hours', 2, seed),
        solution: `By Kepler’s third law, T² ∝ R³ ⇒ T₂ = T₁(${ratio})^(3/2) = ${T1} × ${fmtNum(Math.pow(ratio, 1.5), 2)} = ${fmtNum(T2, 2)} hours.`
      };
    }
  },
  {
    id: 'c11-07-m2',
    chapterId: 'c11-07',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const n = 1.5 + v * 0.25;
      const gH = G / (n * n);
      return {
        question: `At what value does Earth’s acceleration due to gravity (surface g = 10 m/s²) stand at a height h = ${fmtNum(n - 1, 2)}R above the surface?`,
        ...numOpts(gH, [G / n, G / Math.max(0.25, n - 1), G / (2 * n), gH * 2], 'm/s²', 3, seed),
        solution: `At height h = ${fmtNum(n - 1, 2)}R, distance from centre r = R + h = ${fmtNum(n, 2)}R. Thus g_h = 10 / (${fmtNum(n, 2)})² = ${fmtNum(gH, 3)} m/s².`
      };
    }
  },
  {
    id: 'c11-07-h1',
    chapterId: 'c11-07',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const ve = 11.2;
      const mult = 2 + (v % 5);
      const mFactor = 1 + (Math.floor(v / 5) % 4);
      const rFactor = 1 + (Math.floor(v / 20) % 3);
      const vEsc = ve * Math.sqrt(mFactor / rFactor);
      if (v % 2 === 0) {
        const launch = ve * mult * 0.5;
        const vInf = launch > ve ? Math.sqrt(launch * launch - ve * ve) : 0;
        const safeLaunch = 12 + (v % 8) * 2;
        const safeInf = Math.sqrt(safeLaunch * safeLaunch - 11.2 * 11.2);
        void vInf;
        return {
          question: `A body is projected away from Earth (escape speed 11.2 km/s) at an initial speed of ${safeLaunch} km/s. Neglecting air resistance, what is its speed at infinity?`,
          ...numOpts(safeInf, [safeLaunch - 11.2, Math.sqrt(safeLaunch * safeLaunch + 11.2 * 11.2), safeLaunch, safeInf * 0.5], 'km/s', 2, seed),
          solution: `By energy conservation, v_∞² = v² − v_e² = ${safeLaunch}² − 11.2² = ${fmtNum(safeLaunch * safeLaunch - 11.2 * 11.2, 2)} ⇒ v_∞ = ${fmtNum(safeInf, 2)} km/s.`
        };
      }
      return {
        question: `A planet has mass ${mFactor}M_E and radius ${rFactor}R_E. Taking Earth’s escape speed as 11.2 km/s, what is the escape speed from this planet?`,
        ...numOpts(vEsc, [ve * (mFactor / rFactor), ve * Math.sqrt(rFactor / mFactor), vEsc * 2, vEsc * 0.5], 'km/s', 2, seed),
        solution: `v_e = √(2GM/R) ⇒ v_p = 11.2√(${mFactor}/${rFactor}) = ${fmtNum(vEsc, 2)} km/s.`
      };
    }
  },
  {
    id: 'c11-07-h2',
    chapterId: 'c11-07',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const m = 2 + (v % 8);
      const E = 20 + v * 5; // binding energy / total E = -E
      if (v % 2 === 0) {
        return {
          question: `A satellite orbiting Earth has a total mechanical energy of −${E} MJ. What is its kinetic energy in this circular orbit?`,
          ...numOpts(E, [2 * E, E / 2, -E, E * 1.5], 'MJ', 0, seed),
          solution: `For a circular gravitational orbit, K = −E_total = +${E} MJ (and U = −${2 * E} MJ).`
        };
      }
      return {
        question: `A satellite of mass ${m}00 kg revolves in a circular orbit where its kinetic energy is ${E} MJ. What is its gravitational potential energy?`,
        ...numOpts(-2 * E, [-E, 2 * E, -E / 2, E], 'MJ', 0, seed),
        solution: `In a circular orbit around Earth, U = −2K = −2 × ${E} = −${2 * E} MJ.`
      };
    }
  }
];
