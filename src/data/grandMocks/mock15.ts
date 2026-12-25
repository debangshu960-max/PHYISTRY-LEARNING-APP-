import { assembleGrandMock, RawGrandMockQ } from './builder';

// Grand Mock 15: 45 Qs | Class 11: 23, Class 12: 22 | All 28 chapters (1–2 each)
// Sources: 12 NCERT, 7 Exemplar, 10 NEET PYQ, 9 JEE Main PYQ, 7 JEE Advanced PYQ
// Difficulty: 13 Easy, 20 Medium, 12 Hard

const MOCK_15_ITEMS: RawGrandMockQ[] = [
  // --- NCERT Easy (8: 4 C11, 4 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'When a stone is dropped freely from rest in vacuum near Earth’s surface, the ratio of distances covered in the 1st, 2nd, and 3rd seconds of fall is:',
    options: ['1 : 2 : 3', '1 : 3 : 5', '1 : 4 : 9', '1 : 1 : 1'],
    correctIndex: 1,
    solution: 'By Galileo’s law of odd numbers, s_n = (g/2)(2n − 1) gives 1 : 3 : 5.'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'For a symmetric rigid body in pure rotation about a fixed axis, angular momentum L equals:',
    options: ['I/ω', 'Iω', 'Iω²/2', 'τ/ω'],
    correctIndex: 1,
    solution: 'Angular momentum along a principal symmetry axis is L = Iω.'
  },
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'What is the SI unit of surface tension?',
    options: ['N/m²', 'N/m', 'N·m', 'J/m³'],
    correctIndex: 1,
    solution: 'Surface tension T = Force / Length = N/m (equivalently J/m²).'
  },
  {
    chapterId: 'c11-12',
    chapterTag: 'Kinetic Theory',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'What is the molar volume of 1 mole of an ideal gas at STP (0 °C and 1 atm)?',
    options: ['11.2 L', '22.4 L', '24.5 L', '44.8 L'],
    correctIndex: 1,
    solution: 'At 273.15 K and 1 atm, 1 mole of an ideal gas occupies approximately 22.4 litres.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'The SI unit of electric dipole moment is:',
    options: ['C/m', 'C·m', 'N/C', 'V·m'],
    correctIndex: 1,
    solution: 'Dipole moment p = q × 2a has SI units coulomb-metre (C·m).'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'A DC electric generator produces unidirectional current instead of AC by replacing slip rings with a:',
    options: ['Transformer', 'Split-ring commutator', 'Capacitor bank', 'Galvanometer'],
    correctIndex: 1,
    solution: 'A split-ring commutator reverses the external brush connection every half-turn so output current keeps one direction.'
  },
  {
    chapterId: 'c12-08',
    chapterTag: 'Electromagnetic Waves',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which scientist first predicted theoretically the existence of electromagnetic waves propagating at the speed of light?',
    options: ['Heinrich Hertz', 'James Clerk Maxwell', 'Michael Faraday', 'André-Marie Ampère'],
    correctIndex: 1,
    solution: 'Maxwell unified electricity and magnetism with the displacement current term and derived wave speed c = 1/√(μ₀ε₀).'
  },
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'An ideal p-n junction diode behaves like a closed switch (zero resistance) when it is:',
    options: ['Unbiased', 'Forward biased', 'Reverse biased', 'Heated to 0 K'],
    correctIndex: 1,
    solution: 'An ideal diode has zero resistance under forward bias and infinite resistance under reverse bias.'
  },

  // --- NCERT Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A force of 12 N produces an acceleration of 4 m/s² on mass m₁ and 6 m/s² on mass m₂. What acceleration would the same force produce if both masses were tied together?',
    options: ['2.0 m/s²', '2.4 m/s²', '3.0 m/s²', '5.0 m/s²'],
    correctIndex: 1,
    solution: 'm₁ = 12/4 = 3 kg, m₂ = 12/6 = 2 kg. Combined mass = 5 kg ⇒ a = 12/5 = 2.4 m/s².'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Statement',
    question: 'Statement I: It is impossible to construct a self-acting machine that continuously converts 100% of absorbed heat into work without rejecting any heat to a colder reservoir.\nStatement II: The efficiency of any reversible heat engine operating between two fixed temperatures is always strictly less than any irreversible engine between the same temperatures.',
    options: [
      'Both Statement I and Statement II are correct',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
      'Both Statement I and Statement II are incorrect'
    ],
    correctIndex: 1,
    solution: 'Statement I is the Kelvin-Planck statement of the Second Law (true). Statement II is false because a reversible (Carnot) engine has the MAXIMUM efficiency.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A 100 W, 200 V bulb is operated on a 100 V supply. How much power does it actually consume? (Assume constant resistance)',
    options: ['25 W', '50 W', '75 W', '100 W'],
    correctIndex: 0,
    solution: 'R = V²/P = 40000/100 = 400 Ω. At 100 V, P_actual = 100²/400 = 10000/400 = 25 W.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'In a single-slit Fraunhofer diffraction pattern, how does the intensity of successive secondary maxima compare to the central bright maximum?',
    options: [
      'All secondary maxima are equally bright',
      'Secondary maxima grow brighter away from centre',
      'Secondary maxima become progressively much dimmer away from centre',
      'There are no secondary maxima'
    ],
    correctIndex: 2,
    solution: 'Intensity falls rapidly from central max (1) to roughly 1/22, 1/61, etc. for successive secondary maxima.'
  },

  // --- Exemplar Easy (2: 1 C11, 1 C12) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Assertion-Reason',
    question: 'Assertion (A): Parallax error occurs when an observer reads a measuring scale from an oblique angle.\nReason (R): Viewing the pointer strictly perpendicular to the scale eliminates apparent line-of-sight shift.',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is not the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true'
    ],
    correctIndex: 0,
    solution: 'Line-of-sight tilt shifts the perceived alignment of a marker against graduations, causing parallax error.'
  },
  {
    chapterId: 'c12-07',
    chapterTag: 'Alternating Current',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which quantity does a moving-iron AC ammeter measure by default?',
    options: ['Peak current I₀', 'Average current over one cycle', 'RMS current I_rms', 'Instantaneous current'],
    correctIndex: 2,
    solution: 'Standard AC meters are calibrated to read root-mean-square (effective) values of voltage and current.'
  },

  // --- Exemplar Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What is the angle between the two vectors A = î + ĵ and B = î − ĵ?',
    options: ['0°', '45°', '60°', '90°'],
    correctIndex: 3,
    solution: 'A · B = (1)(1) + (1)(−1) = 0, proving A and B are perpendicular (90°).'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Graph',
    question: 'In a graph of kinetic energy K versus displacement x for a particle in SHM of amplitude A, the curve shape is:',
    options: [
      'An upward-opening parabola',
      'A downward-opening parabola peaking at x = 0',
      'A straight horizontal line',
      'A V-shaped line'
    ],
    correctIndex: 1,
    solution: 'K(x) = (1/2)k(A² − x²), which is an inverted parabola reaching maximum (1/2)kA² at x = 0 and zero at ±A.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'Which law relates the line integral of magnetic field around a closed loop directly to the steady current threading the loop?',
    options: ['Gauss’s law', 'Ampère’s circuital law', 'Snell’s law', 'Stefan’s law'],
    correctIndex: 1,
    solution: 'Ampère’s law states ∮ B · dl = μ₀ I_enclosed.'
  },
  {
    chapterId: 'c12-12',
    chapterTag: 'Atoms',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'How many distinct emission spectral lines can be produced when a large collection of hydrogen atoms de-excites from n = 4 to the ground state (n = 1)?',
    options: ['3', '4', '6', '10'],
    correctIndex: 2,
    solution: 'Number of spectral lines = n(n − 1)/2 = 4(3)/2 = 6 lines.'
  },

  // --- Exemplar Hard (1: 1 C11) ---
  {
    chapterId: 'c11-08',
    chapterTag: 'Mechanical Properties of Solids',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A steel wire stretches by 2 mm when a load of 10 kg hangs from it. If another wire of the SAME steel has double the length and double the diameter, how much will it stretch under the same 10 kg load?',
    options: ['0.5 mm', '1.0 mm', '2.0 mm', '4.0 mm'],
    correctIndex: 1,
    solution: 'ΔL = FL/(πr²Y) ∝ L/d². Factor = 2 / 2² = 1/2 ⇒ ΔL′ = 2 mm / 2 = 1.0 mm.'
  },

  // --- NEET PYQ Easy (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A force of 10 N acts horizontally on a block and moves it 4 m in the same direction. What work is done by the force?',
    options: ['2.5 J', '14 J', '40 J', '80 J'],
    correctIndex: 2,
    solution: 'W = Fs cos 0° = 10 × 4 = 40 J.'
  },
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Does the escape velocity from a planet’s surface depend on the mass m of the object launched?',
    options: [
      'Yes, heavier objects need much higher speed',
      'Yes, proportional to √m',
      'No, it is completely independent of projectile mass',
      'Yes, inversely proportional to m'
    ],
    correctIndex: 2,
    solution: 'v_e = √(2GM/R) depends only on planet mass M and radius R, not on projectile mass m.'
  },
  {
    chapterId: 'c12-05',
    chapterTag: 'Magnetism & Matter',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'At the Earth’s magnetic poles, the angle of dip is:',
    options: ['0°', '30°', '45°', '90°'],
    correctIndex: 3,
    solution: 'At magnetic poles, Earth’s magnetic field points strictly vertically, giving dip angle 90°.'
  },

  // --- NEET PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-10',
    chapterTag: 'Thermal Properties of Matter',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Which temperature on the Fahrenheit scale corresponds to 50 °C?',
    options: ['90 °F', '104 °F', '122 °F', '140 °F'],
    correctIndex: 2,
    solution: 'F = (9/5)C + 32 = (9/5)(50) + 32 = 90 + 32 = 122 °F.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'In a standing wave, the distance between a node and the immediately adjacent antinode is 15 cm. What is the wavelength of the wave?',
    options: ['15 cm', '30 cm', '45 cm', '60 cm'],
    correctIndex: 3,
    solution: 'Node-to-antinode spacing is λ/4 = 15 cm ⇒ λ = 60 cm.'
  },
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A car travels at 20 m/s for 10 s and then at 40 m/s for the next 10 s along a straight road. What is its average speed?',
    options: ['25 m/s', '28 m/s', '30 m/s', '32 m/s'],
    correctIndex: 2,
    solution: 'For equal time intervals, v_avg = (v₁ + v₂)/2 = (20 + 40)/2 = 30 m/s.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A parallel-plate capacitor has capacitance 8 μF. If the plate area is doubled and the separation between plates is doubled simultaneously, what is its new capacitance?',
    options: ['4 μF', '8 μF', '16 μF', '32 μF'],
    correctIndex: 1,
    solution: 'C = ε₀A/d. Doubling both A and d leaves the ratio A/d unchanged ⇒ C = 8 μF.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What is the refractive index of a transparent medium in which light travels at speed 2 × 10⁸ m/s?',
    options: ['1.25', '1.33', '1.50', '2.00'],
    correctIndex: 2,
    solution: 'μ = c/v = (3 × 10⁸) / (2 × 10⁸) = 1.50.'
  },
  {
    chapterId: 'c12-13',
    chapterTag: 'Nuclei',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'After a nucleus ²³⁸₉₂U undergoes one alpha (α) decay, what are the mass number and atomic number of the daughter nucleus?',
    options: ['A = 234, Z = 90', 'A = 234, Z = 92', 'A = 238, Z = 93', 'A = 236, Z = 90'],
    correctIndex: 0,
    solution: 'An alpha particle is ⁴₂He, so A decreases by 4 (238 → 234) and Z decreases by 2 (92 → 90).'
  },

  // --- NEET PYQ Hard (1: 1 C12) ---
  {
    chapterId: 'c12-11',
    chapterTag: 'Dual Nature of Radiation & Matter',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'An alpha particle and a proton have the exact same kinetic energy. What is the ratio of their de Broglie wavelengths λ_α : λ_p?',
    options: ['1 : 4', '1 : 2', '2 : 1', '4 : 1'],
    correctIndex: 1,
    solution: 'λ = h/√(2mK) ∝ 1/√m. λ_α/λ_p = √(m_p / m_α) = √(1/4) = 1 : 2.'
  },

  // --- JEE Main PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A 10 kg crate sits on a smooth ice rink. Two horizontal forces of 30 N east and 10 N west act on it simultaneously. What is its acceleration?',
    options: ['1 m/s² east', '2 m/s² east', '3 m/s² east', '4 m/s² east'],
    correctIndex: 1,
    solution: 'Net force F = 30 − 10 = 20 N east. Acceleration a = F/m = 20/10 = 2 m/s² east.'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A solid sphere rolls without slipping at 5 m/s. What is the speed of the topmost point of the sphere relative to the stationary floor?',
    options: ['2.5 m/s', '5.0 m/s', '7.5 m/s', '10.0 m/s'],
    correctIndex: 3,
    solution: 'For pure rolling, top point speed = v_cm + ωR = v + v = 2v = 10.0 m/s.'
  },
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Water exits a garden nozzle of radius 0.5 cm at speed 8 m/s. What is the speed of water in the attached hose of radius 1.0 cm?',
    options: ['1 m/s', '2 m/s', '4 m/s', '16 m/s'],
    correctIndex: 1,
    solution: 'By continuity r₁²v₁ = r₂²v₂ ⇒ v_hose = 8 × (0.5/1.0)² = 8 × 0.25 = 2 m/s.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What is the force per unit area (electrostatic pressure) on the surface of a charged conductor carrying surface charge density σ?',
    options: ['σ²/ε₀', 'σ²/(2ε₀)', 'σ/(2ε₀)', '2σ²/ε₀'],
    correctIndex: 1,
    solution: 'Electrostatic pressure on a charged conductor surface is P = σ²/(2ε₀).'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Three identical 9 Ω resistors are connected in parallel across a 9 V battery. What is the total current drawn from the battery?',
    options: ['1 A', '2 A', '3 A', '9 A'],
    correctIndex: 2,
    solution: 'R_eq = 9/3 = 3 Ω. Total current I = V/R_eq = 9/3 = 3 A.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Unpolarised light of intensity 16 W/m² passes through a single ideal polariser sheet. What is the transmitted light intensity?',
    options: ['4 W/m²', '8 W/m²', '12 W/m²', '16 W/m²'],
    correctIndex: 1,
    solution: 'Passing unpolarised light through an ideal polaroid halves its intensity: I = I₀/2 = 8 W/m².'
  },

  // --- JEE Main PYQ Hard (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A ball falls vertically from height 16 m onto a horizontal floor and rebounds to height 9 m. What is the coefficient of restitution e?',
    options: ['0.56', '0.67', '0.75', '0.85'],
    correctIndex: 2,
    solution: 'e = √(h_rebound / h_drop) = √(9/16) = 3/4 = 0.75.'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'During an adiabatic compression of an ideal gas, 400 J of work is done ON the gas. What is the change in internal energy ΔU of the gas?',
    options: ['−400 J', '0 J', '+200 J', '+400 J'],
    correctIndex: 3,
    solution: 'For an adiabatic process Q = 0. First Law: ΔU = Q − W_by = 0 − (−400) = +400 J.'
  },
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'In a common-emitter transistor amplifier, input resistance is 1 kΩ, load resistance is 5 kΩ, and current gain β = 50. What is the voltage gain A_v?',
    options: ['50', '100', '200', '250'],
    correctIndex: 3,
    solution: 'Voltage gain A_v = β (R_out / R_in) = 50 × (5 / 1) = 250.'
  },

  // --- JEE Advanced PYQ Hard (7: 3 C11, 4 C12) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'If pressure P, velocity v, and time T are chosen as fundamental physical quantities, what is the dimensional formula of force?',
    options: ['[P v² T²]', '[P v T²]', '[P v² T]', '[P² v T]'],
    correctIndex: 0,
    solution: 'Force = Pressure × Area = P × (vT)² = [P v² T²].'
  },
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A particle moves in a circle of radius 1 m such that its speed increases uniformly from rest at tangential acceleration a_t = 3 m/s². What is its total acceleration magnitude at t = 1 s? (√82 ≈ 9.06)',
    options: ['3.0 m/s²', '6.0 m/s²', '9.0 m/s²', '9.5 m/s²'],
    correctIndex: 3,
    solution: 'At t = 1 s, v = a_t t = 3 m/s. Centripetal acceleration a_c = v²/r = 9 m/s². Total a = √(3² + 9²) = √90 ≈ 9.49 m/s² ≈ 9.5 m/s².'
  },
  {
    chapterId: 'c11-12',
    chapterTag: 'Kinetic Theory',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Two moles of argon (monoatomic) and 1 mole of oxygen (diatomic) are mixed. What is the effective molar specific heat capacity C_v of the mixture?',
    options: ['(11/6)R', '(3/2)R', '(5/2)R', '2R'],
    correctIndex: 0,
    solution: 'C_v(mix) = (n₁C_v1 + n₂C_v2)/(n₁ + n₂) = (2×(3R/2) + 1×(5R/2))/3 = (3R + 2.5R)/3 = (5.5/3)R = (11/6)R.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A point charge +Q sits at the origin. How much work is required to move a small test charge +q around a closed circular path of radius R centred at the origin?',
    options: ['kQq/R', '2πkQq/R', 'Zero', '−kQq/R'],
    correctIndex: 2,
    solution: 'Electrostatic force is conservative, so work done around any closed path is strictly zero.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A uniform wire is bent into a circular loop of radius R and carries current I. What is the magnetic field at a point on the axis of the loop at distance x = R from its centre?',
    options: ['μ₀I/(2R)', 'μ₀I/(4√2 R)', 'μ₀I/(2√2 R)', 'μ₀I/(4R)'],
    correctIndex: 1,
    solution: 'B = μ₀IR² / [2(R² + x²)^(3/2)]. At x = R, denominator = 2(2R²)^(3/2) = 4√2 R³ ⇒ B = μ₀I / (4√2 R).'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'In a series RL circuit switched onto a DC battery at t = 0, after how many time constants (τ = L/R) does the current reach approximately 63.2% of its final steady-state value?',
    options: ['0.5 τ', '1.0 τ', '2.0 τ', '5.0 τ'],
    correctIndex: 1,
    solution: 'At t = τ = L/R, I = I₀(1 − e⁻¹) ≈ I₀(1 − 0.368) = 0.632 I₀ (63.2%).'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A ray enters an equilateral glass prism (A = 60°) in air at angle of incidence i = 45° and emerges symmetrically (e = 45°). What is the angle of deviation δ?',
    options: ['15°', '30°', '45°', '60°'],
    correctIndex: 1,
    solution: 'Using i + e = A + δ: 45° + 45° = 60° + δ ⇒ δ = 90° − 60° = 30°.'
  }
];

export const GRAND_MOCK_15 = assembleGrandMock(15, MOCK_15_ITEMS);
