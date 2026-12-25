import { assembleGrandMock, RawGrandMockQ } from './builder';

// Grand Mock 1: 45 Qs | Class 11: 23, Class 12: 22 | All 28 chapters (1–2 each)
// Sources: 12 NCERT, 7 Exemplar, 10 NEET PYQ, 9 JEE Main PYQ, 7 JEE Advanced PYQ
// Difficulty: 13 Easy, 20 Medium, 12 Hard

const MOCK_1_ITEMS: RawGrandMockQ[] = [
  // --- NCERT Easy (8: 4 C11, 4 C12) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'The dimensions of Planck constant h match the dimensions of which physical quantity?',
    options: ['Linear momentum', 'Angular momentum', 'Torque', 'Force'],
    correctIndex: 1,
    solution: 'From E = hν, [h] = [E]/[ν] = ML²T⁻² / T⁻¹ = ML²T⁻¹, which equals the dimensions of angular momentum L = mvr.'
  },
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Graph',
    question: 'In a velocity-time (v-t) graph of a particle moving along a straight line, the area enclosed between the curve and the time axis represents:',
    options: ['Acceleration', 'Displacement', 'Rate of change of acceleration', 'Average speed only'],
    correctIndex: 1,
    solution: 'Since v = dx/dt, the signed integral ∫v dt (area between the v-t curve and time axis) gives net displacement.'
  },
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A cricket ball of mass 150 g moving at 12 m/s is stopped by a player in 0.1 s. What is the magnitude of the average force exerted by the ball on the hand?',
    options: ['12 N', '15 N', '18 N', '24 N'],
    correctIndex: 2,
    solution: 'F = |Δp|/Δt = (0.15 kg × 12 m/s) / 0.1 s = 1.8 / 0.1 = 18 N.'
  },
  {
    chapterId: 'c11-08',
    chapterTag: 'Mechanical Properties of Solids',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Within the elastic limit, the slope of the linear region of a longitudinal stress versus longitudinal strain graph equals:',
    options: ['Bulk modulus', 'Shear modulus', 'Young’s modulus', 'Poisson’s ratio'],
    correctIndex: 2,
    solution: 'By Hooke’s law for uniaxial tension/compression, Young’s modulus Y = longitudinal stress / longitudinal strain.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'Two equal point charges of +2 μC each are placed 0.2 m apart in vacuum. What is the electrostatic force between them? (k = 9 × 10⁹ N·m²/C²)',
    options: ['0.45 N', '0.90 N', '1.80 N', '9.00 N'],
    correctIndex: 1,
    solution: 'F = kq₁q₂/r² = (9 × 10⁹ × 4 × 10⁻¹²) / (0.04) = (36 × 10⁻³) / 0.04 = 0.90 N.'
  },
  {
    chapterId: 'c12-05',
    chapterTag: 'Magnetism & Matter',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which of the following magnetic materials has a small, negative magnetic susceptibility (χ < 0)?',
    options: ['Bismuth', 'Aluminium', 'Sodium', 'Soft iron'],
    correctIndex: 0,
    solution: 'Bismuth is diamagnetic, so it is weakly repelled by magnetic fields and has a small negative susceptibility.'
  },
  {
    chapterId: 'c12-08',
    chapterTag: 'Electromagnetic Waves',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'In a plane electromagnetic wave propagating along the +z axis in vacuum, if the electric field points along +x at an instant, the magnetic field points along:',
    options: ['+x direction', '−x direction', '+y direction', '−y direction'],
    correctIndex: 2,
    solution: 'The wave propagates along E × B. Since x̂ × ŷ = ẑ, the magnetic field must point along +y.'
  },
  {
    chapterId: 'c12-12',
    chapterTag: 'Atoms',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'In the Bohr model of the hydrogen atom, the radius of the first orbit is r₀. What is the radius of the third stationary orbit (n = 3)?',
    options: ['3r₀', '6r₀', '9r₀', '27r₀'],
    correctIndex: 2,
    solution: 'For hydrogen-like atoms, rₙ = n²r₀/Z. With Z = 1 and n = 3, r₃ = 9r₀.'
  },

  // --- NCERT Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A pump lifts 600 kg of water per minute from a well 20 m deep and ejects it horizontally at negligible speed. Take g = 10 m/s². What is the minimum power of the pump?',
    options: ['1.0 kW', '2.0 kW', '3.0 kW', '12.0 kW'],
    correctIndex: 1,
    solution: 'P = mgh/t = (600 × 10 × 20) / 60 = 2000 W = 2.0 kW.'
  },
  {
    chapterId: 'c11-10',
    chapterTag: 'Thermal Properties of Matter',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Statement',
    question: 'Statement I: Two bodies in thermal equilibrium with a third body are in thermal equilibrium with each other.\nStatement II: During melting of pure ice at 1 atm, heat supplied increases the average kinetic energy of water molecules.',
    options: [
      'Both Statement I and Statement II are correct',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
      'Both Statement I and Statement II are incorrect'
    ],
    correctIndex: 1,
    solution: 'Statement I is the Zeroth Law of Thermodynamics (correct). During melting, temperature stays constant, so latent heat increases potential energy rather than average kinetic energy (Statement II is incorrect).'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A cell of emf 2 V and internal resistance 0.5 Ω is connected across an external resistor of 3.5 Ω. What is the terminal potential difference across the cell?',
    options: ['1.50 V', '1.75 V', '1.85 V', '2.00 V'],
    correctIndex: 1,
    solution: 'I = E/(R + r) = 2/(3.5 + 0.5) = 0.5 A. Terminal voltage V = IR = 0.5 × 3.5 = 1.75 V.'
  },
  {
    chapterId: 'c12-13',
    chapterTag: 'Nuclei',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'If the radius of the ²⁷Al nucleus is 3.6 fm, what is the approximate radius of the ¹²⁵Te nucleus?',
    options: ['4.8 fm', '6.0 fm', '7.2 fm', '8.4 fm'],
    correctIndex: 1,
    solution: 'R ∝ A¹/³ ⇒ R₂/R₁ = (125/27)¹/³ = 5/3. Therefore R₂ = 3.6 × (5/3) = 6.0 fm.'
  },

  // --- Exemplar Easy (2: 1 C11, 1 C12) ---
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Assertion-Reason',
    question: 'Assertion (A): The magnitude of the sum of two vectors can be smaller than the magnitude of either vector.\nReason (R): Vector addition depends on the angle between the two vectors.',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is not the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true'
    ],
    correctIndex: 0,
    solution: '|A + B| = √(A² + B² + 2AB cos θ). When θ is obtuse (e.g., close to 180°), cos θ < 0 makes |A + B| smaller than either vector.'
  },
  {
    chapterId: 'c12-11',
    chapterTag: 'Dual Nature of Radiation & Matter',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Graph',
    question: 'In a photoelectric experiment, the stopping potential V₀ is plotted against the frequency ν of incident light. The slope of the straight line equals:',
    options: ['h/e', 'he', 'e/h', 'φ₀/e'],
    correctIndex: 0,
    solution: 'Einstein’s equation gives eV₀ = hν − φ₀ ⇒ V₀ = (h/e)ν − φ₀/e, so the slope is h/e.'
  },

  // --- Exemplar Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A liquid droplet of radius R breaks into 27 identical smaller droplets of radius r at constant temperature. If surface tension is T, the increase in surface energy is:',
    options: ['4πR²T', '8πR²T', '12πR²T', '24πR²T'],
    correctIndex: 1,
    solution: 'Volume conservation: 27r³ = R³ ⇒ r = R/3. New area = 27 × 4π(R/3)² = 3 × 4πR². Increase ΔA = 2 × 4πR² = 8πR², so ΔU = 8πR²T.'
  },
  {
    chapterId: 'c11-12',
    chapterTag: 'Kinetic Theory',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'Two vessels of equal volume contain H₂ and O₂ at the same temperature and pressure. The ratio of rms speeds v_rms(H₂) / v_rms(O₂) is:',
    options: ['1 : 4', '2 : 1', '4 : 1', '16 : 1'],
    correctIndex: 2,
    solution: 'v_rms = √(3RT/M). At the same T, v_rms(H₂)/v_rms(O₂) = √(32/2) = √16 = 4 : 1.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'A parallel-plate capacitor is charged and then disconnected from the battery. If the separation between its plates is doubled, the electrostatic energy stored becomes:',
    options: ['One-fourth', 'Half', 'Double', 'Four times'],
    correctIndex: 2,
    solution: 'Charge Q stays constant when disconnected. Capacitance C = ε₀A/d becomes C/2. Energy U = Q²/(2C) doubles.'
  },
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Statement',
    question: 'Statement I: An n-type semiconductor is electrically neutral.\nStatement II: In an intrinsic semiconductor at absolute zero (0 K), the conduction band is completely empty.',
    options: [
      'Both Statement I and Statement II are correct',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
      'Both Statement I and Statement II are incorrect'
    ],
    correctIndex: 0,
    solution: 'Donor atoms are neutral before donating an electron, so n-type semiconductor remains electrically neutral overall. At 0 K, no covalent bonds break, leaving the conduction band empty.'
  },

  // --- Exemplar Hard (1: 1 C11) ---
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A monoatomic ideal gas (γ = 5/3) expands adiabatically so that its volume becomes 8 times its initial volume. If the initial temperature is 400 K, the final temperature is:',
    options: ['50 K', '100 K', '150 K', '200 K'],
    correctIndex: 1,
    solution: 'For an adiabatic process, TV^(γ−1) = constant. γ − 1 = 2/3. T₂ = 400 × (1/8)^(2/3) = 400 × (1/4) = 100 K.'
  },

  // --- NEET PYQ Easy (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'At what depth below the Earth’s surface does the acceleration due to gravity become one-fourth of its value at the surface? (Earth radius = R)',
    options: ['R/4', 'R/2', '3R/4', '3R/8'],
    correctIndex: 2,
    solution: 'g_d = g(1 − d/R). Setting g/4 = g(1 − d/R) gives d/R = 3/4 ⇒ d = 3R/4.'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'For a particle executing simple harmonic motion with amplitude A, the phase difference between its displacement and acceleration is:',
    options: ['0', 'π/4', 'π/2', 'π'],
    correctIndex: 3,
    solution: 'x = A sin(ωt) and a = −ω²A sin(ωt) = ω²A sin(ωt + π). Thus the phase difference is π radians.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'Two thin lenses of powers +6 D and −2 D are kept in contact. What is the focal length of the combination?',
    options: ['+25 cm', '−25 cm', '+50 cm', '+12.5 cm'],
    correctIndex: 0,
    solution: 'P_net = P₁ + P₂ = 6 − 2 = +4 D. Focal length f = 1/P = 1/4 m = +25 cm.'
  },

  // --- NEET PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A physical quantity X = a³b² / (√c · d). The percentage errors in a, b, c, and d are 1%, 2%, 4%, and 3% respectively. The maximum percentage error in X is:',
    options: ['9%', '11%', '12%', '14%'],
    correctIndex: 2,
    solution: '%ΔX = 3(%Δa) + 2(%Δb) + (1/2)(%Δc) + (%Δd) = 3(1) + 2(2) + 0.5(4) + 3 = 3 + 4 + 2 + 3 = 12%.'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'The ratio of the radii of gyration of a solid sphere and a solid cylinder of the same radius R about their respective central axes is:',
    options: ['√(2/5)', '√(4/5)', '√(5/4)', '√(2/3)'],
    correctIndex: 1,
    solution: 'Solid sphere: I = (2/5)MR² ⇒ k₁ = R√(2/5). Solid cylinder: I = (1/2)MR² ⇒ k₂ = R√(1/2). Ratio k₁/k₂ = √(4/5).'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A closed organ pipe and an open organ pipe of lengths L_c and L_o respectively have the same fundamental frequency. What is the ratio L_c : L_o?',
    options: ['1 : 1', '1 : 2', '2 : 1', '1 : 4'],
    correctIndex: 1,
    solution: 'f_closed = v/(4L_c), f_open = v/(2L_o). Equating gives 4L_c = 2L_o ⇒ L_c : L_o = 1 : 2.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A proton and an alpha particle enter a uniform magnetic field perpendicularly with the same kinetic energy. The ratio of radii of their circular paths r_p : r_α is:',
    options: ['1 : 1', '1 : 2', '2 : 1', '1 : 4'],
    correctIndex: 0,
    solution: 'r = √(2mK)/(qB). For proton: √m / e. For alpha: √(4m) / (2e) = √m / e. Hence r_p : r_α = 1 : 1.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'The magnetic flux linked with a coil of resistance 5 Ω varies as Φ(t) = (3t² + 4t + 2) Wb. What is the magnitude of induced current at t = 2 s?',
    options: ['2.4 A', '3.2 A', '4.0 A', '6.0 A'],
    correctIndex: 1,
    solution: 'ε = |dΦ/dt| = |6t + 4|. At t = 2 s, ε = 16 V. Induced current I = ε/R = 16/5 = 3.2 A.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'In Young’s double slit experiment, the ratio of intensities of two coherent waves is 9 : 1. What is the ratio of maximum intensity to minimum intensity in the interference pattern?',
    options: ['2 : 1', '3 : 1', '4 : 1', '9 : 1'],
    correctIndex: 2,
    solution: 'Amplitude ratio a₁/a₂ = √(9/1) = 3/1. I_max/I_min = ((3 + 1)/(3 − 1))² = (4/2)² = 4 : 1.'
  },

  // --- NEET PYQ Hard (1: 1 C12) ---
  {
    chapterId: 'c12-07',
    chapterTag: 'Alternating Current',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'In a series LCR circuit connected to a 200 V rms AC source, the voltage across R is 120 V and the inductive reactance is twice the capacitive reactance (X_L = 2X_C). What is the rms voltage across the capacitor?',
    options: ['80 V', '120 V', '160 V', '200 V'],
    correctIndex: 2,
    solution: 'V² = V_R² + (V_L − V_C)². Since V_L = 2V_C, V_L − V_C = V_C. Thus 200² = 120² + V_C² ⇒ V_C = √(40000 − 14400) = √25600 = 160 V.'
  },

  // --- JEE Main PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A particle moves from rest with constant acceleration for time t. It covers distance s₁ in the first half of time (t/2) and distance s₂ in the second half. The ratio s₂ / s₁ is:',
    options: ['2', '3', '4', '5'],
    correctIndex: 1,
    solution: 's₁ = (1/2)a(t/2)² = at²/8. Total distance in t is at²/2 = 4s₁. Thus s₂ = 4s₁ − s₁ = 3s₁ ⇒ s₂/s₁ = 3.'
  },
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A block of mass 4 kg rests on a rough horizontal floor (μ_s = 0.5, μ_k = 0.4). A horizontal force of 16 N is applied to it (g = 10 m/s²). The friction force acting on the block is:',
    options: ['12 N', '16 N', '20 N', '24 N'],
    correctIndex: 1,
    solution: 'Maximum static friction f_s(max) = μ_s mg = 0.5 × 4 × 10 = 20 N. Since applied force 16 N < 20 N, the block stays at rest and static friction matches it: f = 16 N.'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Graph',
    question: 'An ideal gas is taken through a cyclic process shown as a clockwise triangle on a P-V diagram with vertices (1 L, 2 atm), (5 L, 2 atm), and (5 L, 6 atm). The net work done by the gas in one cycle is (1 L·atm ≈ 101 J):',
    options: ['404 J', '808 J', '1616 J', '2424 J'],
    correctIndex: 1,
    solution: 'Area of triangle = (1/2) × base × height = (1/2) × (5 − 1) × (6 − 2) = 8 L·atm. Clockwise cycle means positive work ≈ 8 × 101 = 808 J.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A point charge +q is placed at the centre of a cube of side a. What is the electric flux passing through one face of the cube?',
    options: ['q/ε₀', 'q/(4ε₀)', 'q/(6ε₀)', 'q/(8ε₀)'],
    correctIndex: 2,
    solution: 'By Gauss’s law, total flux through all 6 faces is q/ε₀. By symmetry, flux through each face is q/(6ε₀).'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A uniform wire of resistance 16 Ω is bent to form a closed square loop. What is the equivalent resistance between two diagonally opposite corners of the square?',
    options: ['2 Ω', '4 Ω', '8 Ω', '16 Ω'],
    correctIndex: 1,
    solution: 'Each side has resistance 16/4 = 4 Ω. Between diagonally opposite corners, two paths of 8 Ω each are in parallel: R_eq = (8 × 8)/(8 + 8) = 4 Ω.'
  },
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'If inputs A and B are fed to a NAND gate and its output is connected to both inputs of another NAND gate, the combined circuit behaves as:',
    options: ['AND gate', 'OR gate', 'NOR gate', 'XOR gate'],
    correctIndex: 0,
    solution: 'First NAND gives (A·B)′. A NAND gate with shorted inputs acts as a NOT gate, giving ((A·B)′)′ = A·B, which is an AND gate.'
  },

  // --- JEE Main PYQ Hard (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A 2 kg body moves along a straight line under a power source delivering constant power P = 18 W. Starting from rest, what distance does it cover in the first 2 seconds?',
    options: ['4 m', '6 m', '8 m', '12 m'],
    correctIndex: 2,
    solution: 'K = Pt ⇒ (1/2)mv² = Pt ⇒ v = √(2Pt/m) = √(18t) = 3√2 t^(1/2). Distance s = ∫₀² 3√2 t^(1/2) dt = 3√2 × (2/3) × 2^(3/2) = 2√2 × 2√2 = 8 m.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A string fixed at both ends vibrates in its 3rd harmonic with amplitude 2 cm. The standing wave equation is y(x, t) = 0.02 sin(3πx) cos(60πt) in SI units. What is the length of the string?',
    options: ['0.5 m', '1.0 m', '1.5 m', '2.0 m'],
    correctIndex: 1,
    solution: 'For the 3rd harmonic, k = 3π/L. Comparing with 3πx gives 3π/L = 3π ⇒ L = 1.0 m.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A thin equiconvex glass lens (μ = 1.5) of focal length 20 cm in air is completely immersed in water (μ_w = 4/3). What is its new focal length in water?',
    options: ['40 cm', '60 cm', '80 cm', '100 cm'],
    correctIndex: 2,
    solution: '1/f_air = (1.5 − 1)(2/R) = 1/R ⇒ R = 20 cm. In water, 1/f_w = (1.5/(4/3) − 1)(2/R) = (1/8)(2/20) = 1/80 ⇒ f_w = 80 cm.'
  },

  // --- JEE Advanced PYQ Hard (7: 3 C11, 4 C12) ---
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A uniform solid sphere rolls without slipping down a rough incline of angle 30° from rest. Taking g = 10 m/s², what is the linear acceleration of its centre of mass?',
    options: ['2.50 m/s²', '3.57 m/s²', '4.25 m/s²', '5.00 m/s²'],
    correctIndex: 1,
    solution: 'a = g sin θ / (1 + I/MR²). For a solid sphere, I/MR² = 2/5, so a = (10 × 0.5) / (1 + 0.4) = 5 / 1.4 ≈ 3.57 m/s².'
  },
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A wide open tank holds water to a depth of 10 m. A small orifice is pierced 2.0 m below the top water surface. Neglecting viscosity, the horizontal distance from the tank wall where the water jet hits the level ground is:',
    options: ['4.0 m', '6.0 m', '8.0 m', '10.0 m'],
    correctIndex: 2,
    solution: 'Torricelli range R = 2√[h(H − h)] = 2√[2 × (10 − 2)] = 2√16 = 8.0 m.'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Conceptual',
    question: 'A simple pendulum of length L hangs inside an elevator accelerating upward with constant acceleration g/3. Compared to its stationary time period T₀, the new time period is:',
    options: ['(√3/2) T₀', '(2/√3) T₀', '(√3/4) T₀', '(3/4) T₀'],
    correctIndex: 0,
    solution: 'Effective gravity g_eff = g + g/3 = 4g/3. T = 2π√(L/g_eff) = T₀√(3/4) = (√3/2)T₀.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A 4 μF capacitor charged to 100 V is disconnected and connected in parallel to an uncharged 6 μF capacitor. How much electrostatic energy is lost as heat/sparks during redistribution?',
    options: ['6 mJ', '10 mJ', '12 mJ', '20 mJ'],
    correctIndex: 2,
    solution: 'ΔU = (1/2) [C₁C₂/(C₁ + C₂)] (V₁ − V₂)² = 0.5 × (4×6/10)×10⁻⁶ × 100² = 0.5 × 2.4 × 10⁻⁶ × 10⁴ = 1.2 × 10⁻² J = 12 mJ.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A proton moves with velocity v = 2 × 10⁶ m/s parallel to a long straight wire carrying current I = 10 A, at a perpendicular distance r = 0.04 m. What is the magnitude of the magnetic force on the proton? (μ₀ = 4π × 10⁻⁷ T·m/A, e = 1.6 × 10⁻¹⁹ C)',
    options: ['8.0 × 10⁻¹⁸ N', '1.6 × 10⁻¹⁷ N', '3.2 × 10⁻¹⁷ N', '6.4 × 10⁻¹⁷ N'],
    correctIndex: 1,
    solution: 'B = μ₀I/(2πr) = (2 × 10⁻⁷ × 10)/0.04 = 5 × 10⁻⁵ T, perpendicular to v. F = evB = 1.6×10⁻¹⁹ × 2×10⁶ × 5×10⁻⁵ = 1.6 × 10⁻¹⁷ N.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A metallic rod of length 1.0 m rotates in a horizontal plane about one end at constant angular speed ω = 10 rad/s in a uniform vertical magnetic field B = 0.4 T. The potential difference between its two ends is:',
    options: ['1.0 V', '2.0 V', '4.0 V', '8.0 V'],
    correctIndex: 1,
    solution: 'Motional emf of a rotating rod about one end is ε = (1/2)BωL² = 0.5 × 0.4 × 10 × 1² = 2.0 V.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'In a Young’s double slit experiment using λ = 600 nm, a thin transparent mica sheet (μ = 1.5) of thickness 2.4 μm is placed in front of one slit. How many fringes does the central maximum shift?',
    options: ['1 fringe', '2 fringes', '3 fringes', '4 fringes'],
    correctIndex: 1,
    solution: 'Path difference introduced = (μ − 1)t = 0.5 × 2.4 μm = 1.2 μm. Shift in number of fringes = Δx/λ = 1.2 μm / 0.6 μm = 2 fringes.'
  }
];

export const GRAND_MOCK_1 = assembleGrandMock(1, MOCK_1_ITEMS);
