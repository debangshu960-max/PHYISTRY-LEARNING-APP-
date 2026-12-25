import { assembleGrandMock, RawGrandMockQ } from './builder';

// Grand Mock 2: 45 Qs | Class 11: 23, Class 12: 22 | All 28 chapters (1–2 each)
// Sources: 12 NCERT, 7 Exemplar, 10 NEET PYQ, 9 JEE Main PYQ, 7 JEE Advanced PYQ
// Difficulty: 13 Easy, 20 Medium, 12 Hard

const MOCK_2_ITEMS: RawGrandMockQ[] = [
  // --- NCERT Easy (8: 4 C11, 4 C12) ---
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A projectile is launched from flat ground at speed u and angle θ. At what launch angle is its horizontal range equal to its maximum height?',
    options: ['tan⁻¹(1)', 'tan⁻¹(2)', 'tan⁻¹(3)', 'tan⁻¹(4)'],
    correctIndex: 3,
    solution: 'Range R = u²sin(2θ)/g = 2u²sinθcosθ/g and H = u²sin²θ/(2g). Setting R = H gives 2cosθ = sinθ/2 ⇒ tan θ = 4.'
  },
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Kepler’s second law (law of equal areas) is a direct consequence of the conservation of:',
    options: ['Linear momentum', 'Angular momentum', 'Kinetic energy', 'Potential energy'],
    correctIndex: 1,
    solution: 'Gravitational force acts radially toward the Sun (central force), so net torque is zero and areal velocity dA/dt = L/(2m) stays constant.'
  },
  {
    chapterId: 'c11-10',
    chapterTag: 'Thermal Properties of Matter',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'If the coefficient of linear thermal expansion of a solid metal is α, then its coefficient of volumetric expansion γ is approximately:',
    options: ['α', '2α', '3α', 'α³'],
    correctIndex: 2,
    solution: 'For an isotropic solid, volume expansion V(1 + γΔT) ≈ V(1 + αΔT)³ ≈ V(1 + 3αΔT), so γ ≈ 3α.'
  },
  {
    chapterId: 'c11-12',
    chapterTag: 'Kinetic Theory',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'How many degrees of freedom does a rigid diatomic gas molecule possess at room temperature (ignoring vibrational modes)?',
    options: ['3', '5', '6', '7'],
    correctIndex: 1,
    solution: 'A rigid diatomic molecule has 3 translational and 2 rotational degrees of freedom, totaling 5.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'When the temperature of a pure metallic conductor is increased, the drift velocity of free electrons (for a constant applied electric field):',
    options: ['Increases', 'Decreases', 'Remains constant', 'First increases then decreases'],
    correctIndex: 1,
    solution: 'Higher temperature increases lattice vibrations, reducing relaxation time τ. Since v_d = (eE/m)τ, drift velocity decreases.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Lenz’s law is fundamentally a restatement of the law of conservation of:',
    options: ['Electric charge', 'Linear momentum', 'Energy', 'Angular momentum'],
    correctIndex: 2,
    solution: 'Induced current opposes the change causing it, meaning mechanical or electrical work must be done to generate electrical energy.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'According to Brewster’s law, when unpolarised light strikes a transparent medium at the polarising angle i_p, the angle between the reflected ray and the refracted ray is:',
    options: ['0°', '45°', '60°', '90°'],
    correctIndex: 3,
    solution: 'At Brewster’s angle, tan i_p = μ, which implies i_p + r = 90°, so reflected and refracted rays are mutually perpendicular.'
  },
  {
    chapterId: 'c12-13',
    chapterTag: 'Nuclei',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'The energy equivalent of 1 atomic mass unit (1 u) is approximately:',
    options: ['93.15 MeV', '511 keV', '931.5 MeV', '1.022 MeV'],
    correctIndex: 2,
    solution: 'Using E = Δmc², 1 u = 1.6605 × 10⁻²⁷ kg corresponds to about 931.5 MeV.'
  },

  // --- NCERT Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'The main scale of a Vernier callipers has 1 mm divisions. Ten Vernier scale divisions coincide with nine main scale divisions. What is the least count of the instrument?',
    options: ['0.01 mm', '0.05 mm', '0.10 mm', '0.20 mm'],
    correctIndex: 2,
    solution: '1 VSD = 9/10 MSD = 0.9 mm. Least count = 1 MSD − 1 VSD = 1.0 − 0.9 = 0.10 mm.'
  },
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Statement',
    question: 'Statement I: Inside a soap bubble of radius r and surface tension T, the excess pressure is 4T/r.\nStatement II: Bernoulli’s principle applies strictly to steady, incompressible, non-viscous, irrotational fluid flow.',
    options: [
      'Both Statement I and Statement II are correct',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
      'Both Statement I and Statement II are incorrect'
    ],
    correctIndex: 0,
    solution: 'A soap bubble has two free liquid surfaces, giving ΔP = 4T/r. Bernoulli’s theorem assumes ideal (steady, incompressible, inviscid, irrotational) flow.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'An electric dipole of moment 4 × 10⁻⁹ C·m is placed in a uniform electric field of 5 × 10⁴ N/C at an angle of 30°. What is the magnitude of torque acting on the dipole?',
    options: ['1.0 × 10⁻⁴ N·m', '2.0 × 10⁻⁴ N·m', '1.73 × 10⁻⁴ N·m', '4.0 × 10⁻⁴ N·m'],
    correctIndex: 0,
    solution: 'τ = pE sin θ = (4 × 10⁻⁹)(5 × 10⁴)(sin 30°) = 2 × 10⁻⁴ × 0.5 = 1.0 × 10⁻⁴ N·m.'
  },
  {
    chapterId: 'c12-08',
    chapterTag: 'Electromagnetic Waves',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'The maximum electric field in a plane electromagnetic wave travelling in free space is 60 V/m. What is the maximum magnetic field in the wave?',
    options: ['2 × 10⁻⁷ T', '3 × 10⁻⁷ T', '6 × 10⁻⁸ T', '1.8 × 10¹⁰ T'],
    correctIndex: 0,
    solution: 'B₀ = E₀ / c = 60 / (3 × 10⁸) = 2 × 10⁻⁷ T.'
  },

  // --- Exemplar Easy (2: 1 C11, 1 C12) ---
  {
    chapterId: 'c11-08',
    chapterTag: 'Mechanical Properties of Solids',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Assertion-Reason',
    question: 'Assertion (A): Steel is more elastic than rubber.\nReason (R): For the same longitudinal strain, steel requires a much larger stress than rubber.',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is not the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true'
    ],
    correctIndex: 0,
    solution: 'Elasticity is quantified by Young’s modulus Y = stress/strain. Because steel develops much higher stress for the same strain, Y_steel > Y_rubber.'
  },
  {
    chapterId: 'c12-05',
    chapterTag: 'Magnetism & Matter',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'If a bar magnet of magnetic moment M is cut into two equal halves along its length (parallel to the magnetic axis), the magnetic moment of each piece is:',
    options: ['M', 'M/2', 'M/4', '2M'],
    correctIndex: 1,
    solution: 'Cutting longitudinally halves pole strength m while keeping length l unchanged. Thus M′ = (m/2)l = M/2.'
  },

  // --- Exemplar Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Graph',
    question: 'A variable force F acting on a 2 kg mass along the x-axis increases linearly from 0 N at t = 0 to 10 N at t = 4 s. Starting from rest, what is the speed of the mass at t = 4 s?',
    options: ['5 m/s', '10 m/s', '20 m/s', '40 m/s'],
    correctIndex: 1,
    solution: 'Impulse = area under F-t triangle = (1/2) × 4 × 10 = 20 N·s. Since v = Δp/m = 20/2 = 10 m/s.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'When a transverse wave travels along a stretched string and reflects from a rigidly fixed end, the phase change suffered by the reflected wave is:',
    options: ['0', 'π/2', 'π', '2π'],
    correctIndex: 2,
    solution: 'At a rigid boundary, net displacement stays zero, forcing the reflected wave to invert with a phase change of π radians.'
  },
  {
    chapterId: 'c12-07',
    chapterTag: 'Alternating Current',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A series LCR circuit has R = 30 Ω, X_L = 80 Ω, and X_C = 40 Ω. What is the power factor cos φ of the circuit?',
    options: ['0.4', '0.5', '0.6', '0.8'],
    correctIndex: 2,
    solution: 'Z = √(R² + (X_L − X_C)²) = √(30² + 40²) = 50 Ω. Power factor cos φ = R/Z = 30/50 = 0.6.'
  },
  {
    chapterId: 'c12-12',
    chapterTag: 'Atoms',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'An electron in a hydrogen atom transitions from n = 3 to n = 2. What is the energy of the emitted photon?',
    options: ['1.51 eV', '1.89 eV', '3.40 eV', '10.2 eV'],
    correctIndex: 1,
    solution: 'E₃ = −13.6/9 = −1.51 eV; E₂ = −13.6/4 = −3.40 eV. Photon energy ΔE = E₃ − E₂ = 1.89 eV.'
  },

  // --- Exemplar Hard (1: 1 C12) ---
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Eight identical spherical mercury droplets, each charged to a potential of 5 V, coalesce to form a single large spherical drop. What is the potential on the surface of the big drop?',
    options: ['10 V', '20 V', '40 V', '80 V'],
    correctIndex: 1,
    solution: 'R = 8^(1/3) r = 2r, Q = 8q. V_big = kQ/R = k(8q)/(2r) = 4(kq/r) = 4 × 5 = 20 V.'
  },

  // --- NEET PYQ Easy (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A stone is dropped from the top of a tower 80 m tall (g = 10 m/s²). How long does it take to hit the ground?',
    options: ['2 s', '4 s', '6 s', '8 s'],
    correctIndex: 1,
    solution: 'h = (1/2)gt² ⇒ 80 = 5t² ⇒ t² = 16 ⇒ t = 4 s.'
  },
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'If the kinetic energy of a body increases by 300%, by what percentage does its linear momentum increase?',
    options: ['50%', '100%', '150%', '200%'],
    correctIndex: 1,
    solution: 'K₂ = 4K₁. Since p = √(2mK), p₂ = √4 p₁ = 2p₁, which is a 100% increase.'
  },
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'In a forward-biased p-n junction diode, as the applied forward voltage increases beyond the barrier potential, the width of the depletion layer:',
    options: ['Increases', 'Decreases', 'Remains unchanged', 'First increases then becomes zero'],
    correctIndex: 1,
    solution: 'Forward bias opposes the built-in barrier field, driving majority carriers toward the junction and narrowing the depletion region.'
  },

  // --- NEET PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A flywheel accelerates uniformly from rest to 120 rpm in 10 s. What is its angular acceleration?',
    options: ['0.2π rad/s²', '0.4π rad/s²', '1.2π rad/s²', '2.0π rad/s²'],
    correctIndex: 1,
    solution: 'ω = 120 × (2π/60) = 4π rad/s. Angular acceleration α = ω/t = 4π/10 = 0.4π rad/s².'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A Carnot engine operates between temperatures 627 °C and 27 °C. What is its maximum theoretical efficiency?',
    options: ['33.3%', '50.0%', '66.7%', '75.0%'],
    correctIndex: 2,
    solution: 'T_H = 627 + 273 = 900 K, T_C = 27 + 273 = 300 K. η = 1 − T_C/T_H = 1 − 300/900 = 2/3 ≈ 66.7%.'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A mass attached to a spring of constant k oscillates with period T. If the spring is cut into 4 equal pieces and the same mass is hung from one piece, the new period is:',
    options: ['T/4', 'T/2', '2T', '4T'],
    correctIndex: 1,
    solution: 'Each quarter-spring has spring constant k′ = 4k. New period T′ = 2π√(m/(4k)) = T/2.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A circular coil of 20 turns and radius 10 cm carries a current of 5 A. What is the magnetic field at its centre? (μ₀ = 4π × 10⁻⁷ T·m/A)',
    options: ['2π × 10⁻⁴ T', '4π × 10⁻⁴ T', '6π × 10⁻⁴ T', '10π × 10⁻⁴ T'],
    correctIndex: 0,
    solution: 'B = μ₀NI/(2R) = (4π × 10⁻⁷ × 20 × 5)/(2 × 0.1) = 4π × 10⁻⁵ / 0.2 = 2π × 10⁻⁴ T.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'An object is placed 30 cm in front of a concave mirror of focal length 20 cm. Where is the image formed?',
    options: ['−12 cm', '−30 cm', '−60 cm', '+60 cm'],
    correctIndex: 2,
    solution: '1/v = 1/f − 1/u = −1/20 − (−1/30) = (−3 + 2)/60 = −1/60 ⇒ v = −60 cm (real, inverted, in front of mirror).'
  },
  {
    chapterId: 'c12-11',
    chapterTag: 'Dual Nature of Radiation & Matter',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'An electron is accelerated from rest through a potential difference of 100 V. Its approximate de Broglie wavelength is:',
    options: ['0.123 nm', '0.246 nm', '1.23 nm', '12.3 nm'],
    correctIndex: 0,
    solution: 'λ (in Å) ≈ 12.27 / √V = 12.27 / 10 = 1.227 Å ≈ 0.123 nm.'
  },

  // --- NEET PYQ Hard (1: 1 C11) ---
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Three point masses of 1 kg, 2 kg, and 3 kg are located at the vertices of an equilateral triangle of side 1 m. The moment of inertia of the system about an axis perpendicular to the triangle passing through the 1 kg mass is:',
    options: ['3 kg·m²', '4 kg·m²', '5 kg·m²', '6 kg·m²'],
    correctIndex: 2,
    solution: 'Distance of 1 kg mass from axis is 0; distances of 2 kg and 3 kg masses are both 1 m. I = 1(0)² + 2(1)² + 3(1)² = 5 kg·m².'
  },

  // --- JEE Main PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A swimmer can swim at 5 m/s in still water and crosses a 100 m wide river flowing at 3 m/s. What is the minimum time required to cross the river?',
    options: ['20 s', '25 s', '33 s', '40 s'],
    correctIndex: 0,
    solution: 'For minimum time, swim perpendicular to the flow. t_min = width / v_swimmer = 100 / 5 = 20 s.'
  },
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'The escape velocity from the Earth’s surface is 11.2 km/s. What would be the escape velocity from a planet having twice the mass and twice the radius of Earth?',
    options: ['5.6 km/s', '11.2 km/s', '15.8 km/s', '22.4 km/s'],
    correctIndex: 1,
    solution: 'v_e = √(2GM/R). Replacing M → 2M and R → 2R leaves M/R unchanged, so v_e remains 11.2 km/s.'
  },
  {
    chapterId: 'c11-10',
    chapterTag: 'Thermal Properties of Matter',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Two identical rods of thermal conductivities K and 3K are joined end-to-end in series. The equivalent thermal conductivity of the composite rod is:',
    options: ['1.2K', '1.5K', '2.0K', '4.0K'],
    correctIndex: 1,
    solution: 'For identical rods in series, K_eq = 2K₁K₂/(K₁ + K₂) = (2 × K × 3K)/(4K) = 1.5K.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Two bulbs rated 220 V, 60 W and 220 V, 40 W are connected in series across a 220 V supply. The total power consumed is:',
    options: ['24 W', '50 W', '60 W', '100 W'],
    correctIndex: 0,
    solution: 'At the same rated voltage in series, 1/P_total = 1/P₁ + 1/P₂ = 1/60 + 1/40 = 5/120 ⇒ P_total = 24 W.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Two coils have a mutual inductance of 0.005 H. If the current in the primary changes as I = I₀ sin(ωt) with I₀ = 10 A and ω = 100π rad/s, what is the peak induced emf in the secondary?',
    options: ['0.5π V', '5π V', '10π V', '50π V'],
    correctIndex: 1,
    solution: 'ε_max = M I₀ ω = 0.005 × 10 × 100π = 5π V.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'In a single-slit diffraction pattern formed by light of wavelength 500 nm, the first minimum is observed at an angle of 30°. What is the width of the slit?',
    options: ['0.5 μm', '1.0 μm', '1.5 μm', '2.0 μm'],
    correctIndex: 1,
    solution: 'For the first minimum, a sin θ = λ ⇒ a = (500 nm) / sin 30° = 500 / 0.5 = 1000 nm = 1.0 μm.'
  },

  // --- JEE Main PYQ Hard (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-12',
    chapterTag: 'Kinetic Theory',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A mixture contains 1 mole of a monoatomic ideal gas (C_v = 3R/2) and 1 mole of a diatomic ideal gas (C_v = 5R/2). The adiabatic index γ of the mixture is:',
    options: ['4/3', '3/2', '5/3', '7/5'],
    correctIndex: 1,
    solution: 'C_v(mix) = (1·3R/2 + 1·5R/2)/2 = 2R. C_p(mix) = C_v + R = 3R. Thus γ = C_p/C_v = 3/2.'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'At what displacement from the mean position is the kinetic energy of a particle in SHM equal to 3 times its potential energy? (Amplitude = A)',
    options: ['A/4', 'A/2', 'A/√2', '√3 A/2'],
    correctIndex: 1,
    solution: 'K = 3U ⇒ E = K + U = 4U. Thus (1/2)kA² = 4 × (1/2)kx² ⇒ x² = A²/4 ⇒ x = A/2.'
  },
  {
    chapterId: 'c12-07',
    chapterTag: 'Alternating Current',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Graph',
    question: 'In a series LCR circuit, resonance occurs at angular frequency ω₀ = 1000 rad/s with R = 20 Ω and L = 0.4 H. What is the quality factor Q of the circuit?',
    options: ['10', '15', '20', '25'],
    correctIndex: 2,
    solution: 'Q = ω₀L / R = (1000 × 0.4) / 20 = 400 / 20 = 20.'
  },

  // --- JEE Advanced PYQ Hard (7: 4 C11, 3 C12) ---
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Blocks of mass 2 kg and 3 kg are connected by a light string over a frictionless pulley. The 3 kg block rests on a smooth horizontal table and the 2 kg block hangs vertically (g = 10 m/s²). The tension in the string is:',
    options: ['8 N', '10 N', '12 N', '15 N'],
    correctIndex: 2,
    solution: 'Acceleration a = m₂g/(m₁ + m₂) = 20/5 = 4 m/s². Tension T = m₁a = 3 × 4 = 12 N.'
  },
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A small bob attached to a light string of length L is given a horizontal speed √(5gL) at the lowest point. What is its speed when it reaches the topmost point of the vertical circle?',
    options: ['0', '√(gL)', '√(2gL)', '√(3gL)'],
    correctIndex: 1,
    solution: 'By energy conservation: (1/2)m(5gL) = (1/2)mv_top² + mg(2L) ⇒ v_top² = 5gL − 4gL = gL ⇒ v_top = √(gL).'
  },
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Water rises to a height of 6 cm in a glass capillary tube of radius r. If the same tube is dipped into water and tilted by 60° from the vertical, what length of the tube will be filled by water?',
    options: ['3 cm', '6 cm', '9 cm', '12 cm'],
    correctIndex: 3,
    solution: 'Vertical rise h remains constant at 6 cm. Slant length l = h / cos 60° = 6 / 0.5 = 12 cm.'
  },
  {
    chapterId: 'c12-11',
    chapterTag: 'Dual Nature of Radiation & Matter',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Photons of energy 6.0 eV strike a metal surface of work function 2.0 eV. What is the minimum de Broglie wavelength of the emitted photoelectrons? (Take h ≈ 6.62 × 10⁻³⁴ J·s, m_e ≈ 9.1 × 10⁻³¹ kg, 1 eV = 1.6 × 10⁻¹⁹ J)',
    options: ['0.31 nm', '0.61 nm', '1.22 nm', '2.44 nm'],
    correctIndex: 1,
    solution: 'K_max = 6.0 − 2.0 = 4.0 eV, so stopping potential V₀ = 4.0 V. Minimum wavelength λ_min ≈ 12.27 / √V₀ Å = 12.27 / 2 = 6.135 Å ≈ 0.61 nm.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Conceptual',
    question: 'A uniformly charged thin spherical shell of radius R carries total charge Q. The electric field intensity at distance r = R/2 from the centre is:',
    options: ['kQ/R²', '2kQ/R²', '4kQ/R²', 'Zero'],
    correctIndex: 3,
    solution: 'A Gaussian sphere of radius R/2 inside a hollow conducting or uniformly charged thin shell encloses zero net charge, so E = 0.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A galvanometer of resistance 50 Ω shows full-scale deflection for 2 mA. What shunt resistance is required to convert it into an ammeter of range 0–2 A? (approx.)',
    options: ['0.02 Ω', '0.05 Ω', '0.10 Ω', '0.50 Ω'],
    correctIndex: 1,
    solution: 'S = I_g G / (I − I_g) = (0.002 × 50) / (2 − 0.002) = 0.1 / 1.998 ≈ 0.05 Ω.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A ray of light passes through an equilateral glass prism (A = 60°) at minimum deviation δ_m = 30°. What is the refractive index of the prism glass?',
    options: ['1.22', '1.41', '1.50', '1.73'],
    correctIndex: 1,
    solution: 'μ = sin((A + δ_m)/2) / sin(A/2) = sin 45° / sin 30° = (1/√2) / (1/2) = √2 ≈ 1.41.'
  }
];

export const GRAND_MOCK_2 = assembleGrandMock(2, MOCK_2_ITEMS);
