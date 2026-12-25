import { assembleGrandMock, RawGrandMockQ } from './builder';

// Grand Mock 4: 45 Qs | Class 11: 23, Class 12: 22 | All 28 chapters (1–2 each)
// Sources: 12 NCERT, 7 Exemplar, 10 NEET PYQ, 9 JEE Main PYQ, 7 JEE Advanced PYQ
// Difficulty: 13 Easy, 20 Medium, 12 Hard

const MOCK_4_ITEMS: RawGrandMockQ[] = [
  // --- NCERT Easy (8: 4 C11, 4 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'A car travels half the distance of a straight trip at speed v₁ and the remaining half of the distance at speed v₂. Its average speed for the entire trip is:',
    options: ['(v₁ + v₂)/2', '2v₁v₂/(v₁ + v₂)', '√(v₁v₂)', '(v₁ − v₂)/2'],
    correctIndex: 1,
    solution: 'For equal distances, v_avg = 2d / (d/v₁ + d/v₂) = 2v₁v₂ / (v₁ + v₂), the harmonic mean.'
  },
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A force F = (3î + 4ĵ) N displaces a particle by s = (2î − ĵ) m. What is the work done by the force?',
    options: ['2 J', '5 J', '10 J', '14 J'],
    correctIndex: 0,
    solution: 'W = F · s = (3)(2) + (4)(−1) = 6 − 4 = 2 J.'
  },
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'A hydraulic lift used in automobile service stations works directly on the principle of:',
    options: ['Archimedes’ principle', 'Pascal’s law', 'Torricelli’s law', 'Stokes’ law'],
    correctIndex: 1,
    solution: 'Pascal’s law states that pressure applied to an enclosed incompressible fluid is transmitted undiminished in all directions, multiplying force by A₂/A₁.'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'What is the approximate length of a seconds pendulum (a simple pendulum with time period 2 s) on Earth where g ≈ π² m/s²?',
    options: ['0.5 m', '1.0 m', '1.5 m', '2.0 m'],
    correctIndex: 1,
    solution: 'T = 2π√(L/g) ⇒ 2 = 2π√(L/π²) = 2√L ⇒ L = 1.0 m.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'What is the SI unit of electric flux?',
    options: ['N/C', 'V·m', 'J/C', 'C/m²'],
    correctIndex: 1,
    solution: 'Electric flux Φ = E·A has units (N/C)·m² = (V/m)·m² = V·m.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'What is the SI unit of self-inductance (Henry) equivalent to?',
    options: ['V·s/A', 'V·A/s', 'J/A', 'Wb·A'],
    correctIndex: 0,
    solution: 'From ε = L(dI/dt), L = ε / (dI/dt), giving units V·s/A (also Wb/A).'
  },
  {
    chapterId: 'c12-07',
    chapterTag: 'Alternating Current',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'An AC household outlet supplies an rms voltage of 220 V. What is the approximate peak voltage of the supply?',
    options: ['156 V', '220 V', '311 V', '440 V'],
    correctIndex: 2,
    solution: 'V₀ = V_rms √2 = 220 × 1.414 ≈ 311 V.'
  },
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which pentavalent impurity element is commonly doped into pure silicon to make an n-type semiconductor?',
    options: ['Boron', 'Aluminium', 'Indium', 'Phosphorus'],
    correctIndex: 3,
    solution: 'Phosphorus (Group 15) has 5 valence electrons and donates an extra conduction electron to silicon.'
  },

  // --- NCERT Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A projectile is fired at 30° above the horizontal with speed 20 m/s (g = 10 m/s²). What is its total time of flight?',
    options: ['1.0 s', '2.0 s', '3.0 s', '4.0 s'],
    correctIndex: 1,
    solution: 'T = 2u sin θ / g = (2 × 20 × 0.5) / 10 = 2.0 s.'
  },
  {
    chapterId: 'c11-12',
    chapterTag: 'Kinetic Theory',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Statement',
    question: 'Statement I: The average translational kinetic energy of a gas molecule depends only on the absolute temperature of the gas.\nStatement II: At constant temperature, the pressure of an ideal gas increases linearly with its volume.',
    options: [
      'Both Statement I and Statement II are correct',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
      'Both Statement I and Statement II are incorrect'
    ],
    correctIndex: 1,
    solution: 'K_avg = (3/2)k_B T depends only on T (Statement I true). By Boyle’s law, P ∝ 1/V at constant T (Statement II false).'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Four resistors of 4 Ω, 6 Ω, 8 Ω, and 12 Ω are connected in a Wheatstone bridge. Which pair order balances the bridge (no galvanometer current)?',
    options: [
      'P = 4 Ω, Q = 6 Ω, R = 8 Ω, S = 12 Ω',
      'P = 4 Ω, Q = 8 Ω, R = 12 Ω, S = 6 Ω',
      'P = 4 Ω, Q = 12 Ω, R = 8 Ω, S = 6 Ω',
      'Cannot be balanced in any order'
    ],
    correctIndex: 0,
    solution: 'Balance condition P/Q = R/S: 4/6 = 2/3 and 8/12 = 2/3. Thus P=4, Q=6, R=8, S=12 balances the bridge.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'The critical angle for light travelling from a dense glass slab into air is 30°. What is the refractive index of the glass?',
    options: ['1.33', '1.50', '1.73', '2.00'],
    correctIndex: 3,
    solution: 'μ = 1 / sin i_c = 1 / sin 30° = 1 / 0.5 = 2.00.'
  },

  // --- Exemplar Easy (2: 1 C11, 1 C12) ---
  {
    chapterId: 'c11-08',
    chapterTag: 'Mechanical Properties of Solids',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'The compressibility of an ideal rigid body is:',
    options: ['Zero', 'One', 'Infinity', 'Negative'],
    correctIndex: 0,
    solution: 'Compressibility κ = 1/B. A perfectly rigid body undergoes zero volume strain under any pressure, so B = ∞ and κ = 0.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Assertion-Reason',
    question: 'Assertion (A): Two independent sodium vapour lamps placed close together cannot produce a sustained interference pattern.\nReason (R): Light emitted by two independent sources does not maintain a constant phase difference over time.',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is not the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true'
    ],
    correctIndex: 0,
    solution: 'Sustained interference requires coherent sources with fixed phase difference. Independent lamps emit random phase bursts and are incoherent.'
  },

  // --- Exemplar Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'An ice skater spins on frictionless ice and pulls her outstretched arms inward toward her chest. During this motion, her:',
    options: [
      'Angular momentum increases and rotational KE stays constant',
      'Angular momentum stays constant and rotational KE increases',
      'Both angular momentum and rotational KE stay constant',
      'Angular speed decreases while moment of inertia increases'
    ],
    correctIndex: 1,
    solution: 'With zero external torque, L = Iω stays constant. Pulling arms in lowers I, increasing ω. Rotational KE = L²/(2I) therefore increases (via internal muscular work).'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A system absorbs 1200 J of heat and does 450 J of work on its surroundings. What is the change in its internal energy ΔU?',
    options: ['−750 J', '+750 J', '+1650 J', '+450 J'],
    correctIndex: 1,
    solution: 'By First Law of Thermodynamics: ΔU = Q − W = 1200 − 450 = +750 J.'
  },
  {
    chapterId: 'c12-05',
    chapterTag: 'Magnetism & Matter',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Graph',
    question: 'The susceptibility χ of a paramagnetic substance is plotted against absolute temperature T. According to Curie’s law, the shape of the χ-T graph is a:',
    options: ['Straight line through origin', 'Horizontal straight line', 'Rectangular hyperbola', 'Parabola'],
    correctIndex: 2,
    solution: 'Curie’s law states χ = C/T ⇒ χT = constant, which is a rectangular hyperbola.'
  },
  {
    chapterId: 'c12-12',
    chapterTag: 'Atoms',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'According to Bohr’s theory, what is the ratio of the speeds of the electron in the first (n = 1) and second (n = 2) orbits of the hydrogen atom?',
    options: ['1 : 2', '2 : 1', '1 : 4', '4 : 1'],
    correctIndex: 1,
    solution: 'v_n ∝ Z/n. Thus v₁/v₂ = 2/1.'
  },

  // --- Exemplar Hard (1: 1 C12) ---
  {
    chapterId: 'c12-08',
    chapterTag: 'Electromagnetic Waves',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A parallel-plate capacitor with circular plates of radius 0.1 m is being charged at a rate such that the electric field between the plates changes at 10¹² V/(m·s). What is the displacement current inside? (ε₀ = 8.85 × 10⁻¹² F/m)',
    options: ['0.028 A', '0.278 A', '2.78 A', '27.8 A'],
    correctIndex: 1,
    solution: 'I_d = ε₀ A (dE/dt) = 8.85×10⁻¹² × (π × 0.01) × 10¹² = 8.85 × 0.031416 ≈ 0.278 A.'
  },

  // --- NEET PYQ Easy (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which of the following is NOT a unit of energy?',
    options: ['Joule', 'Kilowatt-hour', 'Electron-volt', 'Watt-per-second'],
    correctIndex: 3,
    solution: 'Joule, kWh, and eV are all energy units. Watt per second (J/s²) measures rate of change of power.'
  },
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A body weighs 72 N on the surface of the Earth. What is the gravitational force on it at a height equal to half the radius of the Earth (h = R/2)?',
    options: ['18 N', '24 N', '32 N', '36 N'],
    correctIndex: 2,
    solution: 'g_h = g / (1 + h/R)² = g / (3/2)² = 4g/9. Thus W_h = (4/9) × 72 = 32 N.'
  },
  {
    chapterId: 'c12-13',
    chapterTag: 'Nuclei',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'In a nuclear power reactor, heavy water (D₂O) or graphite is primarily used as a:',
    options: ['Coolant', 'Moderator to slow down fast neutrons', 'Control rod to absorb all neutrons', 'Fuel element'],
    correctIndex: 1,
    solution: 'Moderators slow down fast fission neutrons to thermal energies so they efficiently trigger further ²³⁵U fissions.'
  },

  // --- NEET PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A 1000 kg car turns on a flat circular road of radius 40 m with coefficient of static friction μ_s = 0.4 (g = 10 m/s²). What is its maximum safe speed without skidding?',
    options: ['8.9 m/s', '10.0 m/s', '12.6 m/s', '16.0 m/s'],
    correctIndex: 2,
    solution: 'v_max = √(μ_s g R) = √(0.4 × 10 × 40) = √160 ≈ 12.65 m/s.'
  },
  {
    chapterId: 'c11-10',
    chapterTag: 'Thermal Properties of Matter',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A blackbody radiates power P at absolute temperature T. If its temperature is raised to 2T, the radiated power becomes:',
    options: ['2P', '4P', '8P', '16P'],
    correctIndex: 3,
    solution: 'By Stefan-Boltzmann law, P ∝ T⁴. Raising T to 2T increases power by 2⁴ = 16 times.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'If the sound intensity level increases by 20 dB, by what factor does the sound intensity increase?',
    options: ['2', '10', '20', '100'],
    correctIndex: 3,
    solution: 'Δβ = 10 log₁₀(I₂/I₁) = 20 ⇒ log₁₀(I₂/I₁) = 2 ⇒ I₂/I₁ = 10² = 100.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A parallel-plate capacitor has capacitance 10 μF with air between its plates. When a dielectric slab of constant K = 4 completely fills the space between the plates, its new capacitance is:',
    options: ['2.5 μF', '14 μF', '40 μF', '160 μF'],
    correctIndex: 2,
    solution: 'Inserting a dielectric filling the entire gap multiplies capacitance by K: C′ = KC = 4 × 10 = 40 μF.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Two long parallel straight wires separated by 0.1 m carry currents of 5 A each in the same direction. The force per unit length between them is: (μ₀ = 4π × 10⁻⁷ T·m/A)',
    options: ['5 × 10⁻⁵ N/m, repulsive', '5 × 10⁻⁵ N/m, attractive', '2.5 × 10⁻⁵ N/m, attractive', '10⁻⁴ N/m, repulsive'],
    correctIndex: 1,
    solution: 'F/L = μ₀I₁I₂/(2πd) = (2×10⁻⁷ × 25)/0.1 = 5 × 10⁻⁵ N/m. Same-direction currents attract each other.'
  },
  {
    chapterId: 'c12-11',
    chapterTag: 'Dual Nature of Radiation & Matter',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A proton and an alpha particle are accelerated from rest through the same potential difference V. The ratio of their de Broglie wavelengths λ_p : λ_α is:',
    options: ['1 : 2', '2 : 1', '2√2 : 1', '4 : 1'],
    correctIndex: 2,
    solution: 'λ = h/√(2mqV). λ_p/λ_α = √((m_α q_α)/(m_p q_p)) = √(4 × 2) = √8 = 2√2 : 1.'
  },

  // --- NEET PYQ Hard (1: 1 C11) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A ball is thrown vertically upward with speed 40 m/s from the ground (g = 10 m/s²). What distance does it cover during the 5th second of its motion?',
    options: ['2.5 m', '5.0 m', '10.0 m', '15.0 m'],
    correctIndex: 1,
    solution: 'Time to peak = u/g = 4 s (v = 0 at t = 4 s). During the 5th second (t = 4 to 5 s), it falls freely from rest for 1 s: d = (1/2)g(1)² = 5.0 m.'
  },

  // --- JEE Main PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A light spring of force constant 200 N/m is compressed by 10 cm and used to shoot a 0.2 kg ball horizontally along a frictionless table. What speed does the ball acquire?',
    options: ['1.0 m/s', '2.0 m/s', '3.16 m/s', '4.47 m/s'],
    correctIndex: 2,
    solution: '(1/2)kx² = (1/2)mv² ⇒ v = x√(k/m) = 0.1 × √(200/0.2) = 0.1 × √1000 ≈ 3.16 m/s.'
  },
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Water flows through a horizontal pipe whose diameter narrows from 4 cm to 2 cm. If the speed in the wider section is 1.5 m/s, what is the speed in the narrower section?',
    options: ['3.0 m/s', '4.5 m/s', '6.0 m/s', '9.0 m/s'],
    correctIndex: 2,
    solution: 'By continuity A₁v₁ = A₂v₂ ⇒ v₂ = v₁(d₁/d₂)² = 1.5 × (4/2)² = 1.5 × 4 = 6.0 m/s.'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A particle executes SHM with amplitude 5 cm and time period 2 s. What is the minimum time taken by it to move from x = 0 to x = +2.5 cm?',
    options: ['1/12 s', '1/6 s', '1/4 s', '1/3 s'],
    correctIndex: 1,
    solution: 'x = A sin(ωt) ⇒ 2.5 = 5 sin(ωt) ⇒ sin(ωt) = 1/2 ⇒ ωt = π/6. Since ω = 2π/2 = π rad/s, t = 1/6 s.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'An electric field E = (30x² + 2)î N/C exists along the x-axis. What is the electric potential difference V(1 m) − V(0 m)?',
    options: ['−12 V', '−10 V', '+10 V', '+12 V'],
    correctIndex: 0,
    solution: 'V(1) − V(0) = −∫₀¹ (30x² + 2) dx = −[10x³ + 2x]₀¹ = −(10 + 2) = −12 V.'
  },
  {
    chapterId: 'c12-07',
    chapterTag: 'Alternating Current',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'An alternating current is given by I(t) = 4 sin(100πt) + 3 cos(100πt) amperes. What is its rms value?',
    options: ['2.50 A', '3.54 A', '5.00 A', '7.07 A'],
    correctIndex: 1,
    solution: 'Peak amplitude I₀ = √(4² + 3²) = 5 A. Therefore I_rms = I₀/√2 = 5/√2 ≈ 3.54 A.'
  },
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A Zener diode rated at 6 V breakdown is connected across a variable load in parallel with a 12 V DC source through a 300 Ω series resistor. If the load draws 5 mA, what is the current through the Zener diode?',
    options: ['10 mA', '15 mA', '20 mA', '25 mA'],
    correctIndex: 1,
    solution: 'Total series current I = (12 − 6)/300 = 6/300 = 0.02 A = 20 mA. Zener current I_Z = I − I_L = 20 − 5 = 15 mA.'
  },

  // --- JEE Main PYQ Hard (3: 1 C11, 2 C12) ---
  {
    chapterId: 'c11-10',
    chapterTag: 'Thermal Properties of Matter',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A body cools from 80 °C to 60 °C in 5 minutes in a room at 20 °C. Using Newton’s law of cooling (average temperature approximation), what is its temperature after the next 5 minutes?',
    options: ['44.0 °C', '46.7 °C', '48.0 °C', '50.0 °C'],
    correctIndex: 1,
    solution: '(80 − 60)/5 = k((80 + 60)/2 − 20) ⇒ 4 = 50k ⇒ k = 0.08 min⁻¹. For next 5 min: (60 − T)/5 = 0.08((60 + T)/2 − 20) ⇒ 60 − T = 0.4(10 + 0.5T) = 4 + 0.2T ⇒ 1.2T = 56 ⇒ T = 46.7 °C.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Twelve identical resistors, each of resistance 12 Ω, form the twelve edges of a cube. What is the equivalent resistance between two diagonally opposite corners of the cube?',
    options: ['6 Ω', '8 Ω', '10 Ω', '12 Ω'],
    correctIndex: 2,
    solution: 'By symmetry, equivalent resistance across the body diagonal of a resistor cube is (5/6)R = (5/6) × 12 = 10 Ω.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A thin convex lens forms a real image of magnification −2 when an object is placed at distance x₁, and a virtual image of magnification +2 when placed at distance x₂. If x₁ − x₂ = 20 cm, what is the focal length of the lens?',
    options: ['10 cm', '15 cm', '20 cm', '25 cm'],
    correctIndex: 2,
    solution: 'Using m = f/(f + u): for real image m = −2 ⇒ u₁ = −3f/2 (x₁ = 3f/2). For virtual image m = +2 ⇒ u₂ = −f/2 (x₂ = f/2). Thus x₁ − x₂ = 3f/2 − f/2 = f = 20 cm.'
  },

  // --- JEE Advanced PYQ Hard (7: 4 C11, 3 C12) ---
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'The trajectory of a projectile in a vertical x-y plane is y = √3 x − (1/2)x² (x, y in metres, g = 10 m/s²). What is its initial launch speed?',
    options: ['2√5 m/s', '2√10 m/s', '4√5 m/s', '10 m/s'],
    correctIndex: 1,
    solution: 'Comparing with y = x tan θ − gx²/(2u² cos²θ): tan θ = √3 ⇒ θ = 60°, cos θ = 1/2. Also g/(2u² cos²θ) = 1/2 ⇒ 10/(u²/2) = 1 ⇒ u² = 40 ⇒ u = 2√10 m/s.'
  },
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A wedge of angle 30° moves horizontally with constant acceleration a so that a small block resting on its smooth incline does not slide down relative to the wedge. What is the required acceleration a? (g = 10 m/s²)',
    options: ['10/√3 m/s²', '5 m/s²', '5√3 m/s²', '10√3 m/s²'],
    correctIndex: 0,
    solution: 'In the wedge’s frame, pseudo force ma balances mg along the incline: ma cos θ = mg sin θ ⇒ a = g tan 30° = 10/√3 m/s².'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A uniform circular disc of mass M and radius R rotates smoothly about its central axis at angular speed ω₀. A second identical stationary disc is dropped coaxially onto it so they rotate together. What fraction of initial rotational kinetic energy is lost?',
    options: ['1/4', '1/3', '1/2', '2/3'],
    correctIndex: 2,
    solution: 'By angular momentum conservation: Iω₀ = 2Iω ⇒ ω = ω₀/2. Final KE = (1/2)(2I)(ω₀/2)² = (1/2) K_i. Hence 1/2 (50%) of KE is lost.'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Graph',
    question: 'One mole of an ideal gas expands from V to 2V via three processes starting from the same state: isobaric (W₁), isothermal (W₂), and adiabatic (W₃). Which inequality correctly orders the work done by the gas?',
    options: ['W₁ > W₂ > W₃', 'W₂ > W₁ > W₃', 'W₃ > W₂ > W₁', 'W₁ > W₃ > W₂'],
    correctIndex: 0,
    solution: 'On a P-V diagram starting from the same point, the isobaric curve stays highest, isothermal lies in the middle, and adiabatic drops steepest (since γ > 1). Thus area under curve gives W₁ > W₂ > W₃.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A parallel-plate capacitor of separation d and plate area A has a metal conducting slab of thickness d/3 inserted symmetrically parallel to the plates without touching them. Its new capacitance is:',
    options: ['(2/3) ε₀A/d', '(3/2) ε₀A/d', '3 ε₀A/d', '(3/4) ε₀A/d'],
    correctIndex: 1,
    solution: 'Inserting a conductor of thickness t reduces the effective air gap to d − t = 2d/3. Thus C = ε₀A / (2d/3) = (3/2) ε₀A/d.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A charged particle enters a uniform magnetic field B with velocity v making an angle of 60° with B. The ratio of the pitch of its helical path to the radius of the circular projection is:',
    options: ['2π/√3', 'π/√3', '2π√3', 'π√3'],
    correctIndex: 0,
    solution: 'Pitch p = v cos 60° × T = (v/2)(2πm/qB) = πmv/(qB). Radius r = mv sin 60°/(qB) = (√3/2)mv/(qB). Ratio p/r = π / (√3/2) = 2π/√3.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A series RL circuit has R = 10 Ω and L = 2 H connected to a 20 V DC battery at t = 0. What is the rate of increase of current (dI/dt) at the instant t = 0.2 s? (Use e⁻¹ ≈ 0.368)',
    options: ['1.84 A/s', '3.68 A/s', '6.32 A/s', '10.0 A/s'],
    correctIndex: 1,
    solution: 'I(t) = (V/R)(1 − e^(−t/τ)), where τ = L/R = 2/10 = 0.2 s. Differentiating: dI/dt = (V/L)e^(−t/τ) = (20/2)e⁻¹ = 10 × 0.368 = 3.68 A/s.'
  }
];

export const GRAND_MOCK_4 = assembleGrandMock(4, MOCK_4_ITEMS);
