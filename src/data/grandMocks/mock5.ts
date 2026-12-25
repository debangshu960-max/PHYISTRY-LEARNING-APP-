import { assembleGrandMock, RawGrandMockQ } from './builder';

// Grand Mock 5: 45 Qs | Class 11: 23, Class 12: 22 | All 28 chapters (1–2 each)
// Sources: 12 NCERT, 7 Exemplar, 10 NEET PYQ, 9 JEE Main PYQ, 7 JEE Advanced PYQ
// Difficulty: 13 Easy, 20 Medium, 12 Hard

const MOCK_5_ITEMS: RawGrandMockQ[] = [
  // --- NCERT Easy (8: 4 C11, 4 C12) ---
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'At the highest point of a projectile launched obliquely upward (ignoring air resistance), the angle between its velocity vector and acceleration vector is:',
    options: ['0°', '45°', '90°', '180°'],
    correctIndex: 2,
    solution: 'At the peak, velocity is purely horizontal while acceleration (g) acts vertically downward, making a 90° angle.'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'The physical quantity defined as the time rate of change of angular momentum of a rigid body is:',
    options: ['Angular impulse', 'Torque', 'Moment of inertia', 'Rotational power'],
    correctIndex: 1,
    solution: 'By Newton’s second law for rotation, τ = dL/dt.'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which thermodynamic process takes place at constant volume with zero mechanical work done by the gas?',
    options: ['Isobaric', 'Isochoric', 'Isothermal', 'Adiabatic'],
    correctIndex: 1,
    solution: 'In an isochoric process, dV = 0, so W = ∫P dV = 0.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Longitudinal sound waves can travel through which of the following media?',
    options: ['Solids only', 'Liquids and gases only', 'Vacuum only', 'Solids, liquids, and gases'],
    correctIndex: 3,
    solution: 'Sound propagates via compressions and rarefactions, requiring a material medium with elasticity and inertia (solid, liquid, or gas).'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Kirchhoff’s junction rule (current law) is based on the conservation of:',
    options: ['Energy', 'Linear momentum', 'Electric charge', 'Angular momentum'],
    correctIndex: 2,
    solution: 'Charge cannot accumulate steadily at a circuit node, so sum of incoming currents equals sum of outgoing currents.'
  },
  {
    chapterId: 'c12-05',
    chapterTag: 'Magnetism & Matter',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Magnetic field lines inside a current-carrying bar solenoid run from:',
    options: ['North pole to South pole', 'South pole to North pole', 'Outward radially from axis', 'They vanish inside'],
    correctIndex: 1,
    solution: 'Magnetic field lines always form closed loops: outside they run N → S, and inside the magnet/solenoid they return S → N.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which phenomenon confirms that light waves are transverse in nature?',
    options: ['Interference', 'Diffraction', 'Polarisation', 'Refraction'],
    correctIndex: 2,
    solution: 'Only transverse waves can be polarised by restricting vibrations to a single plane perpendicular to propagation.'
  },
  {
    chapterId: 'c12-11',
    chapterTag: 'Dual Nature of Radiation & Matter',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'What is the momentum of a photon of wavelength 6.62 × 10⁻⁷ m? (h = 6.62 × 10⁻³⁴ J·s)',
    options: ['1 × 10⁻²⁷ kg·m/s', '2 × 10⁻²⁷ kg·m/s', '4 × 10⁻²⁷ kg·m/s', '6.62 × 10⁻²⁷ kg·m/s'],
    correctIndex: 0,
    solution: 'p = h/λ = (6.62 × 10⁻³⁴) / (6.62 × 10⁻⁷) = 1 × 10⁻²⁷ kg·m/s.'
  },

  // --- NCERT Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Find the dimensional formula of the universal gravitational constant G:',
    options: ['[M⁻¹L³T⁻²]', '[M¹L³T⁻²]', '[M⁻¹L²T⁻²]', '[M⁻²L³T⁻¹]'],
    correctIndex: 0,
    solution: 'G = Fr²/(m₁m₂) ⇒ [G] = [MLT⁻²][L²]/[M²] = [M⁻¹L³T⁻²].'
  },
  {
    chapterId: 'c11-08',
    chapterTag: 'Mechanical Properties of Solids',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Statement',
    question: 'Statement I: Young’s modulus and shear modulus are defined only for solids.\nStatement II: Bulk modulus is defined for solids, liquids, and gases alike.',
    options: [
      'Both Statement I and Statement II are correct',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
      'Both Statement I and Statement II are incorrect'
    ],
    correctIndex: 0,
    solution: 'Fluids cannot sustain static shear or tensile stress, so Y and G apply only to solids. All three states resist uniform volume compression (Bulk modulus B).'
  },
  {
    chapterId: 'c12-08',
    chapterTag: 'Electromagnetic Waves',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'Arrange the following electromagnetic waves in strictly increasing order of wavelength:',
    options: [
      'X-rays < Visible < Infrared < Radio waves',
      'Radio waves < Infrared < Visible < X-rays',
      'Visible < X-rays < Infrared < Radio waves',
      'X-rays < Infrared < Visible < Radio waves'
    ],
    correctIndex: 0,
    solution: 'Wavelength increases from gamma → X-rays → UV → visible → infrared → microwaves → radio waves.'
  },
  {
    chapterId: 'c12-12',
    chapterTag: 'Atoms',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'The total energy of an electron in the ground state of a hydrogen atom is −13.6 eV. What is its kinetic energy in the first excited state (n = 2)?',
    options: ['−3.4 eV', '+3.4 eV', '+6.8 eV', '+13.6 eV'],
    correctIndex: 1,
    solution: 'At n = 2, total energy E₂ = −13.6/4 = −3.4 eV. Kinetic energy K = −E = +3.4 eV.'
  },

  // --- Exemplar Easy (2: 1 C11, 1 C12) ---
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Assertion-Reason',
    question: 'Assertion (A): Pulling a lawn roller is easier than pushing it across level ground.\nReason (R): When pulling at an upward angle, the vertical component of applied force reduces the normal reaction and hence friction.',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is not the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true'
    ],
    correctIndex: 0,
    solution: 'Pulling gives N = mg − F sin θ, reducing kinetic friction μN compared to pushing where N = mg + F sin θ.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'If a solid neutral metal sphere is placed inside a uniform external electric field, what is the net electric field inside the conducting material at electrostatic equilibrium?',
    options: ['Equal to the external field', 'Double the external field', 'Half the external field', 'Zero'],
    correctIndex: 3,
    solution: 'Free electrons redistribute on the surface until their induced field completely cancels the external field inside the conductor.'
  },

  // --- Exemplar Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Graph',
    question: 'A position-time (x-t) graph is a straight line with a negative slope. This indicates the particle moves with:',
    options: [
      'Increasing positive velocity',
      'Constant negative velocity',
      'Constant negative acceleration',
      'Zero velocity'
    ],
    correctIndex: 1,
    solution: 'Slope dx/dt of an x-t graph equals instantaneous velocity. A constant negative slope means constant velocity in the negative direction.'
  },
  {
    chapterId: 'c11-10',
    chapterTag: 'Thermal Properties of Matter',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'At what temperature do the Celsius and Fahrenheit scales read the exact same numerical value?',
    options: ['−20°', '−32°', '−40°', '0°'],
    correctIndex: 2,
    solution: 'Setting C = F = x in x/5 = (x − 32)/9 gives 9x = 5x − 160 ⇒ 4x = −160 ⇒ x = −40°.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'Why is the magnetic force acting on a moving charged particle unable to change its kinetic energy?',
    options: [
      'Magnetic field is always weak',
      'Magnetic force always acts perpendicular to velocity, doing zero work',
      'Magnetic force acts only on neutral particles',
      'Charge is destroyed by magnetic fields'
    ],
    correctIndex: 1,
    solution: 'F = q(v × B) ⇒ F·v = 0, so instantaneous power P = 0 and speed/KE stay constant.'
  },
  {
    chapterId: 'c12-13',
    chapterTag: 'Nuclei',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A radioactive sample has a half-life of 10 days. What fraction of the original undecayed nuclei remains after 30 days?',
    options: ['1/3', '1/4', '1/6', '1/8'],
    correctIndex: 3,
    solution: 'Number of half-lives n = 30/10 = 3. Remaining fraction N/N₀ = (1/2)³ = 1/8.'
  },

  // --- Exemplar Hard (1: 1 C11) ---
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Two soap bubbles of radii 3 cm and 4 cm coalesce in vacuum under isothermal conditions to form a single bubble. What is the radius of the new bubble?',
    options: ['3.5 cm', '5.0 cm', '6.0 cm', '7.0 cm'],
    correctIndex: 1,
    solution: 'Under isothermal conditions in vacuum, surface energy is conserved: 8πr₁²T + 8πr₂²T = 8πR²T ⇒ R = √(3² + 4²) = 5.0 cm.'
  },

  // --- NEET PYQ Easy (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A 2 kg body falls freely from rest from a height of 20 m (g = 10 m/s²). What is its kinetic energy just before hitting the ground?',
    options: ['200 J', '400 J', '600 J', '800 J'],
    correctIndex: 1,
    solution: 'By energy conservation, K = mgh = 2 × 10 × 20 = 400 J.'
  },
  {
    chapterId: 'c11-12',
    chapterTag: 'Kinetic Theory',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'What is the ratio of specific heats γ = C_p / C_v for an ideal monoatomic gas?',
    options: ['7/5', '4/3', '5/3', '3/2'],
    correctIndex: 2,
    solution: 'For a monoatomic gas (f = 3), C_v = 3R/2, C_p = 5R/2 ⇒ γ = 5/3.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A 5 μF capacitor is charged to a potential difference of 200 V. How much electrostatic energy is stored in it?',
    options: ['0.05 J', '0.10 J', '0.20 J', '1.00 J'],
    correctIndex: 1,
    solution: 'U = (1/2)CV² = 0.5 × 5 × 10⁻⁶ × 4 × 10⁴ = 0.10 J.'
  },

  // --- NEET PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A planet orbits the Sun in an elliptical path. At perihelion (distance r₁) its speed is v₁. What is its speed at aphelion (distance r₂)?',
    options: ['v₁(r₁/r₂)', 'v₁(r₂/r₁)', 'v₁√(r₁/r₂)', 'v₁(r₁/r₂)²'],
    correctIndex: 0,
    solution: 'By conservation of angular momentum: m v₁ r₁ = m v₂ r₂ ⇒ v₂ = v₁(r₁/r₂).'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Two springs of constants k and 2k are connected in parallel to a block of mass m. What is the effective spring constant of the combination?',
    options: ['2k/3', 'k', '1.5k', '3k'],
    correctIndex: 3,
    solution: 'For springs in parallel, k_eff = k₁ + k₂ = k + 2k = 3k.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A transverse wave travelling along a string is given by y = 0.05 sin(4πt − 2πx) in SI units. What is the wave speed?',
    options: ['0.5 m/s', '1.0 m/s', '2.0 m/s', '4.0 m/s'],
    correctIndex: 2,
    solution: 'Wave speed v = ω/k = (4π) / (2π) = 2.0 m/s.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A coil of 200 turns experiences a uniform magnetic flux decrease from 5 × 10⁻³ Wb to 1 × 10⁻³ Wb in 0.1 s. What is the average induced emf?',
    options: ['4 V', '8 V', '12 V', '16 V'],
    correctIndex: 1,
    solution: 'ε = N |ΔΦ/Δt| = 200 × (4 × 10⁻³ / 0.1) = 200 × 0.04 = 8 V.'
  },
  {
    chapterId: 'c12-07',
    chapterTag: 'Alternating Current',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'In a series LCR circuit, L = 10 mH and C = 10 μF. What is the resonant angular frequency ω₀?',
    options: ['1000 rad/s', '2500 rad/s', '3162 rad/s', '10000 rad/s'],
    correctIndex: 2,
    solution: 'ω₀ = 1/√(LC) = 1/√(10⁻² × 10⁻⁵) = 1/√(10⁻⁷) = √(10⁷) ≈ 3162 rad/s.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'An astronomical telescope in normal adjustment uses an objective lens of focal length 100 cm and an eyepiece of focal length 5 cm. What is its magnifying power and tube length?',
    options: ['M = 20, L = 105 cm', 'M = 20, L = 95 cm', 'M = 10, L = 105 cm', 'M = 25, L = 100 cm'],
    correctIndex: 0,
    solution: 'In normal adjustment, M = f_o/f_e = 100/5 = 20 and length L = f_o + f_e = 105 cm.'
  },

  // --- NEET PYQ Hard (1: 1 C12) ---
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Hard',
    format: 'Conceptual',
    question: 'Which logic gate produces a LOW (0) output ONLY when both of its inputs A and B are HIGH (1)?',
    options: ['NOR gate', 'NAND gate', 'XOR gate', 'OR gate'],
    correctIndex: 1,
    solution: 'Truth table of NAND: (0,0)→1, (0,1)→1, (1,0)→1, (1,1)→0. It is LOW only when both inputs are HIGH.'
  },

  // --- JEE Main PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'The percentage error in measuring the radius of a solid sphere is 2%. What is the percentage error in calculating its volume?',
    options: ['2%', '4%', '6%', '8%'],
    correctIndex: 2,
    solution: 'V = (4/3)πr³ ⇒ ΔV/V = 3(Δr/r) = 3 × 2% = 6%.'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A uniform thin circular ring of mass M and radius R has moment of inertia MR² about its central perpendicular axis. What is its moment of inertia about a tangent in its own plane?',
    options: ['MR²', '(3/2)MR²', '2MR²', '(5/2)MR²'],
    correctIndex: 1,
    solution: 'By perpendicular axis theorem, I_diameter = MR²/2. By parallel axis theorem, I_tangent = MR²/2 + MR² = (3/2)MR².'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A refrigerator operates between a cold reservoir at 270 K and a hot room at 300 K. What is its ideal coefficient of performance (COP)?',
    options: ['6', '9', '10', '12'],
    correctIndex: 1,
    solution: 'COP = T_C / (T_H − T_C) = 270 / (300 − 270) = 270 / 30 = 9.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Two identical heaters rated 1000 W each at 220 V are connected in parallel across a 220 V supply. How much time do they take together to deliver 120 kJ of heat?',
    options: ['30 s', '60 s', '90 s', '120 s'],
    correctIndex: 1,
    solution: 'In parallel at rated voltage, P_total = 1000 + 1000 = 2000 W. Time t = E/P = 120000 / 2000 = 60 s.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'An alpha particle moving perpendicular to a 0.5 T magnetic field travels in a circular path of radius 0.2 m. What is its linear momentum? (q = 3.2 × 10⁻¹⁹ C)',
    options: ['1.6 × 10⁻²⁰ kg·m/s', '3.2 × 10⁻²⁰ kg·m/s', '6.4 × 10⁻²⁰ kg·m/s', '1.28 × 10⁻¹⁹ kg·m/s'],
    correctIndex: 1,
    solution: 'p = qBR = 3.2 × 10⁻¹⁹ × 0.5 × 0.2 = 3.2 × 10⁻²⁰ kg·m/s.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'In a Young’s double slit experiment, slits are 0.5 mm apart, the screen is 1 m away, and wavelength is 500 nm. What is the distance between two consecutive bright fringes?',
    options: ['0.5 mm', '1.0 mm', '1.5 mm', '2.0 mm'],
    correctIndex: 1,
    solution: 'Fringe width β = λD/d = (500 × 10⁻⁹ × 1) / (0.5 × 10⁻³) = 1.0 × 10⁻³ m = 1.0 mm.'
  },

  // --- JEE Main PYQ Hard (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Two blocks of mass 3 kg and 5 kg rest in contact on a smooth horizontal floor. A horizontal push of 24 N is applied on the 3 kg block. What is the contact force between the two blocks?',
    options: ['9 N', '12 N', '15 N', '18 N'],
    correctIndex: 2,
    solution: 'Common acceleration a = 24/(3 + 5) = 3 m/s². Contact force pushing the 5 kg block is N = 5 × 3 = 15 N.'
  },
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A 1 kg block slides down a rough 45° incline of length 2√2 m starting from rest (μ_k = 0.25, g = 10 m/s²). What is its kinetic energy at the bottom?',
    options: ['10 J', '15 J', '20 J', '25 J'],
    correctIndex: 1,
    solution: 'Height h = (2√2)sin 45° = 2 m. Friction f = μmg cos 45° = 0.25×10×(1/√2). Work against friction = f × 2√2 = 5 J. K = mgh − W_f = 20 − 5 = 15 J.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Three equal point charges +q are placed at the three corners of an equilateral triangle of side a. What is the magnitude of the net electric force on any one charge?',
    options: ['kq²/a²', '√2 kq²/a²', '√3 kq²/a²', '2 kq²/a²'],
    correctIndex: 2,
    solution: 'Two equal repulsive forces F = kq²/a² act at 60° to each other. Resultant F_net = √(F² + F² + 2F² cos 60°) = √3 F = √3 kq²/a².'
  },

  // --- JEE Advanced PYQ Hard (7: 4 C11, 3 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A train starts from rest and accelerates uniformly at 2 m/s² for 10 s, travels at constant speed for 20 s, then decelerates uniformly at 4 m/s² to stop. What is the total distance travelled?',
    options: ['450 m', '500 m', '550 m', '600 m'],
    correctIndex: 2,
    solution: 'Peak speed v = 2×10 = 20 m/s. s₁ = 0.5×2×10² = 100 m. s₂ = 20×20 = 400 m. Stopping distance s₃ = v²/(2a) = 400/8 = 50 m. Total = 550 m.'
  },
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A projectile is launched with speed u such that its maximum horizontal range is R_max. What is the maximum height reached when it is thrown at angle θ = 30° with the same speed u?',
    options: ['R_max/8', 'R_max/4', 'R_max/2', '3R_max/8'],
    correctIndex: 0,
    solution: 'R_max = u²/g. At θ = 30°, H = u² sin²30°/(2g) = R_max × (1/4)/2 = R_max/8.'
  },
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Two identical spheres of mass M and radius R are placed with their centres separated by 4R. At what distance from either centre along the joining line is the net gravitational field zero?',
    options: ['R', '1.5R', '2R', '3R'],
    correctIndex: 2,
    solution: 'By symmetry of equal masses, gravitational fields cancel exactly at the midpoint, distance 2R from each centre.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A conducting rod of length 0.5 m slides steadily at 4 m/s perpendicular to its length across two smooth parallel rails separated by 0.5 m, connected by a 2 Ω resistor. A uniform 1.0 T magnetic field points perpendicular to the plane. What external force keeps the rod moving at constant speed?',
    options: ['0.25 N', '0.50 N', '1.00 N', '2.00 N'],
    correctIndex: 1,
    solution: 'Induced emf ε = Blv = 1.0 × 0.5 × 4 = 2.0 V. Current I = ε/R = 2/2 = 1.0 A. Retarding magnetic force F = BIl = 1.0 × 1.0 × 0.5 = 0.50 N.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Three identical metal plates each of area A are placed parallel to each other at successive spacing d. The outer two plates are connected together. What is the equivalent capacitance between the inner plate and the outer pair?',
    options: ['ε₀A/(2d)', 'ε₀A/d', '2ε₀A/d', '3ε₀A/d'],
    correctIndex: 2,
    solution: 'The inner plate forms two capacitors (each ε₀A/d) with the two connected outer plates in parallel: C_eq = 2ε₀A/d.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A concave mirror of focal length 20 cm has water (μ = 4/3) poured over it to a very small depth. What happens to the focal length of the concave mirror?',
    options: ['Increases to 26.7 cm', 'Decreases to 15 cm', 'Becomes 40 cm', 'Remains 20 cm'],
    correctIndex: 3,
    solution: 'Focal length of a spherical mirror depends solely on its radius of curvature (f = R/2), not on the refractive index of the surrounding medium.'
  },
  {
    chapterId: 'c12-11',
    chapterTag: 'Dual Nature of Radiation & Matter',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'When monochromatic light of wavelength λ hits a photoelectric cell, the stopping potential is 3 V. When wavelength 2λ hits the same metal, the stopping potential drops to 1 V. What is the threshold wavelength λ₀ of the metal?',
    options: ['3λ', '4λ', '5λ', '6λ'],
    correctIndex: 1,
    solution: 'e(3) = hc/λ − φ₀ and e(1) = hc/(2λ) − φ₀. Subtracting: 2e = hc/(2λ) ⇒ hc/λ = 4e. Then φ₀ = 4e − 3e = e = hc/(4λ) ⇒ λ₀ = 4λ.'
  }
];

export const GRAND_MOCK_5 = assembleGrandMock(5, MOCK_5_ITEMS);
