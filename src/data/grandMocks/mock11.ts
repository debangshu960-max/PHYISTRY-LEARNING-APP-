import { assembleGrandMock, RawGrandMockQ } from './builder';

// Grand Mock 11: 45 Qs | Class 11: 23, Class 12: 22 | All 28 chapters (1–2 each)
// Sources: 12 NCERT, 7 Exemplar, 10 NEET PYQ, 9 JEE Main PYQ, 7 JEE Advanced PYQ
// Difficulty: 13 Easy, 20 Medium, 12 Hard

const MOCK_11_ITEMS: RawGrandMockQ[] = [
  // --- NCERT Easy (8: 4 C11, 4 C12) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which of the following is a derived SI unit rather than a base SI unit?',
    options: ['Kelvin', 'Candela', 'Newton', 'Mole'],
    correctIndex: 2,
    solution: 'Kelvin, candela, and mole are among the seven SI base units; newton (kg·m/s²) is a derived unit.'
  },
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A 3 kg object moves at a speed of 4 m/s. What is its translational kinetic energy?',
    options: ['12 J', '18 J', '24 J', '48 J'],
    correctIndex: 2,
    solution: 'K = (1/2)mv² = 0.5 × 3 × 16 = 24 J.'
  },
  {
    chapterId: 'c11-08',
    chapterTag: 'Mechanical Properties of Solids',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'The ratio of lateral strain to longitudinal strain within the elastic limit of a cylindrical wire is called:',
    options: ['Young’s modulus', 'Shear modulus', 'Bulk modulus', 'Poisson’s ratio'],
    correctIndex: 3,
    solution: 'Poisson’s ratio σ = −(lateral strain)/(longitudinal strain) is a dimensionless elastic constant.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which characteristic of a musical sound wave is primarily determined by its frequency?',
    options: ['Loudness', 'Pitch', 'Quality (timbre)', 'Intensity'],
    correctIndex: 1,
    solution: 'Pitch depends directly on frequency, loudness on amplitude/intensity, and timbre on waveform (overtones).'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'According to Coulomb’s law, the electrostatic force between two stationary point charges in a medium of dielectric constant K is:',
    options: ['K times the vacuum force', '1/K times the vacuum force', 'K² times the vacuum force', 'Independent of K'],
    correctIndex: 1,
    solution: 'In a dielectric medium, permittivity becomes Kε₀, reducing the electrostatic force to F_vacuum / K.'
  },
  {
    chapterId: 'c12-07',
    chapterTag: 'Alternating Current',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'What is the capacitive reactance X_C of an ideal capacitor when connected to a steady DC voltage source (frequency f = 0)?',
    options: ['Zero', '1 Ω', 'Infinity', 'Depends on capacitance value only'],
    correctIndex: 2,
    solution: 'X_C = 1/(2πfC). For DC, f = 0 ⇒ X_C → ∞, so a capacitor blocks steady DC.'
  },
  {
    chapterId: 'c12-08',
    chapterTag: 'Electromagnetic Waves',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which part of the electromagnetic spectrum is absorbed strongly by the Earth’s ozone layer, protecting living organisms?',
    options: ['Radio waves', 'Infrared rays', 'Ultraviolet (UV) rays', 'Microwaves'],
    correctIndex: 2,
    solution: 'Stratospheric ozone strongly absorbs harmful solar ultraviolet radiation.'
  },
  {
    chapterId: 'c12-12',
    chapterTag: 'Atoms',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'What is the energy of an electron in the first excited state (n = 2) of a hydrogen atom?',
    options: ['−13.6 eV', '−3.4 eV', '−1.51 eV', '−0.85 eV'],
    correctIndex: 1,
    solution: 'E_n = −13.6 / n² eV. For n = 2, E₂ = −13.6 / 4 = −3.4 eV.'
  },

  // --- NCERT Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A runner moves along a straight track with position x(t) = 5t + 2t² (in m). What is her instantaneous velocity at t = 3 s?',
    options: ['11 m/s', '15 m/s', '17 m/s', '23 m/s'],
    correctIndex: 2,
    solution: 'v(t) = dx/dt = 5 + 4t. At t = 3 s, v(3) = 5 + 12 = 17 m/s.'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Statement',
    question: 'Statement I: An adiabatic change occurs very quickly or inside perfectly insulated walls so no heat enters or leaves the system.\nStatement II: The slope of an adiabatic curve on a P-V diagram is flatter than an isothermal curve at the same point.',
    options: [
      'Both Statement I and Statement II are correct',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
      'Both Statement I and Statement II are incorrect'
    ],
    correctIndex: 1,
    solution: 'Statement I is true (Q = 0). Statement II is false because (dP/dV)_adiabatic = γ × (dP/dV)_isothermal, and since γ > 1, the adiabatic curve is steeper.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'An electric iron draws 5 A current from a 220 V supply. How much electrical energy (in kWh) does it consume in 2 hours?',
    options: ['1.1 kWh', '2.2 kWh', '3.3 kWh', '4.4 kWh'],
    correctIndex: 1,
    solution: 'Power P = VI = 220 × 5 = 1100 W = 1.1 kW. Energy E = P × t = 1.1 × 2 = 2.2 kWh.'
  },
  {
    chapterId: 'c12-13',
    chapterTag: 'Nuclei',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Which statement correctly compares isobars such as ¹⁴₆C and ¹⁴₇N?',
    options: [
      'Same atomic number Z, different mass number A',
      'Same mass number A, different atomic number Z',
      'Same neutron number N, different mass number A',
      'Identical chemical properties'
    ],
    correctIndex: 1,
    solution: 'Isobars share the same total nucleon number (mass number A = 14) while having different proton numbers Z.'
  },

  // --- Exemplar Easy (2: 1 C11, 1 C12) ---
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Assertion-Reason',
    question: 'Assertion (A): Static friction is a self-adjusting force.\nReason (R): Static friction automatically equals the applied tangential force up to its limiting value μ_s N.',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is not the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true'
    ],
    correctIndex: 0,
    solution: 'As applied force grows from 0 to μ_s N, static friction adjusts in magnitude and direction to maintain rest.'
  },
  {
    chapterId: 'c12-05',
    chapterTag: 'Magnetism & Matter',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'The relative magnetic permeability μ_r of a paramagnetic substance is:',
    options: ['Slightly less than 1', 'Slightly greater than 1', 'Much greater than 1000', 'Negative'],
    correctIndex: 1,
    solution: 'Paramagnets have small positive susceptibility χ > 0, so μ_r = 1 + χ is slightly greater than 1.'
  },

  // --- Exemplar Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Graph',
    question: 'If acceleration due to gravity g is plotted against distance r from the centre of a uniform solid Earth of radius R, how does g vary inside Earth (r < R)?',
    options: ['Constant', 'Proportional to r (linear increase)', 'Proportional to 1/r', 'Proportional to 1/r²'],
    correctIndex: 1,
    solution: 'Inside a uniform sphere, g(r) = (GM/R³)r ∝ r, increasing linearly from zero at the centre to g at r = R.'
  },
  {
    chapterId: 'c11-10',
    chapterTag: 'Thermal Properties of Matter',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A thermostat bimetallic strip bends on heating because the two bonded metals possess different:',
    options: ['Specific heat capacities', 'Thermal conductivities', 'Coefficients of linear expansion', 'Densities'],
    correctIndex: 2,
    solution: 'Different linear expansion coefficients α cause one strip to elongate more than the other, producing curvature.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'A point charge +q sits inside a thick hollow conducting spherical shell with no net charge on the shell. What charge is induced on the inner surface of the shell?',
    options: ['0', '+q', '−q', '−q/2'],
    correctIndex: 2,
    solution: 'A Gaussian surface inside the metal wall sees E = 0, so total enclosed charge must be zero, forcing −q on the inner wall.'
  },
  {
    chapterId: 'c12-11',
    chapterTag: 'Dual Nature of Radiation & Matter',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'Which particle, moving at the SAME speed v as an electron, has the shortest de Broglie wavelength?',
    options: ['Proton', 'Neutron', 'Alpha particle', 'Deuteron'],
    correctIndex: 2,
    solution: 'λ = h/(mv). At the same speed, the heaviest particle (alpha particle, m ≈ 4u) has the shortest wavelength.'
  },

  // --- Exemplar Hard (1: 1 C11) ---
  {
    chapterId: 'c11-12',
    chapterTag: 'Kinetic Theory',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A vessel holds oxygen (M = 32 g/mol) at temperature T. At what temperature will helium (M = 4 g/mol) have the exact same rms molecular speed?',
    options: ['T/8', 'T/4', 'T/2', '8T'],
    correctIndex: 0,
    solution: 'v_rms = √(3RT/M). For equal v_rms, T_He/M_He = T/M_O₂ ⇒ T_He = T × (4/32) = T/8.'
  },

  // --- NEET PYQ Easy (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'Two vectors of magnitudes 6 units and 8 units act at right angles to each other. What is the magnitude of their resultant?',
    options: ['2 units', '10 units', '12 units', '14 units'],
    correctIndex: 1,
    solution: 'R = √(6² + 8²) = √(36 + 64) = √100 = 10 units.'
  },
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'A ship floats higher when sailing from a freshwater river into salty seawater because:',
    options: [
      'Seawater has lower viscosity',
      'Seawater has higher density, providing greater buoyant force for less displaced volume',
      'Atmospheric pressure is lower at sea',
      'Surface tension lifts the hull'
    ],
    correctIndex: 1,
    solution: 'Weight = ρ_liquid V_sub g. Higher density of seawater means smaller submerged volume V_sub is required.'
  },
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'What is the approximate forbidden energy band gap E_g of pure silicon at room temperature (300 K)?',
    options: ['0.1 eV', '0.72 eV', '1.1 eV', '5.4 eV'],
    correctIndex: 2,
    solution: 'Silicon has a band gap of about 1.1 eV (germanium is about 0.72 eV; diamond is about 5.4 eV).'
  },

  // --- NEET PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A uniform meter rule (100 cm) is pivoted at the 50 cm mark. A 200 g mass hangs at the 20 cm mark. Where must a 300 g mass be hung to keep the rule balanced horizontally?',
    options: ['65 cm mark', '70 cm mark', '75 cm mark', '80 cm mark'],
    correctIndex: 1,
    solution: 'Balancing torques about 50 cm: 200 × (50 − 20) = 300 × d ⇒ 6000 = 300d ⇒ d = 20 cm ⇒ 50 + 20 = 70 cm mark.'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A particle in SHM has total mechanical energy E and amplitude A. What is its kinetic energy when its displacement is x = A/√2?',
    options: ['E/4', 'E/2', '3E/4', 'E'],
    correctIndex: 1,
    solution: 'U = (1/2)kx² = (1/2)k(A²/2) = E/2. Hence K = E − U = E/2.'
  },
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What are the dimensions of the coefficient of viscosity η?',
    options: ['[ML⁻¹T⁻¹]', '[MLT⁻¹]', '[ML⁻¹T⁻²]', '[ML²T⁻¹]'],
    correctIndex: 0,
    solution: 'From F = ηA(dv/dx), [η] = [MLT⁻²] / ([L²][T⁻¹]) = [ML⁻¹T⁻¹].'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A long straight wire carries a current of 20 A. At what perpendicular distance from the wire is the magnetic field equal to 2 × 10⁻⁴ T? (μ₀ = 4π × 10⁻⁷ T·m/A)',
    options: ['1 cm', '2 cm', '4 cm', '5 cm'],
    correctIndex: 1,
    solution: 'r = μ₀I/(2πB) = (2 × 10⁻⁷ × 20) / (2 × 10⁻⁴) = 0.02 m = 2 cm.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Two coils placed near each other have mutual inductance 0.2 H. If current in one coil drops from 4 A to 0 A in 0.05 s, what average emf is induced in the neighbouring coil?',
    options: ['4 V', '8 V', '12 V', '16 V'],
    correctIndex: 3,
    solution: 'ε = M|ΔI/Δt| = 0.2 × (4 / 0.05) = 0.2 × 80 = 16 V.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A convex lens of focal length 15 cm forms a real image at a distance of 30 cm on the other side. What is the distance of the object from the lens?',
    options: ['15 cm', '20 cm', '30 cm', '45 cm'],
    correctIndex: 2,
    solution: '1/u = 1/v − 1/f = 1/30 − 1/15 = −1/30 ⇒ u = −30 cm (object is at 2f = 30 cm).'
  },

  // --- NEET PYQ Hard (1: 1 C12) ---
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'In a Young’s double slit experiment, the ratio of slit widths is 4 : 1. What is the ratio of maximum intensity to minimum intensity in the interference pattern?',
    options: ['3 : 1', '4 : 1', '9 : 1', '16 : 1'],
    correctIndex: 2,
    solution: 'Intensity ∝ slit width ⇒ I₁/I₂ = 4/1 ⇒ amplitude ratio a₁/a₂ = 2/1. I_max/I_min = ((2+1)/(2−1))² = 9 : 1.'
  },

  // --- JEE Main PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A car travels at 36 km/h and brakes uniformly to stop in 4 s. What distance does it cover during braking?',
    options: ['10 m', '20 m', '36 m', '40 m'],
    correctIndex: 1,
    solution: 'u = 36 × (5/18) = 10 m/s. Under uniform deceleration to 0, s = ((u + v)/2)t = (10/2) × 4 = 20 m.'
  },
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A machine gun fires 10 bullets per second horizontally, each of mass 20 g at speed 500 m/s. What steady backward force holds the gun in place?',
    options: ['50 N', '100 N', '200 N', '500 N'],
    correctIndex: 1,
    solution: 'F = (dm/dt)v = (10 × 0.02) × 500 = 0.2 × 500 = 100 N.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A closed organ pipe has a fundamental frequency of 150 Hz. What is the frequency of its first overtone (3rd harmonic)?',
    options: ['300 Hz', '450 Hz', '600 Hz', '750 Hz'],
    correctIndex: 1,
    solution: 'A closed pipe only supports odd harmonics: f₃ = 3f₁ = 3 × 150 = 450 Hz.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'An electric field E = (8î + 6ĵ) N/C is uniform in space. What is the magnitude of the electric force experienced by an alpha particle (q = 3.2 × 10⁻¹⁹ C)?',
    options: ['1.6 × 10⁻¹⁸ N', '3.2 × 10⁻¹⁸ N', '4.8 × 10⁻¹⁸ N', '6.4 × 10⁻¹⁸ N'],
    correctIndex: 1,
    solution: '|E| = √(8² + 6²) = 10 N/C. Force F = q|E| = 3.2 × 10⁻¹⁹ × 10 = 3.2 × 10⁻¹⁸ N.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A wire of resistance 18 Ω is cut into 3 equal segments and connected in parallel. What is the equivalent resistance of the combination?',
    options: ['2 Ω', '3 Ω', '6 Ω', '9 Ω'],
    correctIndex: 0,
    solution: 'Each piece has resistance 18/3 = 6 Ω. Three 6 Ω resistors in parallel give R_eq = 6/3 = 2 Ω.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A beam of light of wavelength 600 nm in air enters glass of refractive index 1.5. What is its wavelength inside the glass?',
    options: ['300 nm', '400 nm', '600 nm', '900 nm'],
    correctIndex: 1,
    solution: 'λ_glass = λ_air / μ = 600 / 1.5 = 400 nm.'
  },

  // --- JEE Main PYQ Hard (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A variable force F(x) = 3x² + 2x (in N) moves a particle along the x-axis from x = 0 to x = 2 m. What is the work done by the force?',
    options: ['8 J', '10 J', '12 J', '16 J'],
    correctIndex: 2,
    solution: 'W = ∫₀² (3x² + 2x) dx = [x³ + x²]₀² = 8 + 4 = 12 J.'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A uniform circular disc of radius R has a small circular hole of radius R/2 cut out tangentially from its rim to its centre. Its original mass before cutting was M. What is the mass of the remaining disc?',
    options: ['M/2', '2M/3', '3M/4', '5M/6'],
    correctIndex: 2,
    solution: 'Mass is proportional to area. Removed hole area = π(R/2)² = (1/4)πR², so remaining mass = M − M/4 = 3M/4.'
  },
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A half-wave rectifier operates from a 20 V rms AC secondary with an ideal diode and a 100 Ω load resistor. What is the peak load current?',
    options: ['0.14 A', '0.20 A', '0.28 A', '0.40 A'],
    correctIndex: 2,
    solution: 'Peak voltage V₀ = V_rms √2 = 20 × 1.414 ≈ 28.28 V. Peak current I₀ = V₀ / R = 28.28 / 100 ≈ 0.28 A.'
  },

  // --- JEE Advanced PYQ Hard (7: 3 C11, 4 C12) ---
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A U-tube contains water (density 1000 kg/m³) in both arms. Oil of density 800 kg/m³ is poured into one arm to form a 20 cm column. By how much higher is the top surface of the oil compared to the water surface in the other arm?',
    options: ['2 cm', '4 cm', '5 cm', '8 cm'],
    correctIndex: 1,
    solution: 'Hydrostatic balance: ρ_oil h_oil = ρ_water h_water ⇒ h_water = (800/1000)×20 = 16 cm. Difference = 20 − 16 = 4 cm.'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'An ideal diatomic gas (γ = 7/5) expands adiabatically so that its pressure falls from P₀ to P₀/128. By what factor does its volume increase?',
    options: ['8', '16', '24', '32'],
    correctIndex: 3,
    solution: 'For an adiabatic process, P₁V₁^γ = P₂V₂^γ ⇒ V₂/V₁ = (P₁/P₂)^(1/γ) = (128)^(5/7) = (2⁷)^(5/7) = 2⁵ = 32.'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A solid sphere of radius R hangs freely and oscillates as a physical pendulum about a horizontal axis tangent to its surface. What is its equivalent simple pendulum length L_eq?',
    options: ['R', '1.2R', '1.4R', '2.0R'],
    correctIndex: 2,
    solution: 'L_eq = I_pivot / (Md) = ((7/5)MR²) / (MR) = 7R/5 = 1.4R.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Four equal capacitors of capacitance C each are arranged in a balanced Wheatstone bridge network with a fifth capacitor C across the central diagonal. What is the equivalent capacitance across the outer terminals?',
    options: ['C/2', 'C', '2C', '4C'],
    correctIndex: 1,
    solution: 'By symmetry, the central capacitor carries zero potential difference and can be removed. Two series pairs (each C/2) in parallel give C_eq = C/2 + C/2 = C.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A square coil of side 0.1 m with 10 turns carries a current of 2 A and is suspended vertically in a horizontal uniform magnetic field of 0.5 T. What is the maximum torque acting on the coil?',
    options: ['0.05 N·m', '0.10 N·m', '0.20 N·m', '0.50 N·m'],
    correctIndex: 1,
    solution: 'τ_max = NIAB = 10 × 2 × (0.1)² × 0.5 = 20 × 0.01 × 0.5 = 0.10 N·m.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A conducting circular loop of radius 0.1 m and resistance 4 Ω lies in a uniform magnetic field B(t) = 0.5 + 2t (tesla) perpendicular to the loop. What is the power dissipated in the loop? (Take π² ≈ 10)',
    options: ['0.1 mW', '0.5 mW', '1.0 mW', '4.0 mW'],
    correctIndex: 2,
    solution: 'ε = A(dB/dt) = π(0.01)(2) = 0.02π V. Power P = ε²/R = (0.0004 π²)/4 = 0.0001 × 10 = 1.0 × 10⁻³ W = 1.0 mW.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Two identical polaroids are arranged with their transmission axes parallel. By what angle must one polaroid be rotated so that the emerging intensity drops to one-fourth of its initial transmitted value?',
    options: ['30°', '45°', '60°', '90°'],
    correctIndex: 2,
    solution: 'By Malus’ law: I = I_max cos²θ ⇒ cos²θ = 1/4 ⇒ cos θ = 1/2 ⇒ θ = 60°.'
  }
];

export const GRAND_MOCK_11 = assembleGrandMock(11, MOCK_11_ITEMS);
