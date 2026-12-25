import {
  QuestionTemplate,
  fmtNum,
  makeAR,
  makeStmt,
  numOpts,
  pick,
  placeOptions
} from './genHelpers';

const K_E = 9e9;

export const CLASS12_TEMPLATES_A: QuestionTemplate[] = [
  // ===================== c12-01: Electric Charges & Fields =====================
  {
    id: 'c12-01-e1',
    chapterId: 'c12-01',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const q1 = 1 + (v % 6); // uC
      const q2 = 2 + (Math.floor(v / 6) % 6); // uC
      const r = 0.1 + (Math.floor(v / 36) % 4) * 0.1; // m
      const F = (K_E * q1 * 1e-6 * q2 * 1e-6) / (r * r);
      return {
        question: `Two point charges of +${q1} μC and +${q2} μC are placed ${fmtNum(r * 100, 0)} cm apart in vacuum (k = 9 × 10⁹ N·m²/C²). What is the electrostatic force between them?`,
        ...numOpts(F, [F / 10, F * 10, F / 2, F * 2], 'N', 2, seed),
        solution: `F = kq₁q₂ / r² = (9×10⁹ × ${q1}×10⁻⁶ × ${q2}×10⁻⁶) / (${fmtNum(r, 1)})² = ${fmtNum(F, 2)} N.`
      };
    }
  },
  {
    id: 'c12-01-e2',
    chapterId: 'c12-01',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const q = 2 + (v % 10); // uC
      const flux = (q * 1e-6) / 8.854e-12 / 1e5; // x10^5 N m^2 / C
      return {
        question: `A point charge of +${q} μC is enclosed at the centre of a closed Gaussian cube. Taking ε₀ = 8.85 × 10⁻¹² C²/(N·m²), what is the net electric flux leaving the cube?`,
        ...numOpts(flux, [flux / 6, flux * 2, flux * 0.5, flux / 2], '× 10⁵ N·m²/C', 2, seed),
        solution: `By Gauss’s law, Φ = q / ε₀ = (${q}×10⁻⁶) / (8.854×10⁻¹²) = ${fmtNum(flux, 2)} × 10⁵ N·m²/C (independent of cube size).`
      };
    }
  },
  {
    id: 'c12-01-m1',
    chapterId: 'c12-01',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const p = 1 + (v % 8); // x10^-6 C m
      const E = 2 + (Math.floor(v / 8) % 8); // x10^4 N/C
      const ang = pick([30, 90], Math.floor(v / 64));
      const tau = p * 1e-6 * E * 1e4 * (ang === 30 ? 0.5 : 1);
      return {
        question: `An electric dipole of moment ${p} × 10⁻⁶ C·m is placed at ${ang}° to a uniform electric field of magnitude ${E} × 10⁴ N/C. What torque acts on the dipole?`,
        ...numOpts(tau, [tau * 2, tau * 0.5, tau * 10, tau / 10], 'N·m', 3, seed),
        solution: `τ = pE sin θ = (${p}×10⁻⁶)(${E}×10⁴) sin ${ang}° = ${fmtNum(tau, 3)} N·m.`
      };
    }
  },
  {
    id: 'c12-01-m2',
    chapterId: 'c12-01',
    difficulty: 'Medium',
    format: 'Assertion-Reason',
    make: (v, seed) => {
      const q = 2 + v * 0.5;
      void seed;
      return makeAR(
        `Inside a hollow charged conducting spherical shell carrying +${fmtNum(q, 1)} μC on its outer surface, the net electric field is zero everywhere.`,
        `Any closed spherical Gaussian surface strictly inside the shell encloses zero net charge.`,
        0,
        `By Gauss’s law, E = 0 inside a hollow conducting shell since Q_enc = 0 (all +${fmtNum(q, 1)} μC resides on the outer surface). Both A and R are true, and R explains A.`
      );
    }
  },
  {
    id: 'c12-01-h1',
    chapterId: 'c12-01',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const q = 1 + (v % 8); // uC
      const r = 1 + (Math.floor(v / 8) % 4); // m
      const eEq = (K_E * q * 1e-6) / (r * r * r); // using p = q*1m -> E_eq = kp/r^3, E_ax = 2kp/r^3
      const modeAx = v % 2 === 0;
      const val = modeAx ? 2 * eEq : eEq;
      return {
        question: `A short electric dipole has dipole moment p = ${q} μC·m. At a distance of ${r} m along its ${modeAx ? 'axial' : 'equatorial'} line, what is the electric field magnitude? (k = 9 × 10⁹ N·m²/C²)`,
        ...numOpts(val / 1000, [modeAx ? eEq / 1000 : (2 * eEq) / 1000, (val * r) / 1000, val / 2000, (val * 3) / 1000], 'kN/C', 2, seed),
        solution: `For a short dipole, ${modeAx ? 'E_axial = 2kp/r³' : 'E_eq = kp/r³'} = ${modeAx ? '2' : '1'}×9×10⁹×${q}×10⁻⁶ / ${r}³ = ${fmtNum(val / 1000, 2)} kN/C.`
      };
    }
  },
  {
    id: 'c12-01-h2',
    chapterId: 'c12-01',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const E = 1 + (v % 6); // x10^4 N/C
      const q = 2 + (Math.floor(v / 6) % 5); // uC
      const r = 0.2 + (Math.floor(v / 30) % 4) * 0.1; // m
      const W = 2 * q * 1e-6 * E * 1e4 * r; // 2pE = pE(1 - cos180)
      return {
        question: `An electric dipole consisting of charges ±${q} μC separated by ${fmtNum(r * 100, 0)} cm is rotated in a uniform field E = ${E} × 10⁴ N/C from stable equilibrium (0°) to unstable equilibrium (180°). How much external work is required?`,
        ...numOpts(W, [W / 2, W * 2, W * 0.25, W + 0.05], 'J', 3, seed),
        solution: `W = pE(cos 0° − cos 180°) = 2pE = 2(q·d)E = 2(${q}×10⁻⁶)(${fmtNum(r, 1)})(${E}×10⁴) = ${fmtNum(W, 3)} J.`
      };
    }
  },

  // ===================== c12-02: Electrostatic Potential & Capacitance =====================
  {
    id: 'c12-02-e1',
    chapterId: 'c12-02',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const C = 2 + (v % 10); // uF
      const V = 10 + (Math.floor(v / 10) % 10) * 10; // V
      const Q = C * V; // uC
      return {
        question: `A parallel-plate capacitor of capacitance ${C} μF is connected to a ${V} V DC battery. What charge is stored on its positive plate?`,
        ...numOpts(Q, [Q * 0.5, Q * 2, V / C, Q + 50], 'μC', 0, seed),
        solution: `Q = CV = ${C} μF × ${V} V = ${Q} μC.`
      };
    }
  },
  {
    id: 'c12-02-e2',
    chapterId: 'c12-02',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const C = 2 + (v % 8); // uF
      const V = 100 + (Math.floor(v / 8) % 6) * 50; // V
      const U = 0.5 * C * 1e-6 * V * V * 1000; // mJ
      return {
        question: `How much electrostatic potential energy is stored in a ${C} μF capacitor charged to ${V} V?`,
        ...numOpts(U, [U * 2, U * 0.5, C * V * 0.001, U * 4], 'mJ', 2, seed),
        solution: `U = ½CV² = ½ × (${C}×10⁻⁶) × (${V})² = ${fmtNum(U / 1000, 5)} J = ${fmtNum(U, 2)} mJ.`
      };
    }
  },
  {
    id: 'c12-02-m1',
    chapterId: 'c12-02',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const c1 = 1 + (v % 10);
      const c2 = 2 + Math.floor(v / 10) + (v % 4);
      const isSeries = v % 2 === 0;
      const ceq = isSeries ? (c1 * c2) / (c1 + c2) : c1 + c2;
      return {
        question: `Two capacitors of ${c1} μF and ${c2} μF are connected in ${isSeries ? 'series' : 'parallel'}. What is their equivalent capacitance?`,
        ...numOpts(ceq, [isSeries ? c1 + c2 : (c1 * c2) / (c1 + c2), ceq * 2, ceq * 0.5, Math.abs(c1 - c2) + 1], 'μF', 2, seed),
        solution: isSeries
          ? `In series, C_eq = C₁C₂/(C₁+C₂) = (${c1}×${c2})/(${c1 + c2}) = ${fmtNum(ceq, 2)} μF.`
          : `In parallel, C_eq = C₁ + C₂ = ${c1} + ${c2} = ${fmtNum(ceq, 2)} μF.`
      };
    }
  },
  {
    id: 'c12-02-m2',
    chapterId: 'c12-02',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const q = 2 + (v % 9); // uC
      const r = 1 + (Math.floor(v / 9) % 5); // m
      const V = (K_E * q * 1e-6) / r / 1000; // kV
      return {
        question: `What is the electrostatic potential at a point ${r} m away from an isolated point charge of +${q} μC in air? (k = 9 × 10⁹ N·m²/C²)`,
        ...numOpts(V, [V / r, V * 2, V * 0.5, V * r], 'kV', 2, seed),
        solution: `V = kq/r = (9×10⁹ × ${q}×10⁻⁶) / ${r} = ${fmtNum(V, 2)} × 10³ V = ${fmtNum(V, 2)} kV.`
      };
    }
  },
  {
    id: 'c12-02-h1',
    chapterId: 'c12-02',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const n = pick([8, 27, 64, 125], v);
      const vSmall = 5 + (Math.floor(v / 4) % 10) * 5; // V
      const vBig = vSmall * Math.pow(n, 2 / 3);
      return {
        question: `${n} identical small conducting drops each charged to a potential of ${vSmall} V coalesce to form a single large spherical drop. What is the potential of the big drop?`,
        ...numOpts(vBig, [vSmall * n, vSmall * Math.cbrt(n), vSmall * Math.sqrt(n), vBig * 0.5], 'V', 0, seed),
        solution: `V_big = n^(2/3) × V_small = (${n})^(2/3) × ${vSmall} = ${Math.round(Math.pow(n, 2 / 3))} × ${vSmall} = ${fmtNum(vBig, 0)} V.`
      };
    }
  },
  {
    id: 'c12-02-h2',
    chapterId: 'c12-02',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const C = 2 + (v % 6); // uF
      const V1 = 40 + (Math.floor(v / 6) % 6) * 20;
      const V2 = 0; // uncharged identical
      const loss_mJ = 0.5 * ((C * C) / (2 * C)) * 1e-6 * (V1 - V2) * (V1 - V2) * 1000;
      return {
        question: `A ${C} μF capacitor charged to ${V1} V is disconnected from the battery and connected in parallel to an identical uncharged ${C} μF capacitor. How much energy is dissipated as heat?`,
        ...numOpts(loss_mJ, [loss_mJ * 2, loss_mJ * 0.5, loss_mJ * 4, loss_mJ + 1], 'mJ', 2, seed),
        solution: `ΔU = ½[C₁C₂/(C₁+C₂)](V₁−V₂)² = ½(${C / 2}×10⁻⁶)(${V1}²) = ${fmtNum(loss_mJ, 2)} mJ.`
      };
    }
  },

  // ===================== c12-03: Current Electricity =====================
  {
    id: 'c12-03-e1',
    chapterId: 'c12-03',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const I = 2 + (v % 8); // A
      const R = 3 + (Math.floor(v / 8) % 9); // ohm
      const P = I * I * R;
      return {
        question: `A steady current of ${I} A flows through a heating coil of resistance ${R} Ω. What power is dissipated as heat in the coil?`,
        ...numOpts(P, [I * R, I * R * R, P * 0.5, P * 2], 'W', 0, seed),
        solution: `P = I²R = (${I})² × ${R} = ${P} W.`
      };
    }
  },
  {
    id: 'c12-03-e2',
    chapterId: 'c12-03',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const E = 6 + (v % 8) * 2; // V
      const r = 1 + (Math.floor(v / 8) % 3); // ohm
      const R = 3 + (Math.floor(v / 24) % 6); // ohm
      const I = E / (R + r);
      return {
        question: `A cell of emf ${E} V and internal resistance ${r} Ω is connected across an external resistor of ${R} Ω. What current flows through the circuit?`,
        ...numOpts(I, [E / R, E / r, I * 2, I * 0.5], 'A', 2, seed),
        solution: `I = E / (R + r) = ${E} / (${R} + ${r}) = ${fmtNum(I, 2)} A.`
      };
    }
  },
  {
    id: 'c12-03-m1',
    chapterId: 'c12-03',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const R0 = 5 + (v % 10); // ohm
      const n = 2 + (Math.floor(v / 10) % 4); // stretched to n times length
      const Rnew = R0 * n * n;
      return {
        question: `A uniform metallic wire of resistance ${R0} Ω is stretched uniformly at constant volume to ${n} times its original length. What is its new resistance?`,
        ...numOpts(Rnew, [R0 * n, R0 / n, R0 / (n * n), Rnew + R0], 'Ω', 0, seed),
        solution: `With constant volume, R ∝ L² ⇒ R′ = n²R = ${n}² × ${R0} = ${Rnew} Ω.`
      };
    }
  },
  {
    id: 'c12-03-m2',
    chapterId: 'c12-03',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const R1 = 4 + v;
      const l1 = 20 + (v % 13) * 5; // cm (20..80)
      const l2 = 100 - l1;
      const Rx = (R1 * l2) / l1;
      return {
        question: `In a balanced metre bridge, a known resistor R = ${R1} Ω is in the left gap and an unknown resistor X is in the right gap. If the null point is found at ${l1} cm from the left end, what is X?`,
        ...numOpts(Rx, [(R1 * l1) / l2, R1 + l2, Rx * 0.5, Rx * 2], 'Ω', 2, seed),
        solution: `At balance, R / X = l / (100 − l) ⇒ X = ${R1} × (${l2}/${l1}) = ${fmtNum(Rx, 2)} Ω.`
      };
    }
  },
  {
    id: 'c12-03-h1',
    chapterId: 'c12-03',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const r = 1 + (v % 4); // internal resistance
      const E = 8 + (Math.floor(v / 4) % 8) * 2; // V
      const Pmax = (E * E) / (4 * r);
      return {
        question: `A battery of emf ${E} V and internal resistance ${r} Ω supplies power to a variable external load resistor R. What is the maximum power that can be delivered to the load?`,
        ...numOpts(Pmax, [Pmax * 2, Pmax * 4, Pmax * 0.5, E / r], 'W', 2, seed),
        solution: `By the maximum power transfer theorem, P is maximum when R = r = ${r} Ω: P_max = E² / (4r) = ${E}² / ${4 * r} = ${fmtNum(Pmax, 2)} W.`
      };
    }
  },
  {
    id: 'c12-03-h2',
    chapterId: 'c12-03',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const I1 = 1 + (v % 4); // A
      const E = 12 + (Math.floor(v / 4) % 6) * 2; // V
      const r = 1 + (Math.floor(v / 24) % 3);
      const R = 3 + (v % 5);
      const Vterm = E - I1 * r;
      void R;
      const Pout = Vterm * I1;
      return {
        question: `A battery of emf ${E} V and internal resistance ${r} Ω delivers a steady current of ${I1} A to a circuit. What is its terminal voltage and electrical power delivered to the external circuit?`,
        ...numOpts(Pout, [E * I1, (E + I1 * r) * I1, Pout * 0.5, Vterm], 'W', 1, seed),
        solution: `Terminal voltage V = E − Ir = ${E} − (${I1})(${r}) = ${Vterm} V. Power delivered externally P = VI = ${Vterm} × ${I1} = ${Pout} W.`
      };
    }
  },

  // ===================== c12-04: Moving Charges & Magnetism =====================
  {
    id: 'c12-04-e1',
    chapterId: 'c12-04',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const I = 2 + (v % 8); // A
      const r = 1 + (Math.floor(v / 8) % 6); // cm
      // B = mu0 I / (2 pi r) = 2e-7 * I / (r*1e-2) in uT = 20 * I / r uT
      const B_uT = (20 * I) / r;
      return {
        question: `What is the magnetic field magnitude at a perpendicular distance of ${r} cm from a long straight wire carrying a steady current of ${I} A? (μ₀/4π = 10⁻⁷ T·m/A)`,
        ...numOpts(B_uT, [B_uT * 0.5, B_uT * 2, B_uT * 3.14, B_uT / 10], 'μT', 2, seed),
        solution: `B = μ₀I/(2πr) = (2×10⁻⁷ × ${I}) / (${r}×10⁻²) = ${fmtNum(B_uT, 2)} μT.`
      };
    }
  },
  {
    id: 'c12-04-e2',
    chapterId: 'c12-04',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const n = 500 + (v % 8) * 250; // turns/m
      const I = 1 + (Math.floor(v / 8) % 6) * 0.5; // A
      const B_mT = 4 * Math.PI * 1e-7 * n * I * 1000;
      return {
        question: `A long ideal solenoid has ${n} turns per metre and carries a current of ${fmtNum(I, 1)} A. What is the magnetic field inside it? (π = 3.14)`,
        ...numOpts(B_mT, [B_mT * 0.5, B_mT * 2, B_mT * 10, B_mT / 10], 'mT', 2, seed),
        solution: `B = μ₀nI = (4π×10⁻⁷)(${n})(${fmtNum(I, 1)}) = ${fmtNum(B_mT, 2)} mT.`
      };
    }
  },
  {
    id: 'c12-04-m1',
    chapterId: 'c12-04',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const B = 0.2 + (v % 5) * 0.1; // T
      const I = 2 + (Math.floor(v / 5) % 6); // A
      const L = 0.5 + (Math.floor(v / 30) % 4) * 0.25; // m
      const ang = pick([30, 90], v % 2);
      const F = B * I * L * (ang === 30 ? 0.5 : 1);
      return {
        question: `A straight wire of length ${fmtNum(L, 2)} m carrying ${I} A is placed in a uniform magnetic field of ${fmtNum(B, 1)} T at an angle of ${ang}° to the field. What magnetic force acts on the wire?`,
        ...numOpts(F, [F * 2, F * 0.5, B * I / L, F + 0.2], 'N', 3, seed),
        solution: `F = BIL sin θ = ${fmtNum(B, 1)} × ${I} × ${fmtNum(L, 2)} × sin ${ang}° = ${fmtNum(F, 3)} N.`
      };
    }
  },
  {
    id: 'c12-04-m2',
    chapterId: 'c12-04',
    difficulty: 'Medium',
    format: 'Conceptual',
    make: (v, seed) => {
      const B = 0.1 + (v % 9) * 0.1;
      const spd = 2 + (Math.floor(v / 9) % 8);
      const cases = [
        `A proton enters a uniform magnetic field of ${fmtNum(B, 1)} T at ${spd} × 10⁶ m/s perpendicular to B. Which quantity remains constant during its motion?`,
        `A charge moves at ${spd} × 10⁶ m/s in a circular path inside a uniform ${fmtNum(B, 1)} T field. What is the work done by the magnetic Lorentz force in one full revolution?`
      ];
      if (v % 2 === 0) {
        return {
          question: cases[0],
          ...placeOptions('Kinetic energy', ['Velocity vector', 'Linear momentum vector', 'Acceleration vector'], seed),
          solution: 'Magnetic force F = q(v × B) is always perpendicular to velocity, so it changes only direction, not speed or kinetic energy.'
        };
      }
      return {
        question: cases[1],
        ...placeOptions('Zero', ['qvB · 2πr', '½mv²', '2qvB · r'], seed),
        solution: 'Because the magnetic force is strictly perpendicular to displacement at every instant, the work done by it is identically zero.'
      };
    }
  },
  {
    id: 'c12-04-h1',
    chapterId: 'c12-04',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const ig = 1 + (v % 5); // mA
      const G_res = 20 + (Math.floor(v / 5) % 5) * 10; // ohm
      const Imax = 1 + (Math.floor(v / 25) % 5); // A
      const shunt = (ig * 1e-3 * G_res) / (Imax - ig * 1e-3);
      return {
        question: `A galvanometer of resistance ${G_res} Ω shows full-scale deflection for ${ig} mA. What shunt resistance is needed to convert it into an ammeter reading up to ${Imax} A?`,
        ...numOpts(shunt, [shunt * 2, shunt * 10, shunt * 0.5, G_res / Imax], 'Ω', 3, seed),
        solution: `S = I_g G / (I − I_g) = (${ig}×10⁻³ × ${G_res}) / (${Imax} − ${ig}×10⁻³) ≈ ${fmtNum(shunt, 3)} Ω.`
      };
    }
  },
  {
    id: 'c12-04-h2',
    chapterId: 'c12-04',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const N = 20 + (v % 5) * 10;
      const I = 1 + (Math.floor(v / 5) % 4) * 0.5;
      const r = 2 + (Math.floor(v / 20) % 5); // cm
      // B = mu0 N I / (2r) in mT
      const B_mT = (4 * Math.PI * 1e-7 * N * I) / (2 * r * 1e-2) * 1000;
      return {
        question: `A circular coil of ${N} tightly wound turns and radius ${r} cm carries a current of ${fmtNum(I, 1)} A. What is the magnetic field at the centre of the coil? (π = 3.14)`,
        ...numOpts(B_mT, [B_mT * 0.5, B_mT * 2, B_mT / N, B_mT + 0.5], 'mT', 2, seed),
        solution: `B = μ₀NI / (2r) = (4π×10⁻⁷ × ${N} × ${fmtNum(I, 1)}) / (2 × ${r}×10⁻²) = ${fmtNum(B_mT, 2)} mT.`
      };
    }
  },

  // ===================== c12-05: Magnetism & Matter =====================
  {
    id: 'c12-05-e1',
    chapterId: 'c12-05',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const chi = 10 + (v % 20) * 15;
      const muR = 1 + chi;
      return {
        question: `A paramagnetic or ferromagnetic sample has a magnetic susceptibility χ = ${chi}. What is its relative magnetic permeability μ_r?`,
        ...numOpts(muR, [chi, chi - 1, 2 * chi, muR + 10], '', 0, seed),
        solution: `μ_r = 1 + χ = 1 + ${chi} = ${muR}.`
      };
    }
  },
  {
    id: 'c12-05-e2',
    chapterId: 'c12-05',
    difficulty: 'Easy',
    format: 'Statement',
    make: (v, seed) => {
      const T = 200 + v * 5;
      void seed;
      if (v % 2 === 0) {
        return makeStmt(
          `For a paramagnetic material at ${T} K, the magnetic susceptibility χ is small, positive, and inversely proportional to absolute temperature (Curie’s law).`,
          `Diamagnetic substances have a small negative susceptibility independent of temperature.`,
          0,
          `Curie’s law gives χ = C/T for paramagnets, and diamagnets show weak temperature-independent negative χ. Both statements are correct.`
        );
      }
      return makeStmt(
        `At ${T} K, a ferromagnetic bar heated above its Curie temperature retains its strong spontaneous ferromagnetism.`,
        `Above the Curie temperature, thermal agitation disrupts magnetic domains, turning a ferromagnet into a paramagnet.`,
        3,
        `Above T_c, domain alignment breaks down and the material becomes paramagnetic. Statement I is incorrect, Statement II is correct.`
      );
    }
  },
  {
    id: 'c12-05-m1',
    chapterId: 'c12-05',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const I = 1 + (v % 8); // A
      const A = 0.02 + (Math.floor(v / 8) % 5) * 0.01; // m^2
      const N = 20 + (Math.floor(v / 40) % 5) * 10;
      const M = N * I * A;
      return {
        question: `A planar coil of ${N} turns and cross-sectional area ${fmtNum(A * 10000, 0)} cm² carries a current of ${I} A. What is the magnitude of its magnetic dipole moment?`,
        ...numOpts(M, [I * A, M * 2, M * 0.5, M / 10], 'A·m²', 2, seed),
        solution: `m = NIA = ${N} × ${I} × ${fmtNum(A, 2)} = ${fmtNum(M, 2)} A·m².`
      };
    }
  },
  {
    id: 'c12-05-m2',
    chapterId: 'c12-05',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const Bh = 30 + (v % 6) * 5; // uT
      const dip = pick([30, 45, 60], Math.floor(v / 6));
      const tanVal = dip === 30 ? 1 / Math.sqrt(3) : dip === 45 ? 1 : Math.sqrt(3);
      const Bv = Bh * tanVal;
      return {
        question: `At a location where the angle of dip is ${dip}°, the horizontal component of Earth’s magnetic field is ${Bh} μT. What is the vertical component B_v?`,
        ...numOpts(Bv, [Bh / tanVal, Bh * 2, Bh * 0.5, Bh + 15], 'μT', 2, seed),
        solution: `B_v = B_h tan δ = ${Bh} × tan ${dip}° = ${fmtNum(Bv, 2)} μT.`
      };
    }
  },
  {
    id: 'c12-05-h1',
    chapterId: 'c12-05',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const m = 0.4 + (v % 6) * 0.2; // A m^2
      const B = 0.2 + (Math.floor(v / 6) % 5) * 0.1; // T
      const W = 2 * m * B; // 0 to 180 deg
      return {
        question: `A bar magnet of magnetic moment ${fmtNum(m, 1)} A·m² sits in a uniform magnetic field of ${fmtNum(B, 1)} T. How much work is required to slowly flip it from parallel (0°) to antiparallel (180°) alignment?`,
        ...numOpts(W, [W / 2, W * 2, m * B * 0.5, W + 0.1], 'J', 3, seed),
        solution: `W = mB(cos 0° − cos 180°) = 2mB = 2 × ${fmtNum(m, 1)} × ${fmtNum(B, 1)} = ${fmtNum(W, 3)} J.`
      };
    }
  },
  {
    id: 'c12-05-h2',
    chapterId: 'c12-05',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const chi1 = 0.0015 + v * 0.0002;
      const T1 = 300;
      const T2 = 120 + (v % 12) * 30;
      const chi2 = chi1 * (T1 / T2);
      return {
        question: `A paramagnetic salt follows Curie’s law and has susceptibility χ₁ = ${fmtNum(chi1 * 1000, 1)} × 10⁻³ at 300 K. What will be its susceptibility at ${T2} K?`,
        ...numOpts(chi2 * 1000, [chi1 * 1000 * (T2 / T1), chi1 * 1000, chi2 * 2000, chi2 * 500], '× 10⁻³', 2, seed),
        solution: `By Curie’s law, χT = constant ⇒ χ₂ = χ₁(T₁/T₂) = ${fmtNum(chi1 * 1000, 1)}×10⁻³ × (300/${T2}) = ${fmtNum(chi2 * 1000, 2)} × 10⁻³.`
      };
    }
  },

  // ===================== c12-06: Electromagnetic Induction =====================
  {
    id: 'c12-06-e1',
    chapterId: 'c12-06',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const L = 0.2 + (v % 8) * 0.1; // H
      const dIdt = 2 + (Math.floor(v / 8) % 10); // A/s
      const emf = L * dIdt;
      return {
        question: `A coil of self-inductance ${fmtNum(L, 1)} H carries a current changing at a steady rate of ${dIdt} A/s. What is the magnitude of self-induced emf in the coil?`,
        ...numOpts(emf, [dIdt / L, emf * 2, emf * 0.5, L + dIdt], 'V', 2, seed),
        solution: `|ε| = L |dI/dt| = ${fmtNum(L, 1)} × ${dIdt} = ${fmtNum(emf, 2)} V.`
      };
    }
  },
  {
    id: 'c12-06-e2',
    chapterId: 'c12-06',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const L = 0.4 + (v % 8) * 0.2; // H
      const I = 2 + (Math.floor(v / 8) % 6); // A
      const U = 0.5 * L * I * I;
      return {
        question: `How much magnetic energy is stored in an inductor of inductance ${fmtNum(L, 1)} H when it carries a steady current of ${I} A?`,
        ...numOpts(U, [L * I * I, L * I, U * 0.5, U * 2], 'J', 2, seed),
        solution: `U = ½LI² = ½ × ${fmtNum(L, 1)} × (${I})² = ${fmtNum(U, 2)} J.`
      };
    }
  },
  {
    id: 'c12-06-m1',
    chapterId: 'c12-06',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const B = 0.2 + (v % 5) * 0.1; // T
      const l = 0.5 + (Math.floor(v / 5) % 4) * 0.25; // m
      const spd = 4 + (Math.floor(v / 20) % 6) * 2; // m/s
      const emf = B * l * spd;
      return {
        question: `A straight conducting rod of length ${fmtNum(l, 2)} m moves perpendicularly at ${spd} m/s across a uniform magnetic field of ${fmtNum(B, 1)} T. What motional emf is induced across its ends?`,
        ...numOpts(emf, [emf * 0.5, emf * 2, B * spd / l, emf + 0.5], 'V', 2, seed),
        solution: `Motional emf ε = Blv = ${fmtNum(B, 1)} × ${fmtNum(l, 2)} × ${spd} = ${fmtNum(emf, 2)} V.`
      };
    }
  },
  {
    id: 'c12-06-m2',
    chapterId: 'c12-06',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const N = 50 + (v % 6) * 25;
      const dPhi = 0.02 + (Math.floor(v / 6) % 5) * 0.01; // Wb
      const dt = 0.1 + (Math.floor(v / 30) % 4) * 0.1; // s
      const emf = (N * dPhi) / dt;
      return {
        question: `The magnetic flux through each turn of a ${N}-turn coil changes uniformly by ${fmtNum(dPhi, 2)} Wb in ${fmtNum(dt, 1)} s. What is the magnitude of the induced emf?`,
        ...numOpts(emf, [emf / N, emf * 0.5, emf * 2, dPhi * dt * N], 'V', 2, seed),
        solution: `By Faraday’s law, |ε| = N|ΔΦ/Δt| = ${N} × (${fmtNum(dPhi, 2)} / ${fmtNum(dt, 1)}) = ${fmtNum(emf, 2)} V.`
      };
    }
  },
  {
    id: 'c12-06-h1',
    chapterId: 'c12-06',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const M = 0.2 + (v % 6) * 0.1; // H
      const I = 2 + (Math.floor(v / 6) % 6); // A
      const dt = 0.05 + (Math.floor(v / 36) % 3) * 0.05; // s
      const emf = (M * I) / dt;
      return {
        question: `A pair of adjacent coils has mutual inductance ${fmtNum(M, 1)} H. If the current in the primary drops uniformly from ${I} A to zero in ${fmtNum(dt, 2)} s, what average emf is induced in the secondary?`,
        ...numOpts(emf, [emf * 0.5, emf * 2, M * I * dt, emf + 2], 'V', 2, seed),
        solution: `|ε| = M|ΔI/Δt| = ${fmtNum(M, 1)} × (${I}/${fmtNum(dt, 2)}) = ${fmtNum(emf, 2)} V.`
      };
    }
  },
  {
    id: 'c12-06-h2',
    chapterId: 'c12-06',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const B = 0.4 + (v % 5) * 0.2; // T
      const L = 0.5 + (Math.floor(v / 5) % 4) * 0.25; // m
      const w = 10 + (Math.floor(v / 20) % 5) * 5; // rad/s
      const emf = 0.5 * B * w * L * L;
      return {
        question: `A copper rod of length ${fmtNum(L, 2)} m rotates about one end in a plane perpendicular to a uniform magnetic field of ${fmtNum(B, 1)} T at angular speed ${w} rad/s. What emf is induced between its ends?`,
        ...numOpts(emf, [B * w * L * L, B * w * L, emf * 0.5, emf * 3], 'V', 3, seed),
        solution: `For a rod pivoted at one end, ε = ½BωL² = ½ × ${fmtNum(B, 1)} × ${w} × (${fmtNum(L, 2)})² = ${fmtNum(emf, 3)} V.`
      };
    }
  },

  // ===================== c12-07: Alternating Current =====================
  {
    id: 'c12-07-e1',
    chapterId: 'c12-07',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const vPeak = 50 + v * 10;
      const vRms = vPeak / Math.SQRT2;
      return {
        question: `An AC source has a peak voltage of ${vPeak} V. What is its rms (root mean square) voltage?`,
        ...numOpts(vRms, [vPeak * Math.SQRT2, vPeak / 2, (2 * vPeak) / Math.PI, vRms + 20], 'V', 1, seed),
        solution: `V_rms = V₀ / √2 = ${vPeak} / 1.414 ≈ ${fmtNum(vRms, 1)} V.`
      };
    }
  },
  {
    id: 'c12-07-e2',
    chapterId: 'c12-07',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const L = 0.1 + (v % 8) * 0.05; // H
      const w = 100 + (Math.floor(v / 8) % 6) * 50; // rad/s
      const XL = w * L;
      return {
        question: `What is the inductive reactance X_L of an ideal ${fmtNum(L, 2)} H inductor connected to an AC source of angular frequency ${w} rad/s?`,
        ...numOpts(XL, [1 / XL, XL * 2, XL * 0.5, XL + 10], 'Ω', 1, seed),
        solution: `X_L = ωL = ${w} × ${fmtNum(L, 2)} = ${fmtNum(XL, 1)} Ω.`
      };
    }
  },
  {
    id: 'c12-07-m1',
    chapterId: 'c12-07',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const R = 30 + (v % 6) * 10;
      const XL = 40 + (Math.floor(v / 6) % 6) * 10;
      const XC = 10 + (Math.floor(v / 36) % 3) * 10;
      const Z = Math.hypot(R, XL - XC);
      return {
        question: `A series LCR circuit has R = ${R} Ω, X_L = ${XL} Ω, and X_C = ${XC} Ω. What is the total impedance Z of the circuit?`,
        ...numOpts(Z, [R + XL - XC, Math.hypot(R, XL + XC), XL - XC, Z * 0.5], 'Ω', 2, seed),
        solution: `Z = √[R² + (X_L − X_C)²] = √[${R}² + (${XL - XC})²] = ${fmtNum(Z, 2)} Ω.`
      };
    }
  },
  {
    id: 'c12-07-m2',
    chapterId: 'c12-07',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const Np = 100 + (v % 5) * 100;
      const Ns = 500 + (Math.floor(v / 5) % 6) * 200;
      const Vp = 100 + (Math.floor(v / 30) % 3) * 60;
      const Vs = Vp * (Ns / Np);
      return {
        question: `An ideal step-up transformer has ${Np} primary turns and ${Ns} secondary turns. If the primary is supplied with ${Vp} V AC, what is the secondary voltage?`,
        ...numOpts(Vs, [Vp * (Np / Ns), Vs * 0.5, Vs * 2, Vp + 100], 'V', 0, seed),
        solution: `V_s / V_p = N_s / N_p ⇒ V_s = ${Vp} × (${Ns}/${Np}) = ${fmtNum(Vs, 0)} V.`
      };
    }
  },
  {
    id: 'c12-07-h1',
    chapterId: 'c12-07',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const R = 30 + (v % 5) * 10;
      const diff = 40 + (Math.floor(v / 5) % 4) * 10;
      const Z = Math.hypot(R, diff);
      const pf = R / Z;
      return {
        question: `In a series LCR AC circuit, R = ${R} Ω and |X_L − X_C| = ${diff} Ω. What is the power factor cos φ of the circuit?`,
        ...numOpts(pf, [diff / Z, R / (R + diff), pf * 0.5, Math.min(1, pf + 0.25)], '', 3, seed),
        solution: `Z = √(${R}² + ${diff}²) = ${fmtNum(Z, 2)} Ω. Power factor cos φ = R / Z = ${R} / ${fmtNum(Z, 2)} = ${fmtNum(pf, 3)}.`
      };
    }
  },
  {
    id: 'c12-07-h2',
    chapterId: 'c12-07',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const L = 0.01 * (1 + v); // H (10 mH, 20 mH, ...)
      const C_uF = pick([10, 20, 25, 40, 50, 100], v); // uF
      const omega0 = 1 / Math.sqrt(L * C_uF * 1e-6);
      return {
        question: `A series LCR circuit has L = ${fmtNum(L * 1000, 0)} mH and C = ${C_uF} μF. What is its resonant angular frequency ω₀?`,
        ...numOpts(omega0, [omega0 * 2, omega0 * 0.5, omega0 / (2 * Math.PI), omega0 * 10], 'rad/s', 1, seed),
        solution: `At resonance, ω₀ = 1/√(LC) = 1/√(${fmtNum(L, 2)} × ${C_uF}×10⁻⁶) = ${fmtNum(omega0, 1)} rad/s.`
      };
    }
  }
];
