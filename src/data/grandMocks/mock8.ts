import { assembleGrandMock, RawGrandMockQ } from './builder';

// Grand Mock 8: 45 Qs | Class 11: 23, Class 12: 22 | All 28 chapters (1–2 each)
// Sources: 12 NCERT, 7 Exemplar, 10 NEET PYQ, 9 JEE Main PYQ, 7 JEE Advanced PYQ
// Difficulty: 13 Easy, 20 Medium, 12 Hard

const MOCK_8_ITEMS: RawGrandMockQ[] = [
  // --- NCERT Easy (8: 4 C11, 4 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'The slope of the tangent to a velocity-time (v-t) curve at any instant gives the:',
    options: ['Displacement', 'Instantaneous acceleration', 'Average speed', 'Distance travelled'],
    correctIndex: 1,
    solution: 'By definition, instantaneous acceleration a = dv/dt, which is the slope of the v-t graph.'
  },
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Action and reaction forces described by Newton’s third law always act on:',
    options: [
      'The same body in opposite directions',
      'Two different bodies in opposite directions',
      'The same body in the same direction',
      'Two different bodies in perpendicular directions'
    ],
    correctIndex: 1,
    solution: 'Action-reaction pairs are equal, opposite, collinear, and act on two different interacting bodies.'
  },
  {
    chapterId: 'c11-08',
    chapterTag: 'Mechanical Properties of Solids',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'What is the SI unit of longitudinal strain?',
    options: ['N/m²', 'm', 'Dimensionless (no unit)', 'Pa⁻¹'],
    correctIndex: 2,
    solution: 'Strain = ΔL / L is the ratio of two lengths, so it is dimensionless and unitless.'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A particle completes 20 full oscillations in 5 seconds. What is its frequency of oscillation?',
    options: ['0.25 Hz', '2 Hz', '4 Hz', '100 Hz'],
    correctIndex: 2,
    solution: 'Frequency f = oscillations / time = 20 / 5 = 4 Hz.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'The SI unit of electrical conductivity σ is:',
    options: ['Ω·m', 'Ω⁻¹·m⁻¹ (S/m)', 'Ω/m', 'V·m/A'],
    correctIndex: 1,
    solution: 'Conductivity σ = 1/ρ (reciprocal of resistivity Ω·m), giving Ω⁻¹·m⁻¹ or S/m.'
  },
  {
    chapterId: 'c12-05',
    chapterTag: 'Magnetism & Matter',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which magnetic substance is most suitable for making the core of an electromagnet?',
    options: ['Steel', 'Soft iron', 'Copper', 'Bismuth'],
    correctIndex: 1,
    solution: 'Soft iron has high permeability and low retentivity, allowing strong magnetization that switches off easily.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'According to Huygens’ principle, every point on a given primary wavefront acts as a source of:',
    options: ['Plane parallel rays only', 'Secondary spherical wavelets', 'Longitudinal sound waves', 'Stationary nodes'],
    correctIndex: 1,
    solution: 'Each point on a wavefront emits secondary wavelets traveling at wave speed; their forward envelope forms the new wavefront.'
  },
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'In a p-type semiconductor, the majority charge carriers are:',
    options: ['Free electrons', 'Holes', 'Negative ions', 'Protons'],
    correctIndex: 1,
    solution: 'Trivalent dopants (B, Al, In) create acceptor states yielding an excess of mobile holes as majority carriers.'
  },

  // --- NCERT Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A car of mass 1200 kg climbs a gentle slope at a constant speed of 10 m/s while resisting forces total 500 N. What power is delivered by the engine to overcome the resistance?',
    options: ['2.5 kW', '5.0 kW', '12.0 kW', '50.0 kW'],
    correctIndex: 1,
    solution: 'P = F·v = 500 × 10 = 5000 W = 5.0 kW.'
  },
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Statement',
    question: 'Statement I: An aircraft wing generates lift because air flows faster over its curved upper surface than beneath its flatter lower surface.\nStatement II: Faster airflow corresponds to higher static pressure according to Bernoulli’s equation.',
    options: [
      'Both Statement I and Statement II are correct',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
      'Both Statement I and Statement II are incorrect'
    ],
    correctIndex: 1,
    solution: 'Statement I is true. Statement II is false because Bernoulli’s principle gives P + (1/2)ρv² = const, so higher speed means LOWER static pressure.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Two identical small conducting spheres carry charges +6 μC and −2 μC. They are touched together and separated to their original distance. What is the final charge on each sphere?',
    options: ['+1 μC', '+2 μC', '+4 μC', '−2 μC'],
    correctIndex: 1,
    solution: 'By charge conservation and symmetry, final charge on each = (6 − 2)/2 = +2 μC.'
  },
  {
    chapterId: 'c12-08',
    chapterTag: 'Electromagnetic Waves',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What is the wavelength of an FM radio wave broadcasting at a frequency of 100 MHz? (c = 3 × 10⁸ m/s)',
    options: ['0.3 m', '1.5 m', '3.0 m', '30.0 m'],
    correctIndex: 2,
    solution: 'λ = c/f = (3 × 10⁸) / (100 × 10⁶) = 3.0 m.'
  },

  // --- Exemplar Easy (2: 1 C11, 1 C12) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Assertion-Reason',
    question: 'Assertion (A): A dimensionally correct equation is always physically correct.\nReason (R): Dimensional analysis cannot determine dimensionless numerical constants like 1/2 or 2π.',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is not the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true'
    ],
    correctIndex: 3,
    solution: 'A is false (e.g., s = ut + at² is dimensionally valid but physically wrong without 1/2). R is true.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'If a bar magnet is held completely stationary inside a closed circular copper coil, the induced current in the coil is:',
    options: ['Clockwise', 'Anticlockwise', 'Alternating', 'Zero'],
    correctIndex: 3,
    solution: 'Faraday’s law requires a changing magnetic flux (dΦ/dt ≠ 0). With zero relative motion, dΦ/dt = 0 so no current is induced.'
  },

  // --- Exemplar Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Two vectors A = 3î + 4ĵ and B = 6î − 8ĵ lie in the x-y plane. What is the magnitude of A + B?',
    options: ['5', '√97', '√145', '15'],
    correctIndex: 1,
    solution: 'A + B = 9î − 4ĵ. Magnitude = √(9² + (−4)²) = √(81 + 16) = √97.'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Graph',
    question: 'On a P-V diagram, an ideal gas undergoes a vertical straight-line upward process from (V₀, P₀) to (V₀, 2P₀). During this process, the gas:',
    options: [
      'Does positive work and cools down',
      'Does zero work and its temperature doubles',
      'Does negative work and its temperature halves',
      'Remains at constant internal energy'
    ],
    correctIndex: 1,
    solution: 'Vertical line means constant volume (isochoric), so W = 0. Since PV = nRT, doubling P at constant V doubles absolute temperature T.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'Inside a long ideal toroidal solenoid carrying steady current I, the magnetic field is non-zero:',
    options: [
      'Inside the hollow central hole only',
      'Outside the toroid completely',
      'Within the circular core bounded by the windings only',
      'Uniformly everywhere in space'
    ],
    correctIndex: 2,
    solution: 'By Ampère’s law, enclosed current is zero inside the central cavity and cancels outside, confining the magnetic field strictly within the core.'
  },
  {
    chapterId: 'c12-11',
    chapterTag: 'Dual Nature of Radiation & Matter',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A photon of frequency ν has energy E = hν. What is its linear momentum p in vacuum?',
    options: ['hν', 'hν/c', 'hν·c', 'h/(cν)'],
    correctIndex: 1,
    solution: 'For a photon, p = h/λ = h(ν/c) = hν/c.'
  },

  // --- Exemplar Hard (1: 1 C11) ---
  {
    chapterId: 'c11-12',
    chapterTag: 'Kinetic Theory',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'One mole of an ideal gas expands at constant pressure until its volume triples from V to 3V. If its initial temperature was 27 °C, what is its final temperature in Celsius?',
    options: ['81 °C', '300 °C', '627 °C', '900 °C'],
    correctIndex: 2,
    solution: 'T₁ = 27 + 273 = 300 K. By Charles’ law, T₂ = 3T₁ = 900 K ⇒ 900 − 273 = 627 °C.'
  },

  // --- NEET PYQ Easy (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A force of 10 N is applied tangentially to the rim of a wheel of radius 0.4 m. What is the magnitude of the torque about the centre?',
    options: ['2 N·m', '4 N·m', '10 N·m', '25 N·m'],
    correctIndex: 1,
    solution: 'τ = rF sin 90° = 0.4 × 10 = 4 N·m.'
  },
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'What is the gravitational potential energy of a mass m placed at the centre of a uniform thin spherical shell of mass M and radius R?',
    options: ['Zero', '−GMm/R', '−GMm/(2R)', '−3GMm/(2R)'],
    correctIndex: 1,
    solution: 'Potential is constant everywhere inside a thin spherical shell and equals the surface value −GM/R, so U = −GMm/R.'
  },
  {
    chapterId: 'c12-13',
    chapterTag: 'Nuclei',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'In a beta-minus (β⁻) radioactive decay, a nucleus emits an electron and an antineutrino. Inside the nucleus, this converts:',
    options: ['A proton into a neutron', 'A neutron into a proton', 'An alpha particle into two protons', 'Energy directly into a photon only'],
    correctIndex: 1,
    solution: 'n → p + e⁻ + ν̄_e, so atomic number Z increases by 1 while mass number A stays constant.'
  },

  // --- NEET PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-10',
    chapterTag: 'Thermal Properties of Matter',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A copper rod of length 2 m is heated by 50 °C (α = 1.7 × 10⁻⁵ /°C). By how much does its length increase?',
    options: ['0.85 mm', '1.70 mm', '3.40 mm', '5.10 mm'],
    correctIndex: 1,
    solution: 'ΔL = LαΔT = 2 × (1.7 × 10⁻⁵) × 50 = 1.7 × 10⁻³ m = 1.70 mm.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A sound source emits waves of wavelength 0.5 m. What is the phase difference between two points along the wave separated by 0.25 m at the same instant?',
    options: ['π/4', 'π/2', 'π', '2π'],
    correctIndex: 2,
    solution: 'Δφ = (2π/λ)Δx = (2π/0.5) × 0.25 = π radians.'
  },
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A bus accelerates uniformly from 5 m/s to 25 m/s over a straight distance of 150 m. What is its acceleration?',
    options: ['1.5 m/s²', '2.0 m/s²', '2.5 m/s²', '4.0 m/s²'],
    correctIndex: 1,
    solution: 'v² − u² = 2as ⇒ 625 − 25 = 2a(150) ⇒ 600 = 300a ⇒ a = 2.0 m/s².'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'The electric field between the plates of a parallel-plate capacitor separated by 2 mm is 5 × 10⁴ V/m. What is the potential difference between the plates?',
    options: ['25 V', '50 V', '100 V', '200 V'],
    correctIndex: 2,
    solution: 'V = Ed = (5 × 10⁴) × (2 × 10⁻³) = 100 V.'
  },
  {
    chapterId: 'c12-07',
    chapterTag: 'Alternating Current',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'An AC source V = 200 sin(100πt) V supplies a resistor of 50 Ω. What is the average power dissipated over a full cycle?',
    options: ['200 W', '400 W', '800 W', '1600 W'],
    correctIndex: 1,
    solution: 'V_rms = 200/√2 V. P_avg = V_rms² / R = (40000/2) / 50 = 20000/50 = 400 W.'
  },
  {
    chapterId: 'c12-12',
    chapterTag: 'Atoms',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What is the ionization energy of a singly ionized helium ion (He⁺, Z = 2) in its ground state (n = 1)?',
    options: ['13.6 eV', '27.2 eV', '54.4 eV', '108.8 eV'],
    correctIndex: 2,
    solution: 'E_ion = 13.6 × Z² = 13.6 × 4 = 54.4 eV.'
  },

  // --- NEET PYQ Hard (1: 1 C12) ---
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'An object is placed 15 cm in front of a diverging (concave) lens of focal length −15 cm. Where is the image formed and what is its magnification?',
    options: ['v = −7.5 cm, m = +0.5', 'v = +7.5 cm, m = −0.5', 'v = −30 cm, m = +2.0', 'v = ∞, m = ∞'],
    correctIndex: 0,
    solution: '1/v = 1/f + 1/u = −1/15 + (−1/15) = −2/15 ⇒ v = −7.5 cm. Magnification m = v/u = (−7.5)/(−15) = +0.5.'
  },

  // --- JEE Main PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Two masses 4 kg and 6 kg hang vertically from the ends of a light string passing over a smooth fixed pulley (Atwood machine, g = 10 m/s²). What is the acceleration of the system?',
    options: ['1.0 m/s²', '2.0 m/s²', '2.5 m/s²', '4.0 m/s²'],
    correctIndex: 1,
    solution: 'a = (m₂ − m₁)g / (m₁ + m₂) = (6 − 4)(10) / 10 = 2.0 m/s².'
  },
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'If the excess pressure inside a spherical water drop of radius r is 200 Pa, what is the excess pressure inside a soap bubble of the SAME radius and same surface tension?',
    options: ['100 Pa', '200 Pa', '400 Pa', '800 Pa'],
    correctIndex: 2,
    solution: 'Water drop has 1 surface: 2T/r = 200 Pa. Soap bubble has 2 surfaces: 4T/r = 400 Pa.'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'The displacement of a particle executing SHM is y = 0.04 sin(10t + π/3) m. What is the maximum speed of the particle?',
    options: ['0.2 m/s', '0.4 m/s', '0.8 m/s', '4.0 m/s'],
    correctIndex: 1,
    solution: 'v_max = Aω = 0.04 × 10 = 0.4 m/s.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A charge q is placed at the centre of a closed spherical surface of radius R. If the radius of the sphere is doubled to 2R, the net electric flux through it:',
    options: ['Becomes half', 'Becomes one-fourth', 'Doubles', 'Remains unchanged'],
    correctIndex: 3,
    solution: 'By Gauss’s law, Φ = q_enclosed / ε₀, which is independent of the radius or shape of the Gaussian surface.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A battery of 12 V drives current through three resistors of 2 Ω, 4 Ω, and 6 Ω connected in series. What is the potential drop across the 4 Ω resistor?',
    options: ['2 V', '4 V', '6 V', '8 V'],
    correctIndex: 1,
    solution: 'Total R = 2 + 4 + 6 = 12 Ω. Current I = 12/12 = 1 A. Voltage across 4 Ω resistor = IR = 1 × 4 = 4 V.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'In a Young’s double slit experiment, the 5th bright fringe is formed at a distance of 5 mm from the central maximum. What is the fringe width β?',
    options: ['0.5 mm', '1.0 mm', '1.25 mm', '2.5 mm'],
    correctIndex: 1,
    solution: 'Position of nth bright fringe y_n = nβ ⇒ β = 5 mm / 5 = 1.0 mm.'
  },

  // --- JEE Main PYQ Hard (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A bullet of mass 20 g moving horizontally at 200 m/s hits and embeds itself in a stationary wooden block of mass 980 g resting on a smooth table. What is the speed of the combined block-bullet system?',
    options: ['2 m/s', '4 m/s', '5 m/s', '10 m/s'],
    correctIndex: 1,
    solution: 'By momentum conservation: (0.02)(200) = (0.02 + 0.98)v ⇒ 4 = 1.0 × v ⇒ v = 4 m/s.'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'What is the moment of inertia of a uniform solid sphere of mass M and radius R about a tangent to its surface?',
    options: ['(2/5)MR²', '(3/5)MR²', '(5/3)MR²', '(7/5)MR²'],
    correctIndex: 3,
    solution: 'By parallel axis theorem: I_tangent = I_cm + MR² = (2/5)MR² + MR² = (7/5)MR².'
  },
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Conceptual',
    question: 'If inputs A and B are fed to a NOR gate and its output is fed into both inputs of another NOR gate, the combined circuit acts as:',
    options: ['AND gate', 'OR gate', 'NAND gate', 'NOT gate'],
    correctIndex: 1,
    solution: 'First NOR gives (A + B)′. Shorting inputs of a NOR creates NOT, outputting ((A + B)′)′ = A + B (OR gate).'
  },

  // --- JEE Advanced PYQ Hard (7: 3 C11, 4 C12) ---
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A projectile thrown at angle θ and another thrown at complementary angle (90° − θ) with the same speed reach maximum heights H₁ and H₂ respectively. Their common horizontal range R equals:',
    options: ['H₁ + H₂', '2√(H₁H₂)', '4√(H₁H₂)', '√(H₁² + H₂²)'],
    correctIndex: 2,
    solution: 'H₁ = u²sin²θ/(2g), H₂ = u²cos²θ/(2g). Multiplying: H₁H₂ = (u²sin(2θ)/(4g))² = R²/16 ⇒ R = 4√(H₁H₂).'
  },
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A satellite orbits Earth in a circular path of radius r with kinetic energy K. What is the minimum additional energy needed to escape it completely from Earth’s gravitational pull?',
    options: ['K/2', 'K', '2K', '3K/2'],
    correctIndex: 1,
    solution: 'In a circular orbit, total energy E = −K. To reach E = 0 (escape), extra energy ΔE = +K must be supplied.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Two coherent sound sources produce intensities I and 4I separately at a point. What is the resultant intensity if their phase difference is π/2?',
    options: ['3I', '5I', '7I', '9I'],
    correctIndex: 1,
    solution: 'I_net = I₁ + I₂ + 2√(I₁I₂) cos(π/2) = I + 4I + 0 = 5I.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A parallel-plate capacitor has capacitance C. Half of the distance between the plates (d/2) is filled with a dielectric slab of constant K = 2, while the remaining half stays air. What is the new capacitance?',
    options: ['(3/4)C', '(4/3)C', '(3/2)C', '2C'],
    correctIndex: 1,
    solution: 'Two capacitors in series: C₁ = 2C (air gap d/2) and C₂ = 4C (dielectric K=2, d/2). 1/C_eq = 1/(2C) + 1/(4C) = 3/(4C) ⇒ C_eq = (4/3)C.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'An electron moves horizontally through crossed uniform fields E = 2 × 10⁴ V/m and B = 0.01 T without any deflection. What is its speed?',
    options: ['2 × 10⁵ m/s', '1 × 10⁶ m/s', '2 × 10⁶ m/s', '5 × 10⁶ m/s'],
    correctIndex: 2,
    solution: 'Velocity selector condition: qE = qvB ⇒ v = E/B = (2 × 10⁴) / 0.01 = 2 × 10⁶ m/s.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A circular metallic disc of radius 0.2 m rotates at 50 rad/s about its central axis perpendicular to a uniform 0.5 T magnetic field. What is the potential difference between the centre and the rim?',
    options: ['0.25 V', '0.50 V', '1.00 V', '2.00 V'],
    correctIndex: 1,
    solution: 'ε = (1/2)BωR² = 0.5 × 0.5 × 50 × (0.2)² = 0.25 × 50 × 0.04 = 0.50 V.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A thin prism of refracting angle 6° made of glass (μ = 1.5) is placed in air. What is the angle of minimum deviation produced by it?',
    options: ['1.5°', '3.0°', '4.5°', '6.0°'],
    correctIndex: 1,
    solution: 'For a thin prism, δ = (μ − 1)A = (1.5 − 1) × 6° = 0.5 × 6° = 3.0°.'
  }
];

export const GRAND_MOCK_8 = assembleGrandMock(8, MOCK_8_ITEMS);
