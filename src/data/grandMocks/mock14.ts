import { assembleGrandMock, RawGrandMockQ } from './builder';

// Grand Mock 14: 45 Qs | Class 11: 23, Class 12: 22 | All 28 chapters (1–2 each)
// Sources: 12 NCERT, 7 Exemplar, 10 NEET PYQ, 9 JEE Main PYQ, 7 JEE Advanced PYQ
// Difficulty: 13 Easy, 20 Medium, 12 Hard

const MOCK_14_ITEMS: RawGrandMockQ[] = [
  // --- NCERT Easy (8: 4 C11, 4 C12) ---
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'What is the SI unit of linear momentum?',
    options: ['kg·m/s²', 'kg·m/s', 'N/s', 'J·s'],
    correctIndex: 1,
    solution: 'Momentum p = mv has units kg·m/s (equivalently N·s).'
  },
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Kepler’s third law (law of periods) states that for planets orbiting the Sun, the square of the orbital period T² is proportional to:',
    options: ['Semi-major axis a', 'a²', 'a³', '1/a²'],
    correctIndex: 2,
    solution: 'Kepler’s harmonic law gives T² ∝ a³, where a is the semi-major axis of the ellipse.'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which thermodynamic process occurs at constant pressure?',
    options: ['Isochoric', 'Isobaric', 'Isothermal', 'Adiabatic'],
    correctIndex: 1,
    solution: 'An isobaric process proceeds at constant pressure (dP = 0), so work done is W = PΔV.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'In a vacuum, what is the speed of ordinary audible sound waves?',
    options: ['330 m/s', '1500 m/s', '3 × 10⁸ m/s', 'Zero (cannot propagate)'],
    correctIndex: 3,
    solution: 'Sound is a mechanical wave requiring a material medium; it cannot travel through a vacuum.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which electrical instrument is designed to measure potential difference accurately without drawing significant current?',
    options: ['Ammeter', 'Galvanometer', 'Voltmeter', 'Transformer'],
    correctIndex: 2,
    solution: 'A voltmeter is connected in parallel and engineered with very high resistance so it draws negligible current.'
  },
  {
    chapterId: 'c12-05',
    chapterTag: 'Magnetism & Matter',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'What is the SI unit of magnetic dipole moment?',
    options: ['A·m', 'A·m²', 'T·m²', 'N·m'],
    correctIndex: 1,
    solution: 'From M = NIA, magnetic dipole moment has SI units A·m² (equivalently J/T).'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which defect of human vision is corrected by wearing concave (diverging) spectacle lenses?',
    options: ['Hypermetropia', 'Myopia (near-sightedness)', 'Presbyopia only', 'Cataract'],
    correctIndex: 1,
    solution: 'In myopia, distant objects focus in front of the retina; concave lenses diverge incoming rays to move the focus back onto the retina.'
  },
  {
    chapterId: 'c12-13',
    chapterTag: 'Nuclei',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Isotopes of the same chemical element always have identical numbers of:',
    options: ['Neutrons', 'Protons', 'Total nucleons', 'Alpha particles'],
    correctIndex: 1,
    solution: 'Isotopes share the same atomic number Z (number of protons) and differ in neutron number N.'
  },

  // --- NCERT Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What is the product 2.5 × 3.42 expressed to the correct number of significant figures?',
    options: ['8.55', '8.6', '8.5', '9'],
    correctIndex: 1,
    solution: '2.5 × 3.42 = 8.55. Since 2.5 has 2 significant figures, rounding to 2 sig figs gives 8.6.'
  },
  {
    chapterId: 'c11-10',
    chapterTag: 'Thermal Properties of Matter',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Statement',
    question: 'Statement I: Cooking utensils often have copper bottoms because copper has very high thermal conductivity.\nStatement II: Wooden handles are attached to pans because wood is a good thermal insulator.',
    options: [
      'Both Statement I and Statement II are correct',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
      'Both Statement I and Statement II are incorrect'
    ],
    correctIndex: 0,
    solution: 'Copper rapidly spreads heat evenly, while wood resists conduction so handles remain safe to touch.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What is the magnitude of the electric field due to a point charge of +4 μC at a distance of 2 m in air? (k = 9 × 10⁹ N·m²/C²)',
    options: ['4.5 × 10³ N/C', '9.0 × 10³ N/C', '1.8 × 10⁴ N/C', '3.6 × 10⁴ N/C'],
    correctIndex: 1,
    solution: 'E = kq/r² = (9 × 10⁹ × 4 × 10⁻⁶) / 4 = 9.0 × 10³ N/C.'
  },
  {
    chapterId: 'c12-12',
    chapterTag: 'Atoms',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Which photon energy corresponds to the transition from n = 4 to n = 2 in a hydrogen atom?',
    options: ['1.89 eV', '2.55 eV', '3.40 eV', '12.75 eV'],
    correctIndex: 1,
    solution: 'E₄ = −13.6/16 = −0.85 eV, E₂ = −3.40 eV. ΔE = E₄ − E₂ = 2.55 eV.'
  },

  // --- Exemplar Easy (2: 1 C11, 1 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Assertion-Reason',
    question: 'Assertion (A): Power is a scalar quantity.\nReason (R): Instantaneous power equals the dot product of force and velocity (P = F · v).',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is not the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true'
    ],
    correctIndex: 0,
    solution: 'The dot product of two vectors is always a scalar quantity, so power is scalar.'
  },
  {
    chapterId: 'c12-08',
    chapterTag: 'Electromagnetic Waves',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which electromagnetic radiation is widely used in night-vision cameras and TV remote controls?',
    options: ['Ultraviolet rays', 'Infrared rays', 'X-rays', 'Gamma rays'],
    correctIndex: 1,
    solution: 'Warm objects radiate strongly in the infrared, and LED remotes emit low-energy IR pulses.'
  },

  // --- Exemplar Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Graph',
    question: 'A velocity-time (v-t) graph is a horizontal straight line above the time axis. This represents:',
    options: [
      'Zero velocity',
      'Uniform positive velocity (zero acceleration)',
      'Uniformly increasing velocity',
      'Negative acceleration'
    ],
    correctIndex: 1,
    solution: 'Constant positive v gives slope dv/dt = 0, meaning uniform motion in the positive direction.'
  },
  {
    chapterId: 'c11-08',
    chapterTag: 'Mechanical Properties of Solids',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'Which elastic modulus characterizes resistance to a change in shape of a solid without altering its volume?',
    options: ['Young’s modulus', 'Bulk modulus', 'Shear modulus (modulus of rigidity)', 'Compressibility'],
    correctIndex: 2,
    solution: 'Shear stress produces angular deformation at constant volume; the ratio to shear strain is shear modulus G.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'An electric field E is always related to electrostatic potential V along the x-axis by:',
    options: ['E_x = +dV/dx', 'E_x = −dV/dx', 'E_x = ∫V dx', 'E_x = V/x²'],
    correctIndex: 1,
    solution: 'The electrostatic field points toward decreasing potential: E_x = −dV/dx.'
  },
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'Why does a photodiode operate under reverse bias when detecting weak light signals?',
    options: [
      'Because forward bias destroys silicon immediately',
      'Because fractional change in minority-carrier reverse current caused by light is much larger and easier to detect',
      'Because reverse bias stops all light absorption',
      'Because resistance vanishes in reverse bias'
    ],
    correctIndex: 1,
    solution: 'In reverse bias, dark current is tiny, so photogenerated electron-hole pairs create a large, easily measured fractional jump in current.'
  },

  // --- Exemplar Hard (1: 1 C11) ---
  {
    chapterId: 'c11-12',
    chapterTag: 'Kinetic Theory',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'The ratio of rms speeds of gas molecules in a gas sample at 127 °C to their rms speed at 27 °C is:',
    options: ['√(4/3)', '√(127/27)', '4/3', '2 : 1'],
    correctIndex: 0,
    solution: 'T₁ = 127 + 273 = 400 K, T₂ = 27 + 273 = 300 K. v_rms(1)/v_rms(2) = √(400/300) = √(4/3).'
  },

  // --- NEET PYQ Easy (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A wheel makes 120 revolutions per minute. What is its frequency in hertz (revolutions per second)?',
    options: ['1 Hz', '2 Hz', '4 Hz', '60 Hz'],
    correctIndex: 1,
    solution: 'f = 120 / 60 = 2 revolutions per second (2 Hz).'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'What is the moment of inertia of a uniform thin hoop (ring) of mass 2 kg and radius 0.5 m about its central perpendicular axis?',
    options: ['0.25 kg·m²', '0.50 kg·m²', '1.00 kg·m²', '2.00 kg·m²'],
    correctIndex: 1,
    solution: 'I = MR² = 2 × (0.5)² = 2 × 0.25 = 0.50 kg·m².'
  },
  {
    chapterId: 'c12-11',
    chapterTag: 'Dual Nature of Radiation & Matter',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'What is the energy (in eV) of a photon having wavelength 310 nm? (Take hc = 1240 eV·nm)',
    options: ['2.0 eV', '3.0 eV', '4.0 eV', '6.0 eV'],
    correctIndex: 2,
    solution: 'E = hc/λ = 1240 / 310 = 4.0 eV.'
  },

  // --- NEET PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A hydraulic press has a small piston of area 10 cm² and a large piston of area 200 cm². What force on the small piston balances a 4000 N weight on the large piston?',
    options: ['100 N', '200 N', '400 N', '800 N'],
    correctIndex: 1,
    solution: 'F₁/A₁ = F₂/A₂ ⇒ F₁ = 4000 × (10/200) = 200 N.'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What is the ratio of time period of a simple pendulum on Earth to its time period on the Moon, given g_moon ≈ g_earth / 6?',
    options: ['1 : 6', '1 : √6', '√6 : 1', '6 : 1'],
    correctIndex: 1,
    solution: 'T ∝ 1/√g ⇒ T_earth / T_moon = √(g_moon / g_earth) = 1 : √6.'
  },
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Which physical quantity has dimensional formula [ML²T⁻²]?',
    options: ['Power', 'Torque', 'Momentum', 'Pressure'],
    correctIndex: 1,
    solution: 'Torque = r × F = [L][MLT⁻²] = [ML²T⁻²] (same dimensional formula as work/energy).'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A solenoid carries current I and produces magnetic field B inside. If both the number of turns per unit length n and current I are doubled, the new magnetic field is:',
    options: ['B', '2B', '4B', '8B'],
    correctIndex: 2,
    solution: 'B = μ₀nI. Doubling both n and I multiplies B by 2 × 2 = 4.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A 50-turn circular coil of radius 0.1 m is placed perpendicular to a magnetic field that reverses direction from +0.2 T to −0.2 T in 0.2 s. What average emf is induced? (Take π = 3.14)',
    options: ['1.57 V', '3.14 V', '6.28 V', '12.56 V'],
    correctIndex: 1,
    solution: 'ΔB = 0.4 T, A = π(0.01) = 0.0314 m². ε = NA(ΔB/Δt) = 50 × 0.0314 × (0.4/0.2) = 50 × 0.0314 × 2 = 3.14 V.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'In a Young’s double slit experiment, the ratio of intensities of bright fringes to dark fringes is 25 : 1. What is the ratio of the amplitudes of the two interfering waves?',
    options: ['2 : 1', '3 : 2', '5 : 1', '25 : 1'],
    correctIndex: 1,
    solution: '√(I_max/I_min) = (a₁ + a₂)/(a₁ − a₂) = 5/1 ⇒ a₁ + a₂ = 5a₁ − 5a₂ ⇒ 4a₁ = 6a₂ ⇒ a₁/a₂ = 3/2.'
  },

  // --- NEET PYQ Hard (1: 1 C12) ---
  {
    chapterId: 'c12-07',
    chapterTag: 'Alternating Current',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'An electric lamp rated 100 V, 100 W is to be run safely from a 200 V rms, 50 Hz AC mains by connecting a pure inductor in series. What inductive reactance X_L is needed?',
    options: ['100 Ω', '141 Ω', '173 Ω', '200 Ω'],
    correctIndex: 2,
    solution: 'Rated current I = 100/100 = 1 A, lamp resistance R = 100 Ω. Required impedance Z = 200/1 = 200 Ω. Thus X_L = √(Z² − R²) = √(40000 − 10000) = √30000 ≈ 173 Ω.'
  },

  // --- JEE Main PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A 2 kg block slides on a rough flat floor (μ_k = 0.25, g = 10 m/s²) with initial speed 5 m/s. How long does friction take to stop the block?',
    options: ['1.0 s', '1.5 s', '2.0 s', '2.5 s'],
    correctIndex: 2,
    solution: 'Deceleration a = μ_k g = 0.25 × 10 = 2.5 m/s². Stopping time t = u/a = 5 / 2.5 = 2.0 s.'
  },
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A planet has twice the density of Earth and twice the radius of Earth. How does its surface gravity g_p compare to Earth’s g?',
    options: ['g_p = g', 'g_p = 2g', 'g_p = 4g', 'g_p = 8g'],
    correctIndex: 2,
    solution: 'g = (4/3)πGρR ∝ ρR. Doubling both ρ and R gives g_p = 2 × 2 × g = 4g.'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What is the work done by 1 mole of an ideal gas expanding isothermally at 300 K from volume V to 10V? (Take R = 8.3 J/(mol·K), ln 10 ≈ 2.30)',
    options: ['2.86 kJ', '4.15 kJ', '5.73 kJ', '8.30 kJ'],
    correctIndex: 2,
    solution: 'W = nRT ln(V₂/V₁) = 1 × 8.3 × 300 × 2.30 = 2490 × 2.30 ≈ 5727 J ≈ 5.73 kJ.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Two large flat non-conducting sheets carry equal positive surface charge density +σ each and face each other parallel. What is the electric field magnitude in the region BETWEEN the two sheets?',
    options: ['Zero', 'σ/(2ε₀)', 'σ/ε₀', '2σ/ε₀'],
    correctIndex: 0,
    solution: 'Between two identical +σ sheets, the two fields σ/(2ε₀) point in opposite directions and cancel completely: E = 0.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A 10 V battery with internal resistance 1 Ω is charged by a 22 V DC charger through a 3 Ω series resistor. What is the charging current?',
    options: ['2 A', '3 A', '4 A', '5.5 A'],
    correctIndex: 1,
    solution: 'I = (V_charger − E)/(R + r) = (22 − 10)/(3 + 1) = 12/4 = 3 A.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A magnifying glass (simple microscope) uses a convex lens of focal length 5 cm. When the final image is formed at the near point D = 25 cm, what is its magnifying power?',
    options: ['5', '6', '10', '25'],
    correctIndex: 1,
    solution: 'M = 1 + D/f = 1 + 25/5 = 1 + 5 = 6.'
  },

  // --- JEE Main PYQ Hard (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A stone is projected vertically upward from the ground at 25 m/s (g = 10 m/s²). What is its total time spent in the air before returning to the ground?',
    options: ['2.5 s', '4.0 s', '5.0 s', '6.25 s'],
    correctIndex: 2,
    solution: 'T = 2u/g = (2 × 25) / 10 = 5.0 s.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A wire of length 2 m vibrates in its 2nd harmonic with wave speed 80 m/s. What is the frequency of vibration?',
    options: ['20 Hz', '40 Hz', '60 Hz', '80 Hz'],
    correctIndex: 1,
    solution: 'For 2nd harmonic, L = λ ⇒ λ = 2 m. Frequency f = v/λ = 80/2 = 40 Hz.'
  },
  {
    chapterId: 'c12-13',
    chapterTag: 'Nuclei',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A nucleus of mass number A = 216 has radius R. What is the mass number of another nucleus whose radius is R/2?',
    options: ['27', '36', '54', '108'],
    correctIndex: 0,
    solution: 'A ∝ R³. Halving R divides A by 2³ = 8 ⇒ A′ = 216 / 8 = 27.'
  },

  // --- JEE Advanced PYQ Hard (7: 3 C11, 4 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A particle of mass m moves in a circle of radius r under a central attractive force F = k/r². What is the ratio of its kinetic energy to the magnitude of its potential energy (|U|)?',
    options: ['1 : 4', '1 : 2', '1 : 1', '2 : 1'],
    correctIndex: 1,
    solution: 'mv²/r = k/r² ⇒ K = (1/2)mv² = k/(2r). Potential energy U = −k/r ⇒ |U| = k/r. Ratio K/|U| = 1 : 2.'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A hollow thin cylindrical shell of mass M and radius R rolls down a rough incline of angle 30° without slipping (g = 10 m/s²). What is its linear acceleration down the incline?',
    options: ['2.5 m/s²', '3.33 m/s²', '4.0 m/s²', '5.0 m/s²'],
    correctIndex: 0,
    solution: 'For a hollow cylinder, I = MR² ⇒ a = g sin 30° / (1 + 1) = 5 / 2 = 2.5 m/s².'
  },
  {
    chapterId: 'c11-10',
    chapterTag: 'Thermal Properties of Matter',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Two identical rods are connected first in series and then in parallel between the same two constant temperatures. What is the ratio of the rate of heat flow in parallel to that in series?',
    options: ['1 : 2', '2 : 1', '4 : 1', '8 : 1'],
    correctIndex: 2,
    solution: 'Let thermal resistance of one rod be R. Series: R_s = 2R. Parallel: R_p = R/2. Heat flow rate H ∝ 1/R ⇒ H_p / H_s = R_s / R_p = 2R / (R/2) = 4 : 1.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Sixty-four identical small water droplets each of capacitance 1 pF coalesce into one single spherical drop. What is the capacitance of the big drop?',
    options: ['4 pF', '8 pF', '16 pF', '64 pF'],
    correctIndex: 0,
    solution: 'R = 64^(1/3) r = 4r. Since capacitance of a sphere C = 4πε₀R ∝ R, C_big = 4 × 1 pF = 4 pF.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A long straight wire carries current I. An electron moves directly TOWARD the wire perpendicularly at speed v. What is the direction of the magnetic force on the electron?',
    options: [
      'Parallel to the wire current I',
      'Antiparallel to the wire current I',
      'Radially outward away from the wire',
      'Zero'
    ],
    correctIndex: 0,
    solution: 'Take wire current I along +z and the electron at +x moving toward the wire (−x). By the right-hand thumb rule, B points along +y. Then F = (−e)(v × B) = (−e)(−x̂ × ŷ) = (−e)(−ẑ) = +eẑ, which is parallel to the wire current I.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A metal aeroplane with wingspan 40 m flies horizontally at 200 m/s in a region where Earth’s vertical magnetic field component is 5 × 10⁻⁵ T. What potential difference is induced between its wingtips?',
    options: ['0.2 V', '0.4 V', '0.8 V', '1.6 V'],
    correctIndex: 1,
    solution: 'ε = B_v l v = (5 × 10⁻⁵) × 40 × 200 = 5 × 10⁻⁵ × 8000 = 0.40 V.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Light of wavelength 500 nm enters a telescope objective lens of diameter 0.25 m. What is the approximate angular limit of resolution (Rayleigh criterion)?',
    options: ['1.22 × 10⁻⁶ rad', '2.44 × 10⁻⁶ rad', '4.88 × 10⁻⁶ rad', '1.22 × 10⁻⁵ rad'],
    correctIndex: 1,
    solution: 'θ = 1.22 λ / D = 1.22 × (5×10⁻⁷) / 0.25 = 1.22 × 2×10⁻⁶ = 2.44 × 10⁻⁶ rad.'
  }
];

export const GRAND_MOCK_14 = assembleGrandMock(14, MOCK_14_ITEMS);
