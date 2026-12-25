import { assembleGrandMock, RawGrandMockQ } from './builder';

// Grand Mock 10: 45 Qs | Class 11: 23, Class 12: 22 | All 28 chapters (1–2 each)
// Sources: 12 NCERT, 7 Exemplar, 10 NEET PYQ, 9 JEE Main PYQ, 7 JEE Advanced PYQ
// Difficulty: 13 Easy, 20 Medium, 12 Hard

const MOCK_10_ITEMS: RawGrandMockQ[] = [
  // --- NCERT Easy (8: 4 C11, 4 C12) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'One parsec (unit of astronomical distance) is approximately equal to how many light-years?',
    options: ['1.26 light-years', '3.26 light-years', '6.26 light-years', '9.46 light-years'],
    correctIndex: 1,
    solution: '1 parsec = 3.08 × 10¹⁶ m ≈ 3.26 light-years.'
  },
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which of the following is a vector quantity?',
    options: ['Electric potential', 'Angular displacement (infinitesimal)', 'Kinetic energy', 'Pressure'],
    correctIndex: 1,
    solution: 'Infinitesimal angular displacement dθ obeys vector addition and is an axial vector; potential, KE, and pressure are scalars.'
  },
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Raindrops take a nearly spherical shape as they fall in air due to:',
    options: ['Viscosity of air', 'Atmospheric pressure', 'Surface tension', 'Buoyant force'],
    correctIndex: 2,
    solution: 'Surface tension minimizes surface area for a given volume; a sphere has the least surface area for a fixed volume.'
  },
  {
    chapterId: 'c11-12',
    chapterTag: 'Kinetic Theory',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'The mean free path λ of gas molecules is inversely proportional to:',
    options: ['Absolute temperature (at fixed density)', 'Molecular number density n', 'Volume V at fixed N', 'Square root of mass'],
    correctIndex: 1,
    solution: 'λ = 1 / (√2 n π d²), so it varies inversely with molecular number density n and collision cross-section.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'What is the angle between an electrostatic field vector and an equipotential surface passing through the same point?',
    options: ['0°', '45°', '90°', '180°'],
    correctIndex: 2,
    solution: 'Because no work is done moving along an equipotential surface, E must always be perpendicular (90°) to it.'
  },
  {
    chapterId: 'c12-05',
    chapterTag: 'Magnetism & Matter',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'The SI unit of magnetic intensity H (magnetising field) is:',
    options: ['Tesla', 'Weber', 'A/m', 'J/T'],
    correctIndex: 2,
    solution: 'From H = nI (turns per metre × current), the SI unit of H is A/m.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'When a light wave travels from air into glass, which property of the wave remains unchanged?',
    options: ['Speed', 'Wavelength', 'Frequency', 'Amplitude'],
    correctIndex: 2,
    solution: 'Frequency is determined solely by the source of light and stays invariant across optical boundaries.'
  },
  {
    chapterId: 'c12-13',
    chapterTag: 'Nuclei',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'In a nuclear fusion reaction (such as in the Sun), light nuclei combine into a heavier nucleus because the product nucleus has:',
    options: [
      'Higher mass per nucleon',
      'Higher binding energy per nucleon',
      'More protons than neutrons always',
      'Lower stability'
    ],
    correctIndex: 1,
    solution: 'Mass defect converts into energy via Δmc², increasing binding energy per nucleon and yielding greater nuclear stability.'
  },

  // --- NCERT Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A 1000 kg car travels at 20 m/s around a banked curve of radius 40 m with zero friction required (g = 10 m/s²). What is the banking angle θ?',
    options: ['30°', '45°', '60°', 'tan⁻¹(0.5)'],
    correctIndex: 1,
    solution: 'tan θ = v²/(rg) = 400 / (40 × 10) = 1 ⇒ θ = 45°.'
  },
  {
    chapterId: 'c11-10',
    chapterTag: 'Thermal Properties of Matter',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Statement',
    question: 'Statement I: Water expands when cooled from 4 °C down to 0 °C (anomalous expansion).\nStatement II: At 4 °C, pure water reaches its maximum density at 1 atm.',
    options: [
      'Both Statement I and Statement II are correct',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
      'Both Statement I and Statement II are incorrect'
    ],
    correctIndex: 0,
    solution: 'Between 0 °C and 4 °C, hydrogen-bonded clusters collapse on warming, giving water its maximum density of ~1000 kg/m³ at 4 °C.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A wire carries a steady current of 2 A. How much total electric charge flows through a cross-section of the wire in 5 minutes?',
    options: ['10 C', '60 C', '300 C', '600 C'],
    correctIndex: 3,
    solution: 'Q = I·t = 2 × (5 × 60) = 600 C.'
  },
  {
    chapterId: 'c12-12',
    chapterTag: 'Atoms',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What is the minimum energy required to excite a hydrogen atom from its ground state (n = 1) to its second excited state (n = 3)?',
    options: ['10.2 eV', '12.09 eV', '12.75 eV', '13.6 eV'],
    correctIndex: 1,
    solution: 'ΔE = E₃ − E₁ = (−13.6/9) − (−13.6) = −1.51 + 13.6 = 12.09 eV.'
  },

  // --- Exemplar Easy (2: 1 C11, 1 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Assertion-Reason',
    question: 'Assertion (A): Average speed of a moving particle over a finite time interval can never be less than the magnitude of its average velocity.\nReason (R): Total path length travelled is always greater than or equal to the magnitude of net displacement.',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is not the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true'
    ],
    correctIndex: 0,
    solution: 'Since distance ≥ |displacement|, dividing both sides by positive elapsed time Δt proves average speed ≥ |average velocity|.'
  },
  {
    chapterId: 'c12-08',
    chapterTag: 'Electromagnetic Waves',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which property of an electromagnetic wave is carried equally by its oscillating electric field and oscillating magnetic field?',
    options: ['Electric charge', 'Average energy density', 'Magnetic monopole moment', 'Rest mass'],
    correctIndex: 1,
    solution: 'In a plane EM wave in vacuum, average electric energy density (1/4)ε₀E₀² equals average magnetic energy density B₀²/(4μ₀).'
  },

  // --- Exemplar Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Graph',
    question: 'A net force F acting on a 2 kg mass along the x-axis stays constant at +6 N from x = 0 to x = 4 m, then drops linearly to 0 N at x = 6 m. Starting from rest, what is the kinetic energy of the mass at x = 6 m?',
    options: ['24 J', '30 J', '36 J', '42 J'],
    correctIndex: 1,
    solution: 'Work = area under F-x graph = rectangle (4×6 = 24 J) + triangle (0.5×2×6 = 6 J) = 30 J = final KE.'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'A girl swinging on a park swing stands up suddenly while passing through the bottom. What happens to the time period of the swing?',
    options: ['Increases', 'Decreases', 'Remains constant', 'Becomes zero'],
    correctIndex: 1,
    solution: 'Standing raises her centre of mass, shortening the effective pendulum length L. Since T = 2π√(L/g), the period decreases.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'An electric dipole is placed in a non-uniform electric field whose magnitude increases along the direction of the dipole moment. The dipole experiences:',
    options: [
      'Both zero force and zero torque',
      'A net force only (zero torque if aligned)',
      'A net torque only (zero force)',
      'Zero net force in all orientations'
    ],
    correctIndex: 1,
    solution: 'When aligned with E (θ = 0°), torque τ = pE sin 0° = 0, while the positive end sits in a stronger field than the negative end, producing a net force.'
  },
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'How does the electrical resistance of a pure intrinsic semiconductor change as its temperature rises?',
    options: ['Increases linearly', 'Decreases significantly', 'Stays constant', 'First increases then drops to zero'],
    correctIndex: 1,
    solution: 'Higher temperature excites exponentially more electrons across the band gap into conduction, boosting carrier density and lowering resistance.'
  },

  // --- Exemplar Hard (1: 1 C11) ---
  {
    chapterId: 'c11-08',
    chapterTag: 'Mechanical Properties of Solids',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'The bulk modulus of water is 2 × 10⁹ N/m². What increase in pressure is required to compress a given volume of water by 0.1%?',
    options: ['2 × 10⁵ Pa', '2 × 10⁶ Pa', '2 × 10⁷ Pa', '2 × 10⁸ Pa'],
    correctIndex: 1,
    solution: 'ΔP = B(ΔV/V) = (2 × 10⁹) × (0.1/100) = 2 × 10⁹ × 10⁻³ = 2 × 10⁶ Pa.'
  },

  // --- NEET PYQ Easy (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A couple consists of two equal and opposite forces of 15 N each separated by a perpendicular distance of 0.4 m. What is the magnitude of the torque of the couple?',
    options: ['3 N·m', '6 N·m', '15 N·m', '37.5 N·m'],
    correctIndex: 1,
    solution: 'Torque of a couple = Force × arm distance = 15 × 0.4 = 6 N·m.'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'For a cyclic thermodynamic process returning to its original state, the net change in internal energy ΔU over one full cycle is:',
    options: ['Equal to heat supplied', 'Equal to work done', 'Zero', 'Always negative'],
    correctIndex: 2,
    solution: 'Internal energy is a state function, so over any closed cycle ΔU = 0 (and hence Q = W).'
  },
  {
    chapterId: 'c12-11',
    chapterTag: 'Dual Nature of Radiation & Matter',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'Light of photon energy 5.0 eV falls on a metallic surface having work function 3.2 eV. What is the stopping potential?',
    options: ['1.8 V', '3.2 V', '5.0 V', '8.2 V'],
    correctIndex: 0,
    solution: 'eV₀ = E − φ₀ = 5.0 − 3.2 = 1.8 eV ⇒ V₀ = 1.8 V.'
  },

  // --- NEET PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A satellite orbits Earth at a distance 4 times the Earth’s radius from the centre of Earth. What is the ratio of its orbital speed to that of a satellite orbiting near the surface?',
    options: ['1 : 4', '1 : 2', '2 : 1', '1 : √2'],
    correctIndex: 1,
    solution: 'v_o = √(GM/r) ∝ 1/√r. At r = 4R, v_o / v_surface = 1/√4 = 1 : 2.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A stretched string produces a fundamental frequency of 200 Hz. What is the frequency of its 3rd overtone?',
    options: ['400 Hz', '600 Hz', '800 Hz', '1000 Hz'],
    correctIndex: 2,
    solution: 'On a string fixed at both ends, the 3rd overtone is the 4th harmonic: f₄ = 4f₁ = 4 × 200 = 800 Hz.'
  },
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'If force F, velocity v, and time T are taken as fundamental units, what are the dimensions of mass?',
    options: ['[F v⁻¹ T]', '[F v T⁻¹]', '[F v⁻¹ T⁻¹]', '[F v T]'],
    correctIndex: 0,
    solution: 'Since F = ma = m(v/T), m = FT/v = [F v⁻¹ T].'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A galvanometer of resistance 20 Ω gives full-scale deflection for 1 mA. What series resistance is required to convert it into a voltmeter of range 0–10 V?',
    options: ['9980 Ω', '10000 Ω', '10020 Ω', '4980 Ω'],
    correctIndex: 0,
    solution: 'R_series = V/I_g − G = 10 / (10⁻³) − 20 = 10000 − 20 = 9980 Ω.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A rectangular loop of area 0.05 m² lies perpendicular to a magnetic field that drops uniformly from 0.8 T to 0.2 T in 0.1 s. What is the induced emf in the loop?',
    options: ['0.15 V', '0.30 V', '0.45 V', '0.60 V'],
    correctIndex: 1,
    solution: 'ε = A |ΔB/Δt| = 0.05 × (0.6 / 0.1) = 0.05 × 6 = 0.30 V.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'The focal length of a convex mirror is 20 cm. What is its radius of curvature?',
    options: ['10 cm', '20 cm', '40 cm', '80 cm'],
    correctIndex: 2,
    solution: 'For spherical mirrors in paraxial approximation, R = 2f = 2 × 20 = 40 cm.'
  },

  // --- NEET PYQ Hard (1: 1 C12) ---
  {
    chapterId: 'c12-07',
    chapterTag: 'Alternating Current',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'An AC circuit has V = 100 sin(100t) V and I = 4 sin(100t − π/3) A. What is the average power consumed by the circuit?',
    options: ['50 W', '100 W', '200 W', '400 W'],
    correctIndex: 1,
    solution: 'P_avg = (V₀I₀/2) cos φ = (100 × 4 / 2) × cos 60° = 200 × 0.5 = 100 W.'
  },

  // --- JEE Main PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A motorboat moving at 12 m/s slows down uniformly at 3 m/s² to stop. How far does it travel before halting?',
    options: ['12 m', '18 m', '24 m', '36 m'],
    correctIndex: 2,
    solution: 's = u²/(2a) = 144 / (2 × 3) = 144 / 6 = 24 m.'
  },
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A capillary tube of radius r shows water rise of 8 cm. If the radius of the capillary tube is doubled to 2r, what will be the new capillary rise?',
    options: ['2 cm', '4 cm', '8 cm', '16 cm'],
    correctIndex: 1,
    solution: 'By Jurin’s law, h = 2T cos θ / (rρg) ∝ 1/r. Doubling r halves height to 4 cm.'
  },
  {
    chapterId: 'c11-12',
    chapterTag: 'Kinetic Theory',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What is the ratio of the average speed v_avg to the rms speed v_rms for molecules of an ideal gas obeying Maxwell-Boltzmann statistics?',
    options: ['√(8/(3π))', '√(2/3)', '√(3π/8)', '√(3/2)'],
    correctIndex: 0,
    solution: 'v_avg = √(8RT/(πM)), v_rms = √(3RT/M). Ratio v_avg/v_rms = √(8/(3π)) ≈ 0.92.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Two infinite parallel flat sheets carry uniform surface charge densities +σ and −σ. What is the electric field magnitude in the region BETWEEN the two sheets?',
    options: ['Zero', 'σ/(2ε₀)', 'σ/ε₀', '2σ/ε₀'],
    correctIndex: 2,
    solution: 'Fields from +σ and −σ point in the same direction between the plates and add: E = σ/(2ε₀) + σ/(2ε₀) = σ/ε₀.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Two capacitors of 6 μF and 12 μF are connected in series across a 90 V battery. What is the voltage drop across the 6 μF capacitor?',
    options: ['30 V', '45 V', '60 V', '90 V'],
    correctIndex: 2,
    solution: 'C_eq = (6×12)/(6+12) = 4 μF. Charge Q = 4 × 90 = 360 μC. Voltage across 6 μF = Q/6 = 360/6 = 60 V.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'In a single-slit diffraction pattern, the width of the central maximum is measured to be 4 mm on a screen 2 m away for λ = 500 nm. What is the width of the slit?',
    options: ['0.25 mm', '0.50 mm', '1.00 mm', '2.00 mm'],
    correctIndex: 1,
    solution: 'Linear width of central maximum W = 2λD/a ⇒ a = 2λD/W = (2 × 5×10⁻⁷ × 2) / (4×10⁻³) = 5×10⁻⁴ m = 0.50 mm.'
  },

  // --- JEE Main PYQ Hard (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A projectile is launched from the ground with velocity v = (15î + 20ĵ) m/s (g = 10 m/s²). What is its horizontal range on flat ground?',
    options: ['30 m', '45 m', '60 m', '75 m'],
    correctIndex: 2,
    solution: 'Time of flight T = 2v_y/g = (2×20)/10 = 4 s. Range R = v_x × T = 15 × 4 = 60 m.'
  },
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A 3 kg block is pushed horizontally against a rough vertical wall (μ_s = 0.5, g = 10 m/s²). What minimum horizontal force F keeps it from sliding down?',
    options: ['30 N', '45 N', '60 N', '90 N'],
    correctIndex: 2,
    solution: 'Normal force N = F. To prevent slipping, μ_s N ≥ mg ⇒ 0.5 F ≥ 30 ⇒ F ≥ 60 N.'
  },
  {
    chapterId: 'c12-13',
    chapterTag: 'Nuclei',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'The decay constant of a radioactive isotope is λ. What is the mean lifetime τ of its nuclei?',
    options: ['λ ln 2', 'ln 2 / λ', '1/λ', '2/λ'],
    correctIndex: 2,
    solution: 'Mean lifetime τ = 1/λ (whereas half-life T_1/2 = ln 2 / λ = τ ln 2).'
  },

  // --- JEE Advanced PYQ Hard (7: 3 C11, 4 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A bead slides smoothly from rest down a frictionless track of height H and enters a vertical circular loop of radius R. What is the minimum height H needed so the bead barely completes the vertical loop without losing contact at the top?',
    options: ['2R', '2.5R', '3R', '4R'],
    correctIndex: 1,
    solution: 'At the top, v_min = √(gR). Energy conservation: mgH = mg(2R) + (1/2)m(gR) ⇒ H = 2.5R.'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A solid disc of mass M and radius R rolls without slipping along a horizontal floor. What fraction of its total kinetic energy is rotational kinetic energy?',
    options: ['1/4', '1/3', '1/2', '2/3'],
    correctIndex: 1,
    solution: 'K_rot = (1/2)(MR²/2)(v/R)² = (1/4)mv². K_trans = (1/2)mv². Fraction = (1/4)/(3/4) = 1/3.'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Two Carnot engines A and B operate in series between 900 K and 300 K with an intermediate reservoir at temperature T. If both engines have equal efficiency, what is T?',
    options: ['450 K', '520 K', '600 K', '650 K'],
    correctIndex: 1,
    solution: 'Equal efficiency gives 1 − T/900 = 1 − 300/T ⇒ T² = 900 × 300 = 270000 ⇒ T = √270000 ≈ 519.6 K ≈ 520 K.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Three resistors of 6 Ω each are connected to form an equilateral triangle. What is the equivalent resistance between any two vertices of the triangle?',
    options: ['2 Ω', '3 Ω', '4 Ω', '6 Ω'],
    correctIndex: 2,
    solution: 'Between two vertices, one 6 Ω resistor is in parallel with two 6 Ω resistors in series (12 Ω): R_eq = (6 × 12)/(6 + 12) = 72/18 = 4 Ω.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Two concentric coplanar circular coils of radii R and 2R carry equal current I in opposite directions. What is the magnitude of the net magnetic field at their common centre?',
    options: ['μ₀I/(4R)', 'μ₀I/(2R)', '3μ₀I/(4R)', 'Zero'],
    correctIndex: 0,
    solution: 'Inner loop: μ₀I/(2R). Outer loop (opposite): μ₀I/(4R). Net field = μ₀I/(2R) − μ₀I/(4R) = μ₀I/(4R).'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A copper ring falls freely with its plane horizontal toward the north pole of a fixed vertical bar magnet placed beneath it. What is the acceleration of the falling ring?',
    options: ['Equal to g', 'Greater than g', 'Less than g', 'Zero always'],
    correctIndex: 2,
    solution: 'By Lenz’s law, induced current creates a north pole on the lower face of the ring, opposing the approaching magnet and reducing acceleration below g.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A plano-convex lens of glass (μ = 1.5) has curved surface radius R = 20 cm. If its flat face is silvered, it behaves like a concave mirror of effective focal length:',
    options: ['10 cm', '20 cm', '30 cm', '40 cm'],
    correctIndex: 1,
    solution: '1/f_lens = (1.5 − 1)/20 = 1/40 ⇒ f_lens = 40 cm. Silvering flat face gives 1/f_eq = 2/f_lens + 1/∞ = 2/40 = 1/20 ⇒ f_eq = 20 cm.'
  }
];

export const GRAND_MOCK_10 = assembleGrandMock(10, MOCK_10_ITEMS);
