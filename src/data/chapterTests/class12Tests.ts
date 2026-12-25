import { ChapterGeneratorFn, fmt, numericMcq, textMcq } from './types';

function pick<T>(arr: T[], idx: number): T {
  return arr[idx % arr.length];
}

export const CLASS12_GENERATORS: Record<string, ChapterGeneratorFn> = {
  // 1. Electric Charges and Fields
  'c12-01': (i, _src, _diff, rng) => {
    const type = i % 6;
    if (type === 0) {
      const q1 = 1 + (i % 4); // µC
      const q2 = 2 + (i % 3);
      const r = 1; // m
      const f = 9e9 * q1 * 1e-6 * q2 * 1e-6 / (r * r);
      const mcq = numericMcq(rng, f * 1000, 'mN', [0.5, 2, 1.5, 0.25], 1);
      return {
        concept: 'Coulomb Law',
        question: `Two point charges of ${q1} µC and ${q2} µC are separated by ${r} m in vacuum. Magnitude of electrostatic force between them is:`,
        ...mcq,
        explanation: `F = kq₁q₂/r² = 9×10⁹ × ${q1 * q2}×10⁻¹² / 1 = ${fmt(f * 1000, 1)} mN.`
      };
    }
    if (type === 1) {
      const q = 2 + (i % 5); // ×10^-9 C -> 2 nC etc.
      const flux = (q * 1e-9) / 8.85e-12;
      const mcq = numericMcq(rng, flux, 'N·m²/C', [0.5, 2, 1.25, 0.8], 0);
      return {
        concept: 'Gauss Law Electric Flux',
        question: `A closed spherical shell encloses a net charge of ${q} nC. Total outward electric flux through the shell is (ε₀ = 8.85 × 10⁻¹² C²/N·m²):`,
        ...mcq,
        explanation: `Φ = q_in / ε₀ = ${q}×10⁻⁹ / 8.85×10⁻¹² ≈ ${fmt(flux, 0)} N·m²/C.`
      };
    }
    if (type === 2) {
      const p = 2 + (i % 4); // ×10^-7 C·m
      const e = 1 + (i % 3); // ×10^5 N/C
      const tau = p * 1e-7 * e * 1e5 * 0.5; // sin30 = 0.5
      const mcq = numericMcq(rng, tau * 1000, 'mN·m', [2, 0.5, 1.73, 1.5], 2);
      return {
        concept: 'Torque on Electric Dipole',
        question: `An electric dipole of moment ${p} × 10⁻⁷ C·m makes 30° with uniform field ${e} × 10⁵ N/C. Torque on dipole is:`,
        ...mcq,
        explanation: `τ = pE sin30° = ${p}×10⁻⁷ × ${e}×10⁵ × 0.5 = ${fmt(tau * 1000, 2)} mN·m.`
      };
    }
    if (type === 3) {
      const mcq = textMcq(rng, '2 : 1', '1 : 2', '1 : 1', '4 : 1');
      return {
        concept: 'Axial vs Equatorial Dipole Field',
        question: `At equal large distance r from a short electric dipole, ratio of axial electric field to equatorial field magnitude is:`,
        ...mcq,
        explanation: `E_axial = 2kp/r³, E_eq = kp/r³ ⇒ ratio = 2 : 1.`
      };
    }
    if (type === 4) {
      const rScale = 2 + (i % 2);
      const mcq = textMcq(
        rng,
        `1 / ${rScale * rScale} times`,
        `${rScale * rScale} times`,
        `1 / ${rScale} times`,
        `Unchanged`
      );
      return {
        concept: 'Inverse Square Law',
        question: `If distance between two point charges is increased to ${rScale} times its original value, electrostatic force becomes:`,
        ...mcq,
        explanation: `F ∝ 1/r², so increasing r by ${rScale}× reduces F to 1/${rScale * rScale}.`
      };
    }
    const mcq = textMcq(
      rng,
      'Zero everywhere inside the cavity/shell',
      'Equal to kQ/r² radially outward',
      'Maximum at the geometric center',
      'Proportional to distance r from center'
    );
    return {
      concept: 'Field Inside Conducting Shell',
      question: `Electric field inside a uniformly charged hollow conducting sphere is:`,
      ...mcq,
      explanation: `No charge is enclosed inside any Gaussian surface within the hollow region (q_in = 0), so E = 0.`
    };
  },

  // 2. Electrostatic Potential and Capacitance
  'c12-02': (i, _src, _diff, rng) => {
    const type = i % 6;
    if (type === 0) {
      const c1 = 2 + (i % 4) * 2;
      const c2 = 4 + (i % 3) * 2;
      const cEq = (c1 * c2) / (c1 + c2);
      const mcq = numericMcq(rng, cEq, 'µF', [2, 0.5, 1.5, 0.75], 2);
      return {
        concept: 'Capacitors in Series',
        question: `Two capacitors of ${c1} µF and ${c2} µF are connected in series. Their equivalent capacitance is:`,
        ...mcq,
        explanation: `C_eq = C₁C₂ / (C₁ + C₂) = (${c1} × ${c2}) / ${c1 + c2} = ${fmt(cEq, 2)} µF.`
      };
    }
    if (type === 1) {
      const c = 4 + (i % 4) * 2; // µF
      const v = 10 + (i % 3) * 10;
      const u = 0.5 * c * v * v; // µJ
      const mcq = numericMcq(rng, u, 'µJ', [2, 0.5, 1.5, 0.25], 0);
      return {
        concept: 'Energy Stored in Capacitor',
        question: `A ${c} µF capacitor is charged to ${v} V. Electrostatic energy stored inside it is:`,
        ...mcq,
        explanation: `U = ½CV² = 0.5 × ${c} × ${v * v} = ${u} µJ.`
      };
    }
    if (type === 2) {
      const c1 = 3 + (i % 3);
      const c2 = 5 + (i % 4);
      const cEq = c1 + c2;
      const mcq = numericMcq(rng, cEq, 'µF', [0.5, 1.5, 0.75, 2], 0);
      return {
        concept: 'Capacitors in Parallel',
        question: `Capacitors ${c1} µF and ${c2} µF are connected in parallel. Equivalent capacitance is:`,
        ...mcq,
        explanation: `C_eq = C₁ + C₂ = ${cEq} µF.`
      };
    }
    if (type === 3) {
      const k = 2 + (i % 4);
      const mcq = textMcq(
        rng,
        `Potential becomes V/${k}, energy becomes U/${k}`,
        `Potential becomes ${k}V, energy becomes ${k}U`,
        `Both potential and energy remain constant`,
        `Charge increases to ${k}Q`
      );
      return {
        concept: 'Dielectric (Battery Disconnected)',
        question: `A dielectric slab of constant K = ${k} fills an isolated (battery disconnected) charged parallel-plate capacitor. What happens?`,
        ...mcq,
        explanation: `With Q fixed, C→KC, so V = Q/C → V/${k} and U = Q²/(2C) → U/${k}.`
      };
    }
    if (type === 4) {
      const q = 2 + (i % 5); // µC
      const v = 5 + (i % 4) * 5;
      const w = q * v;
      const mcq = numericMcq(rng, w, 'µJ', [0.5, 2, 1.5, 0.25], 0);
      return {
        concept: 'Work Done Moving Charge',
        question: `Work required to carry a ${q} µC charge across a potential difference of ${v} V is:`,
        ...mcq,
        explanation: `W = qΔV = ${q} × ${v} = ${w} µJ.`
      };
    }
    const mcq = textMcq(
      rng,
      'Always perpendicular to the electric field lines',
      'Always parallel to electric field lines',
      'Zero work only for positive charges',
      'Can intersect each other inside conductors'
    );
    return {
      concept: 'Equipotential Surfaces',
      question: `Equipotential surfaces in any electrostatic field are:`,
      ...mcq,
      explanation: `Since dV = −E·dr = 0 along an equipotential, E is strictly perpendicular to it.`
    };
  },

  // 3. Current Electricity
  'c12-03': (i, _src, _diff, rng) => {
    const type = i % 6;
    if (type === 0) {
      const n = 2 + (i % 3);
      const r0 = 2 + (i % 4);
      const rNew = r0 * n * n;
      const mcq = numericMcq(rng, rNew, 'Ω', [0.5, 1.5, 0.25, 2], 0);
      return {
        concept: 'Wire Stretching Resistance',
        question: `A uniform wire of resistance ${r0} Ω is stretched to ${n} times its original length (volume constant). New resistance is:`,
        ...mcq,
        explanation: `R′ = n²R = (${n})² × ${r0} = ${rNew} Ω.`
      };
    }
    if (type === 1) {
      const r1 = 6 + (i % 3) * 6;
      const r2 = 12;
      const req = (r1 * r2) / (r1 + r2);
      const mcq = numericMcq(rng, req, 'Ω', [2, 0.5, 1.5, 0.75], 2);
      return {
        concept: 'Parallel Resistors',
        question: `Two resistors ${r1} Ω and ${r2} Ω are joined in parallel. Equivalent resistance is:`,
        ...mcq,
        explanation: `R_eq = (${r1} × ${r2}) / (${r1 + r2}) = ${fmt(req, 2)} Ω.`
      };
    }
    if (type === 2) {
      const emf = 12;
      const rInt = 1 + (i % 3);
      const cur = 2 + (i % 3);
      const vt = emf - cur * rInt;
      const mcq = numericMcq(rng, vt, 'V', [1.2, 0.8, 0.6, 1.5], 1);
      return {
        concept: 'Cell Terminal Voltage',
        question: `A battery of EMF ${emf} V and internal resistance ${rInt} Ω supplies ${cur} A to a circuit. Terminal voltage is:`,
        ...mcq,
        explanation: `V = E − Ir = ${emf} − (${cur})(${rInt}) = ${vt} V.`
      };
    }
    if (type === 3) {
      const v = 220;
      const p = pick([55, 110, 220, 440], i);
      const r = (v * v) / p;
      const mcq = numericMcq(rng, r, 'Ω', [0.5, 2, 1.5, 0.25], 0);
      return {
        concept: 'Bulb Resistance Rating',
        question: `An electric bulb is rated ${p} W, 220 V. Resistance of its filament at rated voltage is:`,
        ...mcq,
        explanation: `R = V² / P = 220² / ${p} = ${r} Ω.`
      };
    }
    if (type === 4) {
      const r1 = 2 + (i % 4);
      const r2 = 4;
      const r3 = 3 + (i % 3);
      const r4 = (r2 * r3) / r1;
      const mcq = numericMcq(rng, r4, 'Ω', [0.5, 2, 1.5, 0.75], 2);
      return {
        concept: 'Wheatstone Bridge Balance',
        question: `In a balanced Wheatstone bridge, R₁ = ${r1} Ω, R₂ = ${r2} Ω and R₃ = ${r3} Ω. Unknown resistance R₄ is:`,
        ...mcq,
        explanation: `R₁/R₂ = R₃/R₄ ⇒ R₄ = (${r2}×${r3})/${r1} = ${fmt(r4, 2)} Ω.`
      };
    }
    const mcq = textMcq(
      rng,
      'Lower wattage bulb glows brighter (P = I²R)',
      'Higher wattage bulb glows brighter',
      'Both bulbs glow identically',
      'Neither glows at normal voltage'
    );
    return {
      concept: 'Series Bulbs Brightness',
      question: `When a 40 W and a 100 W bulb (same voltage rating) are connected in series:`,
      ...mcq,
      explanation: `40 W bulb has higher resistance (R ∝ 1/P); same current in series gives higher I²R dissipation.`
    };
  },

  // 4. Moving Charges and Magnetism
  'c12-04': (i, _src, _diff, rng) => {
    const type = i % 5;
    if (type === 0) {
      const n = 1000 + (i % 4) * 500;
      const cur = 2 + (i % 3);
      const bMt = (4 * Math.PI * 1e-7 * n * cur) * 1000;
      const mcq = numericMcq(rng, bMt, 'mT', [0.5, 2, 1.5, 0.25], 2);
      return {
        concept: 'Solenoid Magnetic Field',
        question: `A long solenoid has ${n} turns/m and carries ${cur} A. Magnetic field inside its center is:`,
        ...mcq,
        explanation: `B = μ₀nI = 4π×10⁻⁷ × ${n} × ${cur} = ${fmt(bMt, 2)} mT.`
      };
    }
    if (type === 1) {
      const mcq = textMcq(
        rng,
        'Always zero because F ⊥ v',
        'Equals qvB·t',
        'Equals ½mv²',
        'Maximum for circular paths'
      );
      return {
        concept: 'Work Done by Magnetic Force',
        question: `Work done by a uniform static magnetic field on a moving charged particle is:`,
        ...mcq,
        explanation: `Magnetic Lorentz force q(v × B) is always perpendicular to velocity v, so power F·v = 0.`
      };
    }
    if (type === 2) {
      const vScale = 2 + (i % 3);
      const mcq = textMcq(
        rng,
        `${vScale} times larger`,
        `${vScale * vScale} times larger`,
        `1/${vScale} times`,
        `Unchanged`
      );
      return {
        concept: 'Cyclotron Radius Scaling',
        question: `A proton enters a perpendicular magnetic field. If its speed increases to ${vScale}×, its circular path radius becomes:`,
        ...mcq,
        explanation: `r = mv / (qB) ∝ v ⇒ radius increases ${vScale}×.`
      };
    }
    if (type === 3) {
      const mcq = textMcq(
        rng,
        'Attract each other',
        'Repel each other',
        'Exert zero force',
        'Rotate perpendicular to each other'
      );
      return {
        concept: 'Force Between Parallel Wires',
        question: `Two long parallel conductors carrying steady currents in the same direction:`,
        ...mcq,
        explanation: `By right-hand rule and F = I(L × B), parallel same-direction currents attract.`
      };
    }
    const mcq = textMcq(
      rng,
      'Low-resistance shunt in parallel',
      'High resistance in series',
      'Inductor in parallel',
      'Capacitor in series'
    );
    return {
      concept: 'Galvanometer to Ammeter',
      question: `To convert a moving-coil galvanometer into an ammeter, we connect a:`,
      ...mcq,
      explanation: `A small shunt resistance S = I_g G / (I − I_g) in parallel bypasses excess current.`
    };
  },

  // 5. Magnetism and Matter
  'c12-05': (i, _src, _diff, rng) => {
    const type = i % 5;
    if (type === 0) {
      const mcq = textMcq(rng, 'Zero', 'μ₀m', 'Infinite', 'Depends on surface shape');
      return {
        concept: 'Gauss Law for Magnetism',
        question: `Net magnetic flux through any closed surface surrounding a bar magnet is:`,
        ...mcq,
        explanation: `Magnetic monopoles do not exist; field lines form closed loops, so ∮B·dA = 0.`
      };
    }
    if (type === 1) {
      const chi = 2 + (i % 5) * 3;
      const mcq = numericMcq(rng, 1 + chi, '', [0.5, 2, 1.5, 0.8], 0);
      return {
        concept: 'Relative Permeability',
        question: `If magnetic susceptibility of a paramagnetic material is χ = ${chi}, its relative permeability μ_r is:`,
        ...mcq,
        explanation: `μ_r = 1 + χ = 1 + ${chi} = ${1 + chi}.`
      };
    }
    if (type === 2) {
      const tScale = 2;
      const mcq = textMcq(rng, 'Halved (χ/2)', 'Doubled (2χ)', 'Quadrupled (4χ)', 'Unchanged');
      return {
        concept: 'Curie Law',
        question: `According to Curie law, if absolute temperature of a paramagnetic sample doubles, its susceptibility χ is:`,
        ...mcq,
        explanation: `χ = C / T ∝ 1/T ⇒ doubling T halves χ.`
      };
    }
    if (type === 3) {
      const mats = [
        ['Diamagnetic', 'Small negative χ (e.g., Bismuth, Copper)', 'Very large positive χ', 'Obeys Curie law strictly', 'Strong permanent dipole'],
        ['Paramagnetic', 'Small positive χ, attracted weakly', 'Negative χ', 'Repelled strongly by magnets', 'Independent of temperature'],
        ['Ferromagnetic', 'Very large positive χ, forms domains', 'Small negative χ', 'No hysteresis loop', 'Zero permeability']
      ];
      const m = pick(mats, i);
      const mcq = textMcq(rng, m[1], m[2], m[3], m[4]);
      return {
        concept: 'Magnetic Material Classification',
        question: `Which property characterizes ${m[0]} materials?`,
        ...mcq,
        explanation: `${m[0]} substances exhibit: ${m[1]}.`
      };
    }
    const mcq = textMcq(
      rng,
      'θ = 0° (aligned with field)',
      'θ = 90°',
      'θ = 180°',
      'θ = 45°'
    );
    return {
      concept: 'Dipole Stable Equilibrium',
      question: `A bar magnet placed in a uniform magnetic field is in stable equilibrium at angle:`,
      ...mcq,
      explanation: `Potential energy U = −mB cosθ is minimum (−mB) at θ = 0°.`
    };
  },

  // 6. Electromagnetic Induction
  'c12-06': (i, _src, _diff, rng) => {
    const type = i % 5;
    if (type === 0) {
      const l = 2 + (i % 5) * 2; // µH
      const cur = 2 + (i % 3); // A
      const u = 0.5 * l * cur * cur; // µJ
      const mcq = numericMcq(rng, u, 'µJ', [2, 0.5, 1.5, 0.25], 0);
      return {
        concept: 'Magnetic Energy in Inductor',
        question: `Magnetic energy stored in an inductor of ${l} µH carrying current ${cur} A is:`,
        ...mcq,
        explanation: `U = ½LI² = 0.5 × ${l} × ${cur * cur} = ${u} µJ.`
      };
    }
    if (type === 1) {
      const b = 0.5;
      const l = 1 + (i % 3);
      const v = 4 + (i % 4) * 2;
      const emf = b * l * v;
      const mcq = numericMcq(rng, emf, 'V', [0.5, 2, 1.5, 0.25], 1);
      return {
        concept: 'Motional EMF',
        question: `A straight conductor of length ${l} m moves at ${v} m/s perpendicular to a ${b} T field. Induced motional EMF is:`,
        ...mcq,
        explanation: `ε = B l v = ${b} × ${l} × ${v} = ${fmt(emf, 1)} V.`
      };
    }
    if (type === 2) {
      const dPhi = 0.4 + (i % 4) * 0.2;
      const r = 2 + (i % 3) * 2;
      const q = dPhi / r;
      const mcq = numericMcq(rng, q, 'C', [0.5, 2, 1.5, 0.25], 2);
      return {
        concept: 'Induced Charge',
        question: `Magnetic flux linked with a closed coil of resistance ${r} Ω changes by ${fmt(dPhi, 1)} Wb. Total charge induced is:`,
        ...mcq,
        explanation: `q = ΔΦ / R = ${fmt(dPhi, 1)} / ${r} = ${fmt(q, 2)} C (independent of time!).`
      };
    }
    if (type === 3) {
      const b = 0.4;
      const w = 10 + (i % 4) * 5;
      const l = 1;
      const emf = 0.5 * b * w * l * l;
      const mcq = numericMcq(rng, emf, 'V', [2, 0.5, 1.5, 0.25], 1);
      return {
        concept: 'Rotating Rod EMF',
        question: `A ${l} m rod rotates at ${w} rad/s about one end in a perpendicular ${b} T field. EMF induced across its ends is:`,
        ...mcq,
        explanation: `ε = ½BωL² = 0.5 × ${b} × ${w} × 1² = ${fmt(emf, 1)} V.`
      };
    }
    const mcq = textMcq(
      rng,
      'Conservation of energy',
      'Conservation of linear momentum',
      'Conservation of angular momentum',
      'Coulomb inverse square law'
    );
    return {
      concept: 'Lenz Law Physical Basis',
      question: `Lenz law in electromagnetic induction is a direct consequence of:`,
      ...mcq,
      explanation: `Mechanical work must be done against the opposing induced magnetic force, conserving energy.`
    };
  },

  // 7. Alternating Current
  'c12-07': (i, _src, _diff, rng) => {
    const type = i % 5;
    if (type === 0) {
      const r = 3 + (i % 3) * 3;
      const xl = 10 + (i % 2) * 4;
      const xc = xl - 4;
      const z = Math.sqrt(r * r + (xl - xc) ** 2);
      const mcq = numericMcq(rng, z, 'Ω', [0.5, 1.5, 2, 0.75], 2);
      return {
        concept: 'Series LCR Impedance',
        question: `In a series LCR circuit, R = ${r} Ω, X_L = ${xl} Ω and X_C = ${xc} Ω. Net impedance Z is:`,
        ...mcq,
        explanation: `Z = √(R² + (X_L − X_C)²) = √(${r * r} + 16) = ${fmt(z, 2)} Ω.`
      };
    }
    if (type === 1) {
      const l = 10; // mH
      const c = 1; // µF
      const f0 = 1 / (2 * Math.PI * Math.sqrt(l * 1e-3 * c * 1e-6)) / 1000;
      const mcq = numericMcq(rng, f0, 'kHz', [0.5, 2, 10, 0.1], 2);
      return {
        concept: 'Series LCR Resonance Frequency',
        question: `Resonant frequency of a series LCR circuit with L = ${l} mH and C = ${c} µF is:`,
        ...mcq,
        explanation: `f₀ = 1/(2π√(LC)) ≈ ${fmt(f0, 2)} kHz.`
      };
    }
    if (type === 2) {
      const vPeak = 200 + (i % 4) * 100;
      const vRms = vPeak / Math.SQRT2;
      const mcq = numericMcq(rng, vRms, 'V', [0.5, 1.4, 2, 0.7], 1);
      return {
        concept: 'RMS Voltage',
        question: `If peak value of AC voltage is ${vPeak} V, its RMS value is:`,
        ...mcq,
        explanation: `V_rms = V₀ / √2 = ${vPeak} / 1.414 ≈ ${fmt(vRms, 1)} V.`
      };
    }
    if (type === 3) {
      const np = 100;
      const ns = 200 + (i % 4) * 100;
      const vp = 220;
      const vs = (vp * ns) / np;
      const mcq = numericMcq(rng, vs, 'V', [0.5, 2, 1.5, 0.75], 0);
      return {
        concept: 'Ideal Transformer Voltage',
        question: `An ideal transformer has N_p = ${np} and N_s = ${ns} turns. For primary input ${vp} V, secondary voltage is:`,
        ...mcq,
        explanation: `V_s = V_p (N_s / N_p) = ${vp} × (${ns}/${np}) = ${vs} V.`
      };
    }
    const mcq = textMcq(rng, 'Zero (wattless current)', 'V_rms × I_rms', 'I_rms² X_L', 'Maximum at resonance');
    return {
      concept: 'Average Power in Pure Inductor',
      question: `Average power consumed over a full cycle by a pure inductor connected to an AC source is:`,
      ...mcq,
      explanation: `Phase difference φ = 90°, so cosφ = 0 and P_avg = V_rms I_rms cos90° = 0.`
    };
  },

  // 8. Electromagnetic Waves
  'c12-08': (i, _src, _diff, rng) => {
    const type = i % 5;
    if (type === 0) {
      const e0 = 30 + (i % 5) * 30;
      const b0 = e0 / 3e8; // in T -> ×10^-7 T
      const mcq = numericMcq(rng, b0 * 1e7, '×10⁻⁷ T', [0.5, 2, 10, 0.1], 1);
      return {
        concept: 'E₀ / B₀ Ratio',
        question: `In a plane EM wave in vacuum, peak electric field E₀ = ${e0} V/m. Peak magnetic field B₀ is:`,
        ...mcq,
        explanation: `B₀ = E₀ / c = ${e0} / (3×10⁸) = ${fmt(b0 * 1e7, 1)} × 10⁻⁷ T.`
      };
    }
    if (type === 1) {
      const mcq = textMcq(
        rng,
        'E × B',
        'B × E',
        'E + B',
        'Parallel to E only'
      );
      return {
        concept: 'Direction of Propagation',
        question: `If E and B are electric and magnetic field vectors of an EM wave, propagation direction is along:`,
        ...mcq,
        explanation: `Poynting vector S = (1/μ₀)(E × B) gives propagation direction.`
      };
    }
    if (type === 2) {
      const mcq = textMcq(
        rng,
        'Radio < Microwave < Infrared < Visible < UV < X-ray < Gamma',
        'Gamma < X-ray < UV < Visible < Infrared < Microwave < Radio',
        'Microwave < Radio < Infrared < UV < Visible < Gamma',
        'Visible < Infrared < Microwave < Radio < UV < X-ray'
      );
      return {
        concept: 'EM Spectrum Frequency Order',
        question: `Select the correct order of EM waves in increasing frequency:`,
        ...mcq,
        explanation: `Frequency rises from radio waves (lowest) up to gamma rays (highest).`
      };
    }
    if (type === 3) {
      const mcq = textMcq(rng, '1 : 1', '2 : 1', '1 : 2', 'c : 1');
      return {
        concept: 'Energy Density Partition',
        question: `Ratio of average electric energy density to magnetic energy density in a vacuum EM wave is:`,
        ...mcq,
        explanation: `u_E = u_B always in a plane electromagnetic wave ⇒ ratio 1 : 1.`
      };
    }
    const mcq = textMcq(
      rng,
      '1 / √(μ₀ε₀)',
      '√(μ₀ε₀)',
      'μ₀ / ε₀',
      'ε₀ / μ₀'
    );
    return {
      concept: 'Speed of Light in Vacuum',
      question: `Speed of electromagnetic waves in vacuum equals:`,
      ...mcq,
      explanation: `c = 1 / √(μ₀ε₀) ≈ 3 × 10⁸ m/s.`
    };
  },

  // 9. Ray Optics and Optical Instruments
  'c12-09': (i, _src, _diff, rng) => {
    const type = i % 6;
    if (type === 0) {
      const f1 = 10 + (i % 3) * 10; // cm
      const f2 = 20 + (i % 3) * 10;
      const fEq = (f1 * f2) / (f1 + f2);
      const mcq = numericMcq(rng, fEq, 'cm', [2, 0.5, 1.5, 0.75], 2);
      return {
        concept: 'Thin Lenses in Contact',
        question: `Two thin convex lenses of focal lengths ${f1} cm and ${f2} cm are placed in contact. Equivalent focal length is:`,
        ...mcq,
        explanation: `1/F = 1/${f1} + 1/${f2} ⇒ F = ${fmt(fEq, 2)} cm.`
      };
    }
    if (type === 1) {
      const fCm = pick([20, 25, 40, 50], i);
      const p = 100 / fCm;
      const mcq = numericMcq(rng, p, 'D', [0.5, 2, -1, 1.5], 1);
      return {
        concept: 'Power of a Lens',
        question: `A convex lens has focal length +${fCm} cm. Its optical power in diopters is:`,
        ...mcq,
        explanation: `P = 100 / f(cm) = 100 / ${fCm} = +${fmt(p, 1)} D.`
      };
    }
    if (type === 2) {
      const a = 6 + (i % 3) * 2;
      const mu = 1.5;
      const dev = (mu - 1) * a;
      const mcq = numericMcq(rng, dev, '°', [2, 0.5, 1.5, 3], 1);
      return {
        concept: 'Thin Prism Deviation',
        question: `A thin prism of refracting angle ${a}° and refractive index ${mu} produces deviation:`,
        ...mcq,
        explanation: `δ = (μ − 1)A = (1.5 − 1)×${a}° = ${fmt(dev, 1)}°.`
      };
    }
    if (type === 3) {
      const fo = 60 + (i % 3) * 20;
      const fe = 4 + (i % 2) * 1;
      const m = fo / fe;
      const mcq = numericMcq(rng, m, '×', [0.5, 2, 1.5, 0.75], 0);
      return {
        concept: 'Astronomical Telescope Magnification',
        question: `Objective and eyepiece focal lengths of an astronomical telescope are ${fo} cm and ${fe} cm. Magnifying power in normal adjustment is:`,
        ...mcq,
        explanation: `M = f_o / f_e = ${fo} / ${fe} = ${m}×.`
      };
    }
    if (type === 4) {
      const mu = pick([1.414, 1.5, 2], i);
      const icDeg = (Math.asin(1 / mu) * 180) / Math.PI;
      const mcq = numericMcq(rng, icDeg, '°', [0.5, 1.4, 2, 0.7], 1);
      return {
        concept: 'Critical Angle for TIR',
        question: `Light travels from a medium of refractive index ${mu} into air. The critical angle for total internal reflection is:`,
        ...mcq,
        explanation: `sin i_c = 1/μ = 1/${mu} ⇒ i_c ≈ ${fmt(icDeg, 1)}°.`
      };
    }
    const mcq = textMcq(
      rng,
      'Becomes diverging (concave lens behavior)',
      'Remains converging with shorter focal length',
      'Becomes plane mirror',
      'Focal length stays unaffected'
    );
    return {
      concept: 'Lens in Higher-Index Liquid',
      question: `When a convex glass lens (n = 1.5) is immersed in a liquid of refractive index n = 1.65, it:`,
      ...mcq,
      explanation: `Since (n_lens/n_med − 1) turns negative, focal length flips sign and the lens behaves as diverging.`
    };
  },

  // 10. Wave Optics
  'c12-10': (i, _src, _diff, rng) => {
    const type = i % 5;
    if (type === 0) {
      const d = 0.5 + (i % 3) * 0.5; // mm
      const D = 1; // m
      const lam = 500 + (i % 3) * 100; // nm
      const betaMm = ((lam * 1e-9 * D) / (d * 1e-3)) * 1000;
      const mcq = numericMcq(rng, betaMm, 'mm', [0.5, 2, 1.5, 0.25], 2);
      return {
        concept: 'YDSE Fringe Width',
        question: `In YDSE, slit separation d = ${fmt(d, 1)} mm, screen distance D = 1 m, wavelength λ = ${lam} nm. Fringe width β is:`,
        ...mcq,
        explanation: `β = λD/d = (${lam}×10⁻⁹ × 1) / (${d}×10⁻³) = ${fmt(betaMm, 2)} mm.`
      };
    }
    if (type === 1) {
      const beta = 1.2 + (i % 3) * 0.4;
      const mcq = numericMcq(rng, beta / 1.33, 'mm', [1.33, 0.5, 2, 1.5], 2);
      return {
        concept: 'YDSE Immersed in Water',
        question: `A YDSE setup has fringe width ${fmt(beta, 1)} mm in air. When immersed in water (μ = 1.33), new fringe width is:`,
        ...mcq,
        explanation: `β′ = β / μ = ${fmt(beta, 1)} / 1.33 ≈ ${fmt(beta / 1.33, 2)} mm.`
      };
    }
    if (type === 2) {
      const i0 = 40 + (i % 4) * 20;
      const out = i0 * 0.25; // cos²(60°) = 0.25
      const mcq = numericMcq(rng, out, 'W/m²', [2, 0.5, 3, 1.5], 0);
      return {
        concept: 'Malus Law',
        question: `Plane polarized light of intensity ${i0} W/m² passes through an analyzer rotated by 60°. Transmitted intensity is:`,
        ...mcq,
        explanation: `I = I₀ cos²60° = ${i0} × 0.25 = ${out} W/m².`
      };
    }
    if (type === 3) {
      const mcq = textMcq(rng, '90°', '0°', '45°', '180°');
      return {
        concept: 'Brewster Law',
        question: `At Brewster angle of incidence, the angle between reflected and refracted rays is:`,
        ...mcq,
        explanation: `tan i_p = μ implies i_p + r = 90°, so reflected and refracted rays are perpendicular.`
      };
    }
    const mcq = textMcq(
      rng,
      'Twice the width of secondary maxima',
      'Equal to secondary maxima',
      'Half of secondary maxima',
      'Zero for monochromatic light'
    );
    return {
      concept: 'Single-Slit Diffraction Width',
      question: `In Fraunhofer single-slit diffraction, angular width of the central bright maximum is:`,
      ...mcq,
      explanation: `Central max spans 2λ/a, whereas each secondary max spans λ/a.`
    };
  },

  // 11. Dual Nature of Radiation and Matter
  'c12-11': (i, _src, _diff, rng) => {
    const type = i % 5;
    if (type === 0) {
      const v = pick([100, 144, 400], i);
      const lam = 12.27 / Math.sqrt(v);
      const mcq = numericMcq(rng, lam, 'Å', [0.5, 2, 1.5, 0.25], 2);
      return {
        concept: 'Electron de Broglie Wavelength',
        question: `An electron is accelerated through potential difference ${v} V. Its de Broglie wavelength is:`,
        ...mcq,
        explanation: `λ = 12.27 / √V = 12.27 / ${Math.sqrt(v)} ≈ ${fmt(lam, 2)} Å.`
      };
    }
    if (type === 1) {
      const lam = pick([2000, 3100, 4000, 6200], i);
      const e = 12400 / lam;
      const mcq = numericMcq(rng, e, 'eV', [0.5, 2, 1.5, 0.25], 2);
      return {
        concept: 'Photon Energy Shortcut',
        question: `Energy of a photon of wavelength ${lam} Å is approximately:`,
        ...mcq,
        explanation: `E(eV) ≈ 12400 / λ(Å) = 12400 / ${lam} = ${fmt(e, 2)} eV.`
      };
    }
    if (type === 2) {
      const ePh = 5 + (i % 4);
      const phi = 2.5 + (i % 2) * 0.5;
      const kMax = ePh - phi;
      const mcq = numericMcq(rng, kMax, 'eV', [0.5, 2, 1.5, 0.75], 1);
      return {
        concept: 'Einstein Photoelectric Equation',
        question: `Photons of energy ${ePh} eV strike a metal with work function ${fmt(phi, 1)} eV. Maximum kinetic energy of emitted photoelectrons is:`,
        ...mcq,
        explanation: `K_max = hν − Φ₀ = ${ePh} − ${fmt(phi, 1)} = ${fmt(kMax, 1)} eV.`
      };
    }
    if (type === 3) {
      const mcq = textMcq(
        rng,
        'Photocurrent increases; stopping potential unchanged',
        'Both photocurrent and stopping potential double',
        'Stopping potential doubles; current unchanged',
        'Work function decreases'
      );
      return {
        concept: 'Intensity Effect on Photoelectric Emission',
        question: `Keeping frequency fixed (ν > ν₀), doubling the intensity of incident light causes:`,
        ...mcq,
        explanation: `Higher intensity delivers more photons/s (higher current), not higher energy per photon.`
      };
    }
    const mcq = textMcq(rng, 'Planck constant h', 'Work function Φ₀', 'Electronic charge e', 'h / e');
    return {
      concept: 'K_max vs Frequency Graph Slope',
      question: `Slope of the K_max vs frequency ν graph for any photosensitive metal equals:`,
      ...mcq,
      explanation: `K_max = hν − Φ₀ has universal slope h for all metals.`
    };
  },

  // 12. Atoms
  'c12-12': (i, _src, _diff, rng) => {
    const type = i % 5;
    if (type === 0) {
      const n = 2 + (i % 4);
      const e = -13.6 / (n * n);
      const mcq = numericMcq(rng, e, 'eV', [0.5, 2, -1, 1.5], 2);
      return {
        concept: 'Hydrogen Bohr Energy Level',
        question: `Total energy of the electron in the n = ${n} orbit of hydrogen atom is:`,
        ...mcq,
        explanation: `E_n = −13.6 / n² = −13.6 / ${n * n} = ${fmt(e, 2)} eV.`
      };
    }
    if (type === 1) {
      const n = 2 + (i % 3);
      const r = 0.53 * n * n;
      const mcq = numericMcq(rng, r, 'Å', [0.5, 2, 1.5, 0.25], 2);
      return {
        concept: 'Bohr Orbit Radius',
        question: `Using r₁ = 0.53 Å, radius of the n = ${n} orbit of hydrogen atom is:`,
        ...mcq,
        explanation: `r_n = n² r₁ = ${n * n} × 0.53 = ${fmt(r, 2)} Å.`
      };
    }
    if (type === 2) {
      const n = 3 + (i % 4);
      const lines = (n * (n - 1)) / 2;
      const mcq = numericMcq(rng, lines, 'lines', [2, 0.5, 1.5, 0.75], 0);
      return {
        concept: 'Hydrogen Emission Spectral Lines',
        question: `Maximum number of distinct emission lines possible when electrons transition from n = ${n} down to ground state is:`,
        ...mcq,
        explanation: `N = n(n − 1)/2 = ${n}(${n - 1})/2 = ${lines}.`
      };
    }
    if (type === 3) {
      const mcq = textMcq(rng, 'Balmer series', 'Lyman series', 'Paschen series', 'Brackett series');
      return {
        concept: 'Hydrogen Spectral Regions',
        question: `Which spectral series of hydrogen lies in the visible region of the EM spectrum?`,
        ...mcq,
        explanation: `Transitions ending at n₁ = 2 form the visible Balmer series.`
      };
    }
    const mcq = textMcq(rng, 'nh / (2π)', 'nh / π', 'h / (2πn)', 'n²h / (2π)');
    return {
      concept: 'Bohr Angular Momentum Quantization',
      question: `According to Bohr postulate, angular momentum of an electron in the nth stationary orbit is:`,
      ...mcq,
      explanation: `L = mvr = nh / (2π).`
    };
  },

  // 13. Nuclei
  'c12-13': (i, _src, _diff, rng) => {
    const type = i % 5;
    if (type === 0) {
      const pairs: [number, number][] = [
        [27, 64],
        [64, 125],
        [8, 27],
        [125, 216]
      ];
      const [a1, a2] = pick(pairs, i);
      const r1 = Math.round(Math.pow(a1, 1 / 3));
      const r2 = Math.round(Math.pow(a2, 1 / 3));
      const mcq = textMcq(rng, `${r1} : ${r2}`, `${r2} : ${r1}`, `${r1 * r1} : ${r2 * r2}`, `1 : 1`);
      return {
        concept: 'Nuclear Radius Ratio',
        question: `Ratio of radii of two nuclei with mass numbers ${a1} and ${a2} is:`,
        ...mcq,
        explanation: `R ∝ A^(1/3) ⇒ (${a1})^(1/3) : (${a2})^(1/3) = ${r1} : ${r2}.`
      };
    }
    if (type === 1) {
      const dm = 0.01 + (i % 4) * 0.01;
      const q = dm * 931.5;
      const mcq = numericMcq(rng, q, 'MeV', [0.5, 2, 1.5, 0.25], 2);
      return {
        concept: 'Mass Defect Q-Value',
        question: `A nuclear reaction has mass defect Δm = ${fmt(dm, 2)} u. Energy released is approximately:`,
        ...mcq,
        explanation: `Q = Δm × 931.5 MeV = ${fmt(dm, 2)} × 931.5 ≈ ${fmt(q, 2)} MeV.`
      };
    }
    if (type === 2) {
      const mcq = textMcq(rng, '1 : 1 (constant density)', '2 : 1', '1 : 2', '8 : 1');
      return {
        concept: 'Nuclear Density Independence',
        question: `Ratio of nuclear densities of two nuclei having mass numbers 27 and 216 is:`,
        ...mcq,
        explanation: `Volume V ∝ R³ ∝ A, so mass/volume is independent of A (~2.3 × 10¹⁷ kg/m³).`
      };
    }
    if (type === 3) {
      const mcq = textMcq(rng, 'Fe-56', 'U-235', 'H-2', 'He-4');
      return {
        concept: 'Binding Energy Curve Peak',
        question: `Which nucleus lies near the peak of the binding energy per nucleon curve (~8.75 MeV)?`,
        ...mcq,
        explanation: `Iron-56 is among the most tightly bound, stable nuclei.`
      };
    }
    const mcq = textMcq(
      rng,
      'Move toward higher binding energy per nucleon',
      'Decrease total binding energy',
      'Conserve mass without energy change',
      'Occur only in heavy nuclei'
    );
    return {
      concept: 'Why Fission & Fusion Release Energy',
      question: `Both nuclear fission and fusion release energy because the product nuclei:`,
      ...mcq,
      explanation: `Products move closer to peak BE/A near A ≈ 56, releasing the binding-energy surplus.`
    };
  },

  // 14. Semiconductor Electronics
  'c12-14': (i, _src, _diff, rng) => {
    const type = i % 5;
    if (type === 0) {
      const f = pick([50, 60, 100], i);
      const mcq = numericMcq(rng, 2 * f, 'Hz', [0.5, 1, 1.5, 3], 0);
      return {
        concept: 'Full-Wave Rectifier Ripple Frequency',
        question: `A full-wave rectifier runs from ${f} Hz AC mains. Fundamental ripple frequency of its output is:`,
        ...mcq,
        explanation: `Full-wave rectification flips negative half-cycles positive: f_ripple = 2 × ${f} = ${2 * f} Hz.`
      };
    }
    if (type === 1) {
      const f = pick([50, 60, 100], i);
      const mcq = numericMcq(rng, f, 'Hz', [2, 0.5, 1.5, 3], 0);
      return {
        concept: 'Half-Wave Rectifier Frequency',
        question: `A half-wave rectifier operates on ${f} Hz AC mains. Fundamental frequency in the output ripple is:`,
        ...mcq,
        explanation: `Only positive half-cycles pass, so output repeats at input frequency ${f} Hz.`
      };
    }
    if (type === 2) {
      const mcq = textMcq(
        rng,
        'NAND and NOR gates',
        'AND and OR gates',
        'NOT and XOR gates',
        'OR and NOT gates'
      );
      return {
        concept: 'Universal Logic Gates',
        question: `Which pair of logic gates are called universal gates?`,
        ...mcq,
        explanation: `Any Boolean logic function can be constructed using only NAND gates or only NOR gates.`
      };
    }
    if (type === 3) {
      const mcq = textMcq(
        rng,
        'NOT gate (Inverter)',
        'AND gate',
        'OR gate',
        'XOR gate'
      );
      return {
        concept: 'Shorted-Input NAND Gate',
        question: `When both inputs of a 2-input NAND gate are tied together to a single input A, it functions as a:`,
        ...mcq,
        explanation: `Y = ¬(A · A) = ¬A, which is a NOT gate.`
      };
    }
    const mcq = textMcq(
      rng,
      'n_e · n_h = n_i²',
      'n_e + n_h = n_i',
      'n_e / n_h = n_i²',
      'n_e = n_h always in doped Si'
    );
    return {
      concept: 'Mass Action Law',
      question: `For any semiconductor in thermal equilibrium, electron (n_e) and hole (n_h) concentrations satisfy:`,
      ...mcq,
      explanation: `Mass action law states n_e · n_h = n_i² regardless of n-type or p-type doping.`
    };
  }
};
