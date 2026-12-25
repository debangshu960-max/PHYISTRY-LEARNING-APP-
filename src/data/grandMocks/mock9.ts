import { assembleGrandMock, RawGrandMockQ } from './builder';

// Grand Mock 9: 45 Qs | Class 11: 23, Class 12: 22 | All 28 chapters (1–2 each)
// Sources: 12 NCERT, 7 Exemplar, 10 NEET PYQ, 9 JEE Main PYQ, 7 JEE Advanced PYQ
// Difficulty: 13 Easy, 20 Medium, 12 Hard

const MOCK_9_ITEMS: RawGrandMockQ[] = [
  // --- NCERT Easy (8: 4 C11, 4 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which of the following is a non-conservative force?',
    options: ['Gravitational force', 'Electrostatic force', 'Kinetic friction', 'Ideal spring force'],
    correctIndex: 2,
    solution: 'Work done by kinetic friction depends on the actual path length and dissipates mechanical energy as heat.'
  },
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'The universal gravitational constant G has SI units of:',
    options: ['N·m²/kg²', 'N·kg²/m²', 'N·m/kg²', 'm³/(kg·s²) only without force'],
    correctIndex: 0,
    solution: 'From F = Gm₁m₂/r², G = Fr²/(m₁m₂), giving N·m²/kg².'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which law of thermodynamics defines the absolute concept of temperature and thermal equilibrium?',
    options: ['Zeroth law', 'First law', 'Second law', 'Third law'],
    correctIndex: 0,
    solution: 'The Zeroth Law establishes thermal equilibrium as a transitive relation, enabling temperature measurement.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'What is the distance between two adjacent nodes in a stationary (standing) wave of wavelength λ?',
    options: ['λ/4', 'λ/2', 'λ', '2λ'],
    correctIndex: 1,
    solution: 'Consecutive nodes (or consecutive antinodes) in a standing wave are separated by λ/2.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'How many excess electrons correspond to a net negative charge of −1 C? (e = 1.6 × 10⁻¹⁹ C)',
    options: ['1.6 × 10¹⁸', '6.25 × 10¹⁸', '1.6 × 10¹⁹', '6.25 × 10¹⁹'],
    correctIndex: 1,
    solution: 'n = Q/e = 1 / (1.6 × 10⁻¹⁹) = 6.25 × 10¹⁸ electrons.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'The SI unit of magnetic flux (Weber) is equal to:',
    options: ['T/m²', 'T·m²', 'T·m', 'N/(A·m)'],
    correctIndex: 1,
    solution: 'Magnetic flux Φ = B·A cos θ has units Tesla × m² = Weber (Wb).'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'A virtual, erect, and diminished image is ALWAYS formed for any real object by a:',
    options: ['Concave mirror', 'Convex mirror', 'Convex lens', 'Plane mirror'],
    correctIndex: 1,
    solution: 'A convex mirror (diverging mirror) always produces a virtual, upright, smaller image behind the mirror.'
  },
  {
    chapterId: 'c12-11',
    chapterTag: 'Dual Nature of Radiation & Matter',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which property of light is directly demonstrated by the photoelectric effect?',
    options: ['Wave diffraction', 'Particle (photon) nature', 'Polarisation', 'Refraction'],
    correctIndex: 1,
    solution: 'Threshold frequency and instantaneous emission can only be explained by energy quantized into discrete photons.'
  },

  // --- NCERT Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A car travels around a flat circular track of radius 50 m at a uniform speed of 10 m/s. What is its centripetal acceleration?',
    options: ['0.2 m/s²', '1.0 m/s²', '2.0 m/s²', '5.0 m/s²'],
    correctIndex: 2,
    solution: 'a_c = v²/r = 100 / 50 = 2.0 m/s².'
  },
  {
    chapterId: 'c11-12',
    chapterTag: 'Kinetic Theory',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Statement',
    question: 'Statement I: Real gases obey the ideal gas law most closely at high temperature and low pressure.\nStatement II: At very high pressure, intermolecular forces and finite molecular volume become significant.',
    options: [
      'Both Statement I and Statement II are correct',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
      'Both Statement I and Statement II are incorrect'
    ],
    correctIndex: 0,
    solution: 'Low pressure keeps molecules far apart (negligible volume & attractions) and high temperature keeps kinetic energy far above interaction energy.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A copper wire has a resistance of 5 Ω at 20 °C. What is its resistance at 120 °C if its temperature coefficient of resistivity is α = 4 × 10⁻³ /°C?',
    options: ['5.5 Ω', '6.0 Ω', '7.0 Ω', '9.0 Ω'],
    correctIndex: 2,
    solution: 'R_T = R₀(1 + αΔT) = 5(1 + 4×10⁻³ × 100) = 5(1 + 0.4) = 7.0 Ω.'
  },
  {
    chapterId: 'c12-13',
    chapterTag: 'Nuclei',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What is the mass defect Δm (in u) when 2 protons and 2 neutrons bind into a helium-4 nucleus if m_p = 1.007 u, m_n = 1.009 u, and M_He = 4.002 u?',
    options: ['0.015 u', '0.020 u', '0.030 u', '0.045 u'],
    correctIndex: 2,
    solution: 'Total nucleon mass = 2(1.007) + 2(1.009) = 4.032 u. Mass defect Δm = 4.032 − 4.002 = 0.030 u.'
  },

  // --- Exemplar Easy (2: 1 C11, 1 C12) ---
  {
    chapterId: 'c11-08',
    chapterTag: 'Mechanical Properties of Solids',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'The area under a longitudinal stress versus longitudinal strain curve up to the proportional limit represents:',
    options: [
      'Young’s modulus',
      'Elastic potential energy stored per unit volume',
      'Breaking force per unit length',
      'Poisson’s ratio'
    ],
    correctIndex: 1,
    solution: 'Energy density u = (1/2) × stress × strain, which is the area of the linear triangle under the stress-strain graph.'
  },
  {
    chapterId: 'c12-08',
    chapterTag: 'Electromagnetic Waves',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Assertion-Reason',
    question: 'Assertion (A): Electromagnetic waves carry both linear momentum and energy.\nReason (R): Light exerts radiation pressure when absorbed or reflected by a surface.',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is not the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true'
    ],
    correctIndex: 0,
    solution: 'EM waves deliver momentum p = U/c to surfaces, causing radiation pressure.'
  },

  // --- Exemplar Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'In a new system of units, the unit of mass is 2 kg, length is 4 m, and time is 2 s. What is the numerical value of 16 joules in this new unit system?',
    options: ['1', '2', '4', '8'],
    correctIndex: 1,
    solution: '1 new unit of energy = (2 kg)(4 m)²/(2 s)² = 2×16/4 = 8 J. Therefore 16 J = 2 new units.'
  },
  {
    chapterId: 'c11-10',
    chapterTag: 'Thermal Properties of Matter',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Graph',
    question: 'During continuous heating of 1 kg of ice from −10 °C to +120 °C at 1 atm, the horizontal flat plateaus on the temperature-heat (T-Q) graph correspond to:',
    options: [
      'Warming of liquid water only',
      'Phase changes (melting at 0 °C and boiling at 100 °C)',
      'Thermal expansion of ice',
      'Superheating of steam'
    ],
    correctIndex: 1,
    solution: 'At phase transitions, absorbed latent heat breaks intermolecular bonds while temperature stays constant, producing flat plateaus.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A 10 μF capacitor charged to 100 V is connected across a resistor until fully discharged. How much total heat energy is dissipated in the resistor?',
    options: ['0.02 J', '0.05 J', '0.10 J', '0.50 J'],
    correctIndex: 1,
    solution: 'All stored electrostatic energy converts to heat: H = (1/2)CV² = 0.5 × 10⁻⁵ × 10⁴ = 0.05 J.'
  },
  {
    chapterId: 'c12-12',
    chapterTag: 'Atoms',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'According to Bohr’s atomic model, the electrostatic attraction provides the centripetal force for the orbiting electron. How does the orbital time period T_n depend on principal quantum number n?',
    options: ['T_n ∝ n', 'T_n ∝ n²', 'T_n ∝ n³', 'T_n ∝ 1/n²'],
    correctIndex: 2,
    solution: 'Since r_n ∝ n² and v_n ∝ 1/n, time period T_n = 2πr_n / v_n ∝ n² / (1/n) = n³.'
  },

  // --- Exemplar Hard (1: 1 C11) ---
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Eight identical spherical raindrops merge to form a single large spherical drop. If the terminal speed of each small drop in air was 5 cm/s, what is the terminal speed of the large drop?',
    options: ['10 cm/s', '15 cm/s', '20 cm/s', '40 cm/s'],
    correctIndex: 2,
    solution: 'R = 8^(1/3) r = 2r. Terminal speed v_T ∝ r² ⇒ V_big = 2² × 5 = 20 cm/s.'
  },

  // --- NEET PYQ Easy (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A sprinter starts from rest and accelerates uniformly at 4 m/s² for 3 seconds. What speed does she attain?',
    options: ['6 m/s', '9 m/s', '12 m/s', '18 m/s'],
    correctIndex: 2,
    solution: 'v = u + at = 0 + 4 × 3 = 12 m/s.'
  },
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A body of mass 2 kg moves with velocity 5 m/s. A constant force acts on it for 2 s and stops it. What is the magnitude of the force?',
    options: ['2.5 N', '5.0 N', '10.0 N', '20.0 N'],
    correctIndex: 1,
    solution: 'F = |Δp|/Δt = (2 × 5) / 2 = 5.0 N.'
  },
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which semiconductor device is specifically engineered to operate safely in the reverse breakdown region for voltage regulation?',
    options: ['LED', 'Photodiode', 'Zener diode', 'Solar cell'],
    correctIndex: 2,
    solution: 'Zener diodes are heavily doped to provide a sharp, stable reverse breakdown voltage suitable for voltage regulation.'
  },

  // --- NEET PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A thin uniform circular disc has moment of inertia I about an axis passing through its centre and perpendicular to its plane. What is its moment of inertia about one of its diameters?',
    options: ['I/4', 'I/2', 'I', '2I'],
    correctIndex: 1,
    solution: 'By perpendicular axis theorem, I_z = I_x + I_y = 2 I_diameter ⇒ I_diameter = I/2.'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A mass of 0.5 kg hangs from a vertical spring of constant 50 N/m. What is the angular frequency of its vertical oscillations?',
    options: ['5 rad/s', '10 rad/s', '20 rad/s', '100 rad/s'],
    correctIndex: 1,
    solution: 'ω = √(k/m) = √(50 / 0.5) = √100 = 10 rad/s.'
  },
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A 1000 kg lift ascends vertically at a steady speed of 2 m/s (g = 10 m/s²). What is the mechanical power delivered by the motor cable?',
    options: ['10 kW', '20 kW', '30 kW', '40 kW'],
    correctIndex: 1,
    solution: 'Tension T = mg = 10000 N. Power P = Tv = 10000 × 2 = 20,000 W = 20 kW.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A straight wire of length 0.5 m carrying 4 A current lies perpendicular to a uniform magnetic field of 0.25 T. What magnetic force acts on the wire?',
    options: ['0.25 N', '0.50 N', '1.00 N', '2.00 N'],
    correctIndex: 1,
    solution: 'F = BIL sin 90° = 0.25 × 4 × 0.5 = 0.50 N.'
  },
  {
    chapterId: 'c12-05',
    chapterTag: 'Magnetism & Matter',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A bar magnet of magnetic moment 2 J/T is placed in a uniform magnetic field of 0.5 T at an angle of 60° with the field. What torque acts on it? (√3 ≈ 1.73)',
    options: ['0.50 N·m', '0.865 N·m', '1.00 N·m', '1.73 N·m'],
    correctIndex: 1,
    solution: 'τ = MB sin 60° = 2 × 0.5 × (√3/2) = √3/2 ≈ 0.865 N·m.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'In a Young’s double slit experiment, if white light is used instead of monochromatic light, what appears at the centre of the screen?',
    options: [
      'A dark fringe',
      'A violet bright fringe',
      'A red bright fringe',
      'A central white bright fringe surrounded by coloured fringes'
    ],
    correctIndex: 3,
    solution: 'At the centre, path difference is zero for all wavelengths simultaneously, so all colours interfere constructively to form a white fringe.'
  },

  // --- NEET PYQ Hard (1: 1 C12) ---
  {
    chapterId: 'c12-07',
    chapterTag: 'Alternating Current',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A series RC circuit has R = 40 Ω and capacitive reactance X_C = 30 Ω connected to a 100 V rms AC supply. What is the average power dissipated in the circuit?',
    options: ['120 W', '160 W', '200 W', '250 W'],
    correctIndex: 1,
    solution: 'Z = √(40² + 30²) = 50 Ω. I_rms = 100/50 = 2 A. Average power P = I_rms² R = 4 × 40 = 160 W.'
  },

  // --- JEE Main PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'The dimensions of the ratio (Inductance / Resistance), i.e., L/R, match the dimensions of:',
    options: ['Frequency', 'Time', 'Velocity', 'Charge'],
    correctIndex: 1,
    solution: 'τ = L/R is the inductive time constant of an RL circuit, so its dimensions are [T].'
  },
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What is the ratio of escape velocity from a planet’s surface to the orbital velocity of a satellite revolving very close to its surface?',
    options: ['1 : √2', '√2 : 1', '2 : 1', '1 : 2'],
    correctIndex: 1,
    solution: 'v_e = √(2GM/R) and v_o = √(GM/R), so v_e : v_o = √2 : 1.'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'In a cyclic process, a heat engine absorbs 600 J of heat from a hot source and rejects 360 J to a cold sink. What is its efficiency?',
    options: ['24%', '40%', '60%', '66%'],
    correctIndex: 1,
    solution: 'η = (Q_H − Q_C) / Q_H = (600 − 360) / 600 = 240 / 600 = 0.40 = 40%.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A uniform electric field E = 2 × 10³ î N/C passes through a flat square surface of side 0.1 m whose plane lies in the y-z plane. What is the electric flux through the square?',
    options: ['2 N·m²/C', '20 N·m²/C', '200 N·m²/C', 'Zero'],
    correctIndex: 1,
    solution: 'Area vector A = (0.1)² î = 0.01 î m². Flux Φ = E·A = 2000 × 0.01 = 20 N·m²/C.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'In a metre bridge experiment, the null point is obtained at 40 cm from the left end when a known 6 Ω resistor is connected in the right gap. What is the unknown resistance in the left gap?',
    options: ['2 Ω', '3 Ω', '4 Ω', '9 Ω'],
    correctIndex: 2,
    solution: 'R / S = l / (100 − l) ⇒ R / 6 = 40 / 60 = 2/3 ⇒ R = 4 Ω.'
  },
  {
    chapterId: 'c12-11',
    chapterTag: 'Dual Nature of Radiation & Matter',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'If the kinetic energy of a free non-relativistic electron is quadrupled, its de Broglie wavelength becomes:',
    options: ['Four times', 'Double', 'Half', 'One-fourth'],
    correctIndex: 2,
    solution: 'λ = h/√(2mK) ∝ 1/√K. Quadrupling K divides λ by √4 = 2.'
  },

  // --- JEE Main PYQ Hard (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A stone is thrown vertically upward from the ground at 30 m/s. Simultaneously, another stone is dropped from a height of 60 m directly above (g = 10 m/s²). After how many seconds do they collide?',
    options: ['1.0 s', '1.5 s', '2.0 s', '3.0 s'],
    correctIndex: 2,
    solution: 'Relative acceleration is zero; relative approach speed is 30 m/s. Time to close 60 m gap = 60 / 30 = 2.0 s.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A whistle emits sound at frequency 640 Hz and approaches a stationary observer at 20 m/s while speed of sound is 340 m/s. What frequency does the observer hear?',
    options: ['604 Hz', '640 Hz', '680 Hz', '720 Hz'],
    correctIndex: 2,
    solution: 'By Doppler effect: f′ = f × v / (v − v_s) = 640 × 340 / (340 − 20) = 640 × 340 / 320 = 680 Hz.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Two thin lenses of focal lengths +20 cm and −40 cm are kept coaxially 10 cm apart. What is the effective focal length of the lens combination?',
    options: ['+16 cm', '+26.7 cm', '+40 cm', '−40 cm'],
    correctIndex: 1,
    solution: '1/F = 1/f₁ + 1/f₂ − d/(f₁f₂) = 1/20 − 1/40 − 10/(20×(−40)) = 1/40 + 1/80 = 3/80 ⇒ F = 80/3 ≈ +26.7 cm.'
  },

  // --- JEE Advanced PYQ Hard (7: 3 C11, 4 C12) ---
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A monkey of mass 40 kg climbs up a rope that can bear a maximum tension of 600 N (g = 10 m/s²). What is the maximum upward acceleration the monkey can achieve without snapping the rope?',
    options: ['2.5 m/s²', '5.0 m/s²', '7.5 m/s²', '10.0 m/s²'],
    correctIndex: 1,
    solution: 'T_max − mg = ma_max ⇒ 600 − 400 = 40 a_max ⇒ a_max = 200/40 = 5.0 m/s².'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A particle of mass 2 kg moves along the line y = 4 m parallel to the x-axis with constant speed 5 m/s. What is the magnitude of its angular momentum about the origin?',
    options: ['10 kg·m²/s', '20 kg·m²/s', '40 kg·m²/s', '80 kg·m²/s'],
    correctIndex: 2,
    solution: 'L = mvr_⊥ = 2 × 5 × 4 = 40 kg·m²/s (constant along the line).'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A simple pendulum of length L has period T. If it is suspended in a horizontal train accelerating forward at acceleration a = g, what is its new small-oscillation time period?',
    options: ['T / 2^(1/4)', 'T × 2^(1/4)', 'T / √2', 'T √2'],
    correctIndex: 0,
    solution: 'g_eff = √(g² + a²) = √2 g. Thus T′ = 2π√(L/(√2 g)) = T / 2^(1/4).'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A point charge +q is brought from infinity to the centre of a square of side a already holding charges +q, +q, −q, and −q at its four corners. How much work is done against the electrostatic field?',
    options: ['Zero', 'kq²/a', '2√2 kq²/a', '−2√2 kq²/a'],
    correctIndex: 0,
    solution: 'At the centre, all four corners are equidistant. Net potential V = k(+q + q − q − q)/r = 0, so work W = qV = 0.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A long hollow conducting cylindrical pipe of inner radius R₁ and outer radius R₂ carries a steady current I uniformly distributed across its wall. What is the magnetic field at any point strictly inside the hollow cavity (r < R₁)?',
    options: ['μ₀I/(2πr)', 'μ₀I/(2πR₁)', 'μ₀I/(4πr)', 'Zero'],
    correctIndex: 3,
    solution: 'An Amperian loop of radius r < R₁ encloses zero net current, so by symmetry B = 0 everywhere inside the hollow cavity.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Two identical long coaxial solenoids each have self-inductance L and perfect flux coupling (k = 1). What is their mutual inductance M?',
    options: ['L/2', 'L', '√2 L', '2L'],
    correctIndex: 1,
    solution: 'M = k√(L₁L₂) = 1 × √(L × L) = L.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'In a Young’s double slit experiment with λ = 500 nm and slit separation d = 0.25 mm, what is the angular width of one fringe (in milliradians)?',
    options: ['1 mrad', '2 mrad', '4 mrad', '5 mrad'],
    correctIndex: 1,
    solution: 'Angular fringe width θ = λ/d = (500 × 10⁻⁹) / (0.25 × 10⁻³) = 2 × 10⁻³ rad = 2 mrad.'
  }
];

export const GRAND_MOCK_9 = assembleGrandMock(9, MOCK_9_ITEMS);
