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

export const CLASS11_TEMPLATES_B: QuestionTemplate[] = [
  // ===================== c11-08: Mechanical Properties of Solids =====================
  {
    id: 'c11-08-e1',
    chapterId: 'c11-08',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const F = 200 + (v % 10) * 100;
      const A = 1 + (Math.floor(v / 10) % 5); // mm^2 => x10^-6 m^2
      const stressMPa = F / A; // N / mm^2 = MPa
      return {
        question: `A tensile force of ${F} N stretches a uniform steel wire of cross-sectional area ${A} mm². What is the longitudinal stress developed in the wire?`,
        ...numOpts(stressMPa, [stressMPa / 10, stressMPa * 10, F * A, stressMPa * 0.5], 'MPa', 1, seed),
        solution: `Stress σ = F / A = ${F} N / (${A} × 10⁻⁶ m²) = ${fmtNum(stressMPa, 1)} × 10⁶ Pa = ${fmtNum(stressMPa, 1)} MPa.`
      };
    }
  },
  {
    id: 'c11-08-e2',
    chapterId: 'c11-08',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const L = 1 + (v % 5) * 0.5; // m
      const dL = 0.5 + (Math.floor(v / 5) % 6) * 0.5; // mm
      const strain = (dL * 1e-3) / L; // in units of 10^-3
      return {
        question: `A metal wire of natural length ${fmtNum(L, 1)} m extends by ${fmtNum(dL, 1)} mm when loaded. What is its longitudinal strain?`,
        ...numOpts(strain * 1000, [dL / L * 10, strain * 100, dL * L, strain * 500], '× 10⁻³', 2, seed),
        solution: `Strain ε = ΔL / L = (${fmtNum(dL, 1)} × 10⁻³ m) / ${fmtNum(L, 1)} m = ${fmtNum(strain * 1000, 2)} × 10⁻³.`
      };
    }
  },
  {
    id: 'c11-08-m1',
    chapterId: 'c11-08',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const stress = 20 + v * 4; // MPa
      const strain = 1 + (v % 6); // x 10^-4
      const uExact = 0.5 * stress * 1e6 * strain * 1e-4;
      return {
        question: `A wire is subjected to a tensile stress of ${stress} MPa producing a longitudinal strain of ${strain} × 10⁻⁴ within the elastic limit. What is the elastic energy density stored per unit volume?`,
        ...numOpts(uExact, [uExact * 2, uExact * 0.5, uExact / 10, uExact * 10], 'J/m³', 0, seed),
        solution: `Energy density u = ½ × stress × strain = ½ × (${stress} × 10⁶) × (${strain} × 10⁻⁴) = ${fmtNum(uExact, 0)} J/m³.`
      };
    }
  },
  {
    id: 'c11-08-m2',
    chapterId: 'c11-08',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const L = 1 + (v % 4); // m
      const A = 1 + (Math.floor(v / 4) % 4); // mm^2
      const Y = 2; // x10^11 Pa
      const m = 2 + (Math.floor(v / 16) % 6) * 2; // kg
      // dL = (mg L) / (A Y) in mm = (m*10*L) / (A*1e-6 * 2e11) * 1000 = (10 m L) / (2 A * 1e2) = 0.05 * m * L / A mm
      const dLmm = (m * G * L) / (A * 1e-6 * Y * 1e11) * 1000;
      void uFix;
      return {
        question: `A steel wire (Y = 2 × 10¹¹ N/m²) of length ${L} m and cross-section ${A} mm² supports a hanging mass of ${m} kg (g = 10 m/s²). What is its elongation?`,
        ...numOpts(dLmm, [dLmm * 2, dLmm * 0.5, dLmm * 10, dLmm / 10], 'mm', 3, seed),
        solution: `ΔL = FL/(AY) = (${m}×10×${L}) / (${A}×10⁻⁶ × 2×10¹¹) = ${fmtNum(dLmm / 1000, 6)} m = ${fmtNum(dLmm, 3)} mm.`
      };
    }
  },
  {
    id: 'c11-08-h1',
    chapterId: 'c11-08',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const p = 1.5 + v * 0.25; // MPa => 10^6 Pa
      const B = 1 + (v % 6); // GPa => 10^9 Pa
      const pct = (p / B) * 0.1;
      return {
        question: `A metal sphere of bulk modulus ${B} GPa is submerged in a deep fluid exerting a uniform excess pressure of ${fmtNum(p, 2)} MPa. What is the percentage decrease in its volume?`,
        ...numOpts(pct, [pct * 10, pct / 10, pct * 2, pct * 3], '%', 3, seed),
        solution: `|ΔV/V| = P / B = (${fmtNum(p, 2)}×10⁶) / (${B}×10⁹) = ${fmtNum(p / B, 3)} × 10⁻³ = ${fmtNum(pct, 3)}%.`
      };
    }
  },
  {
    id: 'c11-08-h2',
    chapterId: 'c11-08',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const rRatio = 2 + (v % 4);
      const lRatio = 2 + (Math.floor(v / 4) % 4);
      // dL = FL / (π r^2 Y) => ratio dL2/dL1 = lRatio / rRatio^2
      const ratio = lRatio / (rRatio * rRatio);
      return {
        question: `Two wires A and B of the same material are stretched by equal forces. Wire B has ${lRatio} times the length and ${rRatio} times the radius of wire A. What is the ratio of elongation ΔL_B / ΔL_A?`,
        ...numOpts(ratio, [lRatio / rRatio, rRatio * rRatio / lRatio, lRatio * rRatio, ratio * 2], '', 3, seed),
        solution: `ΔL = FL/(πr²Y) ∝ L/r². Thus ΔL_B / ΔL_A = ${lRatio} / ${rRatio}² = ${fmtNum(ratio, 3)}.`
      };
    }
  },

  // ===================== c11-09: Mechanical Properties of Fluids =====================
  {
    id: 'c11-09-e1',
    chapterId: 'c11-09',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const h = 5 + (v % 12) * 5;
      const rho = 1000;
      const gauge = (rho * G * h) / 1000; // kPa
      return {
        question: `What is the gauge pressure at a depth of ${h} m below the surface of a calm freshwater lake (ρ = 1000 kg/m³, g = 10 m/s²)?`,
        ...numOpts(gauge, [gauge + 101, gauge * 2, gauge * 0.5, gauge / 10], 'kPa', 1, seed),
        solution: `Gauge pressure P_g = ρgh = 1000 × 10 × ${h} = ${gauge * 1000} Pa = ${fmtNum(gauge, 1)} kPa.`
      };
    }
  },
  {
    id: 'c11-09-e2',
    chapterId: 'c11-09',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const r1 = 2 + (v % 5);
      const r2 = 1 + (Math.floor(v / 5) % 4);
      const v1 = 2 + (Math.floor(v / 20) % 5);
      const v2 = v1 * (r1 * r1) / (r2 * r2);
      return {
        question: `Water flows steadily through a horizontal pipe whose radius narrows from ${r1} cm to ${r2} cm. If the speed in the wider section is ${v1} m/s, what is its speed in the narrower section?`,
        ...numOpts(v2, [v1 * (r1 / r2), v1 * (r2 / r1), v2 * 0.5, v2 * 2], 'm/s', 2, seed),
        solution: `By continuity, A₁v₁ = A₂v₂ ⇒ r₁²v₁ = r₂²v₂ ⇒ v₂ = ${v1} × (${r1}/${r2})² = ${fmtNum(v2, 2)} m/s.`
      };
    }
  },
  {
    id: 'c11-09-m1',
    chapterId: 'c11-09',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const T = 0.07 + (v % 4) * 0.01; // N/m
      const r = 1 + (Math.floor(v / 4) % 8); // mm => 10^-3 m
      const excessBubble = (4 * T) / (r * 1e-3);
      return {
        question: `What is the excess pressure inside a spherical soap bubble of radius ${r} mm if the surface tension of the soap solution is ${fmtNum(T, 2)} N/m?`,
        ...numOpts(excessBubble, [excessBubble / 2, excessBubble * 2, excessBubble / 4, excessBubble + 40], 'Pa', 1, seed),
        solution: `A soap bubble has two free surfaces, so ΔP = 4T/r = 4(${fmtNum(T, 2)})/(${r}×10⁻³) = ${fmtNum(excessBubble, 1)} Pa.`
      };
    }
  },
  {
    id: 'c11-09-m2',
    chapterId: 'c11-09',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const h = 2 + v * 1.2;
      const vEff = Math.sqrt(2 * G * h);
      return {
        question: `A large open water tank has a small hole located ${fmtNum(h, 1)} m below the free water surface (g = 10 m/s²). What is the speed of efflux of water from the hole (Torricelli’s theorem)?`,
        ...numOpts(vEff, [Math.sqrt(G * h), 2 * G * h, vEff * 2, vEff * 0.5], 'm/s', 2, seed),
        solution: `By Torricelli’s theorem, v = √(2gh) = √(2 × 10 × ${fmtNum(h, 1)}) = ${fmtNum(vEff, 2)} m/s.`
      };
    }
  },
  {
    id: 'c11-09-h1',
    chapterId: 'c11-09',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const vt = 2 + (v % 8); // cm/s
      const n = 2 + (Math.floor(v / 8) % 3); // radius multiplied by n
      const vtNew = vt * n * n;
      return {
        question: `A small spherical droplet falls through air with terminal velocity ${vt} cm/s. What is the terminal velocity of a droplet of the same liquid whose radius is ${n} times larger?`,
        ...numOpts(vtNew, [vt * n, vt * n * n * n, vt / n, vtNew * 0.5], 'cm/s', 1, seed),
        solution: `By Stokes’ law, terminal velocity v_t ∝ r². Multiplying r by ${n} multiplies v_t by ${n}² = ${n * n} ⇒ v_t′ = ${vt} × ${n * n} = ${vtNew} cm/s.`
      };
    }
  },
  {
    id: 'c11-09-h2',
    chapterId: 'c11-09',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const T = 0.07 + (v % 4) * 0.005;
      const r = 1 + (Math.floor(v / 4) % 5); // mm
      const nDrops = pick([8, 27, 64, 125], Math.floor(v / 20));
      // W = 4πR^2 T (n^(1/3) - 1) in microjoules
      const factor = Math.cbrt(nDrops) - 1;
      const R = r * 1e-3;
      const W_uJ = 4 * Math.PI * R * R * T * factor * 1e6;
      return {
        question: `A spherical liquid drop of radius ${r} mm and surface tension ${fmtNum(T, 3)} N/m is atomised isothermally into ${nDrops} identical small droplets. What is the work done against surface tension? (π = 3.14)`,
        ...numOpts(W_uJ, [W_uJ * 2, W_uJ / factor, W_uJ * 0.5, W_uJ + 1], 'μJ', 2, seed),
        solution: `W = 4πR²T(n^(1/3) − 1) = 4π(${r}×10⁻³)²(${fmtNum(T, 3)})(${Math.cbrt(nDrops)} − 1) = ${fmtNum(W_uJ, 2)} μJ.`
      };
    }
  },

  // ===================== c11-10: Thermal Properties of Matter =====================
  {
    id: 'c11-10-e1',
    chapterId: 'c11-10',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const c = 10 + (v % 25) * 5;
      const f = (9 / 5) * c + 32;
      return {
        question: `A laboratory thermometer reads ${c}°C. What is this exact temperature on the Fahrenheit scale?`,
        ...numOpts(f, [c + 32, (5 / 9) * c + 32, f + 10, f - 18], '°F', 1, seed),
        solution: `F = (9/5)C + 32 = (9/5)(${c}) + 32 = ${fmtNum(f, 1)}°F.`
      };
    }
  },
  {
    id: 'c11-10-e2',
    chapterId: 'c11-10',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const L1 = 2 + (v % 8); // m
      const alpha = [1.2, 1.7, 2.0, 2.4][Math.floor(v / 8) % 4]; // x10^-5 /C
      const dT = 50 + (Math.floor(v / 32) % 6) * 20;
      const dLmm = L1 * alpha * 1e-5 * dT * 1000;
      return {
        question: `A metal rod of length ${L1} m (linear expansion coefficient α = ${fmtNum(alpha, 1)} × 10⁻⁵ K⁻¹) is heated through ${dT}°C. By how much does its length increase?`,
        ...numOpts(dLmm, [dLmm * 2, dLmm * 3, dLmm * 0.5, dLmm * 10], 'mm', 2, seed),
        solution: `ΔL = LαΔT = ${L1} × ${fmtNum(alpha, 1)}×10⁻⁵ × ${dT} = ${fmtNum(dLmm / 1000, 5)} m = ${fmtNum(dLmm, 2)} mm.`
      };
    }
  },
  {
    id: 'c11-10-m1',
    chapterId: 'c11-10',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const t1 = 800 + v * 30; // K
      const mult = pick([2, 3, 4], v); // T doubled, tripled, or quadrupled
      const lambda1 = Math.round(2898000 / t1); // nm
      const lambda2 = lambda1 / mult;
      return {
        question: `A blackbody at temperature ${t1} K emits peak radiation at wavelength λ_m = ${lambda1} nm. At what wavelength does its peak emission occur if its temperature is increased to ${t1 * mult} K?`,
        ...numOpts(lambda2, [lambda1 * mult, lambda1 / (mult * mult), Math.max(10, lambda1 - mult * 100), lambda2 * 1.5], 'nm', 1, seed),
        solution: `By Wien’s displacement law, λ_m T = constant ⇒ λ₂ = λ₁ / ${mult} = ${lambda1} / ${mult} = ${fmtNum(lambda2, 1)} nm.`
      };
    }
  },
  {
    id: 'c11-10-m2',
    chapterId: 'c11-10',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const m = 100 + (v % 8) * 50; // g
      const dT = 20 + (Math.floor(v / 8) % 6) * 10; // C
      const c = 1; // cal/g C for water
      const Q = m * c * dT; // cal
      return {
        question: `How much heat energy (in calories) is needed to warm ${m} g of pure water (c = 1 cal/g·°C) by ${dT}°C without phase change?`,
        ...numOpts(Q, [Q * 0.5, Q * 2, m * dT * 4.2, Q + 1000], 'cal', 0, seed),
        solution: `Q = mcΔT = ${m} × 1 × ${dT} = ${Q} cal.`
      };
    }
  },
  {
    id: 'c11-10-h1',
    chapterId: 'c11-10',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const T1 = 250 + v * 12; // K
      const n = pick([2, 3, 4], v); // T2 = n * T1
      const ratio = Math.pow(n, 4);
      return {
        question: `A hot blackbody sphere radiates energy at power P when its absolute temperature is ${T1} K. If its temperature is raised to ${T1 * n} K, by what factor does its total radiated power increase?`,
        ...numOpts(ratio, [n, n * n, n * n * n, ratio * 2], 'times', 0, seed),
        solution: `By Stefan–Boltzmann law, P ∝ T⁴. Thus P₂/P₁ = (${T1 * n}/${T1})⁴ = ${n}⁴ = ${ratio} times.`
      };
    }
  },
  {
    id: 'c11-10-h2',
    chapterId: 'c11-10',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const T1 = 100 + (v % 5) * 20; // hot end C
      const T2 = 0 + (Math.floor(v / 5) % 3) * 10; // cold end C
      const k1 = 2 + (Math.floor(v / 15) % 4);
      const k2 = k1 + 1 + (v % 3);
      // Equal lengths & areas in series: junction T = (k1 T1 + k2 T2)/(k1 + k2)
      const Tj = (k1 * T1 + k2 * T2) / (k1 + k2);
      return {
        question: `Two rods of equal length and cross-sectional area but thermal conductivities k₁ = ${k1}k and k₂ = ${k2}k are joined end-to-end in series. If their outer ends are kept at ${T1}°C and ${T2}°C respectively, what is the steady-state junction temperature?`,
        ...numOpts(Tj, [(T1 + T2) / 2, (k2 * T1 + k1 * T2) / (k1 + k2), Tj + 10, Tj - 10], '°C', 2, seed),
        solution: `At steady state, k₁(T₁ − T) = k₂(T − T₂) ⇒ T = (${k1}×${T1} + ${k2}×${T2}) / (${k1} + ${k2}) = ${fmtNum(Tj, 2)}°C.`
      };
    }
  },

  // ===================== c11-11: Thermodynamics =====================
  {
    id: 'c11-11-e1',
    chapterId: 'c11-11',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const Q = 200 + (v % 10) * 100;
      const W = 50 + (Math.floor(v / 10) % 6) * 50;
      const dU = Q - W;
      return {
        question: `A thermodynamic system absorbs ${Q} J of heat and performs ${W} J of work on its surroundings. What is the change in its internal energy ΔU?`,
        ...numOpts(dU, [Q + W, W - Q, Q * 0.5, dU + 100], 'J', 0, seed),
        solution: `By the first law of thermodynamics, ΔU = Q − W = ${Q} − ${W} = ${dU} J.`
      };
    }
  },
  {
    id: 'c11-11-e2',
    chapterId: 'c11-11',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const Tc = 200 + (v % 6) * 25;
      const Th = Tc + 100 + (Math.floor(v / 6) % 6) * 50;
      const eff = (1 - Tc / Th) * 100;
      return {
        question: `An ideal Carnot engine operates between a hot reservoir at ${Th} K and a cold sink at ${Tc} K. What is its theoretical maximum efficiency?`,
        ...numOpts(eff, [(Tc / Th) * 100, eff + 10, eff - 10, (1 - (Th - Tc) / (Th + Tc)) * 100], '%', 1, seed),
        solution: `η = (1 − T_C/T_H) × 100% = (1 − ${Tc}/${Th}) × 100% = ${fmtNum(eff, 1)}%.`
      };
    }
  },
  {
    id: 'c11-11-m1',
    chapterId: 'c11-11',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const P = 1 + (v % 5); // x10^5 Pa
      const V1 = 1 + (Math.floor(v / 5) % 4); // L => 10^-3 m^3
      const dV = 2 + (Math.floor(v / 20) % 5); // L
      const W = P * 100 * dV; // J (1e5 * 1e-3 = 100)
      return {
        question: `An ideal gas expands isobarically at constant pressure ${P} × 10⁵ Pa from ${V1} L to ${V1 + dV} L. How much work is done by the gas?`,
        ...numOpts(W, [W * 0.5, W * 2, P * dV * 10, P * (V1 + dV) * 100], 'J', 0, seed),
        solution: `W = PΔV = (${P} × 10⁵ Pa) × (${dV} × 10⁻³ m³) = ${W} J.`
      };
    }
  },
  {
    id: 'c11-11-m2',
    chapterId: 'c11-11',
    difficulty: 'Medium',
    format: 'Graph',
    make: (v, seed) => {
      const P1 = 1 + (v % 5); // x10^5 Pa
      const P2 = P1 + 2 + (Math.floor(v / 5) % 4);
      const V1 = 1 + (Math.floor(v / 20) % 5); // L
      const V2 = V1 + 2 + (v % 4);
      const W = (P2 - P1) * (V2 - V1) * 100; // rectangular cycle area in J
      return {
        question: `On a P–V indicator diagram, an ideal gas undergoes a clockwise rectangular cycle between pressures ${P1}×10⁵ Pa and ${P2}×10⁵ Pa, and volumes ${V1} L and ${V2} L. What is the net work done by the gas per cycle?`,
        ...numOpts(W, [-W, W * 0.5, W * 2, P2 * V2 * 100], 'J', 0, seed),
        solution: `Net work equals the enclosed area: W = ΔP × ΔV = (${P2 - P1}×10⁵)(${V2 - V1}×10⁻³) = +${W} J (positive for clockwise cycle).`
      };
    }
  },
  {
    id: 'c11-11-h1',
    chapterId: 'c11-11',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const T1 = 300 + (v % 5) * 50;
      const ratio = pick([4, 9, 16, 25], Math.floor(v / 5)); // V2/V1 for gamma = 3/2 or gamma = 5/3 (use gamma=3/2 => T2 = T1/sqrt(ratio))
      const gamma = 1.5;
      const T2 = T1 / Math.sqrt(ratio);
      return {
        question: `An ideal gas with adiabatic index γ = 1.5 starts at ${T1} K and expands adiabatically to ${ratio} times its initial volume. What is its final temperature?`,
        ...numOpts(T2, [T1 / ratio, T1 * Math.sqrt(ratio), T2 * 2, T2 * 0.5], 'K', 1, seed),
        solution: `In an adiabatic process, TV^(γ−1) = constant ⇒ T₂ = T₁(${ratio})^(−0.5) = ${T1} / ${Math.sqrt(ratio)} = ${fmtNum(T2, 1)} K.`
      };
    }
  },
  {
    id: 'c11-11-h2',
    chapterId: 'c11-11',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const n = 1 + (v % 4);
      const T = 250 + (Math.floor(v / 4) % 8) * 50;
      const ratio = pick([2, 4, 8, 10], Math.floor(v / 32));
      const lnVal = ratio === 2 ? 0.693 : ratio === 4 ? 1.386 : ratio === 8 ? 2.079 : 2.303;
      const W = n * 8.314 * T * lnVal;
      return {
        question: `Calculate the work done by ${n} mole(s) of an ideal gas expanding isothermally at ${T} K from volume V to ${ratio}V. (Take R = 8.314 J/mol·K)`,
        ...numOpts(W, [W * 0.5, W * 2, n * 8.314 * T, W + 500], 'J', 0, seed),
        solution: `W = nRT ln(V₂/V₁) = ${n} × 8.314 × ${T} × ${lnVal} ≈ ${fmtNum(W, 0)} J.`
      };
    }
  },

  // ===================== c11-12: Kinetic Theory =====================
  {
    id: 'c11-12-e1',
    chapterId: 'c11-12',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const T1 = 300 + (v % 6) * 50;
      const mult = pick([4, 9, 16], Math.floor(v / 6));
      const T2 = T1 * mult;
      const root = Math.sqrt(mult);
      return {
        question: `If the absolute temperature of an ideal gas is raised from ${T1} K to ${T2} K, by what factor does the rms speed of its molecules increase?`,
        ...numOpts(root, [mult, mult * mult, 1 / root, root + 1], 'times', 1, seed),
        solution: `v_rms ∝ √T ⇒ v₂/v₁ = √(${T2}/${T1}) = √${mult} = ${fmtNum(root, 1)} times.`
      };
    }
  },
  {
    id: 'c11-12-e2',
    chapterId: 'c11-12',
    difficulty: 'Easy',
    format: 'Conceptual',
    make: (v, seed) => {
      const gases: Array<[string, number, string]> = [
        ['monatomic (e.g., He)', 5 / 3, '1.67'],
        ['diatomic rigid (e.g., O₂)', 7 / 5, '1.40'],
        ['non-linear triatomic (e.g., H₂O)', 4 / 3, '1.33']
      ];
      const [name, g, gStr] = pick(gases, v);
      const dof = g === 5 / 3 ? 3 : g === 7 / 5 ? 5 : 6;
      const tempK = 260 + Math.floor(v / 3) * 10;
      return {
        question: `For an ideal ${name} gas with ${dof} degrees of freedom at ${tempK} K, what is the adiabatic ratio γ = C_p / C_v?`,
        ...numOpts(g, [dof / 2, (dof + 1) / dof, 1 + 1 / dof, g + 0.2], '', 2, seed),
        solution: `γ = 1 + 2/f = 1 + 2/${dof} = ${gStr}.`
      };
    }
  },
  {
    id: 'c11-12-m1',
    chapterId: 'c11-12',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const n = 1 + (v % 5);
      const T = 300 + (Math.floor(v / 5) % 8) * 50;
      const isDiatomic = v % 2 === 1;
      const dof = isDiatomic ? 5 : 3;
      const U = (dof / 2) * n * 8.3 * T / 1000; // kJ
      return {
        question: `What is the total internal energy of ${n} mole(s) of an ideal ${isDiatomic ? 'diatomic (f = 5)' : 'monatomic (f = 3)'} gas at temperature ${T} K? (Take R = 8.3 J/mol·K)`,
        ...numOpts(U, [U * 2, U * 0.5, (n * 8.3 * T) / 1000, U + 2], 'kJ', 2, seed),
        solution: `U = (f/2)nRT = (${dof}/2) × ${n} × 8.3 × ${T} = ${fmtNum(U * 1000, 0)} J = ${fmtNum(U, 2)} kJ.`
      };
    }
  },
  {
    id: 'c11-12-m2',
    chapterId: 'c11-12',
    difficulty: 'Medium',
    format: 'Statement',
    make: (v, seed) => {
      const t = 200 + (v % 10) * 50;
      void seed;
      if (v % 2 === 0) {
        return makeStmt(
          `At ${t} K, the average translational kinetic energy per molecule depends only on absolute temperature T, not on the molecular mass.`,
          `At the same temperature ${t} K, lighter gas molecules have a higher rms speed than heavier gas molecules.`,
          0,
          `Average KE = (3/2)k_B T depends only on T, while v_rms = √(3k_B T/m) ∝ 1/√m. Both statements are correct.`
        );
      }
      return makeStmt(
        `At ${t} K, doubling the pressure of an ideal gas at constant temperature doubles the mean free path λ of its molecules.`,
        `Mean free path λ = 1 / (√2 π n d²) is inversely proportional to number density n.`,
        3,
        `At constant T, doubling P doubles n, which HALVES the mean free path λ. Thus Statement I is incorrect and Statement II is correct.`
      );
    }
  },
  {
    id: 'c11-12-h1',
    chapterId: 'c11-12',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const m1 = 2 + (v % 10) * 2;
      const m2Safe = m1 + 6 + Math.floor(v / 10) * 4;
      const ratio = Math.sqrt(m2Safe / m1);
      return {
        question: `Two ideal gases of molar masses ${m1} g/mol and ${m2Safe} g/mol are kept at the same temperature. What is the ratio of their rms speeds v_rms(1) / v_rms(2)?`,
        ...numOpts(ratio, [m2Safe / m1, Math.sqrt(m1 / m2Safe), m1 / m2Safe, ratio * 2], '', 2, seed),
        solution: `At equal T, v_rms ∝ 1/√M ⇒ v₁/v₂ = √(M₂/M₁) = √(${m2Safe}/${m1}) = ${fmtNum(ratio, 2)}.`
      };
    }
  },
  {
    id: 'c11-12-h2',
    chapterId: 'c11-12',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      // Mix of n1 monatomic + n2 diatomic => Cv_mix = (n1*1.5R + n2*2.5R)/(n1+n2), gamma = 1 + R/Cv
      const n1 = 1 + (v % 4);
      const n2 = 1 + (Math.floor(v / 4) % 4);
      const cvFactor = (n1 * 1.5 + n2 * 2.5) / (n1 + n2);
      const gammaMix = 1 + 1 / cvFactor;
      return {
        question: `${n1} mole(s) of a monatomic ideal gas (γ = 5/3) are mixed with ${n2} mole(s) of a rigid diatomic ideal gas (γ = 7/5). What is the adiabatic ratio γ_mix of the mixture?`,
        ...numOpts(gammaMix, [1.5, cvFactor, gammaMix + 0.12, gammaMix - 0.1], '', 3, seed),
        solution: `C_v,mix = (${n1}×1.5R + ${n2}×2.5R)/(${n1 + n2}) = ${fmtNum(cvFactor, 3)}R. Therefore γ_mix = 1 + R/C_v,mix = ${fmtNum(gammaMix, 3)}.`
      };
    }
  },

  // ===================== c11-13: Oscillations =====================
  {
    id: 'c11-13-e1',
    chapterId: 'c11-13',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const A = 0.05 + (v % 6) * 0.02; // m
      const w = 2 + (Math.floor(v / 6) % 7); // rad/s
      const vmax = A * w;
      return {
        question: `A particle performs SHM with amplitude ${fmtNum(A * 100, 0)} cm and angular frequency ${w} rad/s. What is its maximum speed?`,
        ...numOpts(vmax, [A * w * w, vmax * 2, vmax * 0.5, A / w], 'm/s', 2, seed),
        solution: `v_max = Aω = ${fmtNum(A, 2)} × ${w} = ${fmtNum(vmax, 2)} m/s.`
      };
    }
  },
  {
    id: 'c11-13-e2',
    chapterId: 'c11-13',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const T = 0.8 + v * 0.1;
      const mult = pick([4, 9, 16, 25], v);
      const Tnew = T * Math.sqrt(mult);
      return {
        question: `A simple pendulum has a time period of ${fmtNum(T, 1)} s. What will be its new time period if its length is made ${mult} times longer?`,
        ...numOpts(Tnew, [T * mult, T / Math.sqrt(mult), Tnew * 2, Tnew * 0.5], 's', 2, seed),
        solution: `T = 2π√(L/g) ∝ √L ⇒ T′ = ${fmtNum(T, 1)} × √${mult} = ${fmtNum(Tnew, 2)} s.`
      };
    }
  },
  {
    id: 'c11-13-m1',
    chapterId: 'c11-13',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const k = 100 + (v % 8) * 50;
      const A = 0.04 + (Math.floor(v / 8) % 5) * 0.02; // m
      const E = 0.5 * k * A * A;
      return {
        question: `A spring-mass oscillator with spring constant k = ${k} N/m oscillates in SHM with amplitude ${fmtNum(A * 100, 0)} cm. What is its total mechanical energy?`,
        ...numOpts(E, [k * A * A, k * A, E * 0.5, E * 2], 'J', 3, seed),
        solution: `Total energy E = ½kA² = ½ × ${k} × (${fmtNum(A, 2)})² = ${fmtNum(E, 3)} J.`
      };
    }
  },
  {
    id: 'c11-13-m2',
    chapterId: 'c11-13',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const k = 40 + v * 15;
      const m = 1 + (v % 5);
      const omega = Math.sqrt(k / m);
      return {
        question: `A block of mass ${m} kg attached to an ideal spring of constant ${k} N/m oscillates smoothly on a frictionless surface. What is its angular frequency ω?`,
        ...numOpts(omega, [k / m, Math.sqrt(m / k), omega * 2, omega * 0.5], 'rad/s', 2, seed),
        solution: `ω = √(k/m) = √(${k}/${m}) = ${fmtNum(omega, 2)} rad/s.`
      };
    }
  },
  {
    id: 'c11-13-h1',
    chapterId: 'c11-13',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const A = 4 + (v % 8) * 2; // cm
      const fracNum = pick([0.5, 0.6, 0.707, 0.8], Math.floor(v / 8));
      const x = A * fracNum;
      const keFrac = (1 - fracNum * fracNum) * 100;
      return {
        question: `A particle performs SHM of amplitude ${A} cm. At displacement x = ${fmtNum(x, 2)} cm from the mean position, what percentage of its total energy is kinetic energy?`,
        ...numOpts(keFrac, [fracNum * fracNum * 100, fracNum * 100, 100 - fracNum * 100, keFrac * 0.5], '%', 1, seed),
        solution: `K / E = 1 − (x/A)² = 1 − (${fmtNum(fracNum, 3)})² = ${fmtNum(1 - fracNum * fracNum, 3)} = ${fmtNum(keFrac, 1)}%.`
      };
    }
  },
  {
    id: 'c11-13-h2',
    chapterId: 'c11-13',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const k1 = 60 + v * 10;
      const k2 = 120 + v * 15;
      const kSeries = (k1 * k2) / (k1 + k2);
      const kPar = k1 + k2;
      const ratio = Math.sqrt(kPar / kSeries); // T_series / T_parallel
      return {
        question: `Two springs of constants k₁ = ${k1} N/m and k₂ = ${k2} N/m support the same mass m, first connected in series (period T_s) and then in parallel (period T_p). What is the ratio T_s / T_p?`,
        ...numOpts(ratio, [kPar / kSeries, 1 / ratio, Math.sqrt(kSeries / kPar), ratio * 1.5], '', 2, seed),
        solution: `k_p = ${kPar} N/m, k_s = (${k1}×${k2})/${k1 + k2} = ${fmtNum(kSeries, 2)} N/m. Thus T_s/T_p = √(k_p/k_s) = ${fmtNum(ratio, 2)}.`
      };
    }
  },

  // ===================== c11-14: Waves =====================
  {
    id: 'c11-14-e1',
    chapterId: 'c11-14',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const f = 100 + (v % 12) * 50; // Hz
      const vWave = 300 + (Math.floor(v / 12) % 3) * 20;
      const lam = vWave / f;
      return {
        question: `A sound wave of frequency ${f} Hz travels through air at ${vWave} m/s. What is its wavelength?`,
        ...numOpts(lam, [vWave * f, f / vWave, lam * 2, lam * 0.5], 'm', 3, seed),
        solution: `λ = v / f = ${vWave} / ${f} = ${fmtNum(lam, 3)} m.`
      };
    }
  },
  {
    id: 'c11-14-e2',
    chapterId: 'c11-14',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const f1 = 250 + (v % 20) * 10;
      const beats = 2 + (Math.floor(v / 20) % 7);
      const f2 = f1 + beats;
      return {
        question: `Two tuning forks of frequencies ${f1} Hz and ${f2} Hz are sounded together simultaneously. How many beats are heard per second?`,
        ...numOpts(beats, [beats * 2, f1 + f2, beats / 2, beats + 3], 'Hz', 0, seed),
        solution: `Beat frequency f_beat = |f₂ − f₁| = |${f2} − ${f1}| = ${beats} Hz (beats per second).`
      };
    }
  },
  {
    id: 'c11-14-m1',
    chapterId: 'c11-14',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const L = 0.25 + v * 0.04; // m
      const vSound = 330 + (v % 3) * 10;
      const isClosed = v % 2 === 0;
      const fFund = isClosed ? vSound / (4 * L) : vSound / (2 * L);
      return {
        question: `An organ pipe of length ${fmtNum(L, 2)} m is ${isClosed ? 'closed at one end' : 'open at both ends'}. Taking the speed of sound as ${vSound} m/s, what is its fundamental frequency?`,
        ...numOpts(fFund, [isClosed ? fFund * 2 : fFund * 0.5, fFund * 3, fFund + 50, vSound / L], 'Hz', 1, seed),
        solution: `For ${isClosed ? 'closed pipe, f₁ = v/(4L)' : 'open pipe, f₁ = v/(2L)'} = ${vSound} / (${isClosed ? 4 : 2}×${fmtNum(L, 2)}) = ${fmtNum(fFund, 1)} Hz.`
      };
    }
  },
  {
    id: 'c11-14-m2',
    chapterId: 'c11-14',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const T = 40 + (v % 9) * 20; // N
      const mu = 0.01 + (Math.floor(v / 9) % 4) * 0.01; // kg/m
      const spd = Math.sqrt(T / mu);
      return {
        question: `A stretched wire of linear mass density ${fmtNum(mu, 2)} kg/m is held under a tension of ${T} N. What is the speed of transverse waves along the wire?`,
        ...numOpts(spd, [T / mu, Math.sqrt(mu / T), spd * 2, spd * 0.5], 'm/s', 2, seed),
        solution: `v = √(T/μ) = √(${T}/${fmtNum(mu, 2)}) = √${fmtNum(T / mu, 0)} = ${fmtNum(spd, 2)} m/s.`
      };
    }
  },
  {
    id: 'c11-14-h1',
    chapterId: 'c11-14',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const w = 10 + (v % 8) * 5; // rad/s
      const k = 2 + (Math.floor(v / 8) % 6); // rad/m
      const A = 2 + (Math.floor(v / 48) % 5); // mm
      const spd = w / k;
      return {
        question: `A progressive wave is described by y(x, t) = ${A} sin(${w}t − ${k}x) where y is in mm, x in m, and t in s. What is the wave propagation speed?`,
        ...numOpts(spd, [w * k, k / w, spd * 2, A * w], 'm/s', 2, seed),
        solution: `Wave speed v = ω / k = ${w} / ${k} = ${fmtNum(spd, 2)} m/s.`
      };
    }
  },
  {
    id: 'c11-14-h2',
    chapterId: 'c11-14',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const f0 = 300 + (v % 8) * 50;
      const vs = 20 + (Math.floor(v / 8) % 5) * 10; // m/s
      const vSound = 340;
      const approaching = v % 2 === 0;
      const fObs = approaching ? f0 * (vSound / (vSound - vs)) : f0 * (vSound / (vSound + vs));
      return {
        question: `A train blowing its horn at ${f0} Hz moves ${approaching ? 'toward' : 'away from'} a stationary observer at ${vs} m/s. Taking speed of sound as 340 m/s, what frequency does the observer hear?`,
        ...numOpts(fObs, [approaching ? f0 * (vSound / (vSound + vs)) : f0 * (vSound / (vSound - vs)), f0, fObs + 25, fObs - 25], 'Hz', 1, seed),
        solution: `By Doppler’s effect, f′ = f₀[v/(v ${approaching ? '−' : '+'} v_s)] = ${f0}[340/(340 ${approaching ? '−' : '+'} ${vs})] = ${fmtNum(fObs, 1)} Hz.`
      };
    }
  }
];

const uFix = 0;
