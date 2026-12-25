import { assembleGrandMock, RawGrandMockQ } from './builder';

// Grand Mock 12: 45 Qs | Class 11: 23, Class 12: 22 | All 28 chapters (1–2 each)
// Sources: 12 NCERT, 7 Exemplar, 10 NEET PYQ, 9 JEE Main PYQ, 7 JEE Advanced PYQ
// Difficulty: 13 Easy, 20 Medium, 12 Hard

const MOCK_12_ITEMS: RawGrandMockQ[] = [
  // --- NCERT Easy (8: 4 C11, 4 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which physical quantity can be negative even when a body is moving continuously along a straight road?',
    options: ['Total distance travelled', 'Average speed', 'Instantaneous velocity', 'Mass'],
    correctIndex: 2,
    solution: 'Velocity is a vector quantity whose sign indicates direction along the line, whereas distance, speed, and mass are non-negative.'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'The SI unit of moment of inertia is:',
    options: ['kg·m', 'kg·m²', 'kg/m²', 'N·m·s'],
    correctIndex: 1,
    solution: 'Moment of inertia I = Σm_i r_i², giving SI units kg·m².'
  },
  {
    chapterId: 'c11-10',
    chapterTag: 'Thermal Properties of Matter',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'Convert a body temperature of 37 °C into Kelvin:',
    options: ['236 K', '273 K', '300 K', '310 K'],
    correctIndex: 3,
    solution: 'T(K) = T(°C) + 273 = 37 + 273 = 310 K.'
  },
  {
    chapterId: 'c11-12',
    chapterTag: 'Kinetic Theory',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which quantity represents the universal gas constant R divided by Avogadro’s number N_A?',
    options: ['Planck’s constant', 'Boltzmann’s constant k_B', 'Stefan’s constant', 'Gravitational constant'],
    correctIndex: 1,
    solution: 'k_B = R / N_A ≈ 1.38 × 10⁻²³ J/K.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which material exhibits a NEGATIVE temperature coefficient of resistivity (its resistivity decreases as temperature increases)?',
    options: ['Copper', 'Tungsten', 'Silicon', 'Aluminium'],
    correctIndex: 2,
    solution: 'Semiconductors like silicon have negative temperature coefficient α < 0, unlike metals.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'According to Faraday’s law, the magnitude of induced emf in a closed coil is directly proportional to the:',
    options: [
      'Magnetic field strength alone',
      'Time rate of change of magnetic flux linkage',
      'Total resistance of the coil',
      'Volume of the coil'
    ],
    correctIndex: 1,
    solution: 'Faraday’s law states |ε| = N |dΦ/dt|.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which optical phenomenon causes the apparent twinkling of stars in the night sky?',
    options: ['Total internal reflection', 'Atmospheric refraction', 'Polarisation', 'Interference'],
    correctIndex: 1,
    solution: 'Continuously changing refractive index of turbulent atmospheric air layers bends starlight unpredictably, causing twinkling.'
  },
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which logic gate outputs HIGH (1) whenever AT LEAST ONE of its two inputs is HIGH (1)?',
    options: ['AND gate', 'OR gate', 'NOR gate', 'XNOR gate'],
    correctIndex: 1,
    solution: 'An OR gate outputs 1 for (0,1), (1,0), and (1,1), and 0 only for (0,0).'
  },

  // --- NCERT Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A 1000 kg car travels at 15 m/s around a horizontal curve of radius 50 m. What net centripetal force keeps it on the curved path?',
    options: ['1500 N', '3000 N', '4500 N', '6000 N'],
    correctIndex: 2,
    solution: 'F_c = mv²/r = (1000 × 225) / 50 = 4500 N.'
  },
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Statement',
    question: 'Statement I: The angle of contact for pure water in a clean glass tube is acute (< 90°).\nStatement II: Cohesive forces between mercury atoms are much stronger than adhesive forces between mercury and glass.',
    options: [
      'Both Statement I and Statement II are correct',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
      'Both Statement I and Statement II are incorrect'
    ],
    correctIndex: 0,
    solution: 'Water wets glass (acute contact angle), while mercury forms a convex meniscus with obtuse contact angle because cohesion exceeds adhesion.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Two point charges +4 μC and −1 μC are kept 30 cm apart. What is the magnitude of the electric force between them? (k = 9 × 10⁹ N·m²/C²)',
    options: ['0.2 N', '0.4 N', '0.8 N', '1.2 N'],
    correctIndex: 1,
    solution: 'F = k|q₁q₂|/r² = (9×10⁹ × 4×10⁻¹²) / (0.09) = 0.036 / 0.09 = 0.4 N.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'What is the shape of a wavefront emerging from a distant star (effectively at infinity) reaching the Earth?',
    options: ['Spherical', 'Cylindrical', 'Plane', 'Parabolic'],
    correctIndex: 2,
    solution: 'At very large distances from a point source, a small patch of the expanding spherical wavefront is practically a plane wavefront.'
  },

  // --- Exemplar Easy (2: 1 C11, 1 C12) ---
  {
    chapterId: 'c11-08',
    chapterTag: 'Mechanical Properties of Solids',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Assertion-Reason',
    question: 'Assertion (A): A thick rubber band breaks sooner than a steel wire of identical dimensions when equal tension increases rapidly.\nReason (R): Steel has a much higher ultimate tensile strength than rubber.',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is not the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true'
    ],
    correctIndex: 0,
    solution: 'Steel withstands far greater tensile stress before fracturing compared to rubber.'
  },
  {
    chapterId: 'c12-08',
    chapterTag: 'Electromagnetic Waves',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'In a plane electromagnetic wave, the phase difference between the oscillating electric field E and oscillating magnetic field B is:',
    options: ['0 (in phase)', 'π/4', 'π/2', 'π'],
    correctIndex: 0,
    solution: 'In a freely propagating plane EM wave in vacuum, E and B reach their maxima and zero crossings simultaneously (in phase).'
  },

  // --- Exemplar Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'If a unit vector is represented by 0.6î + bĵ, what is the positive value of b?',
    options: ['0.4', '0.6', '0.8', '1.0'],
    correctIndex: 2,
    solution: '0.6² + b² = 1 ⇒ 0.36 + b² = 1 ⇒ b² = 0.64 ⇒ b = 0.8.'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'What happens to the time period of a simple pendulum if its metallic bob is replaced by a hollow wooden bob of the same radius and mass distribution?',
    options: ['Increases', 'Decreases', 'Remains unchanged', 'Doubles'],
    correctIndex: 2,
    solution: 'Time period T = 2π√(L/g) is completely independent of the mass or material of the bob.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Graph',
    question: 'A long solid cylindrical conductor of radius R carries a uniform current I. The magnetic field B plotted against radial distance r from its axis is:',
    options: [
      'Constant inside, falls as 1/r outside',
      'Increases linearly inside (∝ r), falls as 1/r outside',
      'Zero inside, falls as 1/r² outside',
      'Falls as 1/r² everywhere'
    ],
    correctIndex: 1,
    solution: 'By Ampère’s law, B = μ₀Ir/(2πR²) inside (r < R) and B = μ₀I/(2πr) outside (r > R).'
  },
  {
    chapterId: 'c12-13',
    chapterTag: 'Nuclei',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What is the ratio of the nuclear densities of ⁴He and ²³⁸U nuclei?',
    options: ['4 : 238', '1 : 1', '1 : 4', '2 : 1'],
    correctIndex: 1,
    solution: 'Since R = R₀ A^(1/3), nuclear volume V ∝ A, making nuclear density ρ = M/V practically constant (~2.3 × 10¹⁷ kg/m³) for all nuclei.'
  },

  // --- Exemplar Hard (1: 1 C11) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'In an experiment, resistance R = V/I where V = (100 ± 5) V and I = (10 ± 0.2) A. What is the maximum percentage error in R?',
    options: ['3%', '5%', '7%', '10%'],
    correctIndex: 2,
    solution: '%ΔV = (5/100)×100 = 5%. %ΔI = (0.2/10)×100 = 2%. Maximum %ΔR = 5% + 2% = 7%.'
  },

  // --- NEET PYQ Easy (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A 50 kg hiker climbs a staircase 10 m high in 25 s (g = 10 m/s²). What is her average output power?',
    options: ['100 W', '200 W', '250 W', '500 W'],
    correctIndex: 1,
    solution: 'P = mgh/t = (50 × 10 × 10) / 25 = 5000 / 25 = 200 W.'
  },
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'What is the weight of a 10 kg satellite instrument floating freely inside an orbiting space station?',
    options: ['100 N', '50 N', '10 N', 'Zero (weightlessness)'],
    correctIndex: 3,
    solution: 'Both the station and instrument fall freely around Earth with the same centripetal acceleration, so normal reaction (apparent weight) is zero.'
  },
  {
    chapterId: 'c12-12',
    chapterTag: 'Atoms',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which hydrogen spectral series lies entirely in the ultraviolet (UV) region of the electromagnetic spectrum?',
    options: ['Lyman series', 'Balmer series', 'Paschen series', 'Pfund series'],
    correctIndex: 0,
    solution: 'Lyman transitions end at n = 1, producing the highest photon energies in the UV range.'
  },

  // --- NEET PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'If 300 J of work is done BY an ideal gas during an isothermal expansion, how much heat is absorbed by the gas?',
    options: ['0 J', '150 J', '300 J', '600 J'],
    correctIndex: 2,
    solution: 'In an isothermal process of an ideal gas, ΔU = 0. By First Law, Q = ΔU + W = 0 + 300 = 300 J.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Two sound waves of frequencies 256 Hz and 260 Hz interfere at a listener’s ear. What is the beat frequency heard?',
    options: ['2 Hz', '4 Hz', '8 Hz', '258 Hz'],
    correctIndex: 1,
    solution: 'Beat frequency f_beat = |f₁ − f₂| = |260 − 256| = 4 Hz.'
  },
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A projectile dropped from a balloon rising steadily at 10 m/s hits the ground after 4 s (g = 10 m/s²). How high was the balloon when the object was released?',
    options: ['20 m', '40 m', '60 m', '80 m'],
    correctIndex: 1,
    solution: 'Taking downward as positive: u = −10 m/s, a = +10 m/s², t = 4 s. h = ut + (1/2)at² = −40 + 80 = 40 m.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What is the work done in moving a charge of 2 μC from a point at potential 20 V to another point at potential 50 V?',
    options: ['30 μJ', '60 μJ', '100 μJ', '140 μJ'],
    correctIndex: 1,
    solution: 'W = q(V₂ − V₁) = 2 μC × (50 − 20) V = 60 μJ.'
  },
  {
    chapterId: 'c12-05',
    chapterTag: 'Magnetism & Matter',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'The horizontal and vertical components of Earth’s magnetic field at a place are equal (B_H = B_V). What is the angle of dip at that place?',
    options: ['0°', '30°', '45°', '60°'],
    correctIndex: 2,
    solution: 'tan δ = B_V / B_H = 1 ⇒ δ = 45°.'
  },
  {
    chapterId: 'c12-11',
    chapterTag: 'Dual Nature of Radiation & Matter',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'If the work function of caesium is 2.1 eV and green light of photon energy 2.5 eV hits it, what is the maximum kinetic energy of emitted photoelectrons?',
    options: ['0.4 eV', '2.1 eV', '2.5 eV', '4.6 eV'],
    correctIndex: 0,
    solution: 'K_max = hν − φ₀ = 2.5 − 2.1 = 0.4 eV.'
  },

  // --- NEET PYQ Hard (1: 1 C12) ---
  {
    chapterId: 'c12-07',
    chapterTag: 'Alternating Current',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'In a series LCR circuit at resonance with R = 25 Ω and supply voltage V_rms = 250 V, what is the voltage across the resistor and the phase angle φ?',
    options: ['250 V, φ = 0°', '250 V, φ = 90°', '125 V, φ = 45°', '0 V, φ = 0°'],
    correctIndex: 0,
    solution: 'At resonance, X_L = X_C, so Z = R, phase angle φ = 0°, and the entire supply voltage drops across R: V_R = 250 V.'
  },

  // --- JEE Main PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A 100 g bullet moving at 300 m/s stops after penetrating 15 cm into a fixed wooden plank. What is the average resistive force offered by the plank?',
    options: ['10 kN', '20 kN', '30 kN', '45 kN'],
    correctIndex: 2,
    solution: 'Work-energy: F × s = (1/2)mv² ⇒ F = (0.5 × 0.1 × 90000) / 0.15 = 4500 / 0.15 = 30,000 N = 30 kN.'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What is the angular velocity of the minute hand of an ordinary mechanical wall clock?',
    options: ['π/30 rad/s', 'π/1800 rad/s', 'π/21600 rad/s', '2π/60 rad/s'],
    correctIndex: 1,
    solution: 'One revolution takes 60 min = 3600 s. ω = 2π / 3600 = π/1800 rad/s.'
  },
  {
    chapterId: 'c11-10',
    chapterTag: 'Thermal Properties of Matter',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: '10 g of ice at 0 °C melts completely into water at 0 °C. How much heat energy is absorbed? (Latent heat of fusion L_f = 336 J/g)',
    options: ['336 J', '1680 J', '3360 J', '6720 J'],
    correctIndex: 2,
    solution: 'Q = mL_f = 10 × 336 = 3360 J.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What is the ratio of the electric field on the axial line to that on the equatorial line of a short electric dipole at the same distance r from its centre?',
    options: ['1 : 2', '2 : 1', '1 : 1', '4 : 1'],
    correctIndex: 1,
    solution: 'E_axial = 2kp/r³ and E_equatorial = kp/r³, giving ratio 2 : 1.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'How many electrons per cubic metre (approx.) give a drift speed of 10⁻⁴ m/s when a current density J = 1.6 × 10⁵ A/m² flows through a conductor?',
    options: ['10²⁶ m⁻³', '10²⁷ m⁻³', '10²⁸ m⁻³', '10²⁹ m⁻³'],
    correctIndex: 2,
    solution: 'J = ne v_d ⇒ n = J/(e v_d) = (1.6×10⁵) / (1.6×10⁻¹⁹ × 10⁻⁴) = 10²⁸ m⁻³.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'The focal length of a concave mirror is 12 cm. Where must an object be placed so that a real image twice the size of the object is formed?',
    options: ['12 cm', '18 cm', '24 cm', '36 cm'],
    correctIndex: 1,
    solution: 'Real magnified image ⇒ m = −2 = −v/u ⇒ v = 2u. Using 1/u + 1/(2u) = 1/(−12) ⇒ 3/(2u) = −1/12 ⇒ u = −18 cm.'
  },

  // --- JEE Main PYQ Hard (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A 1 kg block slides off a smooth horizontal table of height 5 m at speed 10 m/s (g = 10 m/s²). What is its kinetic energy the instant it hits the floor?',
    options: ['50 J', '75 J', '100 J', '150 J'],
    correctIndex: 2,
    solution: 'Total energy is conserved: K_final = (1/2)mv² + mgh = 0.5×1×100 + 1×10×5 = 50 + 50 = 100 J.'
  },
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Two thin soap bubbles have excess pressures inside in the ratio 3 : 1. What is the ratio of their volumes?',
    options: ['1 : 3', '1 : 9', '1 : 27', '27 : 1'],
    correctIndex: 2,
    solution: 'ΔP = 4T/r ⇒ r ∝ 1/ΔP ⇒ r₁/r₂ = 1/3. Volume V ∝ r³ ⇒ V₁/V₂ = (1/3)³ = 1 : 27.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'In a Young’s double slit experiment, wavelength 600 nm gives 60 fringes in a fixed central region. How many fringes will appear in the exact same region if wavelength 400 nm is used?',
    options: ['40', '60', '80', '90'],
    correctIndex: 3,
    solution: 'n₁λ₁ = n₂λ₂ ⇒ 60 × 600 = n₂ × 400 ⇒ n₂ = 36000 / 400 = 90 fringes.'
  },

  // --- JEE Advanced PYQ Hard (7: 3 C11, 4 C12) ---
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Rain falls vertically at 4 m/s. A cyclist rides horizontally east at 3 m/s. At what angle with the vertical should she tilt her umbrella to stay dry?',
    options: ['30°', '37°', '45°', '53°'],
    correctIndex: 1,
    solution: 'tan θ = v_cyclist / v_rain = 3/4 ⇒ θ ≈ 37° forward (east of vertical).'
  },
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A satellite orbits Earth close to its surface with time period T₀ ≈ 84 min. If Earth had the same density but twice its current radius, what would be the period of a surface-skimming satellite?',
    options: ['42 min', '84 min', '119 min', '168 min'],
    correctIndex: 1,
    solution: 'T = √(3π/(Gρ)), which depends ONLY on mean density ρ and NOT on radius R. So T stays 84 min.'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A Carnot engine has efficiency 40% when its sink is at 300 K. What must be the new source temperature to raise its efficiency to 50% (keeping the sink unchanged)?',
    options: ['500 K', '550 K', '600 K', '750 K'],
    correctIndex: 2,
    solution: 'New efficiency η₂ = 0.5 = 1 − 300/T_H′ ⇒ 300/T_H′ = 0.5 ⇒ T_H′ = 600 K.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A spherical capacitor consists of an isolated conducting sphere of radius R = 9 cm in air. What is its electrostatic capacitance? (k = 9 × 10⁹ N·m²/C²)',
    options: ['1 pF', '5 pF', '10 pF', '90 pF'],
    correctIndex: 2,
    solution: 'C = 4πε₀R = R/k = 0.09 / (9 × 10⁹) = 10⁻¹¹ F = 10 pF.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A proton completes circular revolutions inside a cyclotron with magnetic field B. How does the cyclotron orbital frequency depend on the radius of the orbit (non-relativistic)?',
    options: ['∝ r', '∝ r²', '∝ 1/r', 'Independent of r'],
    correctIndex: 3,
    solution: 'Cyclotron frequency f = qB / (2πm) is completely independent of both speed v and orbital radius r.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A solenoid of 1000 turns, length 1 m, and cross-sectional area 10⁻³ m² sits in air. What is its approximate self-inductance? (Take μ₀ = 4π × 10⁻⁷ T·m/A, π ≈ 3.14)',
    options: ['0.63 mH', '1.26 mH', '2.51 mH', '4.00 mH'],
    correctIndex: 1,
    solution: 'L = μ₀ N² A / l = (4π × 10⁻⁷ × 10⁶ × 10⁻³) / 1 = 4π × 10⁻⁴ ≈ 1.26 mH.'
  },
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'For a common-base bipolar junction transistor (BJT), the DC current gain α = 0.98. What is the corresponding common-emitter DC current gain β?',
    options: ['25', '49', '50', '98'],
    correctIndex: 1,
    solution: 'β = α / (1 − α) = 0.98 / (1 − 0.98) = 0.98 / 0.02 = 49.'
  }
];

export const GRAND_MOCK_12 = assembleGrandMock(12, MOCK_12_ITEMS);
