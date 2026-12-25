import { assembleGrandMock, RawGrandMockQ } from './builder';

// Grand Mock 13: 45 Qs | Class 11: 23, Class 12: 22 | All 28 chapters (1–2 each)
// Sources: 12 NCERT, 7 Exemplar, 10 NEET PYQ, 9 JEE Main PYQ, 7 JEE Advanced PYQ
// Difficulty: 13 Easy, 20 Medium, 12 Hard

const MOCK_13_ITEMS: RawGrandMockQ[] = [
  // --- NCERT Easy (8: 4 C11, 4 C12) ---
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'Which prefix in the SI metric system represents a multiplier of 10⁻¹²?',
    options: ['Nano (n)', 'Pico (p)', 'Femto (f)', 'Micro (μ)'],
    correctIndex: 1,
    solution: 'Micro = 10⁻⁶, nano = 10⁻⁹, pico = 10⁻¹², femto = 10⁻¹⁵.'
  },
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'What is the maximum horizontal range achievable for a projectile launched at speed u on flat ground?',
    options: ['u²/(2g)', 'u²/g', '2u²/g', 'u/g'],
    correctIndex: 1,
    solution: 'R = u² sin(2θ)/g reaches its maximum value u²/g when θ = 45°.'
  },
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'According to Archimedes’ principle, the upward buoyant force acting on a body submerged in a fluid equals:',
    options: [
      'The weight of the body itself',
      'The weight of the fluid displaced by the body',
      'Half the weight of the fluid in the container',
      'Zero for dense solids'
    ],
    correctIndex: 1,
    solution: 'Buoyant upthrust F_b = ρ_fluid V_sub g, the weight of the displaced fluid.'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'For a particle in SHM, its instantaneous velocity reaches its MAXIMUM value at:',
    options: ['Extreme positive position (+A)', 'Extreme negative position (−A)', 'The mean equilibrium position (x = 0)', 'x = A/2'],
    correctIndex: 2,
    solution: 'v = ω√(A² − x²) is maximized at x = 0, giving v_max = Aω.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'The SI unit of electrostatic capacitance (Farad) equals:',
    options: ['C·V', 'C/V', 'V/C', 'J/C'],
    correctIndex: 1,
    solution: 'From Q = CV, capacitance C = Q/V has units coulomb per volt (Farad).'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which rule gives the direction of the magnetic field around a long straight current-carrying conductor?',
    options: ['Fleming’s left-hand rule', 'Right-hand thumb rule', 'Lenz’s rule', 'Brewster’s rule'],
    correctIndex: 1,
    solution: 'Point the right thumb along current flow; the curled fingers show the circular magnetic field lines.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'For constructive interference of two coherent light waves, their path difference must be an integral multiple of:',
    options: ['λ/4', 'λ/2', 'λ', '3λ/2'],
    correctIndex: 2,
    solution: 'Path difference Δx = nλ (n = 0, 1, 2, …) yields phase difference 2nπ and maximum intensity.'
  },
  {
    chapterId: 'c12-11',
    chapterTag: 'Dual Nature of Radiation & Matter',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'If incident light frequency is BELOW the threshold frequency ν₀ of a metal, increasing the light intensity will:',
    options: [
      'Emit slow photoelectrons immediately',
      'Cause emission after a long time delay',
      'Still emit NO photoelectrons at all',
      'Raise the stopping potential'
    ],
    correctIndex: 2,
    solution: 'No single photon possesses energy hν ≥ φ₀ to eject an electron, regardless of how many photons arrive.'
  },

  // --- NCERT Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A spring of constant 400 N/m is stretched by 5 cm from its natural length. How much elastic potential energy is stored in it?',
    options: ['0.25 J', '0.50 J', '1.00 J', '2.00 J'],
    correctIndex: 1,
    solution: 'U = (1/2)kx² = 0.5 × 400 × (0.05)² = 200 × 0.0025 = 0.50 J.'
  },
  {
    chapterId: 'c11-12',
    chapterTag: 'Kinetic Theory',
    classLevel: 11,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Statement',
    question: 'Statement I: Two gases at the same temperature have equal average translational kinetic energy per molecule.\nStatement II: Lighter gas molecules move at higher rms speeds than heavier gas molecules at the same temperature.',
    options: [
      'Both Statement I and Statement II are correct',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
      'Both Statement I and Statement II are incorrect'
    ],
    correctIndex: 0,
    solution: 'K_avg = (3/2)k_B T depends only on T, so smaller mass implies larger v_rms = √(3RT/M).'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A heating coil of resistance 20 Ω carries a current of 3 A for 10 seconds. How much heat energy is produced?',
    options: ['600 J', '900 J', '1800 J', '3600 J'],
    correctIndex: 2,
    solution: 'By Joule’s law, H = I²Rt = 9 × 20 × 10 = 1800 J.'
  },
  {
    chapterId: 'c12-13',
    chapterTag: 'Nuclei',
    classLevel: 12,
    source: 'NCERT',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'In a nuclear fission reactor, boron or cadmium control rods are inserted deeper into the core in order to:',
    options: [
      'Speed up fission chain reactions',
      'Absorb excess neutrons and slow down the reaction rate',
      'Convert fast neutrons to slow thermal neutrons',
      'Increase coolant temperature'
    ],
    correctIndex: 1,
    solution: 'Control rods made of strong neutron absorbers (Cd, B) regulate the neutron flux to keep the chain reaction steady.'
  },

  // --- Exemplar Easy (2: 1 C11, 1 C12) ---
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Assertion-Reason',
    question: 'Assertion (A): Rockets accelerate in the vacuum of outer space without pushing against air.\nReason (R): Rocket propulsion operates by conservation of linear momentum through continuous backward exhaust ejection.',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is not the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true'
    ],
    correctIndex: 0,
    solution: 'Expelling hot gas backward creates an equal forward momentum impulse on the rocket (thrust = v_rel dm/dt).'
  },
  {
    chapterId: 'c12-05',
    chapterTag: 'Magnetism & Matter',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'What is the net magnetic flux through ANY closed Gaussian surface enclosing a bar magnet?',
    options: ['+M/μ₀', '−M/μ₀', 'Zero', 'Depends on magnet strength'],
    correctIndex: 2,
    solution: 'Gauss’s law for magnetism states ∮ B·dA = 0 because magnetic monopoles do not exist.'
  },

  // --- Exemplar Medium (4: 2 C11, 2 C12) ---
  {
    chapterId: 'c11-07',
    chapterTag: 'Gravitation',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Conceptual',
    question: 'What happens to the gravitational force between two lead spheres when the space between them is completely filled with dense water instead of air?',
    options: ['Increases', 'Decreases', 'Remains completely unchanged', 'Becomes zero'],
    correctIndex: 2,
    solution: 'Gravitational interaction is independent of the intervening medium (unlike electrostatic force).'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Graph',
    question: 'On a P-V diagram, a gas moves along a closed rectangular loop in the ANTICLOCKWISE direction. The net work done BY the gas over one cycle is:',
    options: ['Positive', 'Negative', 'Zero', 'Infinite'],
    correctIndex: 1,
    solution: 'A clockwise cycle does positive net work; an anticlockwise cycle represents work done ON the gas (negative work BY the gas).'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'If a soap bubble is given a small net negative electric charge, what happens to its radius?',
    options: ['Decreases slightly', 'Increases slightly', 'Remains unchanged', 'Collapses immediately'],
    correctIndex: 1,
    solution: 'Like charges spread over the surface repel each other radially outward, opposing surface tension and expanding the bubble slightly.'
  },
  {
    chapterId: 'c12-08',
    chapterTag: 'Electromagnetic Waves',
    classLevel: 12,
    source: 'Exemplar',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A radio station broadcasts at a wavelength of 300 m. What is the carrier wave frequency? (c = 3 × 10⁸ m/s)',
    options: ['100 kHz', '1 MHz', '10 MHz', '100 MHz'],
    correctIndex: 1,
    solution: 'f = c/λ = (3 × 10⁸) / 300 = 10⁶ Hz = 1 MHz.'
  },

  // --- Exemplar Hard (1: 1 C11) ---
  {
    chapterId: 'c11-08',
    chapterTag: 'Mechanical Properties of Solids',
    classLevel: 11,
    source: 'Exemplar',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Two wires A and B of the same material have lengths in the ratio 1 : 2 and radii in the ratio 1 : 2. If stretched by equal forces, what is the ratio of their elongations ΔL_A : ΔL_B?',
    options: ['1 : 2', '2 : 1', '1 : 4', '4 : 1'],
    correctIndex: 1,
    solution: 'ΔL = FL/(πr²Y) ∝ L/r². Ratio = (1/2) / (1/2)² = (1/2) / (1/4) = 2 : 1.'
  },

  // --- NEET PYQ Easy (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'A car travels 100 km in 2 hours and the next 100 km in 3 hours. What is its average speed for the entire journey?',
    options: ['35 km/h', '40 km/h', '45 km/h', '50 km/h'],
    correctIndex: 1,
    solution: 'v_avg = total distance / total time = 200 / (2 + 3) = 40 km/h.'
  },
  {
    chapterId: 'c11-10',
    chapterTag: 'Thermal Properties of Matter',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Conceptual',
    question: 'Which law states that good absorbers of thermal radiation are also good emitters at the same temperature and wavelength?',
    options: ['Newton’s law of cooling', 'Kirchhoff’s radiation law', 'Wien’s law', 'Stefan’s law'],
    correctIndex: 1,
    solution: 'Kirchhoff’s law establishes that emissive power divided by absorptivity is constant at a given temperature.'
  },
  {
    chapterId: 'c12-12',
    chapterTag: 'Atoms',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Easy',
    format: 'Numerical',
    question: 'The minimum kinetic energy needed to remove an electron completely from the ground state of a hydrogen atom is:',
    options: ['3.4 eV', '10.2 eV', '13.6 eV', '27.2 eV'],
    correctIndex: 2,
    solution: 'Ground-state energy of hydrogen is −13.6 eV, so ionization energy is +13.6 eV.'
  },

  // --- NEET PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A body of moment of inertia 2 kg·m² rotates at an angular speed of 5 rad/s. What is its rotational kinetic energy?',
    options: ['10 J', '20 J', '25 J', '50 J'],
    correctIndex: 2,
    solution: 'K_rot = (1/2)Iω² = 0.5 × 2 × 25 = 25 J.'
  },
  {
    chapterId: 'c11-14',
    chapterTag: 'Waves',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'How does the speed of sound in an ideal gas vary with its absolute temperature T?',
    options: ['v ∝ T', 'v ∝ √T', 'v ∝ 1/T', 'Independent of T'],
    correctIndex: 1,
    solution: 'By Laplace’s formula, v = √(γRT/M) ∝ √T.'
  },
  {
    chapterId: 'c11-01',
    chapterTag: 'Units & Measurements',
    classLevel: 11,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What is the dimensional formula of impulse?',
    options: ['[MLT⁻²]', '[MLT⁻¹]', '[ML²T⁻²]', '[ML⁻¹T⁻¹]'],
    correctIndex: 1,
    solution: 'Impulse = F × t = [MLT⁻²][T] = [MLT⁻¹].'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A straight conductor of length 2 m moves at 5 m/s perpendicular to a uniform magnetic field of 0.3 T. What motional emf is induced across its ends?',
    options: ['1.5 V', '3.0 V', '6.0 V', '10.0 V'],
    correctIndex: 1,
    solution: 'ε = Blv = 0.3 × 2 × 5 = 3.0 V.'
  },
  {
    chapterId: 'c12-07',
    chapterTag: 'Alternating Current',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'What is the capacitive reactance X_C of a capacitor C = 100/π μF connected to a 50 Hz AC mains supply?',
    options: ['50 Ω', '100 Ω', '200 Ω', '314 Ω'],
    correctIndex: 1,
    solution: 'X_C = 1/(2πfC) = 1 / (2π × 50 × (100/π)×10⁻⁶) = 1 / 10⁻² = 100 Ω.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A converging lens of focal length +20 cm and a diverging lens of focal length −20 cm are placed in contact. What is the power of the combination?',
    options: ['+10 D', '+5 D', '0 D', '−5 D'],
    correctIndex: 2,
    solution: 'P = P₁ + P₂ = (+5 D) + (−5 D) = 0 D (behaves like a plane glass sheet).'
  },

  // --- NEET PYQ Hard (1: 1 C12) ---
  {
    chapterId: 'c12-14',
    chapterTag: 'Semiconductor Electronics',
    classLevel: 12,
    source: 'NEET PYQ',
    difficulty: 'Hard',
    format: 'Conceptual',
    question: 'Which logic gate is represented by the Boolean expression Y = A′·B + A·B′?',
    options: ['NAND gate', 'NOR gate', 'XOR gate', 'XNOR gate'],
    correctIndex: 2,
    solution: 'Exclusive-OR (XOR) outputs 1 when inputs differ: (0,1)→1, (1,0)→1, (0,0)→0, (1,1)→0.'
  },

  // --- JEE Main PYQ Medium (6: 3 C11, 3 C12) ---
  {
    chapterId: 'c11-02',
    chapterTag: 'Motion in a Straight Line',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A train 200 m long crosses a 300 m long bridge at a constant speed of 25 m/s. How long does it take to clear the bridge completely?',
    options: ['12 s', '16 s', '20 s', '25 s'],
    correctIndex: 2,
    solution: 'Total distance = train length + bridge length = 200 + 300 = 500 m. Time = 500 / 25 = 20 s.'
  },
  {
    chapterId: 'c11-04',
    chapterTag: 'Laws of Motion',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A 5 kg block hangs vertically from a ceiling rope inside an elevator accelerating upward at 4 m/s² (g = 10 m/s²). What is the tension in the rope?',
    options: ['30 N', '50 N', '70 N', '90 N'],
    correctIndex: 2,
    solution: 'T = m(g + a) = 5(10 + 4) = 70 N.'
  },
  {
    chapterId: 'c11-13',
    chapterTag: 'Oscillations',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A body executes SHM with time period T = 2π seconds. If its acceleration at displacement x = 0.5 m is a, what is the magnitude of a?',
    options: ['0.25 m/s²', '0.50 m/s²', '1.00 m/s²', '2.00 m/s²'],
    correctIndex: 1,
    solution: 'ω = 2π/T = 1 rad/s. |a| = ω²x = 1² × 0.5 = 0.50 m/s².'
  },
  {
    chapterId: 'c12-01',
    chapterTag: 'Electric Charges & Fields',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'A point charge produces an electric field of 100 N/C at a distance of 2 m. What is the field at a distance of 4 m?',
    options: ['12.5 N/C', '25 N/C', '50 N/C', '200 N/C'],
    correctIndex: 1,
    solution: 'E ∝ 1/r². Doubling distance divides field by 2² = 4 ⇒ E = 100/4 = 25 N/C.'
  },
  {
    chapterId: 'c12-03',
    chapterTag: 'Current Electricity',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'Four identical bulbs are connected in parallel across a constant-voltage battery. If one bulb filament burns out, the brightness of each of the remaining three bulbs:',
    options: ['Decreases slightly', 'Increases slightly', 'Remains the same', 'Goes out completely'],
    correctIndex: 2,
    solution: 'In a parallel circuit with an ideal source, each branch still sees the full supply voltage V, so power V²/R in each remaining bulb is unchanged.'
  },
  {
    chapterId: 'c12-10',
    chapterTag: 'Wave Optics',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Medium',
    format: 'Numerical',
    question: 'In a Young’s double slit experiment, the distance between the central bright fringe and the 1st dark fringe is 0.4 mm. What is the fringe width β?',
    options: ['0.2 mm', '0.4 mm', '0.8 mm', '1.6 mm'],
    correctIndex: 2,
    solution: 'Distance from central max to 1st minimum is β/2 = 0.4 mm ⇒ β = 0.8 mm.'
  },

  // --- JEE Main PYQ Hard (3: 2 C11, 1 C12) ---
  {
    chapterId: 'c11-05',
    chapterTag: 'Work, Energy & Power',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A 4 kg mass moves at 3 m/s and breaks internally into two equal 2 kg fragments, one of which stops instantaneously. What is the kinetic energy of the moving fragment?',
    options: ['18 J', '24 J', '36 J', '72 J'],
    correctIndex: 2,
    solution: 'Momentum conservation: 4×3 = 2×v ⇒ v = 6 m/s. Kinetic energy K = 0.5 × 2 × 6² = 36 J.'
  },
  {
    chapterId: 'c11-09',
    chapterTag: 'Mechanical Properties of Fluids',
    classLevel: 11,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'The gauge pressure of water at the ground floor of a building is 2 × 10⁵ Pa. What is the gauge pressure on a floor 10 m higher up? (ρ = 1000 kg/m³, g = 10 m/s²)',
    options: ['0.5 × 10⁵ Pa', '1.0 × 10⁵ Pa', '1.5 × 10⁵ Pa', '3.0 × 10⁵ Pa'],
    correctIndex: 1,
    solution: 'P₂ = P₁ − ρgh = 2×10⁵ − (1000×10×10) = 2×10⁵ − 1×10⁵ = 1.0 × 10⁵ Pa.'
  },
  {
    chapterId: 'c12-11',
    chapterTag: 'Dual Nature of Radiation & Matter',
    classLevel: 12,
    source: 'JEE Main PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'How many photons per second are emitted by a 66.2 W monochromatic lamp emitting radiation of frequency 10¹⁵ Hz? (h = 6.62 × 10⁻³⁴ J·s)',
    options: ['10¹⁷', '10¹⁸', '10¹⁹', '10²⁰'],
    correctIndex: 3,
    solution: 'Energy per photon E = hν = 6.62×10⁻³⁴ × 10¹⁵ = 6.62×10⁻¹⁹ J. Rate N/t = P/E = 66.2 / (6.62×10⁻¹⁹) = 10²⁰ s⁻¹.'
  },

  // --- JEE Advanced PYQ Hard (7: 3 C11, 4 C12) ---
  {
    chapterId: 'c11-03',
    chapterTag: 'Motion in a Plane',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A stone is thrown horizontally with speed 20 m/s from the top of a 45 m high cliff (g = 10 m/s²). How far horizontally from the base of the cliff does it strike the ground?',
    options: ['30 m', '45 m', '60 m', '90 m'],
    correctIndex: 2,
    solution: 'Time to fall: t = √(2h/g) = √(90/10) = 3 s. Horizontal distance x = u_x t = 20 × 3 = 60 m.'
  },
  {
    chapterId: 'c11-06',
    chapterTag: 'Rotational Motion',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A thin uniform rod of mass M and length L rotates about an axis perpendicular to the rod passing through its midpoint. What is its radius of gyration k?',
    options: ['L/√3', 'L/√6', 'L/(2√3)', 'L/4'],
    correctIndex: 2,
    solution: 'I = ML²/12 = Mk² ⇒ k = L/√12 = L/(2√3).'
  },
  {
    chapterId: 'c11-11',
    chapterTag: 'Thermodynamics',
    classLevel: 11,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'One mole of an ideal gas expands from 2 L to 4 L against a constant external pressure of 5 atm. How much work does the gas perform? (1 L·atm ≈ 101 J)',
    options: ['505 J', '1010 J', '1515 J', '2020 J'],
    correctIndex: 1,
    solution: 'W = P ΔV = 5 × (4 − 2) = 10 L·atm ≈ 10 × 101 = 1010 J.'
  },
  {
    chapterId: 'c12-02',
    chapterTag: 'Electrostatic Potential & Capacitance',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'An isolated parallel-plate capacitor holds charge Q and stores electrostatic energy U. If its plate separation is halved without changing Q, the energy stored becomes:',
    options: ['U/4', 'U/2', '2U', '4U'],
    correctIndex: 1,
    solution: 'Halving d doubles capacitance C′ = 2C. Since U = Q²/(2C) with Q fixed, new energy U′ = U/2.'
  },
  {
    chapterId: 'c12-04',
    chapterTag: 'Moving Charges & Magnetism',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A charge q moves with velocity v = 3î m/s in a magnetic field B = 4ĵ T. What is the direction of the magnetic force on a NEGATIVELY charged particle (−q)?',
    options: ['+k̂', '−k̂', '+î', '−ĵ'],
    correctIndex: 1,
    solution: 'F = (−q)(3î × 4ĵ) = −12q k̂, which points along −k̂.'
  },
  {
    chapterId: 'c12-06',
    chapterTag: 'Electromagnetic Induction',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'Two inductors of 6 H and 3 H are connected in parallel far apart (zero mutual coupling). What is their equivalent inductance?',
    options: ['1.5 H', '2.0 H', '4.5 H', '9.0 H'],
    correctIndex: 1,
    solution: 'L_eq = (L₁L₂)/(L₁ + L₂) = (6 × 3)/(6 + 3) = 18/9 = 2.0 H.'
  },
  {
    chapterId: 'c12-09',
    chapterTag: 'Ray Optics & Optical Instruments',
    classLevel: 12,
    source: 'JEE Advanced PYQ',
    difficulty: 'Hard',
    format: 'Numerical',
    question: 'A glass slab (μ = 1.5) of thickness 6 cm is placed flat over a printed page. By how much do the letters appear raised vertically when viewed straight down?',
    options: ['1.5 cm', '2.0 cm', '3.0 cm', '4.0 cm'],
    correctIndex: 1,
    solution: 'Normal shift Δt = t(1 − 1/μ) = 6 × (1 − 2/3) = 6 × (1/3) = 2.0 cm.'
  }
];

export const GRAND_MOCK_13 = assembleGrandMock(13, MOCK_13_ITEMS);
