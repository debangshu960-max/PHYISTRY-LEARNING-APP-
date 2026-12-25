import { assembleGrandMock, RawGrandMockQ } from './builder';

// Grand Mock 3: 45 Qs | Class 11: 23, Class 12: 22 | All 28 chapters (1–2 each)
// Sources: 12 NCERT, 7 Exemplar, 10 NEET PYQ, 9 JEE Main PYQ, 7 JEE Advanced PYQ
// Difficulty: 13 Easy, 20 Medium, 12 Hard

const MOCK_3_ITEMS: RawGrandMockQ[] = [
  // --- NCERT Easy (8: 4 C11, 4 C12) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'How many significant figures are present in the measured value 0.004050 m?',
    options: ['3', '4', '5', '6'],
    correctIndex: 1,
    solution: 'Leading zeros are non-significant, while trapped and trailing zeros after a decimal point are significant. Thus 4, 0, 5, 0 give 4 significant figures.'
  },
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'A passenger standing inside a stationary bus lurches backward when the bus suddenly accelerates forward. This illustrates Newton’s:',
    options: ['First law (inertia of rest)', 'Second law', 'Third law', 'Law of gravitation'],
    correctIndex: 0,
    solution: 'The lower part of the body moves forward with the bus while the upper body tends to stay at rest due to inertia of rest.'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'Two bodies of masses 2 kg and 6 kg lie on the x-axis at x = 0 m and x = 4 m respectively. Where is the centre of mass located?',
    options: ['x = 1.0 m', 'x = 2.0 m', 'x = 2.5 m', 'x = 3.0 m'],
    correctIndex: 3,
    solution: 'x_cm = (m₁x₁ + m₂x₂)/(m₁ + m₂) = (2×0 + 6×4)/(2 + 6) = 24/8 = 3.0 m.'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'In an isothermal expansion of an ideal gas, which state variable remains constant?',
    options: ['Pressure', 'Volume', 'Internal energy', 'Entropy'],
    correctIndex: 2,
    solution: 'Internal energy of an ideal gas depends only on temperature. Since ΔT = 0 in an isothermal process, ΔU = 0.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'The work done by an electrostatic field in moving a test charge between any two points on an equipotential surface is:',
    options: ['Positive', 'Negative', 'Zero', 'Infinite'],
    correctIndex: 2,
    solution: 'Since ΔV = 0 everywhere on an equipotential surface, work done W = qΔV = 0.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'A stationary charged particle placed inside a uniform static magnetic field experiences a magnetic force that is:',
    options: ['Along the field', 'Opposite to the field', 'Perpendicular to the field', 'Zero'],
    correctIndex: 3,
    solution: 'Magnetic force F = q(v × B). Because the charge is stationary (v = 0), F = 0.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Optical fibres transmit light signals over long distances primarily using the phenomenon of:',
    options: ['Diffraction', 'Polarisation', 'Total internal reflection', 'Dispersion'],
    correctIndex: 2,
    solution: 'Light inside the high-index core hits the cladding boundary at angles greater than the critical angle and undergoes repeated total internal reflection.'
  },
  {
    chapterId: 'c12-11',
    chapterTag: 'Dual Nature of Radiation & Matter',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'What is the work function of a metal surface whose threshold wavelength is 620 nm? (Take hc = 1240 eV·nm)',
    options: ['1.0 eV', '2.0 eV', '3.0 eV', '4.0 eV'],
    correctIndex: 1,
    solution: 'φ₀ = hc/λ₀ = 1240 / 620 = 2.0 eV.'
  },

  // --- NCERT Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Statement',
    question: 'Statement I: In an elastic collision between two identical masses in one dimension, they exchange their velocities.\nStatement II: In an inelastic collision, neither linear momentum nor kinetic energy is conserved.',
    options: [
      'Both Statement I and Statement II are correct',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
      'Both Statement I and Statement II are incorrect'
    ],
    correctIndex: 1,
    solution: 'Statement I is true for head-on elastic collisions of equal masses. Statement II is false because linear momentum is conserved in all isolated collisions, including inelastic ones.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Two tuning forks A and B produce 5 beats per second. Fork A has frequency 256 Hz. When a little wax is loaded on B, the beat frequency drops to 2 Hz. What was the original frequency of B?',
    options: ['251 Hz', '253 Hz', '259 Hz', '261 Hz'],
    correctIndex: 3,
    solution: 'Initially f_B = 256 ± 5 = 261 Hz or 251 Hz. Loading wax lowers f_B. Since beat frequency decreases (5 → 2), f_B must have been greater than 256 Hz, so f_B = 261 Hz.'
  },
  {
    chapterId: 'c12-05',
    chapterTag: 'Magnetism & Matter',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A short bar magnet has a magnetic moment of 0.4 J/T. What is the magnitude of the magnetic field at a point on its axial line 10 cm from its centre? (μ₀/4π = 10⁻⁷ T·m/A)',
    options: ['4 × 10⁻⁵ T', '8 × 10⁻⁵ T', '1.6 × 10⁻⁴ T', '3.2 × 10⁻⁴ T'],
    correctIndex: 1,
    solution: 'B_axial = (μ₀/4π)(2M/r³) = 10⁻⁷ × (2 × 0.4) / (0.1)³ = 10⁻⁷ × 0.8 / 10⁻³ = 8 × 10⁻⁵ T.'
  },
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'In a full-wave rectifier fed by a 50 Hz AC mains supply, the fundamental ripple frequency in the rectified DC output is:',
    options: ['25 Hz', '50 Hz', '100 Hz', '200 Hz'],
    correctIndex: 2,
    solution: 'Both half-cycles are inverted into the same polarity, doubling the pulse frequency to 2f = 100 Hz.'
  },

  // --- Exemplar Easy (2: 1 C11, 1 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Assertion-Reason',
    question: 'Assertion (A): A body can have zero instantaneous velocity and still be accelerating.\nReason (R): At the highest point of vertical throw, velocity is zero while gravitational acceleration remains g downward.',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is not the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true'
    ],
    correctIndex: 0,
    solution: 'Acceleration measures the rate of change of velocity, not velocity itself. At the peak of vertical motion, v = 0 while a = −g.'
  },
  {
    chapterId: 'c12-08',
    chapterTag: 'Electromagnetic Waves',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which region of the electromagnetic spectrum is commonly used in satellite communication and radar systems?',
    options: ['Infrared rays', 'Microwaves', 'Ultraviolet rays', 'Gamma rays'],
    correctIndex: 1,
    solution: 'Microwaves have short wavelengths suitable for narrow beams and easily penetrate Earth’s atmosphere for radar and satellite links.'
  },

  // --- Exemplar Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A satellite orbits Earth very close to its surface with orbital period T. What will be the orbital period of another satellite orbiting at an altitude equal to 3R above Earth’s surface? (Earth radius = R)',
    options: ['2T', '4T', '8T', '16T'],
    correctIndex: 2,
    solution: 'New orbital radius r₂ = R + 3R = 4R. By Kepler’s 3rd law, T₂/T₁ = (4R/R)^(3/2) = 4^(3/2) = 8 ⇒ T₂ = 8T.'
  },
  {
    chapterId: 'c11-10',
    chapterTag: 'Thermal Properties of Matter',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Graph',
    question: 'On a Wien’s displacement curve (spectral emissive power vs wavelength), if the absolute temperature of a blackbody is doubled, the peak emission wavelength λ_m becomes:',
    options: ['One-fourth', 'Half', 'Double', 'Four times'],
    correctIndex: 1,
    solution: 'Wien’s law states λ_m T = b (constant). Doubling T halves λ_m.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A cylindrical copper wire of resistance 10 Ω is stretched uniformly to double its length without changing its volume. What is its new resistance?',
    options: ['20 Ω', '30 Ω', '40 Ω', '80 Ω'],
    correctIndex: 2,
    solution: 'With volume constant, R ∝ L². Doubling length multiplies resistance by 2² = 4, giving 40 Ω.'
  },
  {
    chapterId: 'c12-13',
    chapterTag: 'Nuclei',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'The nuclear force between two nucleons inside a stable nucleus is:',
    options: [
      'Charge-dependent and long-range',
      'Always attractive at all separations',
      'Short-range, charge-independent, and strongly attractive around 1–2 fm',
      'Weaker than electrostatic repulsion between protons'
    ],
    correctIndex: 2,
    solution: 'Nuclear forces act strongly over ~1–2 fm, do not depend on electric charge (pp ≈ nn ≈ np), and become repulsive below ~0.8 fm.'
  },

  // --- Exemplar Hard (1: 1 C11) ---
  {
    chapterId: 'c11-08',
    chapterTag: 'Mechanical Properties of Solids',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A steel wire of length 2 m and cross-sectional area 1 mm² stretches by 1 mm when loaded with a mass. If Young’s modulus Y = 2 × 10¹¹ N/m², the elastic potential energy stored in the wire is:',
    options: ['0.025 J', '0.050 J', '0.100 J', '0.200 J'],
    correctIndex: 1,
    solution: 'U = (1/2) × (YA/L) × (ΔL)² = 0.5 × (2×10¹¹ × 10⁻⁶ / 2) × (10⁻³)² = 0.5 × 10⁵ × 10⁻⁶ = 0.050 J.'
  },

  // --- NEET PYQ Easy (3: 1 C11, 2 C12) ---
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A particle moves in a circle of radius 2 m at a constant speed of 4 m/s. What is the magnitude of its centripetal acceleration?',
    options: ['2 m/s²', '4 m/s²', '8 m/s²', '16 m/s²'],
    correctIndex: 2,
    solution: 'a_c = v²/r = 4²/2 = 16/2 = 8 m/s².'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which statement about electric field lines is strictly true?',
    options: [
      'They form closed loops in electrostatics',
      'Two electric field lines can intersect at a neutral point',
      'They never intersect each other',
      'They start on negative charges and end on positive charges'
    ],
    correctIndex: 2,
    solution: 'Intersection would imply two distinct directions of electric field at the same point, which is physically impossible.'
  },
  {
    chapterId: 'c12-12',
    chapterTag: 'Atoms',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'In the hydrogen emission spectrum, transitions ending at the n = 2 energy level belong to which series?',
    options: ['Lyman series (UV)', 'Balmer series (Visible)', 'Paschen series (IR)', 'Brackett series (IR)'],
    correctIndex: 1,
    solution: 'Transitions from n ≥ 3 down to n = 2 produce the Balmer series, whose first few lines fall in the visible spectrum.'
  },

  // --- NEET PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A small steel sphere of radius r falls through a viscous liquid and reaches terminal velocity v_T. Another sphere of the same material with radius 2r falls through the same liquid. Its terminal velocity will be:',
    options: ['v_T', '2v_T', '4v_T', '8v_T'],
    correctIndex: 2,
    solution: 'By Stokes’ law, v_T = 2r²(ρ − σ)g / (9η) ∝ r². Doubling the radius quadruples terminal velocity to 4v_T.'
  },
  {
    chapterId: 'c11-12',
    chapterTag: 'Kinetic Theory',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'At what temperature is the rms speed of nitrogen molecules double their rms speed at 27 °C?',
    options: ['54 °C', '327 °C', '627 °C', '927 °C'],
    correctIndex: 3,
    solution: 'v_rms ∝ √T. Doubling v_rms quadruples Kelvin temperature: T₂ = 4 × (27 + 273) = 1200 K = 927 °C.'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A particle in SHM has maximum speed 0.8 m/s and maximum acceleration 1.6 m/s². What is the amplitude of oscillation?',
    options: ['0.2 m', '0.4 m', '0.8 m', '1.6 m'],
    correctIndex: 1,
    solution: 'ω = a_max / v_max = 1.6 / 0.8 = 2 rad/s. Amplitude A = v_max / ω = 0.8 / 2 = 0.4 m.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'An inductor of inductance 0.2 H carries a steady current of 4 A. How much magnetic energy is stored in it?',
    options: ['0.8 J', '1.6 J', '3.2 J', '6.4 J'],
    correctIndex: 1,
    solution: 'U = (1/2)LI² = 0.5 × 0.2 × 16 = 1.6 J.'
  },
  {
    chapterId: 'c12-07',
    chapterTag: 'Alternating Current',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'An ideal step-up transformer has 100 primary turns and 1000 secondary turns. If 220 V AC is applied to the primary and the secondary delivers 0.5 A, what is the primary current?',
    options: ['0.05 A', '2.5 A', '5.0 A', '10.0 A'],
    correctIndex: 2,
    solution: 'For an ideal transformer, I_p / I_s = N_s / N_p ⇒ I_p = 0.5 × (1000/100) = 5.0 A.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'In a Young’s double slit experiment, fringe width is 0.4 mm. If the entire apparatus is immersed in a liquid of refractive index 4/3, what is the new fringe width?',
    options: ['0.20 mm', '0.30 mm', '0.40 mm', '0.53 mm'],
    correctIndex: 1,
    solution: 'β′ = β/μ = 0.4 / (4/3) = 0.30 mm.'
  },

  // --- NEET PYQ Hard (1: 1 C12) ---
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Two point charges +9q and +q are fixed at a distance d apart. At what distance from +9q along the line joining them is the net electric field zero?',
    options: ['d/4', 'd/2', '2d/3', '3d/4'],
    correctIndex: 3,
    solution: 'Between the like charges, k(9q)/x² = kq/(d − x)² ⇒ 3/x = 1/(d − x) ⇒ 3d − 3x = x ⇒ x = 3d/4.'
  },

  // --- JEE Main PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'If energy E, velocity v, and time T are chosen as fundamental quantities, the dimensional formula of surface tension is:',
    options: ['[E v⁻² T⁻²]', '[E v⁻¹ T⁻²]', '[E v⁻² T⁻¹]', '[E² v⁻² T⁻²]'],
    correctIndex: 0,
    solution: 'Surface tension = Energy / Area = E / (vT)² = [E v⁻² T⁻²].'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A constant torque of 20 N·m acts on a wheel of moment of inertia 4 kg·m² initially at rest. What is its angular speed after 3 seconds?',
    options: ['5 rad/s', '10 rad/s', '15 rad/s', '20 rad/s'],
    correctIndex: 2,
    solution: 'α = τ/I = 20/4 = 5 rad/s². After 3 s, ω = αt = 5 × 3 = 15 rad/s.'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'The efficiency of a reversible Carnot engine is 1/6. When the temperature of the sink is lowered by 62 °C (while keeping source fixed), its efficiency doubles to 1/3. What is the temperature of the source?',
    options: ['310 K', '372 K', '400 K', '434 K'],
    correctIndex: 1,
    solution: 'T_C/T_H = 5/6 and (T_C − 62)/T_H = 2/3 = 4/6. Subtracting gives 62/T_H = 1/6 ⇒ T_H = 372 K.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Three capacitors of 2 μF, 3 μF, and 6 μF are connected in series across a 10 V battery. What is the charge stored on the 3 μF capacitor?',
    options: ['5 μC', '10 μC', '15 μC', '30 μC'],
    correctIndex: 1,
    solution: '1/C_eq = 1/2 + 1/3 + 1/6 = 1 ⇒ C_eq = 1 μF. Charge in series is identical on every capacitor: Q = C_eq V = 1 × 10 = 10 μC.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A long solenoid of length 0.5 m has 500 turns and carries a current of 2 A. What is the magnetic field well inside the solenoid? (μ₀ = 4π × 10⁻⁷ T·m/A)',
    options: ['4π × 10⁻⁴ T', '8π × 10⁻⁴ T', '1.6π × 10⁻³ T', '2π × 10⁻³ T'],
    correctIndex: 1,
    solution: 'n = N/L = 500/0.5 = 1000 m⁻¹. B = μ₀nI = 4π × 10⁻⁷ × 1000 × 2 = 8π × 10⁻⁴ T.'
  },
  {
    chapterId: 'c12-11',
    chapterTag: 'Dual Nature of Radiation & Matter',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Photons of energy 4.5 eV strike a metal surface of work function 2.5 eV. What is the maximum speed of the emitted photoelectrons? (Approximate with m_e ≈ 9.1 × 10⁻³¹ kg, 1 eV = 1.6 × 10⁻¹⁹ J)',
    options: ['4.2 × 10⁵ m/s', '6.0 × 10⁵ m/s', '8.4 × 10⁵ m/s', '1.2 × 10⁶ m/s'],
    correctIndex: 2,
    solution: 'K_max = 4.5 − 2.5 = 2.0 eV = 3.2 × 10⁻¹⁹ J. v_max = √(2K/m) = √(6.4×10⁻¹⁹ / 9.1×10⁻³¹) ≈ √(7.03×10¹¹) ≈ 8.4 × 10⁵ m/s.'
  },

  // --- JEE Main PYQ Hard (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A 10 kg shell at rest explodes into two fragments of masses 4 kg and 6 kg. If the 4 kg fragment moves at 15 m/s east, what is the kinetic energy of the 6 kg fragment?',
    options: ['150 J', '200 J', '300 J', '450 J'],
    correctIndex: 2,
    solution: 'By momentum conservation: 4×15 = 6×v ⇒ v = 10 m/s west. Kinetic energy K = (1/2)×6×10² = 300 J.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A sonometer wire of length 1 m resonates with a tuning fork of 250 Hz when under tension T. If the tension is quadrupled and length is halved, what is its new fundamental frequency?',
    options: ['250 Hz', '500 Hz', '1000 Hz', '2000 Hz'],
    correctIndex: 2,
    solution: 'f = (1/2L)√(T/μ). Halving L multiplies f by 2; quadrupling T multiplies f by √4 = 2. Total factor = 4 ⇒ f′ = 4 × 250 = 1000 Hz.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A compound microscope uses an objective of focal length 2 cm and an eyepiece of focal length 5 cm with the objective forming its real image 20 cm behind it. When the final image is at infinity (D = 25 cm), what is the angular magnification?',
    options: ['36', '45', '50', '60'],
    correctIndex: 1,
    solution: 'From 1/u_o = 1/v_o − 1/f_o = 1/20 − 1/2 = −9/20, |m_o| = |v_o/u_o| = 9. For relaxed eye, M = |m_o| × (D/f_e) = 9 × (25/5) = 45.'
  },

  // --- JEE Advanced PYQ Hard (7: 4 C11, 3 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Graph',
    question: 'A particle moves along the x-axis with velocity v = α√x (where α is a positive constant) and starts from x = 0 at t = 0. How does its displacement x vary with time t?',
    options: ['x ∝ t', 'x ∝ t²', 'x ∝ t³', 'x ∝ √t'],
    correctIndex: 1,
    solution: 'dx/dt = α x^(1/2) ⇒ x^(−1/2) dx = α dt. Integrating gives 2√x = αt ⇒ x = (α²/4)t², so x ∝ t².'
  },
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'The potential energy of a particle moving along the x-axis is U(x) = x² − 4x + 6 (in J, x in m). At what position is the particle in stable equilibrium?',
    options: ['x = 0 m', 'x = 1 m', 'x = 2 m', 'x = 4 m'],
    correctIndex: 2,
    solution: 'F = −dU/dx = −(2x − 4) = 0 ⇒ x = 2 m. Since d²U/dx² = +2 > 0, x = 2 m is a position of stable equilibrium.'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A thin uniform rod of mass M and length L is pivoted freely at one end and held horizontally, then released from rest. What is its initial angular acceleration? (g = acceleration due to gravity)',
    options: ['g/L', '3g/(2L)', '2g/L', '3g/L'],
    correctIndex: 1,
    solution: 'Torque about pivot τ = Mg(L/2). Moment of inertia I = ML²/3. Thus α = τ/I = (MgL/2) / (ML²/3) = 3g/(2L).'
  },
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Air streams horizontally over the flat roof of a house at speed 40 m/s while air inside is stationary. If density of air is 1.25 kg/m³, what is the net upward pressure difference on the roof?',
    options: ['500 Pa', '1000 Pa', '1500 Pa', '2000 Pa'],
    correctIndex: 1,
    solution: 'By Bernoulli’s principle, ΔP = (1/2)ρv² = 0.5 × 1.25 × 40² = 0.5 × 1.25 × 1600 = 1000 Pa.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'N identical cells each of emf E and internal resistance r are connected in series. When one cell is accidentally reversed, what is the effective emf and internal resistance of the battery?',
    options: [
      '(N − 1)E, (N − 1)r',
      '(N − 2)E, Nr',
      '(N − 2)E, (N − 2)r',
      'NE, Nr'
    ],
    correctIndex: 1,
    solution: 'One reversed cell cancels itself plus one properly aligned cell, leaving net emf (N − 2)E. Internal resistances always add in series, giving Nr.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A square loop of side 10 cm and resistance 2 Ω is pulled out of a uniform 0.5 T magnetic field (perpendicular to the loop) completely in 0.1 s. What is the total charge that flows through the loop?',
    options: ['1.25 mC', '2.50 mC', '5.00 mC', '10.0 mC'],
    correctIndex: 1,
    solution: 'Δq = ΔΦ/R = (BA)/R = (0.5 × 0.01)/2 = 0.0025 C = 2.50 mC. Note it is independent of time taken.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Unpolarised light of intensity I₀ passes through three polaroids in series. The first and third polaroids are crossed (90° apart), and the middle polaroid makes an angle of 45° with both. What is the transmitted intensity?',
    options: ['0', 'I₀/4', 'I₀/8', 'I₀/16'],
    correctIndex: 2,
    solution: 'After P₁: I₁ = I₀/2. After P₂ (45°): I₂ = (I₀/2)cos²45° = I₀/4. After P₃ (45° from P₂): I₃ = (I₀/4)cos²45° = I₀/8.'
  }
];

export const GRAND_MOCK_3 = assembleGrandMock(3, MOCK_3_ITEMS);
