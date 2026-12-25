import { assembleGrandMock, RawGrandMockQ } from './builder';

// Grand Mock 7: 45 Qs | Class 11: 23, Class 12: 22 | All 28 chapters (1–2 each)
// Sources: 12 NCERT, 7 Exemplar, 10 NEET PYQ, 9 JEE Main PYQ, 7 JEE Advanced PYQ
// Difficulty: 13 Easy, 20 Medium, 12 Hard

const MOCK_7_ITEMS: RawGrandMockQ[] = [
  // --- NCERT Easy (8: 4 C11, 4 C12) ---
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'The scalar (dot) product of two perpendicular non-zero vectors is always:',
    options: ['Maximum positive', 'Maximum negative', 'Zero', 'Equal to their cross product'],
    correctIndex: 2,
    solution: 'A · B = AB cos θ. Since cos 90° = 0, the dot product vanishes.'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A wheel rotates at a constant angular velocity of 10 rad/s. How much angle (in radians) does it sweep out in 4 seconds?',
    options: ['10 rad', '20 rad', '40 rad', '80 rad'],
    correctIndex: 2,
    solution: 'For uniform angular motion, θ = ωt = 10 × 4 = 40 rad.'
  },
  {
    chapterId: 'c11-10',
    chapterTag: 'Thermal Properties of Matter',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which mode of heat transfer requires NO material medium and travels at the speed of light in vacuum?',
    options: ['Conduction', 'Convection', 'Radiation', 'Thermal expansion'],
    correctIndex: 2,
    solution: 'Thermal radiation propagates as electromagnetic waves and requires no intervening matter.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A sound wave has frequency 500 Hz and wavelength 0.68 m in air. What is its speed?',
    options: ['170 m/s', '340 m/s', '500 m/s', '680 m/s'],
    correctIndex: 1,
    solution: 'v = fλ = 500 × 0.68 = 340 m/s.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'Three capacitors of 4 μF each are connected in parallel. What is their equivalent capacitance?',
    options: ['4/3 μF', '4 μF', '8 μF', '12 μF'],
    correctIndex: 3,
    solution: 'In parallel, C_eq = C₁ + C₂ + C₃ = 4 + 4 + 4 = 12 μF.'
  },
  {
    chapterId: 'c12-07',
    chapterTag: 'Alternating Current',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'In a purely capacitive AC circuit, the alternating current relative to the applied alternating voltage:',
    options: ['Lags by π/2', 'Leads by π/2', 'Is in phase', 'Lags by π'],
    correctIndex: 1,
    solution: 'In a pure capacitor, current leads voltage by 90° (π/2 radians).'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'What is the power of a converging lens of focal length +50 cm?',
    options: ['+0.5 D', '+2.0 D', '−2.0 D', '+5.0 D'],
    correctIndex: 1,
    solution: 'P = 1/f(m) = 1/0.50 = +2.0 D.'
  },
  {
    chapterId: 'c12-12',
    chapterTag: 'Atoms',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Rutherford’s alpha-particle scattering experiment established the existence of a tiny, dense, positively charged:',
    options: ['Electron cloud', 'Atomic nucleus', 'Neutron shell', 'Positron core'],
    correctIndex: 1,
    solution: 'Large-angle backward deflections of alpha particles could only occur due to a concentrated massive positive nucleus.'
  },

  // --- NCERT Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Round off the result of adding 2.13 m + 1.4 m + 3.678 m to the correct number of significant figures:',
    options: ['7.208 m', '7.21 m', '7.2 m', '7 m'],
    correctIndex: 2,
    solution: 'Sum = 7.208 m. In addition/subtraction, retain the least number of decimal places (1.4 m has 1 decimal place) ⇒ 7.2 m.'
  },
  {
    chapterId: 'c11-08',
    chapterTag: 'Mechanical Properties of Solids',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Statement',
    question: 'Statement I: Breaking stress of a wire depends only on its material and temperature, not on its cross-sectional area.\nStatement II: The maximum load a wire can support before snapping is directly proportional to its cross-sectional area.',
    options: [
      'Both Statement I and Statement II are correct',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
      'Both Statement I and Statement II are incorrect'
    ],
    correctIndex: 0,
    solution: 'Ultimate tensile (breaking) stress is an intrinsic material property. Breaking force F = (breaking stress) × A ∝ A.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What is the magnetic dipole moment of a flat circular loop of radius 0.1 m carrying a steady current of 10 A? (Take π = 3.14)',
    options: ['0.0314 A·m²', '0.314 A·m²', '3.14 A·m²', '31.4 A·m²'],
    correctIndex: 1,
    solution: 'M = IA = 10 × π(0.1)² = 10 × 0.0314 = 0.314 A·m².'
  },
  {
    chapterId: 'c12-13',
    chapterTag: 'Nuclei',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'Which curve correctly describes the binding energy per nucleon (BE/A) across the periodic table?',
    options: [
      'Monotonically increases with mass number A',
      'Monotonically decreases with mass number A',
      'Peaks near A ≈ 56 (iron) at about 8.8 MeV, dropping gently for heavy nuclei',
      'Remains flat at 13.6 eV for all nuclei'
    ],
    correctIndex: 2,
    solution: 'BE/A rises sharply for light nuclei, plateaus around 8.0–8.8 MeV peaking near ⁵⁶Fe, and slowly declines toward ~7.6 MeV for uranium.'
  },

  // --- Exemplar Easy (2: 1 C11, 1 C12) ---
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Assertion-Reason',
    question: 'Assertion (A): A cricketer lowers his hands backward while catching a fast-moving ball.\nReason (R): Increasing the stopping time reduces the average impulsive force acting on the player’s hands.',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is not the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true'
    ],
    correctIndex: 0,
    solution: 'Since F_avg = Δp/Δt, lengthening the contact interval Δt lowers the average force exerted on the hands.'
  },
  {
    chapterId: 'c12-11',
    chapterTag: 'Dual Nature of Radiation & Matter',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'The rest mass of a photon travelling in vacuum is:',
    options: ['Equal to electron mass', 'Zero', 'hν/c', 'Infinite'],
    correctIndex: 1,
    solution: 'Photons always move at speed c and have zero rest mass.'
  },

  // --- Exemplar Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'If the distance between two point masses is tripled and each mass is doubled, the gravitational force between them becomes:',
    options: ['4/9 times', '2/3 times', '4/3 times', '9/4 times'],
    correctIndex: 0,
    solution: 'F′/F = (2 × 2) / 3² = 4/9.'
  },
  {
    chapterId: 'c11-12',
    chapterTag: 'Kinetic Theory',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'According to the law of equipartition of energy, the average energy associated with each quadratic degree of freedom per molecule at temperature T is:',
    options: ['(1/2)k_B T', 'k_B T', '(3/2)k_B T', '2k_B T'],
    correctIndex: 0,
    solution: 'Each independent quadratic term in the molecular energy contributes (1/2)k_B T in thermal equilibrium.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Graph',
    question: 'The terminal voltage V across a discharging cell is plotted against the current I drawn from it. The slope of this straight line equals:',
    options: ['+r', '−r', '+E', '−E/r'],
    correctIndex: 1,
    solution: 'From V = E − Ir, comparing with y = c + mx gives slope m = −r (negative of internal resistance) and y-intercept E.'
  },
  {
    chapterId: 'c12-08',
    chapterTag: 'Electromagnetic Waves',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'Which electromagnetic radiation is produced during nuclear transitions and possesses the shortest wavelength?',
    options: ['Microwaves', 'Ultraviolet rays', 'X-rays', 'Gamma rays'],
    correctIndex: 3,
    solution: 'Gamma rays originate from excited atomic nuclei and have the highest frequencies and shortest wavelengths in the EM spectrum.'
  },

  // --- Exemplar Hard (1: 1 C11) ---
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A simple pendulum of length 4 m has a time period T on Earth. What is the length of a simple pendulum whose period is T/2 at the same location?',
    options: ['0.5 m', '1.0 m', '2.0 m', '8.0 m'],
    correctIndex: 1,
    solution: 'T ∝ √L. To halve T, length must be divided by 2² = 4 ⇒ L′ = 4/4 = 1.0 m.'
  },

  // --- NEET PYQ Easy (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A cyclist rides 30 km north and then 40 km east. What is the magnitude of her net displacement?',
    options: ['10 km', '35 km', '50 km', '70 km'],
    correctIndex: 2,
    solution: 'North and east are perpendicular: |s| = √(30² + 40²) = √2500 = 50 km.'
  },
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'One kilowatt-hour (1 kWh) of electrical energy equals how many joules?',
    options: ['3.6 × 10⁴ J', '3.6 × 10⁵ J', '3.6 × 10⁶ J', '3.6 × 10⁷ J'],
    correctIndex: 2,
    solution: '1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J.'
  },
  {
    chapterId: 'c12-05',
    chapterTag: 'Magnetism & Matter',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'At the magnetic equator of the Earth, the angle of dip (inclination) is:',
    options: ['0°', '30°', '45°', '90°'],
    correctIndex: 0,
    solution: 'Earth’s magnetic field is purely horizontal at the magnetic equator, so the dip angle is 0°.'
  },

  // --- NEET PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'If the gauge pressure at a depth of 5 m below the surface of a lake is P, what is the gauge pressure at a depth of 15 m?',
    options: ['2P', '3P', '4P', '9P'],
    correctIndex: 1,
    solution: 'Gauge pressure P_g = ρgh ∝ h. Tripling depth triples gauge pressure to 3P.'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'For a diatomic ideal gas (γ = 7/5), the molar specific heat capacity at constant pressure C_p is:',
    options: ['(3/2)R', '(5/2)R', '(7/2)R', '(9/2)R'],
    correctIndex: 2,
    solution: 'C_v = (5/2)R for rigid diatomic gas, so C_p = C_v + R = (7/2)R.'
  },
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A projectile has maximum horizontal range of 80 m. What is the maximum height it can reach if thrown straight upward with the same initial speed?',
    options: ['20 m', '40 m', '60 m', '80 m'],
    correctIndex: 1,
    solution: 'R_max = u²/g = 80 m. Straight upward height H_max = u²/(2g) = R_max/2 = 40 m.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'An electric dipole of moment p is placed in a uniform electric field E. The work done in rotating the dipole from stable equilibrium (θ = 0°) to unstable equilibrium (θ = 180°) is:',
    options: ['0', 'pE', '2pE', '−2pE'],
    correctIndex: 2,
    solution: 'W = pE(cos 0° − cos 180°) = pE(1 − (−1)) = 2pE.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'Eddy currents induced in the iron core of a transformer cause energy loss mainly as heat. How are they minimized in practice?',
    options: [
      'By using a solid thick copper core',
      'By laminating the core into thin insulated sheets',
      'By increasing the supply frequency tenfold',
      'By removing the core completely'
    ],
    correctIndex: 1,
    solution: 'Insulated laminations break large circular eddy current paths, raising electrical resistance and curbing heat loss.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'If the distance between the double slits and the screen is doubled while the slit separation is halved, the fringe width β becomes:',
    options: ['Same', 'Double', 'Four times', 'Half'],
    correctIndex: 2,
    solution: 'β = λD/d. Doubling D and halving d multiplies β by 2/(1/2) = 4.'
  },

  // --- NEET PYQ Hard (1: 1 C12) ---
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A silicon diode with a forward voltage drop of 0.7 V is connected in series with a 430 Ω resistor across a 5 V DC battery (forward biased). What is the current flowing through the resistor?',
    options: ['5 mA', '10 mA', '11.6 mA', '15 mA'],
    correctIndex: 1,
    solution: 'I = (V − V_d)/R = (5.0 − 0.7)/430 = 4.3/430 = 0.01 A = 10 mA.'
  },

  // --- JEE Main PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'The percentage error in the measurement of length and time period of a simple pendulum are 2% and 1% respectively. What is the maximum percentage error in determining g = 4π²L/T²?',
    options: ['1%', '2%', '3%', '4%'],
    correctIndex: 3,
    solution: '%Δg = %ΔL + 2(%ΔT) = 2% + 2(1%) = 4%.'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A force F = (4ĵ) N acts on a particle at position vector r = (3î) m relative to the origin. What is the torque vector τ = r × F?',
    options: ['+12k̂ N·m', '−12k̂ N·m', '+7k̂ N·m', '+12ĵ N·m'],
    correctIndex: 0,
    solution: 'τ = r × F = (3î) × (4ĵ) = 12(î × ĵ) = +12k̂ N·m.'
  },
  {
    chapterId: 'c11-10',
    chapterTag: 'Thermal Properties of Matter',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'How much heat is required to raise the temperature of 200 g of water from 25 °C to 75 °C? (Specific heat of water = 4.2 J/(g·°C))',
    options: ['21 kJ', '42 kJ', '63 kJ', '84 kJ'],
    correctIndex: 1,
    solution: 'Q = mcΔT = 200 × 4.2 × 50 = 42,000 J = 42 kJ.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Two point charges +4 μC and −4 μC are placed 4 cm apart. What is the electric potential at the exact midpoint between them?',
    options: ['Zero', '1.8 × 10⁶ V', '3.6 × 10⁶ V', '−1.8 × 10⁶ V'],
    correctIndex: 0,
    solution: 'At the midpoint (r = 2 cm from each), V = k(+q)/r + k(−q)/r = 0.'
  },
  {
    chapterId: 'c12-07',
    chapterTag: 'Alternating Current',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A series LCR circuit draws maximum current at frequency 100 Hz. If inductance is halved and capacitance is doubled, what is the new resonant frequency?',
    options: ['50 Hz', '100 Hz', '141 Hz', '200 Hz'],
    correctIndex: 1,
    solution: 'f₀ = 1/(2π√(LC)). Product (L/2)(2C) = LC is unchanged, so f₀ remains 100 Hz.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A coin lies at the bottom of a swimming pool filled with water (μ = 4/3) to an actual depth of 2.4 m. What is the apparent depth when viewed nearly vertically from above?',
    options: ['1.2 m', '1.6 m', '1.8 m', '3.2 m'],
    correctIndex: 2,
    solution: 'Apparent depth = real depth / μ = 2.4 / (4/3) = 2.4 × 0.75 = 1.8 m.'
  },

  // --- JEE Main PYQ Hard (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A 2 kg block lies on a rough inclined plane angled at 30° to the horizontal. If μ_s = 0.7 and g = 10 m/s², what is the magnitude of the static friction force keeping it stationary?',
    options: ['10.0 N', '12.1 N', '14.0 N', '17.3 N'],
    correctIndex: 0,
    solution: 'Gravity down the incline = mg sin 30° = 2×10×0.5 = 10 N. Max static friction = μ_s mg cos 30° = 0.7×20×0.866 ≈ 12.1 N. Since 10 N < 12.1 N, friction adjusts to 10.0 N.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A steel wire of linear mass density 5 × 10⁻³ kg/m is stretched with tension 450 N. What is the speed of transverse waves along the wire?',
    options: ['150 m/s', '200 m/s', '300 m/s', '450 m/s'],
    correctIndex: 2,
    solution: 'v = √(T/μ) = √(450 / (5×10⁻³)) = √90000 = 300 m/s.'
  },
  {
    chapterId: 'c12-12',
    chapterTag: 'Atoms',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'What is the ratio of the shortest wavelength of the Lyman series to the shortest wavelength of the Balmer series in hydrogen?',
    options: ['1 : 2', '1 : 4', '1 : 9', '4 : 9'],
    correctIndex: 1,
    solution: 'Series limit means n₂ = ∞: 1/λ_Lyman(min) = R/1², 1/λ_Balmer(min) = R/2² = R/4. Hence λ_Lyman(min) / λ_Balmer(min) = 1 : 4.'
  },

  // --- JEE Advanced PYQ Hard (7: 3 C11, 4 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Two stones are dropped from the top of a tall cliff 1 second apart (g = 10 m/s²). What is the vertical separation between them 3 seconds after the first stone is dropped?',
    options: ['15 m', '20 m', '25 m', '35 m'],
    correctIndex: 2,
    solution: 'After 3 s, stone 1 falls s₁ = 0.5×10×3² = 45 m. Stone 2 has fallen for 2 s: s₂ = 0.5×10×2² = 20 m. Separation = 45 − 20 = 25 m.'
  },
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Graph',
    question: 'A conservative force F(x) = −6x + 6 (in N) acts on a 2 kg particle moving from x = 0 to x = 2 m. What is the change in potential energy ΔU = U(2) − U(0)?',
    options: ['−12 J', '0 J', '+6 J', '+12 J'],
    correctIndex: 1,
    solution: 'ΔU = −∫₀² (−6x + 6) dx = [3x² − 6x]₀² = (12 − 12) − 0 = 0 J.'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Two moles of an ideal monoatomic gas are heated at constant volume from 300 K to 400 K (R = 8.3 J/(mol·K)). How much heat is absorbed by the gas?',
    options: ['1245 J', '2490 J', '3320 J', '4150 J'],
    correctIndex: 1,
    solution: 'Q_v = n C_v ΔT = 2 × (3R/2) × 100 = 300R = 300 × 8.3 = 2490 J.'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A charge q is placed at one corner of a cube of side a. What is the total electric flux passing through the entire closed surface of the cube due to this charge? (Hint: symmetry of 8 cubes)',
    options: ['q/ε₀', 'q/(4ε₀)', 'q/(6ε₀)', 'q/(8ε₀)'],
    correctIndex: 3,
    solution: 'It takes 8 identical cubes sharing that corner to completely enclose charge q symmetrically. Hence flux through one cube is q/(8ε₀).'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A cell of emf 10 V and internal resistance 2 Ω delivers power to a variable external resistor R. What is the maximum possible power transferred to R?',
    options: ['8.5 W', '10.0 W', '12.5 W', '25.0 W'],
    correctIndex: 2,
    solution: 'By maximum power transfer theorem, P is max when R = r = 2 Ω. P_max = E²/(4r) = 100 / (4 × 2) = 12.5 W.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A current-carrying wire bent into a semicircular arc of radius R carries current I. What is the magnetic field at the centre of the arc?',
    options: ['μ₀I/(2R)', 'μ₀I/(4R)', 'μ₀I/(8R)', 'μ₀I/(πR)'],
    correctIndex: 1,
    solution: 'Full loop gives μ₀I/(2R). A semicircle (θ = π) produces half of that: B = μ₀I/(4R).'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A coil of resistance 10 Ω and self-inductance 5 H is switched onto a 50 V DC supply at t = 0. What is the final steady-state energy stored in the inductor’s magnetic field?',
    options: ['25.0 J', '50.0 J', '62.5 J', '125.0 J'],
    correctIndex: 2,
    solution: 'Steady-state current I_0 = V/R = 50/10 = 5 A. Magnetic energy U = (1/2)LI_0² = 0.5 × 5 × 25 = 62.5 J.'
  }
];

export const GRAND_MOCK_7 = assembleGrandMock(7, MOCK_7_ITEMS);
