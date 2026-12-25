import {
  QuestionTemplate,
  fmtNum,
  makeAR,
  makeStmt,
  numOpts,
  pick,
  placeOptions
} from './genHelpers';

const C_LIGHT = 3e8;

export const CLASS12_TEMPLATES_B: QuestionTemplate[] = [
  // ===================== c12-08: Electromagnetic Waves =====================
  {
    id: 'c12-08-e1',
    chapterId: 'c12-08',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const E0 = 30 + (v % 15) * 20; // V/m
      const B0_nT = (E0 / C_LIGHT) * 1e9;
      return {
        question: `The electric field amplitude of a plane electromagnetic wave travelling in vacuum is E₀ = ${E0} V/m. What is the magnetic field amplitude B₀? (c = 3 × 10⁸ m/s)`,
        ...numOpts(B0_nT, [B0_nT * 10, B0_nT / 10, B0_nT * 3, B0_nT / 3], 'nT', 1, seed),
        solution: `B₀ = E₀ / c = ${E0} / (3×10⁸) = ${fmtNum(B0_nT, 1)} × 10⁻⁹ T = ${fmtNum(B0_nT, 1)} nT.`
      };
    }
  },
  {
    id: 'c12-08-e2',
    chapterId: 'c12-08',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const f_MHz = 10 + (v % 20) * 15; // MHz
      const lam = C_LIGHT / (f_MHz * 1e6);
      return {
        question: `A radio wave broadcasts at a frequency of ${f_MHz} MHz in free space. What is its wavelength? (c = 3 × 10⁸ m/s)`,
        ...numOpts(lam, [lam * 10, lam / 10, lam * 2, lam * 0.5], 'm', 2, seed),
        solution: `λ = c / f = (3×10⁸) / (${f_MHz}×10⁶) = ${fmtNum(lam, 2)} m.`
      };
    }
  },
  {
    id: 'c12-08-m1',
    chapterId: 'c12-08',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const I = 50 + v * 15; // W/m^2
      const u_nJ = (I / C_LIGHT) * 1e9;
      return {
        question: `An electromagnetic wave in vacuum carries an average intensity of ${I} W/m². What is its average energy density? (c = 3 × 10⁸ m/s)`,
        ...numOpts(u_nJ, [u_nJ * 2, u_nJ * 0.5, u_nJ * 10, u_nJ / 10], 'nJ/m³', 1, seed),
        solution: `u_avg = I / c = ${I} / (3×10⁸) = ${fmtNum(u_nJ, 1)} × 10⁻⁹ J/m³ = ${fmtNum(u_nJ, 1)} nJ/m³.`
      };
    }
  },
  {
    id: 'c12-08-m2',
    chapterId: 'c12-08',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const I = 150 + v * 25; // W/m^2
      const P_rad_uPa = (I / C_LIGHT) * 1e6; // complete absorption
      const P_ref_uPa = (2 * I / C_LIGHT) * 1e6;
      const abs = v % 2 === 0;
      const ans = abs ? P_rad_uPa : P_ref_uPa;
      return {
        question: `Sunlight of intensity ${I} W/m² falls normally on a ${abs ? 'perfectly absorbing black' : 'perfectly reflecting mirror'} surface. What radiation pressure does it exert? (c = 3 × 10⁸ m/s)`,
        ...numOpts(ans, [abs ? P_ref_uPa : P_rad_uPa, ans * 10, ans / 10, ans * 3], 'μPa', 2, seed),
        solution: `For ${abs ? 'complete absorption, P = I/c' : 'total reflection, P = 2I/c'} = ${abs ? '' : '2×'}${I} / (3×10⁸) = ${fmtNum(ans, 2)} μPa.`
      };
    }
  },
  {
    id: 'c12-08-h1',
    chapterId: 'c12-08',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const C = 1 + (v % 8); // uF
      const dVdt = 10 + (Math.floor(v / 8) % 10) * 10; // V/s
      const id_uA = C * dVdt; // uF * V/s = uA
      return {
        question: `A parallel-plate capacitor of capacitance ${C} μF is charged such that the voltage across it rises uniformly at ${dVdt} V/s. What is the displacement current between the plates?`,
        ...numOpts(id_uA, [id_uA * 2, id_uA * 0.5, dVdt / C, id_uA * 10], 'μA', 1, seed),
        solution: `Displacement current I_d = I_c = C(dV/dt) = ${C} μF × ${dVdt} V/s = ${id_uA} μA.`
      };
    }
  },
  {
    id: 'c12-08-h2',
    chapterId: 'c12-08',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const er = pick([2.25, 4, 6.25, 9], v);
      const ur = pick([1, 1.21, 1.44, 4], Math.floor(v / 4));
      const n = Math.sqrt(er * ur);
      const spd = C_LIGHT / n / 1e8; // x10^8 m/s
      return {
        question: `A non-conducting medium has relative permittivity ε_r = ${fmtNum(er, 2)} and relative permeability μ_r = ${fmtNum(ur, 2)}. What is the speed of electromagnetic waves inside this medium?`,
        ...numOpts(spd, [3 * n, spd * 2, spd * 0.5, 3 / (er * ur)], '× 10⁸ m/s', 2, seed),
        solution: `v = c / √(ε_r μ_r) = 3×10⁸ / √(${fmtNum(er * ur, 2)}) = ${fmtNum(spd, 2)} × 10⁸ m/s.`
      };
    }
  },

  // ===================== c12-09: Ray Optics & Optical Instruments =====================
  {
    id: 'c12-09-e1',
    chapterId: 'c12-09',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const f_cm = 5 + v * 1;
      const isConvex = v % 2 === 0;
      const fSigned = isConvex ? f_cm : -f_cm;
      const P = 100 / fSigned;
      return {
        question: `What is the optical power (in dioptre) of a thin ${isConvex ? 'convex' : 'concave'} lens of focal length ${f_cm} cm?`,
        ...numOpts(P, [-P, 1 / fSigned, P * 2, P * 0.5], 'D', 2, seed),
        solution: `P = 100 / f(cm) = 100 / (${fSigned}) = ${fmtNum(P, 2)} D.`
      };
    }
  },
  {
    id: 'c12-09-e2',
    chapterId: 'c12-09',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const p1 = 1 + (v % 6) * 0.5;
      const p2 = -(0.5 + (Math.floor(v / 6) % 4) * 0.5);
      const pNet = p1 + p2;
      return {
        question: `Two thin lenses of powers +${fmtNum(p1, 1)} D and ${fmtNum(p2, 1)} D are placed in close contact. What is the net power of the combination?`,
        ...numOpts(pNet, [p1 - p2, p1 * p2, pNet * 2, pNet + 1], 'D', 1, seed),
        solution: `For thin lenses in contact, P = P₁ + P₂ = ${fmtNum(p1, 1)} + (${fmtNum(p2, 1)}) = ${fmtNum(pNet, 1)} D.`
      };
    }
  },
  {
    id: 'c12-09-m1',
    chapterId: 'c12-09',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const mu = 1.2 + v * 0.015;
      const critDeg = (Math.asin(1 / mu) * 180) / Math.PI;
      return {
        question: `What is the critical angle for light travelling from a dense optical medium of refractive index n = ${fmtNum(mu, 3)} into air?`,
        ...numOpts(critDeg, [90 - critDeg, critDeg * 0.5, Math.min(89, critDeg + 15), Math.max(5, critDeg - 12)], '°', 1, seed),
        solution: `sin i_c = 1/n = 1/${fmtNum(mu, 3)} = ${fmtNum(1 / mu, 3)} ⇒ i_c ≈ ${fmtNum(critDeg, 1)}°.`
      };
    }
  },
  {
    id: 'c12-09-m2',
    chapterId: 'c12-09',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const f = 8 + (v % 12); // cm (8..19)
      const u = -(f + 5 + Math.floor(v / 12) * 3 + (v % 7) * 2); // cm, |u| > f
      const vImg = 1 / (1 / f + 1 / u); // lens formula: 1/v = 1/f + 1/u
      return {
        question: `An object is placed at a distance of ${Math.abs(u)} cm in front of a convex lens of focal length ${f} cm. At what image distance is the real image formed?`,
        ...numOpts(vImg, [Math.abs(u), f, vImg * 0.5, vImg + 10], 'cm', 2, seed),
        solution: `1/v = 1/f + 1/u = 1/${f} − 1/${Math.abs(u)} ⇒ v = ${fmtNum(vImg, 2)} cm.`
      };
    }
  },
  {
    id: 'c12-09-h1',
    chapterId: 'c12-09',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const fo = 80 + (v % 8) * 10; // cm
      const fe = 2 + (Math.floor(v / 8) % 4); // cm
      const normalAdj = v % 2 === 0;
      const M = normalAdj ? fo / fe : (fo / fe) * (1 + fe / 25);
      return {
        question: `An astronomical telescope has an objective of focal length ${fo} cm and an eyepiece of focal length ${fe} cm. What is its magnifying power in ${normalAdj ? 'normal adjustment (image at infinity)' : 'near-point adjustment (final image at D = 25 cm)'}?`,
        ...numOpts(M, [normalAdj ? (fo / fe) * (1 + fe / 25) : fo / fe, fo + fe, M * 0.5, M * 1.5], '', 2, seed),
        solution: normalAdj
          ? `In normal adjustment, M = f_o / f_e = ${fo}/${fe} = ${fmtNum(M, 2)}.`
          : `At near point D = 25 cm, M = (f_o/f_e)(1 + f_e/D) = (${fo}/${fe})(1 + ${fe}/25) = ${fmtNum(M, 2)}.`
      };
    }
  },
  {
    id: 'c12-09-h2',
    chapterId: 'c12-09',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const A = 3 + (v % 10); // small prism angle in deg
      const mu = 1.35 + (v % 12) * 0.03 + Math.floor(v / 12) * 0.01;
      const delta = (mu - 1) * A;
      return {
        question: `A thin glass prism of refracting angle ${A}° is made of glass of refractive index ${fmtNum(mu, 2)}. What is the angle of minimum deviation produced by it in air?`,
        ...numOpts(delta, [mu * A, delta * 2, delta * 0.5, A / mu], '°', 2, seed),
        solution: `For a thin prism, δ_m = (n − 1)A = (${fmtNum(mu, 2)} − 1) × ${A}° = ${fmtNum(delta, 2)}°.`
      };
    }
  },

  // ===================== c12-10: Wave Optics =====================
  {
    id: 'c12-10-e1',
    chapterId: 'c12-10',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const lam_nm = 400 + (v % 8) * 50; // nm
      const D = 1 + (Math.floor(v / 8) % 3) * 0.5; // m
      const d_mm = 0.5 + (Math.floor(v / 24) % 4) * 0.25; // mm
      const beta_mm = ((lam_nm * 1e-9 * D) / (d_mm * 1e-3)) * 1000;
      return {
        question: `In a Young’s double slit experiment, wavelength λ = ${lam_nm} nm, screen distance D = ${fmtNum(D, 1)} m, and slit separation d = ${fmtNum(d_mm, 2)} mm. What is the fringe width β?`,
        ...numOpts(beta_mm, [beta_mm * 2, beta_mm * 0.5, beta_mm * 10, beta_mm / 10], 'mm', 3, seed),
        solution: `β = λD / d = (${lam_nm}×10⁻⁹ × ${fmtNum(D, 1)}) / (${fmtNum(d_mm, 2)}×10⁻³) = ${fmtNum(beta_mm, 3)} mm.`
      };
    }
  },
  {
    id: 'c12-10-e2',
    chapterId: 'c12-10',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const I0 = 20 + (v % 10) * 10; // W/m^2 unpolarized
      const ang = pick([30, 45, 60], Math.floor(v / 10));
      const cosSq = ang === 30 ? 0.75 : ang === 45 ? 0.5 : 0.25;
      const Iout = (I0 / 2) * cosSq;
      return {
        question: `Unpolarised light of intensity ${I0} W/m² passes through a polariser and then through an analyser whose pass axis makes an angle of ${ang}° with the polariser. What is the transmitted intensity?`,
        ...numOpts(Iout, [I0 * cosSq, I0 / 2, Iout * 0.5, Iout + 5], 'W/m²', 2, seed),
        solution: `After the first polariser, I₁ = I₀/2 = ${I0 / 2} W/m². By Malus’ law, I₂ = I₁ cos²(${ang}°) = ${I0 / 2} × ${cosSq} = ${fmtNum(Iout, 2)} W/m².`
      };
    }
  },
  {
    id: 'c12-10-m1',
    chapterId: 'c12-10',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const r1 = 2 + (v % 5);
      const r2 = 1 + (Math.floor(v / 5) % 4);
      const a1 = r1;
      const a2 = r2;
      const imax = (a1 + a2) ** 2;
      const imin = (a1 - a2) ** 2 || 1;
      const ratio = imax / imin;
      if (a1 === a2) {
        return {
          question: `In a double-slit setup, two coherent waves have equal amplitudes (I₀ each). What is the ratio of maximum intensity to individual intensity I_max / I₀ (case ${v + 1})?`,
          ...numOpts(4, [2, 1, 8, 3], '', 0, seed),
          solution: `I_max = (√I₀ + √I₀)² = 4I₀, so I_max / I₀ = 4.`
        };
      }
      return {
        question: `Two coherent light waves have amplitude ratio ${a1} : ${a2}. What is the ratio of maximum to minimum intensity (I_max / I_min) in their interference pattern?`,
        ...numOpts(ratio, [a1 / a2, (a1 * a1) / (a2 * a2), ratio * 2, ratio * 0.5], '', 2, seed),
        solution: `I_max / I_min = (a₁ + a₂)² / (a₁ − a₂)² = (${a1 + a2})² / (${Math.abs(a1 - a2)})² = ${fmtNum(ratio, 2)}.`
      };
    }
  },
  {
    id: 'c12-10-m2',
    chapterId: 'c12-10',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const mu = 1.25 + v * 0.015;
      const thetaB = (Math.atan(mu) * 180) / Math.PI;
      return {
        question: `Calculate Brewster’s polarising angle for light travelling from air onto a flat dielectric plate of refractive index n = ${fmtNum(mu, 3)}.`,
        ...numOpts(thetaB, [90 - thetaB, (Math.asin(1 / mu) * 180) / Math.PI, thetaB * 0.5, thetaB + 12], '°', 1, seed),
        solution: `By Brewster’s law, tan i_p = n = ${fmtNum(mu, 3)} ⇒ i_p = tan⁻¹(${fmtNum(mu, 3)}) ≈ ${fmtNum(thetaB, 1)}°.`
      };
    }
  },
  {
    id: 'c12-10-h1',
    chapterId: 'c12-10',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const lam_nm = 500 + (v % 6) * 40; // nm
      const a_mm = 0.2 + (Math.floor(v / 6) % 5) * 0.1; // mm
      const D = 1 + (Math.floor(v / 30) % 3) * 0.5; // m
      const width_mm = ((2 * lam_nm * 1e-9 * D) / (a_mm * 1e-3)) * 1000;
      return {
        question: `Monochromatic light of wavelength ${lam_nm} nm passes through a single slit of width ${fmtNum(a_mm, 1)} mm and falls on a screen ${fmtNum(D, 1)} m away. What is the linear width of the central bright maximum?`,
        ...numOpts(width_mm, [width_mm * 0.5, width_mm * 2, width_mm * 10, width_mm / 10], 'mm', 2, seed),
        solution: `Central maximum width W = 2λD/a = 2(${lam_nm}×10⁻⁹)(${fmtNum(D, 1)})/(${fmtNum(a_mm, 1)}×10⁻³) = ${fmtNum(width_mm, 2)} mm.`
      };
    }
  },
  {
    id: 'c12-10-h2',
    chapterId: 'c12-10',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const betaAir = 0.4 + (v % 8) * 0.1; // mm
      const nLiq = pick([1.25, 1.33, 1.5, 1.6], Math.floor(v / 8));
      const betaLiq = betaAir / nLiq;
      return {
        question: `A Young’s double slit apparatus produces fringes of width ${fmtNum(betaAir, 2)} mm in air. If the entire setup is immersed in a transparent liquid of refractive index ${fmtNum(nLiq, 2)}, what is the new fringe width?`,
        ...numOpts(betaLiq, [betaAir * nLiq, betaAir, betaLiq * 2, betaLiq * 0.5], 'mm', 3, seed),
        solution: `In a medium, λ′ = λ/n ⇒ β′ = β / n = ${fmtNum(betaAir, 2)} / ${fmtNum(nLiq, 2)} = ${fmtNum(betaLiq, 3)} mm.`
      };
    }
  },

  // ===================== c12-11: Dual Nature of Radiation & Matter =====================
  {
    id: 'c12-11-e1',
    chapterId: 'c12-11',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const lam_nm = 200 + (v % 15) * 40;
      const E_eV = 1240 / lam_nm;
      return {
        question: `What is the approximate energy (in eV) of a single photon of wavelength ${lam_nm} nm? (Take hc ≈ 1240 eV·nm)`,
        ...numOpts(E_eV, [E_eV * 2, E_eV * 0.5, lam_nm / 1240, E_eV + 1.5], 'eV', 2, seed),
        solution: `E = hc / λ ≈ 1240 / ${lam_nm} = ${fmtNum(E_eV, 2)} eV.`
      };
    }
  },
  {
    id: 'c12-11-e2',
    chapterId: 'c12-11',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const V = 25 + (v % 12) * 25; // V
      const lam_A = 12.27 / Math.sqrt(V);
      return {
        question: `An electron is accelerated from rest through a potential difference of ${V} V. What is its de Broglie wavelength? (Use λ ≈ 12.27 / √V Å)`,
        ...numOpts(lam_A, [12.27 / V, lam_A * 2, lam_A * 0.5, Math.sqrt(V)], 'Å', 2, seed),
        solution: `λ = 12.27 / √V = 12.27 / √${V} = ${fmtNum(lam_A, 2)} Å.`
      };
    }
  },
  {
    id: 'c12-11-m1',
    chapterId: 'c12-11',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const phi = 2 + (v % 5) * 0.5; // eV
      const lam_nm = 200 + (Math.floor(v / 5) % 6) * 25; // nm (1240/325 = 3.81 eV)
      const E_eV = 1240 / lam_nm;
      const keMax = Math.max(0.2, E_eV - phi);
      const phiSafe = E_eV > phi ? phi : 1.5;
      const ans = E_eV - phiSafe;
      return {
        question: `Photons of wavelength ${lam_nm} nm strike a metal plate of work function ${fmtNum(phiSafe, 1)} eV. What is the stopping potential V₀? (hc ≈ 1240 eV·nm)`,
        ...numOpts(ans, [E_eV + phiSafe, E_eV, ans * 0.5, ans * 2], 'V', 2, seed),
        solution: `E = 1240/${lam_nm} = ${fmtNum(E_eV, 2)} eV. By Einstein’s equation, eV₀ = E − φ = ${fmtNum(E_eV, 2)} − ${fmtNum(phiSafe, 1)} = ${fmtNum(ans, 2)} eV ⇒ V₀ = ${fmtNum(ans, 2)} V.`
      };
      void keMax;
    }
  },
  {
    id: 'c12-11-m2',
    chapterId: 'c12-11',
    difficulty: 'Medium',
    format: 'Graph',
    make: (v, seed) => {
      const f0 = 3 + (v % 12) * 0.5; // x10^14 Hz
      const f = f0 + 1 + Math.floor(v / 12) * 0.5;
      const slope = 4.14; // x10^-15 eV s (h/e)
      const vStop = slope * (f - f0) * 0.1; // V
      return {
        question: `In a photoelectric graph of stopping potential V₀ versus light frequency f, the x-intercept (threshold frequency) is ${fmtNum(f0, 1)} × 10¹⁴ Hz and slope h/e = 4.14 × 10⁻¹⁵ V·s. What is V₀ at frequency f = ${fmtNum(f, 1)} × 10¹⁴ Hz?`,
        ...numOpts(vStop, [slope * f * 0.1, vStop * 2, vStop * 0.5, vStop + 1], 'V', 2, seed),
        solution: `V₀ = (h/e)(f − f₀) = (4.14×10⁻¹⁵)(${fmtNum(f - f0, 1)}×10¹⁴) = ${fmtNum(vStop, 2)} V.`
      };
    }
  },
  {
    id: 'c12-11-h1',
    chapterId: 'c12-11',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const P_mW = 10 + (v % 10) * 5; // mW
      const lam_nm = 400 + (Math.floor(v / 10) % 6) * 50; // nm
      const ePhotonJ = (6.626e-34 * C_LIGHT) / (lam_nm * 1e-9);
      const nRate = (P_mW * 1e-3) / ePhotonJ / 1e16; // x10^16 photons/s
      return {
        question: `A laser emits monochromatic light of wavelength ${lam_nm} nm at a power of ${P_mW} mW. How many photons does it emit per second? (h = 6.626 × 10⁻³⁴ J·s)`,
        ...numOpts(nRate, [nRate * 2, nRate * 0.5, nRate * 10, nRate / 10], '× 10¹⁶ s⁻¹', 2, seed),
        solution: `E_photon = hc/λ = ${fmtNum(ePhotonJ * 1e19, 2)}×10⁻¹⁹ J. Rate N = P / E = (${P_mW}×10⁻³) / (${fmtNum(ePhotonJ * 1e19, 2)}×10⁻¹⁹) = ${fmtNum(nRate, 2)} × 10¹⁶ photons/s.`
      };
    }
  },
  {
    id: 'c12-11-h2',
    chapterId: 'c12-11',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const kMult = pick([4, 9, 16, 25], v);
      const lam0 = 0.5 + v * 0.1; // Å
      const lamNew = lam0 / Math.sqrt(kMult);
      return {
        question: `A moving particle has de Broglie wavelength ${fmtNum(lam0, 1)} Å. If its kinetic energy is increased by a factor of ${kMult}, what is its new de Broglie wavelength?`,
        ...numOpts(lamNew, [lam0 / kMult, lam0 * Math.sqrt(kMult), lamNew * 2, lamNew * 0.5], 'Å', 2, seed),
        solution: `λ = h/√(2mK) ∝ 1/√K ⇒ λ′ = ${fmtNum(lam0, 1)} / √${kMult} = ${fmtNum(lamNew, 2)} Å.`
      };
    }
  },

  // ===================== c12-12: Atoms =====================
  {
    id: 'c12-12-e1',
    chapterId: 'c12-12',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const n = 1 + (v % 8);
      const Z = 1 + Math.floor(v / 8);
      const ions = ['H', 'He⁺', 'Li²⁺', 'Be³⁺', 'B⁴⁺', 'C⁵⁺'];
      const ionLabel = Z <= 6 ? `${ions[Z - 1]} (Z = ${Z})` : `hydrogen-like ion (Z = ${Z})`;
      const E = (-13.6 * Z * Z) / (n * n);
      return {
        question: `In the Bohr model for ${ionLabel}, what is the total energy of an electron in the n = ${n} stationary orbit?`,
        ...numOpts(E, [(-13.6 * Z * Z) / n, -E, E * 2, E * 0.5], 'eV', 2, seed),
        solution: `E_n = −13.6 Z² / n² = −13.6 × ${Z * Z} / ${n * n} = ${fmtNum(E, 2)} eV.`
      };
    }
  },
  {
    id: 'c12-12-e2',
    chapterId: 'c12-12',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const n = 1 + (v % 6);
      const r_A = 0.529 * n * n;
      return {
        question: `Taking the Bohr radius a₀ = 0.529 Å, what is the radius of the n = ${n} circular orbit in a hydrogen atom?`,
        ...numOpts(r_A, [0.529 * n, 0.529 / (n * n), r_A * 2, r_A * 0.5], 'Å', 3, seed),
        solution: `r_n = a₀ n² = 0.529 × ${n}² = ${fmtNum(r_A, 3)} Å.`
      };
    }
  },
  {
    id: 'c12-12-m1',
    chapterId: 'c12-12',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const n1 = 1 + (v % 4);
      const n2 = n1 + 1 + (Math.floor(v / 4) % 5);
      const Z = 1 + Math.floor(v / 20);
      const ions = ['H', 'He⁺', 'Li²⁺', 'Be³⁺', 'B⁴⁺', 'C⁵⁺'];
      const ionLabel = Z <= 6 ? `${ions[Z - 1]} (Z = ${Z})` : `hydrogen-like ion (Z = ${Z})`;
      const dE = 13.6 * Z * Z * (1 / (n1 * n1) - 1 / (n2 * n2));
      return {
        question: `What is the energy of the photon emitted when an electron in ${ionLabel} jumps from level n = ${n2} down to level n = ${n1}?`,
        ...numOpts(dE, [(13.6 * Z * Z) / (n1 * n1), (13.6 * Z * Z) / (n2 * n2), dE * 2, dE * 0.5], 'eV', 2, seed),
        solution: `ΔE = 13.6(${Z}²)(1/${n1}² − 1/${n2}²) = ${fmtNum(dE, 2)} eV.`
      };
    }
  },
  {
    id: 'c12-12-m2',
    chapterId: 'c12-12',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const n = 2 + (v % 7);
      const N0 = 100 + Math.floor(v / 7) * 50;
      const numLines = (n * (n - 1)) / 2;
      return {
        question: `A sample of ${N0} hydrogen atoms is excited to the n = ${n} energy level. What is the maximum number of distinct spectral emission lines observable as they de-excite to the ground state?`,
        ...numOpts(numLines, [n - 1, n * n, n * (n - 1), numLines + 2], 'lines', 0, seed),
        solution: `Number of distinct transitions = n(n − 1)/2 = ${n}(${n - 1})/2 = ${numLines} lines.`
      };
    }
  },
  {
    id: 'c12-12-h1',
    chapterId: 'c12-12',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const Z = 2 + Math.floor(v / 6);
      const n = 1 + (v % 6);
      const eIon = (13.6 * Z * Z) / (n * n);
      return {
        question: `For a hydrogen-like ion with atomic number Z = ${Z}, what minimum energy is required to ionise an electron sitting in the n = ${n} orbit?`,
        ...numOpts(eIon, [(13.6 * Z) / (n * n), 13.6 / (n * n), eIon * 0.5, eIon * 2], 'eV', 2, seed),
        solution: `Ionisation energy from level n = 13.6 Z² / n² = 13.6 × ${Z}² / ${n}² = ${fmtNum(eIon, 2)} eV.`
      };
    }
  },
  {
    id: 'c12-12-h2',
    chapterId: 'c12-12',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const n = 1 + (v % 6);
      const L = (n * 6.626e-34) / (2 * Math.PI);
      const L_scaled = L * 1e34; // x10^-34 J s
      return {
        question: `According to Bohr’s quantisation postulate, what is the orbital angular momentum of an electron in the n = ${n} orbit of a hydrogen atom? (h = 6.626 × 10⁻³⁴ J·s)`,
        ...numOpts(L_scaled, [L_scaled * 2, L_scaled * 0.5, n * 6.626, L_scaled / n], '× 10⁻³⁴ J·s', 2, seed),
        solution: `L = nh / (2π) = ${n} × (6.626×10⁻³⁴) / (2π) = ${fmtNum(L_scaled, 2)} × 10⁻³⁴ J·s.`
      };
    }
  },

  // ===================== c12-13: Nuclei =====================
  {
    id: 'c12-13-e1',
    chapterId: 'c12-13',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const dm = 0.01 + (v % 15) * 0.02; // u
      const E_MeV = dm * 931.5;
      return {
        question: `If the mass defect in a nuclear reaction is ${fmtNum(dm, 2)} u, how much energy is released? (Take 1 u ≈ 931.5 MeV/c²)`,
        ...numOpts(E_MeV, [E_MeV * 0.5, E_MeV * 2, dm * 100, E_MeV + 20], 'MeV', 2, seed),
        solution: `Energy released E = Δm × 931.5 MeV = ${fmtNum(dm, 2)} × 931.5 = ${fmtNum(E_MeV, 2)} MeV.`
      };
    }
  },
  {
    id: 'c12-13-e2',
    chapterId: 'c12-13',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const A = 10 + v * 6;
      const R_fm = 1.2 * Math.cbrt(A);
      return {
        question: `Using R = R₀ A^(1/3) with R₀ = 1.2 fm, what is the approximate radius of a nucleus having mass number A = ${A}?`,
        ...numOpts(R_fm, [1.2 * Math.sqrt(A), R_fm * 2, R_fm * 0.5, (1.2 * A) / 10], 'fm', 2, seed),
        solution: `R = 1.2 × (${A})^(1/3) = ${fmtNum(R_fm, 2)} fm.`
      };
    }
  },
  {
    id: 'c12-13-m1',
    chapterId: 'c12-13',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const tHalf = 2 + (v % 8); // days
      const nHalf = 2 + (Math.floor(v / 8) % 4); // 2..5
      const fracPct = (100 / Math.pow(2, nHalf));
      return {
        question: `A radioactive isotope has a half-life of ${tHalf} days. What percentage of the original sample remains undecayed after ${tHalf * nHalf} days?`,
        ...numOpts(fracPct, [100 - fracPct, 100 / nHalf, fracPct * 2, fracPct * 0.5], '%', 2, seed),
        solution: `Number of half-lives n = ${tHalf * nHalf}/${tHalf} = ${nHalf}. Remaining fraction = (1/2)^${nHalf} × 100% = ${fmtNum(fracPct, 2)}%.`
      };
    }
  },
  {
    id: 'c12-13-m2',
    chapterId: 'c12-13',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const nAlpha = 1 + (v % 5);
      const nBeta = 1 + (Math.floor(v / 5) % 4);
      const A0 = 232 + (Math.floor(v / 20) % 2) * 6;
      const Z0 = 90 + (Math.floor(v / 20) % 2) * 2;
      const Anew = A0 - 4 * nAlpha;
      const Znew = Z0 - 2 * nAlpha + nBeta;
      void Znew;
      return {
        question: `A radioactive nucleus (${A0}, Z = ${Z0}) undergoes ${nAlpha} α-decays and ${nBeta} β⁻-decays. What is the mass number A of the resulting daughter nucleus?`,
        ...numOpts(Anew, [A0 - 2 * nAlpha, A0 - 4 * nAlpha - nBeta, A0 - nAlpha, Anew + 4], '', 0, seed),
        solution: `Each α-decay reduces A by 4, while β⁻-decay leaves A unchanged. Thus A′ = ${A0} − 4(${nAlpha}) = ${Anew}.`
      };
    }
  },
  {
    id: 'c12-13-h1',
    chapterId: 'c12-13',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const tHalf = 10 + (v % 10) * 5; // min
      const tau = tHalf / 0.693;
      return {
        question: `The half-life of a newly prepared radioactive isotope is ${tHalf} min. What is its mean life τ? (ln 2 ≈ 0.693)`,
        ...numOpts(tau, [tHalf * 0.693, tHalf * 2, tHalf * 0.5, tau + 10], 'min', 2, seed),
        solution: `Mean life τ = 1/λ = T₁/₂ / ln 2 = ${tHalf} / 0.693 ≈ ${fmtNum(tau, 2)} min.`
      };
    }
  },
  {
    id: 'c12-13-h2',
    chapterId: 'c12-13',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const A1 = 8 + (v % 4) * 19;
      const A2 = 64 + (Math.floor(v / 4) % 4) * 61;
      void A1; void A2;
      const b1 = 7.6 + (v % 5) * 0.1; // MeV/nucleon
      const b2 = 8.4 + (Math.floor(v / 5) % 4) * 0.1;
      const mTotal = 100 + (Math.floor(v / 20) % 4) * 40;
      const Q = mTotal * (b2 - b1);
      return {
        question: `During a nuclear process involving ${mTotal} total nucleons, the average binding energy per nucleon rises from ${fmtNum(b1, 1)} MeV to ${fmtNum(b2, 1)} MeV. How much total energy Q is released?`,
        ...numOpts(Q, [b2 - b1, mTotal * (b2 + b1) * 0.5, Q * 0.5, Q * 2], 'MeV', 1, seed),
        solution: `Q = N × Δ(BE/A) = ${mTotal} × (${fmtNum(b2, 1)} − ${fmtNum(b1, 1)}) = ${fmtNum(Q, 1)} MeV.`
      };
    }
  },

  // ===================== c12-14: Semiconductor Electronics =====================
  {
    id: 'c12-14-e1',
    chapterId: 'c12-14',
    difficulty: 'Easy',
    format: 'Numerical',
    make: (v, seed) => {
      const Vs = 5 + (v % 8); // V
      const R = 100 + (Math.floor(v / 8) % 6) * 50; // ohm
      const isSi = v % 2 === 0;
      const knee = isSi ? 0.7 : 0.3;
      const I_mA = ((Vs - knee) / R) * 1000;
      return {
        question: `A forward-biased ${isSi ? 'silicon (knee voltage 0.7 V)' : 'germanium (knee voltage 0.3 V)'} diode is connected in series with a ${R} Ω resistor across a ${Vs} V battery. What is the circuit current?`,
        ...numOpts(I_mA, [(Vs / R) * 1000, ((Vs + knee) / R) * 1000, I_mA * 0.5, I_mA * 2], 'mA', 2, seed),
        solution: `I = (V_s − V_k) / R = (${Vs} − ${knee}) / ${R} = ${fmtNum(I_mA, 2)} mA.`
      };
    }
  },
  {
    id: 'c12-14-e2',
    chapterId: 'c12-14',
    difficulty: 'Easy',
    format: 'Conceptual',
    make: (v, seed) => {
      const gates: Array<[string, number, number, number]> = [
        ['AND', 1, 0, 0],
        ['OR', 1, 0, 1],
        ['NAND', 1, 1, 0],
        ['NOR', 0, 0, 1],
        ['XOR', 1, 0, 1],
        ['NAND', 1, 0, 1],
        ['NOR', 1, 0, 0],
        ['AND', 1, 1, 1],
        ['OR', 0, 0, 0],
        ['XOR', 1, 1, 0]
      ];
      const [gate, a, b, out] = pick(gates, v);
      const logicV = 1.8 + Math.floor(v / gates.length) * 0.3;
      return {
        question: `In a ${fmtNum(logicV, 1)} V TTL/CMOS digital logic stage, a 2-input ${gate} gate receives binary inputs A = ${a} and B = ${b}. What is its Boolean output Y?`,
        ...placeOptions(`${out}`, [`${1 - out}`, 'Floating', 'High impedance'], seed),
        solution: `For a 2-input ${gate} gate with A = ${a} and B = ${b}, the Boolean truth table gives output Y = ${out}.`
      };
    }
  },
  {
    id: 'c12-14-m1',
    chapterId: 'c12-14',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const alpha = 0.90 + v * 0.002;
      const alphaSafe = Math.min(0.995, alpha);
      const beta = alphaSafe / (1 - alphaSafe);
      return {
        question: `A bipolar junction transistor has common-base current gain α = ${fmtNum(alphaSafe, 3)}. What is its common-emitter current gain β?`,
        ...numOpts(beta, [1 / alphaSafe, beta * 0.5, beta * 2, alphaSafe / (1 + alphaSafe)], '', 1, seed),
        solution: `β = α / (1 − α) = ${fmtNum(alphaSafe, 3)} / ${fmtNum(1 - alphaSafe, 3)} = ${fmtNum(beta, 1)}.`
      };
    }
  },
  {
    id: 'c12-14-m2',
    chapterId: 'c12-14',
    difficulty: 'Medium',
    format: 'Numerical',
    make: (v, seed) => {
      const ni = 1 + (v % 5); // x10^16 m^-3
      const ne = 2 + (Math.floor(v / 5) % 8); // x10^22 m^-3
      // nh = ni^2 / ne = (ni^2 / ne) * 10^10 m^-3
      const nh = (ni * ni) / ne; // x10^10 m^-3
      return {
        question: `An intrinsic semiconductor with n_i = ${ni} × 10¹⁶ m⁻³ is doped with donor atoms raising electron concentration to n_e = ${ne} × 10²² m⁻³. What is the equilibrium hole concentration n_h?`,
        ...numOpts(nh, [nh * 10, nh / 10, nh * 2, ne / ni], '× 10¹⁰ m⁻³', 2, seed),
        solution: `By mass-action law, n_e n_h = n_i² ⇒ n_h = (${ni}×10¹⁶)² / (${ne}×10²²) = ${fmtNum(nh, 2)} × 10¹⁰ m⁻³.`
      };
    }
  },
  {
    id: 'c12-14-h1',
    chapterId: 'c12-14',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const fIn = 25 + v * 5; // Hz
      const isFull = v % 2 === 0;
      const fOut = isFull ? 2 * fIn : fIn;
      return {
        question: `An AC mains supply of frequency ${fIn} Hz is fed to a ${isFull ? 'full-wave bridge' : 'half-wave'} rectifier without any filter capacitor. What is the fundamental ripple frequency of the output pulsating DC?`,
        ...numOpts(fOut, [isFull ? fIn : 2 * fIn, fIn * 0.5, fIn * 4, fOut + 25], 'Hz', 0, seed),
        solution: `For a ${isFull ? 'full-wave rectifier, output ripple frequency = 2f_in' : 'half-wave rectifier, output ripple frequency = f_in'} = ${fOut} Hz.`
      };
    }
  },
  {
    id: 'c12-14-h2',
    chapterId: 'c12-14',
    difficulty: 'Hard',
    format: 'Numerical',
    make: (v, seed) => {
      const Vz = 6 + (v % 6); // V
      const Vin = Vz + 4 + (Math.floor(v / 6) % 6) * 2; // V
      const Rs = 200 + (Math.floor(v / 36) % 4) * 100; // ohm
      const I_mA = ((Vin - Vz) / Rs) * 1000;
      return {
        question: `In a Zener voltage regulator (no load connected), a Zener diode rated V_Z = ${Vz} V is connected in series with R_s = ${Rs} Ω across an unregulated DC supply of ${Vin} V. What current flows through the Zener diode?`,
        ...numOpts(I_mA, [(Vin / Rs) * 1000, (Vz / Rs) * 1000, I_mA * 0.5, I_mA * 2], 'mA', 2, seed),
        solution: `I_Z = (V_in − V_Z) / R_s = (${Vin} − ${Vz}) / ${Rs} = ${fmtNum(I_mA, 2)} mA.`
      };
    }
  }
];
