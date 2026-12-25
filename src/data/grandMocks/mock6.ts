import { assembleGrandMock, RawGrandMockQ } from './builder';

// Grand Mock 6: 45 Qs | Class 11: 23, Class 12: 22 | All 28 chapters (1–2 each)
// Sources: 12 NCERT, 7 Exemplar, 10 NEET PYQ, 9 JEE Main PYQ, 7 JEE Advanced PYQ
// Difficulty: 13 Easy, 20 Medium, 12 Hard

const MOCK_6_ITEMS: RawGrandMockQ[] = [
  // --- NCERT Easy (8: 4 C11, 4 C12) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which pair of physical quantities has identical dimensional formulas?',
    options: [
      'Work and Power',
      'Impulse and Linear momentum',
      'Force and Energy',
      'Pressure and Surface tension'
    ],
    correctIndex: 1,
    solution: 'Impulse J = F·Δt has dimensions [MLT⁻¹], which matches linear momentum p = mv = [MLT⁻¹].'
  },
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'The acceleration due to gravity on Earth’s surface is g. If Earth were to shrink to half its radius without changing its mass, the surface gravity would become:',
    options: ['g/2', 'g', '2g', '4g'],
    correctIndex: 3,
    solution: 'g = GM/R². Halving R while keeping M constant increases g by a factor of 2² = 4.'
  },
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'The SI unit of dynamic viscosity (coefficient of viscosity η) is:',
    options: ['N·m/s', 'Pa·s', 'N/m²', 'J·s/m'],
    correctIndex: 1,
    solution: 'From viscous stress τ = η(dv/dx), [η] = Pa / (s⁻¹) = Pa·s (also kg/(m·s)).'
  },
  {
    chapterId: 'c11-12',
    chapterTag: 'Kinetic Theory',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'In the kinetic theory of gases, the pressure exerted by an ideal gas of density ρ and mean square speed ⟨v²⟩ is:',
    options: ['ρ⟨v²⟩', '(1/2)ρ⟨v²⟩', '(1/3)ρ⟨v²⟩', '(2/3)ρ⟨v²⟩'],
    correctIndex: 2,
    solution: 'By kinetic theory derivation, P = (1/3)ρ v_rms² = (1/3)ρ⟨v²⟩.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'What is the value of the electrostatic force constant k = 1/(4πε₀) in SI units?',
    options: ['8.85 × 10⁻¹² N·m²/C²', '9 × 10⁹ N·m²/C²', '1.6 × 10⁻¹⁹ N·m²/C²', '6.67 × 10⁻¹¹ N·m²/C²'],
    correctIndex: 1,
    solution: 'In vacuum, 1/(4πε₀) ≈ 8.99 × 10⁹ ≈ 9 × 10⁹ N·m²/C².'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'A current-carrying conductor placed parallel to a uniform magnetic field experiences a magnetic force equal to:',
    options: ['BIL', 'BIL/2', 'Zero', '2BIL'],
    correctIndex: 2,
    solution: 'F = BIL sin θ. For parallel orientation θ = 0° or 180°, sin θ = 0, so F = 0.'
  },
  {
    chapterId: 'c12-08',
    chapterTag: 'Electromagnetic Waves',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'In vacuum, the speed of electromagnetic waves depends on permittivity ε₀ and permeability μ₀ as:',
    options: ['c = √(μ₀ε₀)', 'c = 1/(μ₀ε₀)', 'c = 1/√(μ₀ε₀)', 'c = μ₀/ε₀'],
    correctIndex: 2,
    solution: 'Maxwell’s equations yield c = 1/√(μ₀ε₀) ≈ 3 × 10⁸ m/s.'
  },
  {
    chapterId: 'c12-13',
    chapterTag: 'Nuclei',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'How many neutrons are present in a nucleus of ²³⁵₉₂U?',
    options: ['92', '143', '235', '327'],
    correctIndex: 1,
    solution: 'Neutron number N = A − Z = 235 − 92 = 143.'
  },

  // --- NCERT Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A 60 kg person stands on a weighing scale inside an elevator accelerating downward at 2 m/s² (g = 10 m/s²). What reading does the scale show in newtons?',
    options: ['480 N', '540 N', '600 N', '720 N'],
    correctIndex: 0,
    solution: 'Apparent weight N = m(g − a) = 60(10 − 2) = 480 N.'
  },
  {
    chapterId: 'c11-10',
    chapterTag: 'Thermal Properties of Matter',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Statement',
    question: 'Statement I: Sea breeze blows from sea toward land during the daytime.\nStatement II: Land has a lower specific heat capacity than water, so it heats up faster during the day.',
    options: [
      'Both Statement I and Statement II are correct',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
      'Both Statement I and Statement II are incorrect'
    ],
    correctIndex: 0,
    solution: 'Because land has lower specific heat, it warms faster, causing air above it to rise and cooler air from the sea to rush in as a sea breeze.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A steady current of 3.2 A flows through a copper wire. How many electrons cross any perpendicular cross-section of the wire in 1 second? (e = 1.6 × 10⁻¹⁹ C)',
    options: ['2 × 10¹⁸', '2 × 10¹⁹', '3.2 × 10¹⁹', '5 × 10¹⁹'],
    correctIndex: 1,
    solution: 'n = I·t/e = (3.2 × 1) / (1.6 × 10⁻¹⁹) = 2 × 10¹⁹ electrons.'
  },
  {
    chapterId: 'c12-12',
    chapterTag: 'Atoms',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'According to Bohr’s quantization postulate, what is the angular momentum of an electron in the fourth stationary orbit (n = 4) of hydrogen?',
    options: ['h/π', '2h/π', '3h/π', '4h/π'],
    correctIndex: 1,
    solution: 'L = nh/(2π). For n = 4, L = 4h/(2π) = 2h/π.'
  },

  // --- Exemplar Easy (2: 1 C11, 1 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Assertion-Reason',
    question: 'Assertion (A): The work done by gravity on a satellite completing one full circular orbit around Earth is zero.\nReason (R): The gravitational force on the satellite always acts perpendicular to its instantaneous velocity.',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is not the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true'
    ],
    correctIndex: 0,
    solution: 'In a circular orbit, force is purely centripetal (radial) and perpendicular to tangential velocity, so dW = F·ds = 0 everywhere.'
  },
  {
    chapterId: 'c12-05',
    chapterTag: 'Magnetism & Matter',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Above the Curie temperature, a ferromagnetic material behaves as a:',
    options: ['Diamagnetic material', 'Paramagnetic material', 'Superconductor', 'Perfect insulator'],
    correctIndex: 1,
    solution: 'Thermal agitation destroys aligned magnetic domains above the Curie temperature, converting ferromagnets into paramagnets.'
  },

  // --- Exemplar Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'If |A + B| = |A − B| for two non-zero vectors A and B, what is the angle between A and B?',
    options: ['0°', '45°', '60°', '90°'],
    correctIndex: 3,
    solution: 'Squaring gives A² + B² + 2AB cos θ = A² + B² − 2AB cos θ ⇒ 4AB cos θ = 0 ⇒ θ = 90°.'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Graph',
    question: 'For a particle performing linear SHM along the x-axis, the acceleration-displacement (a-x) graph is:',
    options: [
      'A parabola opening upward',
      'A straight line through the origin with negative slope',
      'A circle centred at the origin',
      'A straight line with positive slope'
    ],
    correctIndex: 1,
    solution: 'Since a = −ω²x, plotting a vs x gives a straight line passing through the origin with negative slope −ω².'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Two equal charges +q are placed at the two base corners of an equilateral triangle of side a. What is the electrostatic potential at the third corner?',
    options: ['Zero', 'kq/a', '2kq/a', '√3 kq/a'],
    correctIndex: 2,
    solution: 'Electric potential is a scalar: V = kq/a + kq/a = 2kq/a.'
  },
  {
    chapterId: 'c12-11',
    chapterTag: 'Dual Nature of Radiation & Matter',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'In a photoelectric setup with incident light above threshold frequency, doubling the intensity of incident light while keeping frequency constant:',
    options: [
      'Doubles maximum kinetic energy of photoelectrons',
      'Doubles stopping potential',
      'Doubles the saturation photoelectric current',
      'Halves the work function of the metal'
    ],
    correctIndex: 2,
    solution: 'Intensity controls photon flux per second (hence number of emitted electrons and saturation current), while frequency controls K_max and stopping potential.'
  },

  // --- Exemplar Hard (1: 1 C11) ---
  {
    chapterId: 'c11-08',
    chapterTag: 'Mechanical Properties of Solids',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A brass rod of length 1 m and area 2 cm² is clamped rigidly at both ends at 20 °C. If cooled to 0 °C (α = 2 × 10⁻⁵ /°C, Y = 10¹¹ N/m²), what thermal tension develops in the rod?',
    options: ['4000 N', '6000 N', '8000 N', '12000 N'],
    correctIndex: 2,
    solution: 'Thermal stress = YαΔT = 10¹¹ × (2×10⁻⁵) × 20 = 4 × 10⁷ N/m². Force F = stress × A = (4×10⁷) × (2×10⁻⁴) = 8000 N.'
  },

  // --- NEET PYQ Easy (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A ball is thrown vertically upward with velocity 20 m/s (g = 10 m/s²). What is the maximum height it reaches?',
    options: ['10 m', '15 m', '20 m', '40 m'],
    correctIndex: 2,
    solution: 'H = u²/(2g) = 20² / 20 = 400 / 20 = 20 m.'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which thermodynamic variable is an intensive property?',
    options: ['Internal energy', 'Volume', 'Mass', 'Temperature'],
    correctIndex: 3,
    solution: 'Intensive properties do not depend on the size or amount of the system; temperature is intensive while U, V, and m are extensive.'
  },
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'In a reverse-biased silicon p-n junction diode, the very small reverse saturation current is due mainly to:',
    options: ['Majority carriers', 'Minority carriers', 'Bound valence electrons only', 'Donor nuclei'],
    correctIndex: 1,
    solution: 'Reverse bias blocks majority carriers across the widened depletion zone while sweeping thermally generated minority carriers across.'
  },

  // --- NEET PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A solid cylinder of mass 4 kg and radius 0.5 m rolls without slipping along a level floor with translational speed 2 m/s. What is its total kinetic energy?',
    options: ['8 J', '10 J', '12 J', '16 J'],
    correctIndex: 2,
    solution: 'For a solid cylinder, K_total = (1/2)mv²(1 + I/mR²) = 0.5×4×4×(1 + 1/2) = 8 × 1.5 = 12 J.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'An open organ pipe of length 0.5 m vibrates in its fundamental mode in air where speed of sound is 340 m/s. What is its fundamental frequency?',
    options: ['170 Hz', '340 Hz', '510 Hz', '680 Hz'],
    correctIndex: 1,
    solution: 'For an open pipe, f₁ = v/(2L) = 340 / (2 × 0.5) = 340 Hz.'
  },
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A screw gauge has a pitch of 0.5 mm and 50 divisions on its circular scale. What is its least count?',
    options: ['0.001 mm', '0.005 mm', '0.01 mm', '0.05 mm'],
    correctIndex: 2,
    solution: 'Least count = Pitch / Circular scale divisions = 0.5 mm / 50 = 0.01 mm.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A current in a coil of self-inductance 2 H changes linearly from 5 A to 1 A in 0.2 s. What is the magnitude of induced emf across the coil?',
    options: ['10 V', '20 V', '40 V', '80 V'],
    correctIndex: 2,
    solution: 'ε = L|ΔI/Δt| = 2 × (4 / 0.2) = 2 × 20 = 40 V.'
  },
  {
    chapterId: 'c12-07',
    chapterTag: 'Alternating Current',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'In a purely inductive AC circuit connected to a 200 V rms, 50 Hz source, if inductance L = 1/π H, what is the rms current?',
    options: ['1 A', '2 A', '4 A', '5 A'],
    correctIndex: 1,
    solution: 'X_L = 2πfL = 2π × 50 × (1/π) = 100 Ω. Current I_rms = V_rms / X_L = 200 / 100 = 2 A.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A biconvex lens of glass (μ = 1.5) has equal radii of curvature of 30 cm each. What is its focal length in air?',
    options: ['15 cm', '20 cm', '30 cm', '60 cm'],
    correctIndex: 2,
    solution: '1/f = (μ − 1)(1/R₁ − 1/R₂) = 0.5 × (1/30 + 1/30) = 0.5 × (2/30) = 1/30 ⇒ f = 30 cm.'
  },

  // --- NEET PYQ Hard (1: 1 C12) ---
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'In Young’s double slit experiment, the maximum intensity on the screen is I₀. What is the intensity at a point where the path difference is λ/6?',
    options: ['I₀/4', 'I₀/2', '3I₀/4', 'I₀'],
    correctIndex: 2,
    solution: 'Phase difference φ = (2π/λ)(λ/6) = π/3 (60°). I = I₀ cos²(φ/2) = I₀ cos²(30°) = 3I₀/4.'
  },

  // --- JEE Main PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'The position of a particle along a straight line is given by x(t) = 2t³ − 9t² + 12t + 5 (in metres). At what time t > 0 is the particle instantaneously at rest for the FIRST time?',
    options: ['0.5 s', '1.0 s', '2.0 s', '3.0 s'],
    correctIndex: 1,
    solution: 'v(t) = dx/dt = 6t² − 18t + 12 = 6(t − 1)(t − 2) = 0. Thus it stops first at t = 1.0 s (and again at 2.0 s).'
  },
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A 5 kg body moving at 4 m/s is acted on by a constant retarding force of 10 N. How far does it travel before coming to rest?',
    options: ['2 m', '4 m', '6 m', '8 m'],
    correctIndex: 1,
    solution: 'Deceleration a = 10/5 = 2 m/s². Distance s = v²/(2a) = 16/4 = 4 m.'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Graph',
    question: 'On a P-V diagram, a gas is compressed isothermally at temperature T from volume 4V to V. If the number of moles is n, the work done ON the gas is:',
    options: ['nRT ln 2', '2 nRT ln 2', '3 nRT', '4 nRT'],
    correctIndex: 1,
    solution: 'W_on = nRT ln(V_i/V_f) = nRT ln(4) = 2 nRT ln 2.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'An infinite uniform line charge produces an electric field of 9 × 10⁴ N/C at a radial distance of 2 cm. What is its linear charge density λ? (1/(4πε₀) = 9 × 10⁹ N·m²/C²)',
    options: ['0.1 μC/m', '0.2 μC/m', '0.5 μC/m', '1.0 μC/m'],
    correctIndex: 0,
    solution: 'E = 2kλ/r ⇒ λ = Er/(2k) = (9×10⁴ × 0.02)/(18×10⁹) = 10⁻⁷ C/m = 0.1 μC/m.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A resistor of resistance 20 Ω is connected in parallel with another resistor R so that the equivalent resistance is 12 Ω. What is the value of R?',
    options: ['15 Ω', '24 Ω', '30 Ω', '40 Ω'],
    correctIndex: 2,
    solution: '1/R = 1/12 − 1/20 = (5 − 3)/60 = 2/60 = 1/30 ⇒ R = 30 Ω.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A convex mirror of focal length 15 cm forms an image of an object placed 30 cm in front of it. What is the image distance v?',
    options: ['+10 cm', '−10 cm', '+15 cm', '+30 cm'],
    correctIndex: 0,
    solution: '1/v = 1/f − 1/u = 1/15 − (−1/30) = 3/30 = 1/10 ⇒ v = +10 cm (virtual, erect, behind mirror).'
  },

  // --- JEE Main PYQ Hard (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A wooden block floats in water with 2/5 of its volume submerged. When placed in an oil, it floats with 1/2 of its volume submerged. What is the density of the oil?',
    options: ['600 kg/m³', '750 kg/m³', '800 kg/m³', '900 kg/m³'],
    correctIndex: 2,
    solution: 'ρ_block = (2/5)ρ_water = 400 kg/m³. In oil, ρ_block = (1/2)ρ_oil ⇒ ρ_oil = 2 × 400 = 800 kg/m³.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Two identical stretched strings A and B vibrate together in their fundamental mode. When the tension in B is increased by 21%, its fundamental frequency rises by what percentage?',
    options: ['5%', '10%', '10.5%', '21%'],
    correctIndex: 1,
    solution: 'f ∝ √T. New frequency factor = √1.21 = 1.10, which is a 10% increase.'
  },
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'An intrinsic silicon sample at 300 K has n_i = 1.5 × 10¹⁶ m⁻³. It is doped with donor impurities to give an electron concentration n_e = 4.5 × 10²² m⁻³. What is the hole concentration n_h?',
    options: ['3 × 10⁹ m⁻³', '5 × 10⁹ m⁻³', '1.5 × 10¹⁰ m⁻³', '3 × 10¹⁰ m⁻³'],
    correctIndex: 1,
    solution: 'Mass-action law: n_e · n_h = n_i² ⇒ n_h = (2.25 × 10³²) / (4.5 × 10²²) = 0.5 × 10¹⁰ = 5 × 10⁹ m⁻³.'
  },

  // --- JEE Advanced PYQ Hard (7: 3 C11, 4 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A 2 kg ball moving at 6 m/s collides head-on and elastically with a stationary 4 kg ball. What is the velocity of the 4 kg ball immediately after the collision?',
    options: ['2 m/s', '3 m/s', '4 m/s', '6 m/s'],
    correctIndex: 2,
    solution: 'v₂ = 2m₁u₁/(m₁ + m₂) = (2 × 2 × 6) / (2 + 4) = 24 / 6 = 4 m/s.'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A solid sphere, a hollow sphere, a solid disc, and a thin ring of equal mass and radius are released simultaneously from rest at the top of a rough incline and roll without slipping. Which reaches the bottom FIRST?',
    options: ['Thin ring', 'Solid disc', 'Hollow sphere', 'Solid sphere'],
    correctIndex: 3,
    solution: 'a = g sin θ / (1 + I/MR²). Smaller I/MR² gives higher acceleration: solid sphere (2/5 = 0.4) < disc (0.5) < hollow sphere (0.67) < ring (1.0).'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A block of mass 1 kg on a frictionless surface is connected between two springs of constants 100 N/m and 300 N/m attached to opposite rigid walls. What is the angular frequency of its SHM?',
    options: ['10 rad/s', '14.1 rad/s', '20 rad/s', '40 rad/s'],
    correctIndex: 2,
    solution: 'When displaced, one spring stretches and the other compresses so both restore in the same direction (effective parallel): k_eff = 100 + 300 = 400 N/m. ω = √(400/1) = 20 rad/s.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A parallel-plate capacitor of capacitance 12 μF is charged to 50 V by a battery. While keeping the battery connected, a dielectric slab of constant K = 3 is slipped in to completely fill the gap. How much extra charge flows from the battery?',
    options: ['600 μC', '1200 μC', '1800 μC', '2400 μC'],
    correctIndex: 1,
    solution: 'Initial charge Q₁ = 12×50 = 600 μC. With battery connected, V stays 50 V and C′ = 3×12 = 36 μF ⇒ Q₂ = 36×50 = 1800 μC. Extra charge = 1800 − 600 = 1200 μC.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A uniform magnetic field B exists perpendicular to the plane of a circular wire of radius R carrying current I. If the wire lies in the plane, what is the tension developed in the circular wire?',
    options: ['BIR/2', 'BIR', '2BIR', 'Zero'],
    correctIndex: 1,
    solution: 'Balancing radial outward force 2T sin(dθ/2) = BI(R dθ) gives T dθ = BIR dθ ⇒ T = BIR.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'An AC generator coil of 50 turns and area 0.04 m² rotates at 100 rad/s in a uniform magnetic field of 0.5 T. What is the peak emf generated?',
    options: ['50 V', '100 V', '200 V', '400 V'],
    correctIndex: 1,
    solution: 'Peak emf ε₀ = NBAω = 50 × 0.5 × 0.04 × 100 = 100 V.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A beam of unpolarised light passes through two polaroids whose pass axes are oriented at 60° to each other. What fraction of the initial incident intensity emerges from the second polaroid?',
    options: ['1/8', '1/4', '3/8', '1/2'],
    correctIndex: 0,
    solution: 'After P₁: I₁ = I₀/2. After P₂: I₂ = I₁ cos²60° = (I₀/2)(1/4) = I₀/8.'
  }
];

export const GRAND_MOCK_6 = assembleGrandMock(6, MOCK_6_ITEMS);
