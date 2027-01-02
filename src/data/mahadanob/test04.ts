export type MahadanobTest04Section = 'A' | 'B';
export type MahadanobTest04DiagramKey =
  | 'friction-block'
  | 'com-axis'
  | 'standing-wave'
  | 'simple-circuit'
  | 'concave-mirror';

export interface MahadanobTest04Question {
  index: number; // 1..30
  section: MahadanobTest04Section; // A: Q1-Q20 MCQ (+4/-1), B: Q21-Q30 Numerical (+4/-1)
  topic: string;
  question: string;
  diagramKey?: MahadanobTest04DiagramKey;
  options?: [string, string, string, string]; // Section A
  correctIndex?: 0 | 1 | 2 | 3; // Section A
  correctNumeric?: number; // Section B
  numericTolerance?: number; // Section B
  unitLabel?: string; // Section B
  solution: string;
}

export const MAHADANOB_TEST_04_META = {
  id: 'mahadanob-04',
  title: 'MAHADANOB TEST -04',
  subtitle: 'Physitry Special Mahadanob Test -04',
  topics: 'JEE Main Physics · Full Syllabus · Medium Level',
  durationMinutes: 60,
  totalQuestions: 30,
  maxMarks: 120,
  marksPerCorrect: 4,
  negativeMarks: 1,
  originalPdfUrl: '/assets/aistudio/JEE_Main_Physics_Medium_Mock_Test_d072c332.pdf'
};

export const MAHADANOB_TEST_04_QUESTIONS: MahadanobTest04Question[] = [
  // ================= SECTION A: Multiple Choice Questions (Q1–Q20, +4 / −1) =================
  {
    index: 1,
    section: 'A',
    topic: 'Kinematics',
    question:
      'A car starts from rest and moves with uniform acceleration 2 m/s². The distance travelled in the 5th second is:',
    options: ['5 m', '9 m', '10 m', '25 m'],
    correctIndex: 1,
    solution:
      'Distance in the nth second is s_n = u + ½a(2n − 1). Substituting u = 0, a = 2 m/s², n = 5 gives s₅ = 0 + ½(2)(10 − 1) = 9 m.'
  },
  {
    index: 2,
    section: 'A',
    topic: "Newton's Laws",
    question:
      'A 5 kg block is pulled on a rough horizontal surface by a horizontal force of 30 N. If the coefficient of kinetic friction is 0.2, its acceleration is: (Take g = 10 m/s²)',
    diagramKey: 'friction-block',
    options: ['2 m/s²', '4 m/s²', '6 m/s²', '8 m/s²'],
    correctIndex: 1,
    solution:
      'Kinetic friction f_k = μ_k mg = 0.2 × 5 × 10 = 10 N. Net horizontal force = 30 − 10 = 20 N. Acceleration a = F_net / m = 20 / 5 = 4 m/s².'
  },
  {
    index: 3,
    section: 'A',
    topic: 'Work & Energy',
    question:
      'A body of mass 2 kg moving at 4 m/s is brought to rest by a constant retarding force. The work done by the force is:',
    options: ['−8 J', '−16 J', '8 J', '16 J'],
    correctIndex: 1,
    solution:
      'By the work-energy theorem, W = ΔKE = 0 − ½mv² = −½(2)(4²) = −16 J.'
  },
  {
    index: 4,
    section: 'A',
    topic: 'Circular Motion',
    question:
      'A stone tied to a string moves in a horizontal circle of radius 2 m with speed 4 m/s. Its centripetal acceleration is:',
    options: ['2 m/s²', '4 m/s²', '8 m/s²', '16 m/s²'],
    correctIndex: 2,
    solution:
      'Centripetal acceleration a_c = v² / r = 4² / 2 = 16 / 2 = 8 m/s².'
  },
  {
    index: 5,
    section: 'A',
    topic: 'Centre of Mass',
    question:
      'Two particles of masses 2 kg and 3 kg are at x = 0 m and x = 5 m, respectively. The centre of mass is at:',
    diagramKey: 'com-axis',
    options: ['2 m', '3 m', '3.5 m', '4 m'],
    correctIndex: 1,
    solution:
      'x_cm = (m₁x₁ + m₂x₂) / (m₁ + m₂) = (2×0 + 3×5) / (2 + 3) = 15 / 5 = 3 m.'
  },
  {
    index: 6,
    section: 'A',
    topic: 'Rotational Motion',
    question:
      'A solid cylinder rolls without slipping with centre-of-mass speed v. Its total kinetic energy is:',
    options: ['½ Mv²', '¾ Mv²', 'Mv²', '¼ Mv²'],
    correctIndex: 1,
    solution:
      'For a solid cylinder, I = ½MR² and ω = v/R. Total KE = ½Mv² + ½Iω² = ½Mv² + ¼Mv² = ¾Mv².'
  },
  {
    index: 7,
    section: 'A',
    topic: 'Gravitation',
    question:
      'If the mass of a planet is doubled and its radius is also doubled, the acceleration due to gravity at its surface becomes:',
    options: ['g / 2', 'g', '2g', '4g'],
    correctIndex: 0,
    solution:
      'g = GM / R². With M′ = 2M and R′ = 2R, g′ = G(2M) / (2R)² = (2/4)(GM / R²) = g / 2. (Note: the printed PDF key listed B, which is a typo.)'
  },
  {
    index: 8,
    section: 'A',
    topic: 'Elasticity',
    question:
      'A wire of length L and cross-sectional area A extends by x under a force F. If another wire of the same material has length 2L and area 2A and is subjected to the same force, its extension is:',
    options: ['x / 2', 'x', '2x', '4x'],
    correctIndex: 1,
    solution:
      'Extension ΔL = FL / (AY). Replacing L → 2L and A → 2A leaves the ratio L/A unchanged, so the extension remains x.'
  },
  {
    index: 9,
    section: 'A',
    topic: 'Fluid Mechanics',
    question:
      'A body of volume 500 cm³ is fully immersed in water. The buoyant force on it is: (density of water = 1000 kg/m³, g = 10 m/s²)',
    options: ['0.5 N', '5 N', '50 N', '500 N'],
    correctIndex: 1,
    solution:
      'V = 500 cm³ = 5 × 10⁻⁴ m³. Buoyant force F_b = ρVg = 1000 × (5 × 10⁻⁴) × 10 = 5 N.'
  },
  {
    index: 10,
    section: 'A',
    topic: 'Thermodynamics',
    question:
      'An ideal gas absorbs 500 J of heat and performs 200 J of work. The change in its internal energy is:',
    options: ['200 J', '300 J', '500 J', '700 J'],
    correctIndex: 1,
    solution:
      'By the first law of thermodynamics, ΔU = Q − W = 500 J − 200 J = 300 J.'
  },
  {
    index: 11,
    section: 'A',
    topic: 'Kinetic Theory',
    question:
      'At the same temperature, the ratio of the RMS speeds of hydrogen and oxygen molecules is: (molar masses 2 g/mol and 32 g/mol)',
    options: ['2 : 1', '4 : 1', '8 : 1', '16 : 1'],
    correctIndex: 1,
    solution:
      'v_rms = √(3RT/M) ∝ 1/√M. Therefore v_H₂ / v_O₂ = √(M_O₂ / M_H₂) = √(32 / 2) = √16 = 4 : 1. (Note: the printed PDF key listed C, which is a typo.)'
  },
  {
    index: 12,
    section: 'A',
    topic: 'SHM',
    question:
      'A particle performs SHM with amplitude 5 cm. At displacement 3 cm, the magnitude of its acceleration is what fraction of its maximum acceleration?',
    options: ['3 / 5', '4 / 5', '5 / 3', '2 / 5'],
    correctIndex: 0,
    solution:
      'In SHM, |a| = ω²|x| and a_max = ω²A. Thus |a| / a_max = x / A = 3 / 5.'
  },
  {
    index: 13,
    section: 'A',
    topic: 'Waves',
    question:
      'A string fixed at both ends has length 1 m. If wave speed is 100 m/s, its fundamental frequency is:',
    diagramKey: 'standing-wave',
    options: ['25 Hz', '50 Hz', '100 Hz', '200 Hz'],
    correctIndex: 1,
    solution:
      'For a string fixed at both ends, fundamental frequency f₁ = v / (2L) = 100 / (2 × 1) = 50 Hz.'
  },
  {
    index: 14,
    section: 'A',
    topic: 'Electrostatics',
    question:
      'A charge of 2 μC is placed in an electric field of magnitude 3 × 10⁴ N/C. The magnitude of the force is:',
    options: ['0.006 N', '0.06 N', '0.6 N', '6 N'],
    correctIndex: 1,
    solution:
      'F = qE = (2 × 10⁻⁶ C) × (3 × 10⁴ N/C) = 6 × 10⁻² N = 0.06 N.'
  },
  {
    index: 15,
    section: 'A',
    topic: 'Electric Potential',
    question:
      'The potential at a point 0.3 m from a point charge of +2 μC in vacuum is approximately:',
    options: ['6 × 10³ V', '6 × 10⁴ V', '6 × 10⁵ V', '6 × 10⁶ V'],
    correctIndex: 1,
    solution:
      'V = kq / r = (9 × 10⁹ × 2 × 10⁻⁶) / 0.3 = 1.8 × 10⁴ / 0.3 = 6 × 10⁴ V.'
  },
  {
    index: 16,
    section: 'A',
    topic: 'Capacitors',
    question:
      'A 4 μF capacitor is charged to 10 V. The charge stored is:',
    options: ['4 μC', '10 μC', '40 μC', '400 μC'],
    correctIndex: 2,
    solution:
      'Q = CV = 4 μF × 10 V = 40 μC.'
  },
  {
    index: 17,
    section: 'A',
    topic: 'Current Electricity',
    question:
      'A 12 V battery is connected across a 6 Ω resistor. The current through the resistor is:',
    diagramKey: 'simple-circuit',
    options: ['0.5 A', '2 A', '6 A', '72 A'],
    correctIndex: 1,
    solution:
      "By Ohm's law, I = V / R = 12 V / 6 Ω = 2 A."
  },
  {
    index: 18,
    section: 'A',
    topic: 'Magnetic Effects of Current',
    question:
      'A long straight wire carries a current I. At a distance r from it, the magnetic field is B. If current is doubled and distance is doubled, the field becomes:',
    options: ['B / 2', 'B', '2B', '4B'],
    correctIndex: 1,
    solution:
      'For a long straight wire, B = μ₀I / (2πr). Doubling both I and r keeps I/r unchanged, so the field stays B.'
  },
  {
    index: 19,
    section: 'A',
    topic: 'Electromagnetic Induction',
    question:
      'The magnetic flux through a coil of 50 turns changes by 0.02 Wb in 0.1 s. The magnitude of the average induced emf is:',
    options: ['1 V', '5 V', '10 V', '20 V'],
    correctIndex: 2,
    solution:
      "By Faraday's law, |ε| = N |ΔΦ / Δt| = 50 × (0.02 / 0.1) = 50 × 0.2 = 10 V."
  },
  {
    index: 20,
    section: 'A',
    topic: 'Ray Optics',
    question:
      'An object is placed 30 cm in front of a concave mirror of focal length 15 cm. The image is formed:',
    diagramKey: 'concave-mirror',
    options: [
      '15 cm in front of mirror',
      '30 cm in front of mirror',
      '30 cm behind mirror',
      'At infinity'
    ],
    correctIndex: 1,
    solution:
      'Since f = 15 cm, the centre of curvature is at R = 2f = 30 cm. Placing the object at C (u = −30 cm) forms a real image at C itself: 30 cm in front of the mirror.'
  },

  // ================= SECTION B: Numerical Value Questions (Q21–Q30, +4 / −1) =================
  {
    index: 21,
    section: 'B',
    topic: 'Kinematics',
    question:
      'A particle has initial velocity 5 m/s and constant acceleration 2 m/s². Find its displacement in 4 s (in m).',
    correctNumeric: 36,
    numericTolerance: 0.05,
    unitLabel: 's (m) =',
    solution:
      's = ut + ½at² = (5)(4) + ½(2)(4²) = 20 + 16 = 36 m.'
  },
  {
    index: 22,
    section: 'B',
    topic: 'Work-Energy Theorem',
    question:
      'A 1 kg object is dropped from rest from a height of 20 m. Neglecting air resistance, find its speed just before hitting the ground (in m/s). (Take g = 10 m/s²)',
    correctNumeric: 20,
    numericTolerance: 0.05,
    unitLabel: 'v (m/s) =',
    solution:
      'mgh = ½mv² ⇒ v = √(2gh) = √(2 × 10 × 20) = √400 = 20 m/s.'
  },
  {
    index: 23,
    section: 'B',
    topic: 'Rotational Motion',
    question:
      'A wheel starts from rest and has constant angular acceleration 2 rad/s². Find its angular displacement in 5 s (in rad).',
    correctNumeric: 25,
    numericTolerance: 0.05,
    unitLabel: 'θ (rad) =',
    solution:
      'θ = ω₀t + ½αt² = 0 + ½(2)(5²) = 25 rad.'
  },
  {
    index: 24,
    section: 'B',
    topic: 'Calorimetry',
    question:
      'How much heat (in J) is required to raise the temperature of 0.5 kg of water by 10°C? Specific heat capacity = 4200 J kg⁻¹ °C⁻¹.',
    correctNumeric: 21000,
    numericTolerance: 1,
    unitLabel: 'Q (J) =',
    solution:
      'Q = mcΔT = 0.5 × 4200 × 10 = 21000 J.'
  },
  {
    index: 25,
    section: 'B',
    topic: 'SHM',
    question:
      'A spring-mass system has mass 1 kg and spring constant 100 N/m. Find the time period in seconds. Use π = 3.14.',
    correctNumeric: 0.628,
    numericTolerance: 0.01,
    unitLabel: 'T (s) =',
    solution:
      'T = 2π√(m / k) = 2 × 3.14 × √(1 / 100) = 6.28 × 0.1 = 0.628 s.'
  },
  {
    index: 26,
    section: 'B',
    topic: 'Electrostatics',
    question:
      'Two charges +2 μC and +2 μC are separated by 0.3 m. Find the magnitude of the electrostatic force between them (in N). Take k = 9 × 10⁹ SI.',
    correctNumeric: 0.4,
    numericTolerance: 0.01,
    unitLabel: 'F (N) =',
    solution:
      'F = kq₁q₂ / r² = (9 × 10⁹ × 2×10⁻⁶ × 2×10⁻⁶) / (0.3)² = (36 × 10⁻³) / 0.09 = 0.4 N.'
  },
  {
    index: 27,
    section: 'B',
    topic: 'Current Electricity',
    question:
      'A 10 Ω resistor carries a current of 2 A for 5 s. Find the heat produced (in J).',
    correctNumeric: 200,
    numericTolerance: 0.5,
    unitLabel: 'H (J) =',
    solution:
      "By Joule's heating law, H = I²Rt = 2² × 10 × 5 = 4 × 50 = 200 J."
  },
  {
    index: 28,
    section: 'B',
    topic: 'Magnetic Force',
    question:
      'A wire of length 0.5 m carrying 4 A is placed perpendicular to a magnetic field of 0.2 T. Find the magnetic force on it (in N).',
    correctNumeric: 0.4,
    numericTolerance: 0.01,
    unitLabel: 'F (N) =',
    solution:
      'F = BIL sin 90° = 0.2 × 4 × 0.5 = 0.4 N.'
  },
  {
    index: 29,
    section: 'B',
    topic: 'Modern Physics',
    question:
      'A photon has frequency 5 × 10¹⁴ Hz. Calculate its energy in eV. Use h = 6.6 × 10⁻³⁴ J·s and 1 eV = 1.6 × 10⁻¹⁹ J. Give answer to 2 decimal places.',
    correctNumeric: 2.06,
    numericTolerance: 0.02,
    unitLabel: 'E (eV) =',
    solution:
      'E = hf = (6.6 × 10⁻³⁴ × 5 × 10¹⁴) J = 3.3 × 10⁻¹⁹ J. Converting to eV: E = (3.3 × 10⁻¹⁹) / (1.6 × 10⁻¹⁹) = 2.0625 eV ≈ 2.06 eV.'
  },
  {
    index: 30,
    section: 'B',
    topic: 'Semiconductor Electronics',
    question:
      'A diode is connected in forward bias with a 5 V supply and a 1 kΩ series resistor. Assuming an ideal diode, find the current in mA.',
    correctNumeric: 5,
    numericTolerance: 0.05,
    unitLabel: 'I (mA) =',
    solution:
      'An ideal forward-biased diode has zero voltage drop. Thus I = V / R = 5 V / 1000 Ω = 0.005 A = 5 mA.'
  }
];
