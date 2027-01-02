export type MahadanobTest03Section = 'A' | 'B';
export type MahadanobTest03DiagramKey = 'incline-spring' | 'pipe-continuity' | 'series-circuit';

export interface MahadanobTest03Question {
  index: number; // 1..30
  section: MahadanobTest03Section; // A: Q1-Q20 MCQ (+4/-1), B: Q21-Q30 Numerical (+4/-1)
  topic: string;
  question: string;
  diagramKey?: MahadanobTest03DiagramKey;
  options?: [string, string, string, string]; // Section A
  correctIndex?: 0 | 1 | 2 | 3; // Section A
  correctNumeric?: number; // Section B
  numericTolerance?: number; // Section B
  unitLabel?: string; // Section B
  solution: string;
}

export const MAHADANOB_TEST_03_META = {
  id: 'mahadanob-03',
  title: 'MAHADANOB TEST -03',
  subtitle: 'Physitry Special Mahadanob Test -03',
  topics: 'JEE Main Physics · Full Syllabus · Hard Level',
  durationMinutes: 60,
  totalQuestions: 30,
  maxMarks: 120,
  marksPerCorrect: 4,
  negativeMarks: 1,
  originalPdfUrl: '/assets/aistudio/JEE_Main_Physics_Hard_Mock_Test_7a58c647.pdf'
};

export const MAHADANOB_TEST_03_QUESTIONS: MahadanobTest03Question[] = [
  // ================= SECTION A: Multiple Choice Questions (Q1–Q20, +4 / −1) =================
  {
    index: 1,
    section: 'A',
    topic: 'Mechanics – Variable Acceleration',
    question:
      'A particle moves along the x-axis with acceleration a = (6t − 4) m/s². At t = 0, its velocity is 3 m/s and position is zero. The displacement during the first 3 seconds is:',
    options: ['12 m', '18 m', '24 m', '30 m'],
    correctIndex: 1,
    solution:
      'Integrating acceleration gives v(t) = ∫(6t − 4)dt = 3t² − 4t + 3 (since v(0) = 3). Integrating again gives x(t) = t³ − 2t² + 3t (since x(0) = 0). At t = 3 s, x(3) = 27 − 18 + 9 = 18 m.'
  },
  {
    index: 2,
    section: 'A',
    topic: 'Work, Energy & Power',
    question:
      'A block of mass 2 kg is released from rest on a smooth 30° incline and compresses a spring of force constant 200 N/m by 0.2 m. The vertical height through which it descended is:',
    diagramKey: 'incline-spring',
    options: ['0.1 m', '0.2 m', '0.4 m', '0.5 m'],
    correctIndex: 1,
    solution:
      'By conservation of mechanical energy on a smooth incline, mgh = ½kx². Substituting m = 2 kg, g = 10 m/s², k = 200 N/m, x = 0.2 m gives 20h = ½(200)(0.04) = 4 ⇒ h = 0.2 m.'
  },
  {
    index: 3,
    section: 'A',
    topic: 'Rotational Mechanics',
    question:
      'A uniform disc of mass M and radius R rotates about a fixed axis through its centre with angular velocity ω. A small mass m is gently placed at its rim and sticks to it. The final angular velocity is:',
    options: ['[M / (M + 2m)] ω', '[M / (M + m)] ω', '[M / (2M + m)] ω', 'ω'],
    correctIndex: 0,
    solution:
      'No external torque acts about the axis, so angular momentum is conserved: I₁ω = I₂ω′. With I₁ = ½MR² and I₂ = ½MR² + mR² = ½(M + 2m)R², we get ω′ = [M / (M + 2m)]ω.'
  },
  {
    index: 4,
    section: 'A',
    topic: 'Gravitation',
    question:
      'A satellite revolves in a circular orbit of radius R around a planet with orbital speed v. If its orbital radius becomes 4R, its new orbital speed is:',
    options: ['v / 2', 'v / 4', '2v', '4v'],
    correctIndex: 0,
    solution:
      'Orbital speed is v = √(GM/R) ∝ 1/√R. When radius becomes 4R, v′ = v / √4 = v / 2.'
  },
  {
    index: 5,
    section: 'A',
    topic: 'Fluid Mechanics',
    question:
      'A liquid flows through a horizontal pipe whose cross-sectional area decreases from 8 cm² to 2 cm². If the speed in the wider section is 2 m/s, the speed in the narrower section is:',
    diagramKey: 'pipe-continuity',
    options: ['4 m/s', '6 m/s', '8 m/s', '16 m/s'],
    correctIndex: 2,
    solution:
      'By the equation of continuity, A₁v₁ = A₂v₂. Hence v₂ = (A₁/A₂)v₁ = (8 / 2) × 2 = 8 m/s.'
  },
  {
    index: 6,
    section: 'A',
    topic: 'Simple Harmonic Motion',
    question:
      'A particle performs SHM with amplitude A and angular frequency ω. At displacement x = A/2, the ratio of kinetic energy to potential energy is:',
    options: ['1 : 3', '3 : 1', '1 : 1', '2 : 1'],
    correctIndex: 1,
    solution:
      'KE = ½mω²(A² − x²) and PE = ½mω²x². At x = A/2, KE / PE = (A² − A²/4) / (A²/4) = (3/4) / (1/4) = 3 : 1.'
  },
  {
    index: 7,
    section: 'A',
    topic: 'Waves',
    question:
      'Two sound waves of frequencies 256 Hz and 260 Hz interfere. The number of beats heard in 5 seconds is:',
    options: ['4', '10', '20', '40'],
    correctIndex: 2,
    solution:
      'Beat frequency f_beat = |f₂ − f₁| = 260 − 256 = 4 Hz. Total beats in 5 seconds = 4 × 5 = 20.'
  },
  {
    index: 8,
    section: 'A',
    topic: 'Thermodynamics',
    question:
      'One mole of an ideal gas undergoes an isothermal expansion at temperature T, from volume V to 3V. The work done by the gas is:',
    options: ['RT ln 3', '3RT ln 3', 'RT / 3', '2RT'],
    correctIndex: 0,
    solution:
      'For an isothermal process with n = 1 mol, W = nRT ln(V₂ / V₁) = RT ln(3V / V) = RT ln 3.'
  },
  {
    index: 9,
    section: 'A',
    topic: 'Kinetic Theory',
    question:
      'The root mean square speed of gas molecules at temperature T is v. If the absolute temperature becomes 4T, the new RMS speed is:',
    options: ['v / 2', '2v', '4v', '8v'],
    correctIndex: 1,
    solution:
      'Since v_rms = √(3RT/M) ∝ √T, increasing T to 4T makes v′_rms = √4 · v = 2v.'
  },
  {
    index: 10,
    section: 'A',
    topic: 'Electrostatics',
    question:
      'Two identical positive point charges +q are fixed at x = −a and x = +a. The electric field at the midpoint is:',
    options: ['Zero', 'kq / a²', '2kq / a²', 'Infinite'],
    correctIndex: 0,
    solution:
      'At the midpoint (x = 0), the two charges produce equal electric fields (kq/a²) in opposite directions, so the net electric field is zero.'
  },
  {
    index: 11,
    section: 'A',
    topic: 'Electric Potential',
    question:
      'Four identical charges +q are placed at the four corners of a square of side a. The electric potential at its centre is:',
    options: ['4√2 kq / a', '2√2 kq / a', '4kq / a', 'Zero'],
    correctIndex: 0,
    solution:
      'Distance from each corner to the centre is r = a/√2. Electric potential is a scalar, so V = 4 × [kq / (a/√2)] = 4√2 kq / a.'
  },
  {
    index: 12,
    section: 'A',
    topic: 'Capacitors',
    question:
      'Two capacitors of capacitances C and 2C are connected in series across a battery of voltage V. The potential difference across capacitor C is:',
    options: ['V / 3', '2V / 3', 'V / 2', 'V'],
    correctIndex: 1,
    solution:
      'In series, charge Q is the same on both capacitors, so voltage divides inversely with capacitance: V_C = [2C / (C + 2C)] V = 2V / 3.'
  },
  {
    index: 13,
    section: 'A',
    topic: 'Current Electricity',
    question:
      'Three resistors of 6 Ω, 3 Ω and 2 Ω are connected in parallel. Their equivalent resistance is:',
    options: ['1 Ω', '2 Ω', '3 Ω', '6 Ω'],
    correctIndex: 0,
    solution:
      '1/R_eq = 1/6 + 1/3 + 1/2 = (1 + 2 + 3)/6 = 6/6 = 1 Ω⁻¹ ⇒ R_eq = 1 Ω.'
  },
  {
    index: 14,
    section: 'A',
    topic: "Kirchhoff's Laws",
    question:
      'An ideal 12 V battery is connected to two resistors of 2 Ω and 4 Ω in series. The potential difference across the 4 Ω resistor is:',
    diagramKey: 'series-circuit',
    options: ['2 V', '4 V', '8 V', '12 V'],
    correctIndex: 2,
    solution:
      'Total resistance = 2 + 4 = 6 Ω, so current I = 12 V / 6 Ω = 2 A. Potential difference across 4 Ω resistor = I × 4 = 2 × 4 = 8 V.'
  },
  {
    index: 15,
    section: 'A',
    topic: 'Magnetic Force',
    question:
      'A charged particle enters a uniform magnetic field perpendicular to the field with speed v. If its speed is doubled, the radius of its circular path becomes:',
    options: ['r / 2', 'r', '2r', '4r'],
    correctIndex: 2,
    solution:
      'The radius of the circular path is r = mv / (qB) ∝ v. Doubling the speed doubles the radius to 2r.'
  },
  {
    index: 16,
    section: 'A',
    topic: 'Electromagnetic Induction',
    question:
      'A conducting rod of length l moves with velocity v perpendicular to a uniform magnetic field B, with the rod, velocity and field mutually perpendicular. The induced emf is:',
    options: ['Blv', 'Bv / l', 'Bl / v', 'B / (lv)'],
    correctIndex: 0,
    solution:
      'When B, l, and v are mutually perpendicular, motional emf is directly ε = Blv.'
  },
  {
    index: 17,
    section: 'A',
    topic: 'Alternating Current',
    question:
      'An AC circuit contains a pure inductor of inductance L. If the frequency of the AC supply is doubled, its inductive reactance becomes:',
    options: ['Half', 'Double', 'Four times', 'Unchanged'],
    correctIndex: 1,
    solution:
      'Inductive reactance X_L = ωL = 2πfL ∝ f. When frequency f is doubled, X_L doubles.'
  },
  {
    index: 18,
    section: 'A',
    topic: 'Ray Optics',
    question:
      'An object is placed at a distance of 30 cm from a convex lens of focal length 20 cm. The image distance (magnitude) is:',
    options: ['12 cm', '30 cm', '60 cm', '90 cm'],
    correctIndex: 2,
    solution:
      'Using the lens formula 1/v − 1/u = 1/f with u = −30 cm and f = +20 cm: 1/v = 1/20 − 1/30 = (3 − 2)/60 = 1/60 ⇒ v = +60 cm.'
  },
  {
    index: 19,
    section: 'A',
    topic: 'Wave Optics',
    question:
      "In Young's double-slit experiment, the slit separation is doubled while the screen distance and wavelength remain unchanged. The fringe width becomes:",
    options: ['Double', 'Half', 'Four times', 'Unchanged'],
    correctIndex: 1,
    solution:
      'Fringe width β = λD / d ∝ 1/d. Doubling slit separation d reduces fringe width to half.'
  },
  {
    index: 20,
    section: 'A',
    topic: 'Modern Physics',
    question:
      'The de Broglie wavelength of an electron accelerated through potential difference V is λ. If the accelerating potential is increased to 4V (non-relativistic), the wavelength becomes:',
    options: ['4λ', '2λ', 'λ / 2', 'λ / 4'],
    correctIndex: 2,
    solution:
      'λ = h / √(2meV) ∝ 1/√V. Increasing V to 4V changes wavelength to λ / √4 = λ / 2.'
  },

  // ================= SECTION B: Numerical Value Questions (Q21–Q30, +4 / −1) =================
  {
    index: 21,
    section: 'B',
    topic: 'Centre of Mass',
    question:
      'Three particles of masses 2 kg, 3 kg and 5 kg are placed at positions x = 0 m, 4 m and 10 m, respectively. Find the x-coordinate of their centre of mass (in m).',
    correctNumeric: 6.2,
    numericTolerance: 0.05,
    unitLabel: 'x_cm (m) =',
    solution:
      'x_cm = (m₁x₁ + m₂x₂ + m₃x₃) / (m₁ + m₂ + m₃) = (2×0 + 3×4 + 5×10) / (2 + 3 + 5) = (0 + 12 + 50) / 10 = 6.2 m.'
  },
  {
    index: 22,
    section: 'B',
    topic: 'Circular Motion',
    question:
      'A particle moves in a vertical circle of radius 2 m. What is the minimum speed at its lowest point required to complete the circle (in m/s)? (Take g = 10 m/s²)',
    correctNumeric: 10,
    numericTolerance: 0.05,
    unitLabel: 'v_min (m/s) =',
    solution:
      'Minimum speed at the lowest point to complete a vertical circle is v_min = √(5gR) = √(5 × 10 × 2) = √100 = 10 m/s.'
  },
  {
    index: 23,
    section: 'B',
    topic: 'Elastic Collision',
    question:
      'A particle of mass 2 kg moving at 6 m/s collides head-on elastically with a stationary particle of mass 4 kg. Calculate the magnitude of the velocity of the second particle after collision (in m/s).',
    correctNumeric: 4,
    numericTolerance: 0.05,
    unitLabel: 'v₂ (m/s) =',
    solution:
      'For a head-on elastic collision with u₂ = 0: v₂ = [2m₁ / (m₁ + m₂)] u₁ = [2(2) / (2 + 4)] × 6 = (4/6) × 6 = 4 m/s.'
  },
  {
    index: 24,
    section: 'B',
    topic: 'SHM – Spring Block System',
    question:
      'A block of mass 0.5 kg is attached to a spring of force constant 200 N/m. Calculate the angular frequency of oscillation (in rad/s).',
    correctNumeric: 20,
    numericTolerance: 0.05,
    unitLabel: 'ω (rad/s) =',
    solution:
      'ω = √(k / m) = √(200 / 0.5) = √400 = 20 rad/s.'
  },
  {
    index: 25,
    section: 'B',
    topic: 'Electrostatics',
    question:
      'Two charges +4 μC and +9 μC are separated by 1 m. Find the distance from the first charge where the net electric field is zero (in cm).',
    correctNumeric: 40,
    numericTolerance: 0.1,
    unitLabel: 'x (cm) =',
    solution:
      'Let the null point be at distance x (in cm) from +4 μC (between the charges). Then k(4)/x² = k(9)/(100 − x)² ⇒ 2/x = 3/(100 − x) ⇒ 200 − 2x = 3x ⇒ 5x = 200 ⇒ x = 40 cm.'
  },
  {
    index: 26,
    section: 'B',
    topic: 'Capacitor & Dielectric',
    question:
      'A parallel-plate capacitor has capacitance 10 μF. A dielectric of relative permittivity 4 completely fills the space between its plates while the capacitor remains connected to a 12 V battery. Calculate the new charge (in μC).',
    correctNumeric: 480,
    numericTolerance: 0.5,
    unitLabel: 'Q (μC) =',
    solution:
      'With the battery connected, voltage stays V = 12 V. New capacitance C′ = KC = 4 × 10 = 40 μF. New charge Q′ = C′V = 40 × 12 = 480 μC.'
  },
  {
    index: 27,
    section: 'B',
    topic: 'Current Electricity',
    question:
      'A cell of emf 12 V and internal resistance 1 Ω is connected to an external resistance of 5 Ω. Calculate the power dissipated in the external resistance (in W).',
    correctNumeric: 20,
    numericTolerance: 0.1,
    unitLabel: 'P (W) =',
    solution:
      'Current I = E / (R + r) = 12 / (5 + 1) = 2 A. Power dissipated in external resistor P = I²R = 2² × 5 = 20 W.'
  },
  {
    index: 28,
    section: 'B',
    topic: 'Magnetic Field',
    question:
      'A proton moves perpendicular to a uniform magnetic field of 0.5 T with speed 10⁶ m/s. Calculate the radius of its circular path (in mm). Given: m_p = 1.67 × 10⁻²⁷ kg, e = 1.6 × 10⁻¹⁹ C.',
    correctNumeric: 20.9,
    numericTolerance: 0.15,
    unitLabel: 'r (mm) =',
    solution:
      'r = mv / (eB) = (1.67 × 10⁻²⁷ × 10⁶) / (1.6 × 10⁻¹⁹ × 0.5) = 1.67 × 10⁻²¹ / (0.8 × 10⁻¹⁹) = 0.020875 m = 20.875 mm ≈ 20.9 mm.'
  },
  {
    index: 29,
    section: 'B',
    topic: 'Photoelectric Effect',
    question:
      'The work function of a metal is 2 eV. Light of photon energy 5 eV falls on its surface. Calculate the stopping potential (in V).',
    correctNumeric: 3,
    numericTolerance: 0.05,
    unitLabel: 'V₀ (V) =',
    solution:
      'By Einstein’s photoelectric equation, eV₀ = E − φ = 5 eV − 2 eV = 3 eV ⇒ stopping potential V₀ = 3 V.'
  },
  {
    index: 30,
    section: 'B',
    topic: 'Nuclear Physics',
    question:
      'A radioactive sample initially contains 8 × 10²⁰ nuclei. Its half-life is 10 days. Calculate the number of undecayed nuclei after 30 days, expressed in units of 10²⁰.',
    correctNumeric: 1,
    numericTolerance: 0.05,
    unitLabel: 'N (×10²⁰) =',
    solution:
      'Number of half-lives n = t / t₁/₂ = 30 / 10 = 3. Remaining nuclei N = N₀ / 2ⁿ = (8 × 10²⁰) / 2³ = 1 × 10²⁰. Expressed in units of 10²⁰, the answer is 1.'
  }
];
