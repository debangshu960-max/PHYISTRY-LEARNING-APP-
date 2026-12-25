import { Chapter } from '../types/physitry';

export const CHAPTERS: Chapter[] = [
  // ─── CLASS 11 (14 Chapters) ───
  {
    id: 'c11-01',
    classLevel: 11,
    number: 1,
    title: 'Units and Measurements',
    unit: 'Mechanics',
    weightage: '2–3 Qs / yr',
    summary: 'Dimensional analysis, significant figures, vernier caliper, screw gauge, and error propagation.',
    totalQuestions: 280,
    estimatedHours: '4.5 hrs',
    lectures: [
      {
        id: 'l-c11-01-1',
        title: 'Dimensional Analysis & Principle of Homogeneity',
        duration: '42 min',
        instructor: 'Debangshu Panda',
        topicTag: 'Core Concept',
        videoUrl: 'https://youtu.be/wuI3MWvr0dY?si=uR63-jEDawwG3TWQ',
        keyTakeaways: [
          'Check consistency of equations using [M^a L^b T^c].',
          'Derive scaling laws for pendulum period, drag force, and orbital velocity.',
          'Limitations with dimensionless constants and trigonometric arguments.'
        ]
      },
      {
        id: 'l-c11-01-2',
        title: 'Error Analysis, Vernier Caliper & Screw Gauge',
        duration: '38 min',
        instructor: 'Debangshu Panda',
        topicTag: 'NEET Favorite',
        keyTakeaways: [
          'Percentage error adds up across products and quotients weighted by exponents.',
          'Least Count = 1 MSD − 1 VSD for Vernier Caliper.',
          'Zero error correction rule: True Reading = Observed − Zero Error.'
        ]
      }
    ],
    notes: [
      {
        heading: 'Combination of Errors',
        points: [
          'Addition/Subtraction (Z = A ± B): absolute errors always add (ΔZ = ΔA + ΔB).',
          'Multiplication/Division (Z = A^p B^q / C^r): fractional error ΔZ/Z = p(ΔA/A) + q(ΔB/B) + r(ΔC/C).',
          'Power term dominates error contribution; measure the highest-power quantity most precisely.'
        ]
      },
      {
        heading: 'Significant Figures Quick Rules',
        points: [
          'Trailing zeros without a decimal point are not significant (e.g., 1200 has 2 SF).',
          'Leading zeros are never significant (e.g., 0.0045 has 2 SF).',
          'In multiplication/division, keep the least number of significant figures.'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c11-01-1',
        year: 'NEET 2023',
        question: 'If errors in measurement of radius and mass of a solid sphere are 2% and 1% respectively, the maximum percentage error in measuring its density is:',
        options: ['5%', '7%', '3%', '4%'],
        correctIndex: 1,
        explanation: 'Density ρ = M / ((4/3)πr³). Therefore Δρ/ρ = ΔM/M + 3(Δr/r) = 1% + 3(2%) = 7%.',
        difficulty: 'Easy'
      },
      {
        id: 'p-c11-01-2',
        year: 'NEET 2021',
        question: 'If Force (F), Acceleration (A), and Time (T) are chosen as fundamental physical quantities, find the dimensions of Energy.',
        options: ['[F A T]', '[F A T²]', '[F A T⁻¹]', '[F A⁻¹ T]'],
        correctIndex: 1,
        explanation: 'Energy = Force × Displacement. Displacement s ~ A T², so [E] = [F][A T²] = [F A T²].',
        difficulty: 'Moderate'
      }
    ],
    formulas: [
      { id: 'f-c11-01-1', name: 'Maximum Percentage Error', equation: '%ΔZ = |p|%ΔA + |q|%ΔB + |r|%ΔC', note: 'For Z = A^p · B^q / C^r' },
      { id: 'f-c11-01-2', name: 'Screw Gauge Least Count', equation: 'LC = Pitch / Total Circular Scale Divisions', note: 'Zero error subtracted with sign' },
      { id: 'f-c11-01-3', name: 'Universal Gravitational Constant', equation: '[G] = [M⁻¹ L³ T⁻²]', note: 'Frequently tested dimension' }
    ]
  },
  {
    id: 'c11-02',
    classLevel: 11,
    number: 2,
    title: 'Motion in a Straight Line',
    unit: 'Mechanics',
    weightage: '1–2 Qs / yr',
    summary: 'Kinematics equations, v-t and a-t graphs, free fall symmetry, and relative velocity in 1D.',
    totalQuestions: 310,
    estimatedHours: '5 hrs',
    lectures: [
      {
        id: 'l-c11-02-1',
        title: 'Calculus in Kinematics & Motion Graphs',
        duration: '46 min',
        instructor: 'Debangshu Panda',
        topicTag: 'Graph Mastery',
        videoUrl: 'https://youtu.be/gQms8pI1KP0?si=8DHnAbsX0fZv39XK',
        keyTakeaways: [
          'Slope of x-t gives velocity; slope of v-t gives acceleration.',
          'Area under v-t gives displacement; total magnitude gives distance.',
          'Use a = v(dv/dx) whenever acceleration is a function of position.'
        ]
      },
      {
        id: 'l-c11-02-2',
        title: 'Motion Under Gravity & Galileo Ratio Shortcut',
        duration: '34 min',
        instructor: 'Debangshu Panda',
        topicTag: 'Speed Trick',
        keyTakeaways: [
          'Distances in successive equal seconds from rest follow 1 : 3 : 5 : 7.',
          'Stopping distance scales as u² when braking deceleration is constant.'
        ]
      }
    ],
    notes: [
      {
        heading: 'Core Kinematic Distinctions',
        points: [
          'Speed is always non-negative; average speed ≥ |average velocity|.',
          'For equal distances at speeds v₁ and v₂: v_avg = 2v₁v₂ / (v₁ + v₂).',
          'For equal time intervals at speeds v₁ and v₂: v_avg = (v₁ + v₂) / 2.'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c11-02-1',
        year: 'NEET 2022',
        question: 'The ratio of distances travelled by a freely falling body in the 1st, 2nd, 3rd and 4th second is:',
        options: ['1 : 2 : 3 : 4', '1 : 4 : 9 : 16', '1 : 3 : 5 : 7', '1 : 1 : 1 : 1'],
        correctIndex: 2,
        explanation: 'sₙ = u + (g/2)(2n − 1). Starting from rest (u = 0), sₙ ∝ (2n − 1), giving 1 : 3 : 5 : 7.',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c11-02-1', name: 'Velocity-Position Relation', equation: 'v² = u² + 2as', note: 'Valid for constant acceleration' },
      { id: 'f-c11-02-2', name: 'Distance in nth Second', equation: 'sₙ = u + (a/2)(2n − 1)', note: 'Dimensionally represents displacement in 1s' },
      { id: 'f-c11-02-3', name: 'Chain Rule Acceleration', equation: 'a = v · (dv/dx)', note: 'Best for v(x) problems' }
    ]
  },
  {
    id: 'c11-03',
    classLevel: 11,
    number: 3,
    title: 'Motion in a Plane',
    unit: 'Mechanics',
    weightage: '2 Qs / yr',
    summary: 'Vectors, projectile motion, river-boat problems, rain-man relative motion, and uniform circular motion.',
    totalQuestions: 340,
    estimatedHours: '6 hrs',
    lectures: [
      {
        id: 'l-c11-03-1',
        title: 'Projectile Motion Complete Analysis',
        duration: '50 min',
        instructor: 'Debangshu Panda',
        topicTag: 'High Yield',
        videoUrl: 'https://youtu.be/b7_TiY1JXzs?si=JgJFDF4B0P-WXIBG',
        keyTakeaways: [
          'Complementary angles θ and (90° − θ) give equal horizontal range.',
          'At maximum height, velocity is purely horizontal (u cosθ) and speed is minimum.',
          'Trajectory equation relates y directly to x and tanθ.'
        ]
      }
    ],
    notes: [
      {
        heading: 'Projectile & Circular Motion Essentials',
        points: [
          'Maximum horizontal range occurs at θ = 45° with R_max = u²/g.',
          'Relation between max height and range: R tanθ = 4H.',
          'In uniform circular motion, speed is constant but centripetal acceleration v²/R constantly changes direction.'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c11-03-1',
        year: 'NEET 2023',
        question: 'A bullet is fired with speed 280 m/s at 30° above the horizontal. The maximum height attained by the bullet is (g = 9.8 m/s²):',
        options: ['1000 m', '2000 m', '2800 m', '3000 m'],
        correctIndex: 0,
        explanation: 'H = u² sin²θ / (2g) = (280 × 280 × 0.25) / (2 × 9.8) = 19600 / 19.6 = 1000 m.',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c11-03-1', name: 'Time of Flight', equation: 'T = (2u sinθ) / g', note: 'Ground-to-ground launch' },
      { id: 'f-c11-03-2', name: 'Horizontal Range', equation: 'R = (u² sin2θ) / g', note: 'Max at θ = 45°' },
      { id: 'f-c11-03-3', name: 'Centripetal Acceleration', equation: 'a_c = v² / R = ω² R', note: 'Directed radially inward' }
    ]
  },
  {
    id: 'c11-04',
    classLevel: 11,
    number: 4,
    title: 'Laws of Motion',
    unit: 'Mechanics',
    weightage: '2–3 Qs / yr',
    summary: 'Free body diagrams, connected pulleys, pseudo force, friction, and banking of roads.',
    totalQuestions: 420,
    estimatedHours: '7 hrs',
    lectures: [
      {
        id: 'l-c11-04-1',
        title: 'FBDs, Pulley Constraints & Apparent Weight',
        duration: '55 min',
        instructor: 'Debangshu Panda',
        topicTag: 'Foundation',
        videoUrl: 'https://youtu.be/7ob4PtmHZEQ?si=BhBcqjAnaOAcUCX_',
        keyTakeaways: [
          'Always resolve forces parallel and perpendicular to acceleration.',
          'Virtual work theorem (Σ T·a = 0) solves complex pulleys in seconds.'
        ]
      }
    ],
    notes: [
      {
        heading: 'Friction & Circular Banking',
        points: [
          'Static friction is self-adjusting up to f_max = μ_s N.',
          'Kinetic friction f_k = μ_k N opposes relative sliding and is slightly less than f_max.',
          'Optimum banking speed (no friction needed): v = √(Rg tanθ).'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c11-04-1',
        year: 'NEET 2020',
        question: 'Two bodies of mass 4 kg and 6 kg are tied to the ends of a massless string passing over a frictionless pulley. The acceleration of the system is:',
        options: ['g/2', 'g/5', 'g/10', 'g'],
        correctIndex: 1,
        explanation: 'a = ((m₂ − m₁)/(m₁ + m₂))g = ((6 − 4)/(6 + 4))g = (2/10)g = g/5.',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c11-04-1', name: 'Newton Second Law', equation: 'F_net = dp/dt = m·a', note: 'For constant mass system' },
      { id: 'f-c11-04-2', name: 'Max Safe Speed (Banked)', equation: 'v_max = √[Rg(μ + tanθ)/(1 − μ tanθ)]', note: 'Circular track with friction' },
      { id: 'f-c11-04-3', name: 'Impulse-Momentum', equation: 'J = ∫F dt = Δp', note: 'Area under F-t curve' }
    ]
  },
  {
    id: 'c11-05',
    classLevel: 11,
    number: 5,
    title: 'Work, Energy and Power',
    unit: 'Mechanics',
    weightage: '2 Qs / yr',
    summary: 'Work-energy theorem, conservative forces, vertical circular motion, and elastic/inelastic collisions.',
    totalQuestions: 360,
    estimatedHours: '6 hrs',
    lectures: [
      {
        id: 'l-c11-05-1',
        title: 'Work-Energy Theorem & Vertical Circle',
        duration: '48 min',
        instructor: 'Debangshu Panda',
        topicTag: 'Must Watch',
        keyTakeaways: [
          'W_all forces = ΔK holds even when non-conservative forces act.',
          'Minimum speed at bottom of string circle to complete loop is √(5gL).'
        ]
      }
    ],
    notes: [
      {
        heading: 'Collisions & Coefficient of Restitution',
        points: [
          'Linear momentum is conserved in all collisions (elastic or inelastic).',
          'For equal-mass 1D elastic collision, velocities simply exchange.',
          'e = 1 (elastic), 0 < e < 1 (inelastic), e = 0 (perfectly inelastic).'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c11-05-1',
        year: 'NEET 2022',
        question: 'An electric lift with a maximum load of 2000 kg moves up with constant speed 1.5 m/s. Frictional force opposing motion is 3000 N. Minimum power delivered by motor is (g = 10 m/s²):',
        options: ['34.5 kW', '23.0 kW', '30.0 kW', '20.0 kW'],
        correctIndex: 0,
        explanation: 'Total downward force F = mg + f = 20000 + 3000 = 23000 N. Power P = F·v = 23000 × 1.5 = 34500 W = 34.5 kW.',
        difficulty: 'Moderate'
      }
    ],
    formulas: [
      { id: 'f-c11-05-1', name: 'Kinetic Energy–Momentum', equation: 'K = p² / (2m)', note: 'Quick ratio shortcut' },
      { id: 'f-c11-05-2', name: 'Instantaneous Power', equation: 'P = F · v = Fv cosθ', note: 'Scalar dot product' },
      { id: 'f-c11-05-3', name: 'Spring Potential Energy', equation: 'U = (1/2) k x²', note: 'Stored energy in ideal spring' }
    ]
  },
  {
    id: 'c11-06',
    classLevel: 11,
    number: 6,
    title: 'System of Particles and Rotational Motion',
    unit: 'Mechanics',
    weightage: '3–4 Qs / yr',
    summary: 'Center of mass, torque, angular momentum conservation, moment of inertia theorems, and rolling without slipping.',
    totalQuestions: 520,
    estimatedHours: '9.5 hrs',
    lectures: [
      {
        id: 'l-c11-06-1',
        title: 'Moment of Inertia & Axis Theorems',
        duration: '58 min',
        instructor: 'Debangshu Panda',
        topicTag: 'High Weightage',
        videoUrl: 'https://youtu.be/7VS-UB4QWMQ?si=bNW04OjVqfzq9GDj',
        keyTakeaways: [
          'Parallel axis theorem works for ANY rigid body: I = I_cm + Md².',
          'Perpendicular axis theorem works ONLY for planar laminar bodies: I_z = I_x + I_y.',
          'Memorize K²/R² values: Ring (1), Disc (1/2), Solid Sphere (2/5), Hollow Sphere (2/3).'
        ]
      },
      {
        id: 'l-c11-06-2',
        title: 'Rolling Motion Down an Inclined Plane',
        duration: '44 min',
        instructor: 'Debangshu Panda',
        topicTag: 'NEET Classic',
        videoUrl: 'https://youtu.be/p06331ToyhY?si=E1XkyQm3c_rhYnRS',
        keyTakeaways: [
          'Acceleration down incline: a = g sinθ / (1 + K²/R²).',
          'Solid sphere always beats disc, cylinder, and ring to the bottom.',
          'Condition for pure rolling on stationary floor: v_cm = ωR.'
        ]
      }
    ],
    notes: [
      {
        heading: 'Rolling Race Order (Fastest to Slowest)',
        points: [
          'Solid Sphere (K²/R² = 0.40) reaches first with highest linear acceleration.',
          'Solid Cylinder / Disc (K²/R² = 0.50) comes second.',
          'Hollow Sphere (K²/R² = 0.67) comes third.',
          'Ring / Hollow Cylinder (K²/R² = 1.00) reaches last.'
        ]
      },
      {
        heading: 'Angular Momentum Conservation',
        points: [
          'When net external torque τ_ext = 0, total angular momentum L = Iω stays constant.',
          'If moment of inertia halves (ice skater pulls arms in), ω doubles and kinetic energy doubles.'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c11-06-1',
        year: 'NEET 2023',
        question: 'The ratio of radius of gyration of a thin uniform disc about an axis passing through its centre and normal to its plane to that of a thin uniform ring of same radius about the same axis is:',
        options: ['1 : √2', '√2 : 1', '1 : 2', '2 : 1'],
        correctIndex: 0,
        explanation: 'For disc, I = ½MR² ⇒ K_d = R/√2. For ring, I = MR² ⇒ K_r = R. Therefore K_d : K_r = 1 : √2.',
        difficulty: 'Easy'
      },
      {
        id: 'p-c11-06-2',
        year: 'NEET 2021',
        question: 'A uniform rod of length 200 cm and mass 500 g is balanced on a wedge placed at 40 cm mark. A mass of 2 kg is suspended at 20 cm mark and another unknown mass m at 160 cm mark. Find m for equilibrium.',
        options: ['1/2 kg', '1/3 kg', '1/6 kg', '1/12 kg'],
        correctIndex: 3,
        explanation: 'Taking torque about 40 cm mark: (2)(40−20) = (0.5)(100−40) + m(160−40) ⇒ 40 = 30 + 120m ⇒ 120m = 10 ⇒ m = 1/12 kg.',
        difficulty: 'Moderate'
      }
    ],
    formulas: [
      { id: 'f-c11-06-1', name: 'Parallel Axis Theorem', equation: 'I = I_cm + M d²', note: 'Axis must be parallel to CM axis' },
      { id: 'f-c11-06-2', name: 'Rolling Acceleration', equation: 'a = g sinθ / (1 + I / MR²)', note: 'Down frictionless-rolling incline' },
      { id: 'f-c11-06-3', name: 'Rotational Kinetic Energy', equation: 'K_rot = (1/2) I ω² = L² / (2I)', note: 'Analogous to p²/(2m)' }
    ]
  },
  {
    id: 'c11-07',
    classLevel: 11,
    number: 7,
    title: 'Gravitation',
    unit: 'Mechanics',
    weightage: '2–3 Qs / yr',
    summary: 'Variation of g with altitude/depth, gravitational potential, escape velocity, satellites, and Kepler laws.',
    totalQuestions: 350,
    estimatedHours: '5.5 hrs',
    lectures: [
      {
        id: 'l-c11-07-1',
        title: 'Variation of g, Potential & Escape Speed',
        duration: '45 min',
        instructor: 'Debangshu Panda',
        topicTag: 'High Yield',
        videoUrl: 'https://youtu.be/wE0xrUuJLnk?si=10B5ts3PdUdKGGXA',
        keyTakeaways: [
          'For small height h ≪ R, g drops twice as fast as at equal depth (2h/R vs d/R).',
          'Escape velocity v_e = √2 · v_orbital; independent of launch angle and mass of projectile.'
        ]
      }
    ],
    notes: [
      {
        heading: 'Satellite Energies',
        points: [
          'Kinetic energy K = +GMm / (2r).',
          'Potential energy U = −GMm / r = −2K.',
          'Total energy E = −GMm / (2r) = −K (negative indicates bound orbit).'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c11-07-1',
        year: 'NEET 2023',
        question: 'A satellite is orbiting just above the surface of the earth with period T. If d is the density of the earth and G is universal constant of gravitation, the quantity 3π/(Gd) represents:',
        options: ['T²', 'T³', '√T', 'T'],
        correctIndex: 0,
        explanation: 'For low Earth orbit, T = 2π√(R³/GM). Substituting M = (4/3)πR³d gives T² = 3π/(Gd).',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c11-07-1', name: 'Escape Velocity', equation: 'v_e = √(2GM / R) = √(2gR)', note: '≈ 11.2 km/s on Earth' },
      { id: 'f-c11-07-2', name: 'Kepler Third Law', equation: 'T² ∝ r³', note: 'r = semi-major axis' },
      { id: 'f-c11-07-3', name: 'g at Depth d', equation: 'g_d = g (1 − d / R)', note: 'Linear drop inside uniform sphere' }
    ]
  },
  {
    id: 'c11-08',
    classLevel: 11,
    number: 8,
    title: 'Mechanical Properties of Solids',
    unit: 'Properties of Matter',
    weightage: '1–2 Qs / yr',
    summary: 'Stress-strain curve, Young modulus, Bulk modulus, Shear modulus, Poisson ratio, and elastic energy density.',
    totalQuestions: 240,
    estimatedHours: '3.5 hrs',
    lectures: [
      {
        id: 'l-c11-08-1',
        title: 'Elastic Moduli & Stress-Strain Interpretation',
        duration: '36 min',
        instructor: 'Debangshu Panda',
        topicTag: 'Quick Scoring',
        videoUrl: 'https://www.youtube.com/live/FCByCwnj_J0?si=h4tEOn43a5voz0w5',
        keyTakeaways: [
          'Steel is more elastic than rubber because Y_steel ≫ Y_rubber.',
          'Elastic energy stored per unit volume = ½ × stress × strain.'
        ]
      }
    ],
    notes: [
      {
        heading: 'Wire Elongation Tricks',
        points: [
          'ΔL = FL / (AY) = 4FL / (πd²Y).',
          'For same material and stretched force, ΔL ∝ L / r².',
          'Bulk modulus inverse is compressibility: K = 1 / B.'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c11-08-1',
        year: 'NEET 2022',
        question: 'If a soap wire of radius r is stretched by force F, the energy stored per unit volume of the wire is:',
        options: ['F² / (2π²r⁴Y)', 'F² / (π²r⁴Y)', 'F / (2πr²Y)', '2F² / (π²r⁴Y)'],
        correctIndex: 0,
        explanation: 'u = (stress)² / (2Y) = (F / πr²)² / (2Y) = F² / (2π²r⁴Y).',
        difficulty: 'Moderate'
      }
    ],
    formulas: [
      { id: 'f-c11-08-1', name: 'Young Modulus', equation: 'Y = (F/A) / (ΔL/L)', note: 'SI unit: N/m² or Pa' },
      { id: 'f-c11-08-2', name: 'Energy Density', equation: 'u = ½ × Stress × Strain = (σ²)/(2Y)', note: 'Area under stress-strain curve' },
      { id: 'f-c11-08-3', name: 'Bulk Modulus', equation: 'B = −ΔP / (ΔV/V)', note: 'Minus sign keeps B positive' }
    ]
  },
  {
    id: 'c11-09',
    classLevel: 11,
    number: 9,
    title: 'Mechanical Properties of Fluids',
    unit: 'Properties of Matter',
    weightage: '2–3 Qs / yr',
    summary: 'Pascal law, buoyancy, continuity equation, Bernoulli theorem, viscosity, terminal velocity, surface tension, and capillarity.',
    totalQuestions: 390,
    estimatedHours: '6.5 hrs',
    lectures: [
      {
        id: 'l-c11-09-1',
        title: 'Bernoulli Theorem & Torricelli Efflux',
        duration: '46 min',
        instructor: 'Debangshu Panda',
        topicTag: 'High Yield',
        videoUrl: 'https://youtu.be/jLMJ9IUjj30?si=pl_6nFY_MQlTam-L',
        keyTakeaways: [
          'P + ½ρv² + ρgh = constant along a streamline for ideal incompressible flow.',
          'Efflux speed from small hole at depth h is √(2gh).'
        ]
      },
      {
        id: 'l-c11-09-2',
        title: 'Surface Tension, Excess Pressure & Capillary Rise',
        duration: '40 min',
        instructor: 'Debangshu Panda',
        topicTag: 'NEET Classic',
        keyTakeaways: [
          'Soap bubble has two air-liquid surfaces: ΔP = 4T/R.',
          'Capillary rise h = 2T cosθ / (rρg) follows Jurin law (h·r = const).'
        ]
      }
    ],
    notes: [
      {
        heading: 'Stokes Law & Terminal Velocity',
        points: [
          'Viscous drag F = 6πηrv.',
          'Terminal velocity v_t = 2r²(ρ − σ)g / (9η), so v_t ∝ r².',
          'When big drop splits into n tiny equal drops, work done W = 4πR²T(n^(1/3) − 1).'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c11-09-1',
        year: 'NEET 2023',
        question: 'The amount of energy required to form a soap bubble of radius 2 cm from soap solution is nearly (surface tension = 0.03 N/m):',
        options: ['5.06 × 10⁻⁴ J', '3.01 × 10⁻⁴ J', '50.1 × 10⁻⁴ J', '30.16 × 10⁻⁴ J'],
        correctIndex: 1,
        explanation: 'Soap bubble has 2 surfaces: E = 2 × 4πr² × T = 8 × 3.14 × (0.02)² × 0.03 ≈ 3.01 × 10⁻⁴ J.',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c11-09-1', name: 'Excess Pressure (Soap Bubble)', equation: 'ΔP = 4T / R', note: 'Liquid drop uses 2T / R' },
      { id: 'f-c11-09-2', name: 'Terminal Velocity', equation: 'v_t = 2r²(ρ − σ)g / (9η)', note: 'For sphere falling in fluid' },
      { id: 'f-c11-09-3', name: 'Capillary Rise', equation: 'h = (2T cosθ) / (rρg)', note: 'θ < 90° gives rise; > 90° depression' }
    ]
  },
  {
    id: 'c11-10',
    classLevel: 11,
    number: 10,
    title: 'Thermal Properties of Matter',
    unit: 'Thermodynamics',
    weightage: '2 Qs / yr',
    summary: 'Thermal expansion, calorimetry, conduction, Wien displacement law, Stefan-Boltzmann law, and Newton cooling.',
    totalQuestions: 310,
    estimatedHours: '5 hrs',
    lectures: [
      {
        id: 'l-c11-10-1',
        title: 'Heat Transfer: Conduction & Blackbody Radiation',
        duration: '44 min',
        instructor: 'Debangshu Panda',
        topicTag: 'Must Revise',
        keyTakeaways: [
          'Thermal resistance R_th = L / (KA) mirrors electrical resistance.',
          'Wien law: λ_m · T = b = 2.898 × 10⁻³ m·K.'
        ]
      }
    ],
    notes: [
      {
        heading: 'Expansion Coefficients & Cooling',
        points: [
          'Linear, area, volume expansion ratio: α : β : γ = 1 : 2 : 3.',
          'In Newton law of cooling, use average temperature (T₁ + T₂)/2 − T₀ for fast MCQ solving.',
          'Blackbody radiated power P = eσAT⁴ (T always in Kelvin).'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c11-10-1',
        year: 'NEET 2021',
        question: 'A cup of coffee cools from 90°C to 80°C in t minutes, when the room temperature is 20°C. The time taken by a similar cup of coffee to cool from 80°C to 60°C at the same room temperature is:',
        options: ['(13/5) t', '(10/13) t', '(5/13) t', '(13/10) t'],
        correctIndex: 0,
        explanation: '10/t = k(85 − 20) = 65k ⇒ k = 10/(65t). Then 20/t′ = k(70 − 20) = 50k ⇒ t′ = (20/50) × (65t/10) = (13/5)t.',
        difficulty: 'Moderate'
      }
    ],
    formulas: [
      { id: 'f-c11-10-1', name: 'Stefan-Boltzmann Law', equation: 'P = e σ A T⁴', note: 'σ = 5.67 × 10⁻⁸ W/m²K⁴' },
      { id: 'f-c11-10-2', name: 'Wien Displacement Law', equation: 'λ_m · T = constant', note: 'Peak wavelength inversely proportional to T' },
      { id: 'f-c11-10-3', name: 'Fourier Heat Conduction', equation: 'dQ/dt = k A (T₁ − T₂) / L', note: 'Steady-state flow' }
    ]
  },
  {
    id: 'c11-11',
    classLevel: 11,
    number: 11,
    title: 'Thermodynamics',
    unit: 'Thermodynamics',
    weightage: '2–3 Qs / yr',
    summary: 'First law, isothermal/adiabatic/isobaric/isochoric processes, PV graphs, Carnot engine, and refrigerators.',
    totalQuestions: 380,
    estimatedHours: '6 hrs',
    lectures: [
      {
        id: 'l-c11-11-1',
        title: 'PV Diagrams, Work Done & Carnot Efficiency',
        duration: '52 min',
        instructor: 'Debangshu Panda',
        topicTag: 'High Yield',
        videoUrl: 'https://youtu.be/k5NoAjpuXww?si=KC5hpibayI0WxRRC',
        keyTakeaways: [
          'Adiabatic curve is steeper than isothermal curve by factor γ.',
          'Carnot efficiency η = 1 − T_sink / T_source (temperatures strictly in Kelvin).'
        ]
      }
    ],
    notes: [
      {
        heading: 'Process Shortcuts',
        points: [
          'Isothermal (ΔT = 0): ΔU = 0, so Q = W.',
          'Isochoric (ΔV = 0): W = 0, so Q = ΔU = nC_vΔT.',
          'Adiabatic (Q = 0): ΔU = −W and TV^(γ−1) = constant.'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c11-11-1',
        year: 'NEET 2023',
        question: 'A Carnot engine has an efficiency of 50% when its source is at a temperature 327°C. The temperature of the sink is:',
        options: ['27°C', '15°C', '100°C', '200°C'],
        correctIndex: 0,
        explanation: 'T₁ = 327 + 273 = 600 K. η = 0.5 = 1 − T₂/600 ⇒ T₂ = 300 K = 27°C.',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c11-11-1', name: 'First Law of Thermodynamics', equation: 'ΔQ = ΔU + ΔW', note: 'Energy conservation sign rule' },
      { id: 'f-c11-11-2', name: 'Isothermal Work', equation: 'W = nRT ln(V₂ / V₁)', note: 'Or 2.303 nRT log₁₀(V₂/V₁)' },
      { id: 'f-c11-11-3', name: 'Carnot Efficiency', equation: 'η = 1 − (T₂ / T₁)', note: 'T₁, T₂ in Kelvin' }
    ]
  },
  {
    id: 'c11-12',
    classLevel: 11,
    number: 12,
    title: 'Kinetic Theory',
    unit: 'Thermodynamics',
    weightage: '1–2 Qs / yr',
    summary: 'Ideal gas pressure, RMS/average/most probable speeds, degrees of freedom, equipartition, and mean free path.',
    totalQuestions: 230,
    estimatedHours: '3.5 hrs',
    lectures: [
      {
        id: 'l-c11-12-1',
        title: 'Molecular Speeds & Specific Heat Ratio γ',
        duration: '35 min',
        instructor: 'Debangshu Panda',
        topicTag: 'Direct Formula',
        keyTakeaways: [
          'Speed order: v_mp < v_avg < v_rms (ratio √2 : √(8/π) : √3).',
          'γ = 1 + 2/f (Monatomic: 5/3, Diatomic: 7/5, Polyatomic non-linear: 4/3).'
        ]
      }
    ],
    notes: [
      {
        heading: 'Degrees of Freedom Summary',
        points: [
          'Monatomic gas (He, Ar): f = 3, C_v = (3/2)R, γ = 5/3.',
          'Diatomic rigid gas (N₂, O₂): f = 5, C_v = (5/2)R, γ = 7/5.',
          'Mean free path λ = 1 / (√2 π n d²).'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c11-12-1',
        year: 'NEET 2022',
        question: 'The temperature of a gas is −50°C. To what temperature should the gas be heated so that the rms speed is increased by 3 times?',
        options: ['3295°C', '3097 K', '223 K', '669°C'],
        correctIndex: 0,
        explanation: 'Increased BY 3 times means v₂ = 4v₁. Since v_rms ∝ √T, T₂ = 16 T₁ = 16 × (−50 + 273) = 16 × 223 = 3568 K = 3295°C.',
        difficulty: 'Tricky'
      }
    ],
    formulas: [
      { id: 'f-c11-12-1', name: 'RMS Speed', equation: 'v_rms = √(3RT / M)', note: 'M in kg/mol' },
      { id: 'f-c11-12-2', name: 'Adiabatic Constant', equation: 'γ = C_p / C_v = 1 + (2 / f)', note: 'f = degrees of freedom' },
      { id: 'f-c11-12-3', name: 'Mean Free Path', equation: 'λ = 1 / (√2 π n d²)', note: 'n = number density' }
    ]
  },
  {
    id: 'c11-13',
    classLevel: 11,
    number: 13,
    title: 'Oscillations',
    unit: 'Waves',
    weightage: '2 Qs / yr',
    summary: 'Simple Harmonic Motion, phasor circle, spring combinations, simple pendulum, and energy graphs in SHM.',
    totalQuestions: 320,
    estimatedHours: '5 hrs',
    lectures: [
      {
        id: 'l-c11-13-1',
        title: 'Phasor Circle & Time Period Shortcuts',
        duration: '46 min',
        instructor: 'Debangshu Panda',
        topicTag: 'Visual Trick',
        videoUrl: 'https://youtu.be/bv8qBsHK9bM?si=zy9c2QeVf3o79ZfL',
        keyTakeaways: [
          'Phase lags: displacement → velocity (+π/2) → acceleration (+π).',
          'For time from x = 0 to A/2, T/12 is 30° on the phasor circle.'
        ]
      }
    ],
    notes: [
      {
        heading: 'Spring & Pendulum Facts',
        points: [
          'Springs in parallel: k_eq = k₁ + k₂. In series: 1/k_eq = 1/k₁ + 1/k₂.',
          'At x = ±A/√2, kinetic energy equals potential energy in SHM.',
          'Energy frequency is double the displacement frequency (2f).'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c11-13-1',
        year: 'NEET 2023',
        question: 'The x-t graph of a particle performing SHM is given. Its maximum velocity occurs when:',
        options: ['x = +A', 'x = −A', 'x = 0', 'x = A/2'],
        correctIndex: 2,
        explanation: 'v = ω√(A² − x²). Velocity reaches its maximum ωA at the mean position x = 0.',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c11-13-1', name: 'SHM Velocity', equation: 'v = ω √(A² − x²)', note: 'a = −ω²x always' },
      { id: 'f-c11-13-2', name: 'Simple Pendulum Period', equation: 'T = 2π √(L / g)', note: 'For small angular amplitude' },
      { id: 'f-c11-13-3', name: 'Total SHM Energy', equation: 'E = ½ k A² = ½ m ω² A²', note: 'Independent of position x' }
    ]
  },
  {
    id: 'c11-14',
    classLevel: 11,
    number: 14,
    title: 'Waves',
    unit: 'Waves',
    weightage: '2 Qs / yr',
    summary: 'Transverse and sound waves, standing waves on strings and organ pipes, beats, and harmonic ratios.',
    totalQuestions: 310,
    estimatedHours: '5 hrs',
    lectures: [
      {
        id: 'l-c11-14-1',
        title: 'Organ Pipes, Standing Waves & Beat Frequency',
        duration: '47 min',
        instructor: 'Debangshu Panda',
        topicTag: 'High Yield',
        videoUrl: 'https://www.youtube.com/live/QOYEiy1AUTI?si=3-emPzvL63Q-HvUC',
        keyTakeaways: [
          'Open organ pipe gives ALL harmonics (1 : 2 : 3 : 4).',
          'Closed organ pipe gives ONLY ODD harmonics (1 : 3 : 5 : 7).'
        ]
      }
    ],
    notes: [
      {
        heading: 'Wave Speed & Intensity',
        points: [
          'Speed on stretched string v = √(T / μ).',
          'Laplace speed of sound in gas v = √(γRT / M).',
          'Beat frequency f_beat = |f₁ − f₂|. Waxing lowers frequency; filing raises it.'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c11-14-1',
        year: 'NEET 2023',
        question: 'The ratio of frequencies of fundamental harmonic produced by an open pipe to that of closed pipe having the same length is:',
        options: ['2 : 1', '1 : 3', '3 : 1', '1 : 2'],
        correctIndex: 0,
        explanation: 'f_open = v/(2L), f_closed = v/(4L). Therefore f_open / f_closed = 2 : 1.',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c11-14-1', name: 'String Wave Speed', equation: 'v = √(T / μ)', note: 'μ = mass per unit length' },
      { id: 'f-c11-14-2', name: 'Open Pipe Harmonics', equation: 'fₙ = n v / (2L)', note: 'n = 1, 2, 3, ...' },
      { id: 'f-c11-14-3', name: 'Closed Pipe Harmonics', equation: 'fₙ = (2n − 1) v / (4L)', note: 'Only odd harmonics present' }
    ]
  },

  // ─── CLASS 12 (14 Chapters) ───
  {
    id: 'c12-01',
    classLevel: 12,
    number: 1,
    title: 'Electric Charges and Fields',
    unit: 'Electrostatics',
    weightage: '2–3 Qs / yr',
    summary: 'Coulomb law, electric field lines, dipoles in uniform fields, electric flux, and Gauss law applications.',
    totalQuestions: 430,
    estimatedHours: '7 hrs',
    lectures: [
      {
        id: 'l-c12-01-1',
        title: 'Electric Dipole & Gauss Law Symmetry',
        duration: '54 min',
        instructor: 'Debangshu Panda',
        topicTag: 'High Yield',
        videoUrl: 'https://youtube.com/playlist?list=PL2xF3HCNxGM_hdFPf4epJHTasR3g2usCu&si=oZmewWkSbWlicIAy',
        keyTakeaways: [
          'Axial dipole field is twice the magnitude of equatorial field (2kp/r³ vs kp/r³).',
          'Gauss law uses only ENCLOSED charge: Φ = q_in / ε₀.'
        ]
      }
    ],
    notes: [
      {
        heading: 'Gauss Law Standard Results',
        points: [
          'Infinite line charge: E = λ / (2πε₀r).',
          'Infinite non-conducting sheet: E = σ / (2ε₀).',
          'Hollow conducting shell: E = 0 inside, kQ/r² outside.'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c12-01-1',
        year: 'NEET 2023',
        question: 'An electric dipole is placed at an angle of 30° with an electric field of intensity 2 × 10⁵ N/C. It experiences a torque equal to 4 N·m. Calculate the magnitude of charge on the dipole if its length is 2 cm.',
        options: ['2 mC', '4 mC', '8 mC', '1 mC'],
        correctIndex: 0,
        explanation: 'τ = q·2a·E sin30° ⇒ 4 = q × 0.02 × 2 × 10⁵ × 0.5 ⇒ q = 2 × 10⁻³ C = 2 mC.',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c12-01-1', name: 'Torque on Dipole', equation: 'τ = p × E = pE sinθ', note: 'Stable equilibrium at θ = 0°' },
      { id: 'f-c12-01-2', name: 'Gauss Law', equation: '∮ E · dA = q_enclosed / ε₀', note: 'Total flux through closed surface' },
      { id: 'f-c12-01-3', name: 'Infinite Sheet Field', equation: 'E = σ / (2ε₀)', note: 'Independent of distance r' }
    ]
  },
  {
    id: 'c12-02',
    classLevel: 12,
    number: 2,
    title: 'Electrostatic Potential and Capacitance',
    unit: 'Electrostatics',
    weightage: '2–3 Qs / yr',
    summary: 'Equipotential surfaces, dipole potential, capacitor networks, energy stored, and dielectric slab insertion.',
    totalQuestions: 460,
    estimatedHours: '7.5 hrs',
    lectures: [
      {
        id: 'l-c12-02-1',
        title: 'Dielectrics: Battery Connected vs Disconnected',
        duration: '49 min',
        instructor: 'Debangshu Panda',
        topicTag: 'NEET Favorite',
        videoUrl: 'https://youtube.com/playlist?list=PL2xF3HCNxGM_hdFPf4epJHTasR3g2usCu&si=oZmewWkSbWlicIAy',
        keyTakeaways: [
          'Battery connected: V constant, Q becomes KQ, U becomes KU.',
          'Battery disconnected: Q constant, V becomes V/K, U becomes U/K.'
        ]
      }
    ],
    notes: [
      {
        heading: 'Potential & Field Relationship',
        points: [
          'E = −dV/dr points toward decreasing electric potential.',
          'Work done moving charge on an equipotential surface is always zero.',
          'Common potential after connecting two capacitors: V = (C₁V₁ + C₂V₂)/(C₁ + C₂).'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c12-02-1',
        year: 'NEET 2022',
        question: 'Two capacitors of 4 µF and 6 µF are connected in series across a 10 V battery. The equivalent capacitance and total charge are:',
        options: ['2.4 µF, 24 µC', '10 µF, 100 µC', '2.4 µF, 10 µC', '5 µF, 50 µC'],
        correctIndex: 0,
        explanation: 'Series C_eq = (4 × 6)/(4 + 6) = 2.4 µF. Total charge q = C_eq·V = 2.4 × 10 = 24 µC.',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c12-02-1', name: 'Parallel Plate Capacitance', equation: 'C = K ε₀ A / d', note: 'With full dielectric slab K' },
      { id: 'f-c12-02-2', name: 'Stored Energy', equation: 'U = ½ CV² = Q² / (2C)', note: 'Use CV² when V constant' },
      { id: 'f-c12-02-3', name: 'Energy Density', equation: 'u_E = ½ ε₀ E²', note: 'Energy per unit volume in vacuum' }
    ]
  },
  {
    id: 'c12-03',
    classLevel: 12,
    number: 3,
    title: 'Current Electricity',
    unit: 'Electrodynamics',
    weightage: '3–4 Qs / yr',
    summary: 'Drift velocity, Ohm law, resistor combinations, Kirchhoff laws, Wheatstone bridge, meter bridge, and cells.',
    totalQuestions: 540,
    estimatedHours: '8.5 hrs',
    lectures: [
      {
        id: 'l-c12-03-1',
        title: 'Nodal Analysis & Wheatstone Bridge Mastery',
        duration: '56 min',
        instructor: 'Debangshu Panda',
        topicTag: 'High Weightage',
        videoUrl: 'https://youtube.com/playlist?list=PL2xF3HCNxGM_hdFPf4epJHTasR3g2usCu&si=oZmewWkSbWlicIAy',
        keyTakeaways: [
          'Balanced Wheatstone bridge (R₁/R₂ = R₃/R₄) lets you remove the middle resistor completely.',
          'Stretching wire to n times length multiplies resistance by n².'
        ]
      }
    ],
    notes: [
      {
        heading: 'Bulb Ratings & Power Transfer',
        points: [
          'In parallel, higher wattage bulb glows brighter (P ∝ 1/R).',
          'In series, lower wattage bulb glows brighter because I is same (P = I²R).',
          'Maximum power transferred when load R equals internal resistance r.'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c12-03-1',
        year: 'NEET 2023',
        question: 'The resistance of platinum wire at 0°C is 2 Ω and 6.8 Ω at 80°C. The temperature coefficient of resistance of the wire is:',
        options: ['3 × 10⁻² /°C', '3 × 10⁻¹ /°C', '3 × 10⁻³ /°C', '3 × 10⁻⁴ /°C'],
        correctIndex: 0,
        explanation: 'R = R₀(1 + αΔT) ⇒ 6.8 = 2(1 + 80α) ⇒ 3.4 − 1 = 80α ⇒ α = 2.4 / 80 = 0.03 = 3 × 10⁻² /°C.',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c12-03-1', name: 'Drift Velocity Current', equation: 'I = n e A v_d', note: 'n = free electron density' },
      { id: 'f-c12-03-2', name: 'Terminal Voltage (Discharging)', equation: 'V = E − I r', note: 'V = E + Ir during charging' },
      { id: 'f-c12-03-3', name: 'Wheatstone Balance', equation: 'R₁ / R₂ = R₃ / R₄', note: 'Zero galvanometer current' }
    ]
  },
  {
    id: 'c12-04',
    classLevel: 12,
    number: 4,
    title: 'Moving Charges and Magnetism',
    unit: 'Magnetism',
    weightage: '2–3 Qs / yr',
    summary: 'Biot-Savart law, Ampere circuital law, solenoid, Lorentz force, circular charged motion, and galvanometer conversion.',
    totalQuestions: 430,
    estimatedHours: '7 hrs',
    lectures: [
      {
        id: 'l-c12-04-1',
        title: 'Biot-Savart & Galvanometer to Ammeter/Voltmeter',
        duration: '50 min',
        instructor: 'Debangshu Panda',
        topicTag: 'Must Watch',
        videoUrl: 'https://youtube.com/playlist?list=PL2xF3HCNxGM_hdFPf4epJHTasR3g2usCu&si=oZmewWkSbWlicIAy',
        keyTakeaways: [
          'Shunt in parallel converts galvanometer into ammeter: S = I_g G / (I − I_g).',
          'High resistance in series converts galvanometer into voltmeter: R = (V / I_g) − G.'
        ]
      }
    ],
    notes: [
      {
        heading: 'Standard Magnetic Field Expressions',
        points: [
          'Center of circular loop: B = μ₀I / (2R).',
          'Inside long ideal solenoid: B = μ₀nI (independent of diameter).',
          'Magnetic force does zero work since F ⊥ v always.'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c12-04-1',
        year: 'NEET 2022',
        question: 'A long solenoid of radius 1 mm has 100 turns per mm. If 1 A current flows in the solenoid, the magnetic field strength at the centre is:',
        options: ['12.56 × 10⁻² T', '12.56 × 10⁻⁴ T', '6.28 × 10⁻² T', '6.28 × 10⁻⁴ T'],
        correctIndex: 0,
        explanation: 'n = 100 / 10⁻³ m = 10⁵ m⁻¹. B = μ₀nI = 4π × 10⁻⁷ × 10⁵ × 1 = 12.56 × 10⁻² T.',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c12-04-1', name: 'Cyclotron Radius', equation: 'r = mv / (qB) = √(2mK) / (qB)', note: 'For v ⊥ B' },
      { id: 'f-c12-04-2', name: 'Solenoid Field', equation: 'B = μ₀ n I', note: 'n = N / L turns per meter' },
      { id: 'f-c12-04-3', name: 'Parallel Wire Force', equation: 'F/L = μ₀ I₁ I₂ / (2πd)', note: 'Same direction attracts' }
    ]
  },
  {
    id: 'c12-05',
    classLevel: 12,
    number: 5,
    title: 'Magnetism and Matter',
    unit: 'Magnetism',
    weightage: '1 Q / yr',
    summary: 'Bar magnet dipole, field lines, Gauss law for magnetism, diamagnetic/paramagnetic/ferromagnetic properties.',
    totalQuestions: 210,
    estimatedHours: '3 hrs',
    lectures: [
      {
        id: 'l-c12-05-1',
        title: 'Dia, Para & Ferromagnetic Materials Comparison',
        duration: '32 min',
        instructor: 'Debangshu Panda',
        topicTag: 'NCERT Direct',
        videoUrl: 'https://youtube.com/playlist?list=PL2xF3HCNxGM_hdFPf4epJHTasR3g2usCu&si=oZmewWkSbWlicIAy',
        keyTakeaways: [
          'Diamagnetic: χ small negative, weakly repelled (Cu, Bi, Water).',
          'Paramagnetic: χ small positive, obeys Curie law χ ∝ 1/T (Al, O₂, Na).',
          'Ferromagnetic: χ very large positive, forms domains (Fe, Co, Ni).'
        ]
      }
    ],
    notes: [
      {
        heading: 'Magnetic Dipoles',
        points: [
          'Magnetic flux through any closed surface is zero (no monopoles).',
          'Potential energy U = −M·B = −MB cosθ.'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c12-05-1',
        year: 'NEET 2023',
        question: 'The net magnetic flux through any closed surface is:',
        options: ['Positive', 'Negative', 'Zero', 'Infinite'],
        correctIndex: 2,
        explanation: 'By Gauss law for magnetism, isolated magnetic monopoles do not exist, so net flux through any closed surface is zero.',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c12-05-1', name: 'Susceptibility Relation', equation: 'μ_r = 1 + χ', note: 'Relative permeability' },
      { id: 'f-c12-05-2', name: 'Curie Law', equation: 'χ = C / T', note: 'For paramagnetic substances' },
      { id: 'f-c12-05-3', name: 'Potential Energy', equation: 'U = −m B cosθ', note: 'Torque τ = mB sinθ' }
    ]
  },
  {
    id: 'c12-06',
    classLevel: 12,
    number: 6,
    title: 'Electromagnetic Induction',
    unit: 'Electrodynamics',
    weightage: '2 Qs / yr',
    summary: 'Faraday law, Lenz law, motional EMF, self and mutual inductance, and energy stored in inductors.',
    totalQuestions: 320,
    estimatedHours: '5 hrs',
    lectures: [
      {
        id: 'l-c12-06-1',
        title: 'Lenz Law Direction & Motional EMF Tricks',
        duration: '44 min',
        instructor: 'Debangshu Panda',
        topicTag: 'Concept Builder',
        videoUrl: 'https://youtube.com/playlist?list=PL2xF3HCNxGM_hdFPf4epJHTasR3g2usCu&si=oZmewWkSbWlicIAy',
        keyTakeaways: [
          'Lenz law is a direct consequence of conservation of energy.',
          'Rotating rod of length L in uniform B induces EMF = ½ BωL².'
        ]
      }
    ],
    notes: [
      {
        heading: 'Inductance Essentials',
        points: [
          'Induced charge q = ΔΦ / R (independent of how fast flux changes!).',
          'Self inductance of solenoid L = μ₀n²Al.'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c12-06-1',
        year: 'NEET 2023',
        question: 'The magnetic energy stored in an inductor of inductance 4 µH carrying a current of 2 A is:',
        options: ['4 µJ', '8 µJ', '4 mJ', '8 mJ'],
        correctIndex: 1,
        explanation: 'U = ½ LI² = ½ × 4 × 10⁻⁶ × (2)² = 8 × 10⁻⁶ J = 8 µJ.',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c12-06-1', name: 'Faraday-Lenz Law', equation: 'ε = −N (dΦ_B / dt)', note: 'Induced EMF opposes flux change' },
      { id: 'f-c12-06-2', name: 'Rotating Rod EMF', equation: 'ε = ½ B ω L²', note: 'About one end in perpendicular B' },
      { id: 'f-c12-06-3', name: 'Inductor Energy', equation: 'U = ½ L I²', note: 'Energy density = B² / (2μ₀)' }
    ]
  },
  {
    id: 'c12-07',
    classLevel: 12,
    number: 7,
    title: 'Alternating Current',
    unit: 'Electrodynamics',
    weightage: '2 Qs / yr',
    summary: 'RMS values, phasors, LCR series resonance, impedance, power factor, quality factor, and transformers.',
    totalQuestions: 340,
    estimatedHours: '5.5 hrs',
    lectures: [
      {
        id: 'l-c12-07-1',
        title: 'Series LCR Resonance & Power Factor',
        duration: '48 min',
        instructor: 'Debangshu Panda',
        topicTag: 'High Yield',
        videoUrl: 'https://youtube.com/playlist?list=PL2xF3HCNxGM_hdFPf4epJHTasR3g2usCu&si=oZmewWkSbWlicIAy',
        keyTakeaways: [
          'At resonance X_L = X_C: impedance Z = R (minimum), current is maximum, power factor cosφ = 1.',
          'Pure inductor or pure capacitor consumes zero average power (wattless current).'
        ]
      }
    ],
    notes: [
      {
        heading: 'Transformer Relations',
        points: [
          'V_s / V_p = N_s / N_p = I_p / I_s (for ideal 100% efficient transformer).',
          'Step-up transformer increases voltage and decreases current.'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c12-07-1',
        year: 'NEET 2023',
        question: 'In a series LCR circuit, the inductance L is 10 mH, capacitance C is 1 µF and resistance R is 100 Ω. The frequency at which resonance occurs is:',
        options: ['15.9 rad/s', '1.59 kHz', '15.9 kHz', '1.59 rad/s'],
        correctIndex: 1,
        explanation: 'f₀ = 1 / (2π√(LC)) = 1 / (2π√(10⁻² × 10⁻⁶)) = 1 / (2π × 10⁻⁴) ≈ 1592 Hz ≈ 1.59 kHz.',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c12-07-1', name: 'LCR Impedance', equation: 'Z = √[R² + (X_L − X_C)²]', note: 'X_L = ωL, X_C = 1/(ωC)' },
      { id: 'f-c12-07-2', name: 'Resonant Frequency', equation: 'ω₀ = 1 / √(LC)', note: 'Maximum current condition' },
      { id: 'f-c12-07-3', name: 'Average Power', equation: 'P_avg = V_rms · I_rms · cosφ', note: 'cosφ = R / Z' }
    ]
  },
  {
    id: 'c12-08',
    classLevel: 12,
    number: 8,
    title: 'Electromagnetic Waves',
    unit: 'Optics',
    weightage: '1–2 Qs / yr',
    summary: 'Displacement current, transverse wave relations, speed c, Poynting intensity, and EM spectrum ordering.',
    totalQuestions: 220,
    estimatedHours: '3 hrs',
    lectures: [
      {
        id: 'l-c12-08-1',
        title: 'EM Spectrum Wavelengths & Energy Density',
        duration: '28 min',
        instructor: 'Debangshu Panda',
        topicTag: 'Guaranteed Marks',
        videoUrl: 'https://youtube.com/playlist?list=PL2xF3HCNxGM_hdFPf4epJHTasR3g2usCu&si=oZmewWkSbWlicIAy',
        keyTakeaways: [
          'Order of increasing frequency: Radio < Micro < IR < Visible < UV < X-ray < Gamma.',
          'Electric and magnetic fields carry equal average energy density.'
        ]
      }
    ],
    notes: [
      {
        heading: 'Vector Directions & Ratios',
        points: [
          'Direction of wave propagation is along E × B.',
          'E₀ / B₀ = c = 1 / √(μ₀ε₀).'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c12-08-1',
        year: 'NEET 2022',
        question: 'If E and B denote electric and magnetic field vectors of an electromagnetic wave, the direction of propagation is given by:',
        options: ['E', 'B', 'B × E', 'E × B'],
        correctIndex: 3,
        explanation: 'The Poynting vector S = (1/μ₀)(E × B) points in the direction of EM wave propagation.',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c12-08-1', name: 'Speed of Light', equation: 'c = 1 / √(μ₀ε₀) = E₀ / B₀', note: '3 × 10⁸ m/s in vacuum' },
      { id: 'f-c12-08-2', name: 'Displacement Current', equation: 'I_d = ε₀ (dΦ_E / dt)', note: 'Equals conduction current in circuit' },
      { id: 'f-c12-08-3', name: 'Average Intensity', equation: 'I = ½ ε₀ E₀² c', note: 'Equal split between E and B' }
    ]
  },
  {
    id: 'c12-09',
    classLevel: 12,
    number: 9,
    title: 'Ray Optics and Optical Instruments',
    unit: 'Optics',
    weightage: '3 Qs / yr',
    summary: 'Spherical mirrors, refraction, total internal reflection, lens maker formula, prism deviation, microscope, and telescope.',
    totalQuestions: 480,
    estimatedHours: '8 hrs',
    lectures: [
      {
        id: 'l-c12-09-1',
        title: 'Lens Maker Formula, Power & Combination',
        duration: '55 min',
        instructor: 'Debangshu Panda',
        topicTag: 'High Weightage',
        videoUrl: 'https://youtube.com/playlist?list=PL2xF3HCNxGM_hdFPf4epJHTasR3g2usCu&si=oZmewWkSbWlicIAy',
        keyTakeaways: [
          'Immerse glass lens in higher refractive index liquid → converging lens becomes diverging.',
          'Thin prism deviation δ = (μ − 1)A.'
        ]
      }
    ],
    notes: [
      {
        heading: 'Optical Instruments Summary',
        points: [
          'Astronomical telescope (normal adjustment): M = f_o / f_e, Length L = f_o + f_e.',
          'Compound microscope magnifying power: M ≈ −(L/f_o)(1 + D/f_e).',
          'For Total Internal Reflection: ray goes denser → rarer and i > i_c (sin i_c = 1/μ).'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c12-09-1',
        year: 'NEET 2023',
        question: 'In the figure, a convex lens of focal length 10 cm and a concave lens of focal length 10 cm are placed in contact. The equivalent focal length of the combination is:',
        options: ['Infinity', 'Zero', '20 cm', '10 cm'],
        correctIndex: 0,
        explanation: '1/F = 1/f₁ + 1/f₂ = 1/10 − 1/10 = 0 ⇒ F = ∞ (behaves like a plane glass plate).',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c12-09-1', name: 'Lens Maker Formula', equation: '1/f = (n₂/n₁ − 1)(1/R₁ − 1/R₂)', note: 'Cartesian sign convention' },
      { id: 'f-c12-09-2', name: 'Prism Refractive Index', equation: 'μ = sin[(A + δ_m)/2] / sin(A/2)', note: 'At minimum deviation δ_m' },
      { id: 'f-c12-09-3', name: 'Critical Angle', equation: 'sin i_c = n_rarer / n_denser', note: 'TIR occurs for i > i_c' }
    ]
  },
  {
    id: 'c12-10',
    classLevel: 12,
    number: 10,
    title: 'Wave Optics',
    unit: 'Optics',
    weightage: '2 Qs / yr',
    summary: 'Huygens principle, Young double slit experiment (YDSE), fringe width, single slit diffraction, and polarization.',
    totalQuestions: 360,
    estimatedHours: '6 hrs',
    lectures: [
      {
        id: 'l-c12-10-1',
        title: 'YDSE Fringe Width & Intensity Ratio Shortcuts',
        duration: '46 min',
        instructor: 'Debangshu Panda',
        topicTag: 'NEET Classic',
        videoUrl: 'https://youtube.com/playlist?list=PL2xF3HCNxGM_hdFPf4epJHTasR3g2usCu&si=oZmewWkSbWlicIAy',
        keyTakeaways: [
          'Immersed in liquid of index μ: fringe width β′ = β / μ.',
          'Central maximum in single-slit diffraction is twice as wide as secondary maxima.'
        ]
      }
    ],
    notes: [
      {
        heading: 'Polarization Rules',
        points: [
          'Brewster law: tan(i_p) = μ; reflected and refracted rays are perpendicular.',
          'Malus law: I = I₀ cos²θ after analyzer; unpolarized light drops to I₀/2 after first polarizer.'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c12-10-1',
        year: 'NEET 2022',
        question: 'In a Young double slit experiment, if the separation between coherent sources is halved and the distance of the screen from the coherent sources is doubled, then the fringe width becomes:',
        options: ['Four times', 'Half', 'Double', 'One-fourth'],
        correctIndex: 0,
        explanation: 'β = λD/d. New β′ = λ(2D)/(d/2) = 4λD/d = 4β.',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c12-10-1', name: 'YDSE Fringe Width', equation: 'β = λ D / d', note: 'Independent of fringe order n' },
      { id: 'f-c12-10-2', name: 'Malus Law', equation: 'I = I₀ cos²θ', note: 'For polarized incident light' },
      { id: 'f-c12-10-3', name: 'Brewster Law', equation: 'μ = tan i_p', note: 'Reflected ray fully polarized' }
    ]
  },
  {
    id: 'c12-11',
    classLevel: 12,
    number: 11,
    title: 'Dual Nature of Radiation and Matter',
    unit: 'Modern Physics',
    weightage: '2 Qs / yr',
    summary: 'Photoelectric effect, Einstein equation, stopping potential, de Broglie wavelength for particles and electrons.',
    totalQuestions: 340,
    estimatedHours: '4.5 hrs',
    lectures: [
      {
        id: 'l-c12-11-1',
        title: 'Photoelectric Graphs & de Broglie Shortcuts',
        duration: '40 min',
        instructor: 'Debangshu Panda',
        topicTag: 'High ROI',
        videoUrl: 'https://youtube.com/playlist?list=PL2xF3HCNxGM_hdFPf4epJHTasR3g2usCu&si=oZmewWkSbWlicIAy',
        keyTakeaways: [
          'Slope of K_max vs ν graph is universal Planck constant h (same for all metals).',
          'For accelerated electron: λ (Å) = 12.27 / √V.'
        ]
      }
    ],
    notes: [
      {
        heading: 'Intensity vs Frequency Effect',
        points: [
          'Increasing intensity (at constant ν > ν₀) increases photocurrent only, NOT stopping potential.',
          'Increasing frequency increases K_max and stopping potential linearly.'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c12-11-1',
        year: 'NEET 2023',
        question: 'The minimum wavelength of X-rays produced by an electron accelerated through a potential difference of V volts is proportional to:',
        options: ['1 / V', '1 / √V', 'V²', '√V'],
        correctIndex: 0,
        explanation: 'eV = hc / λ_min ⇒ λ_min = hc / (eV), so λ_min ∝ 1/V.',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c12-11-1', name: 'Einstein Photoelectric Eq.', equation: 'K_max = hν − Φ₀ = e V_s', note: 'E(eV) ≈ 12400 / λ(Å)' },
      { id: 'f-c12-11-2', name: 'de Broglie Wavelength', equation: 'λ = h / p = h / √(2mK)', note: 'Wave nature of matter' },
      { id: 'f-c12-11-3', name: 'Electron Wavelength', equation: 'λ = 12.27 / √V Å', note: 'V = accelerating voltage' }
    ]
  },
  {
    id: 'c12-12',
    classLevel: 12,
    number: 12,
    title: 'Atoms',
    unit: 'Modern Physics',
    weightage: '2 Qs / yr',
    summary: 'Rutherford scattering, Bohr hydrogen atom model, radius/velocity/energy scaling, and hydrogen spectral lines.',
    totalQuestions: 300,
    estimatedHours: '4 hrs',
    lectures: [
      {
        id: 'l-c12-12-1',
        title: 'Bohr Model Scaling & Spectral Series',
        duration: '38 min',
        instructor: 'Debangshu Panda',
        topicTag: 'High ROI',
        videoUrl: 'https://youtube.com/playlist?list=PL2xF3HCNxGM_hdFPf4epJHTasR3g2usCu&si=oZmewWkSbWlicIAy',
        keyTakeaways: [
          'Radius r_n ∝ n²/Z, Velocity v_n ∝ Z/n, Energy E_n ∝ Z²/n².',
          'Lyman is UV, Balmer is visible, Paschen/Brackett/Pfund are IR.'
        ]
      }
    ],
    notes: [
      {
        heading: 'Hydrogen Energy Levels',
        points: [
          'n = 1: −13.6 eV, n = 2: −3.4 eV, n = 3: −1.51 eV, n = 4: −0.85 eV.',
          'Maximum number of emission lines from state n to ground: n(n − 1)/2.'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c12-12-1',
        year: 'NEET 2023',
        question: 'The radius of innermost electron orbit of a hydrogen atom is 5.3 × 10⁻¹¹ m. What is the radius of orbit in the second excited state?',
        options: ['4.77 × 10⁻¹⁰ m', '1.59 × 10⁻¹⁰ m', '2.12 × 10⁻¹⁰ m', '8.48 × 10⁻¹⁰ m'],
        correctIndex: 0,
        explanation: 'Second excited state means n = 3. r₃ = 9 × r₁ = 9 × 5.3 × 10⁻¹¹ = 4.77 × 10⁻¹⁰ m.',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c12-12-1', name: 'Bohr Energy', equation: 'E_n = −13.6 (Z² / n²) eV', note: 'For hydrogen-like ions' },
      { id: 'f-c12-12-2', name: 'Rydberg Formula', equation: '1/λ = R Z² (1/n₁² − 1/n₂²)', note: 'R ≈ 1.097 × 10⁷ m⁻¹' },
      { id: 'f-c12-12-3', name: 'Angular Momentum', equation: 'L = n h / (2π)', note: 'Bohr quantization postulate' }
    ]
  },
  {
    id: 'c12-13',
    classLevel: 12,
    number: 13,
    title: 'Nuclei',
    unit: 'Modern Physics',
    weightage: '1–2 Qs / yr',
    summary: 'Nuclear radius and constant density, mass defect, binding energy per nucleon curve, fission, and fusion.',
    totalQuestions: 260,
    estimatedHours: '3.5 hrs',
    lectures: [
      {
        id: 'l-c12-13-1',
        title: 'Binding Energy Curve, Fission & Fusion Q-Value',
        duration: '34 min',
        instructor: 'Debangshu Panda',
        topicTag: 'Quick Revision',
        videoUrl: 'https://youtube.com/playlist?list=PL2xF3HCNxGM_hdFPf4epJHTasR3g2usCu&si=oZmewWkSbWlicIAy',
        keyTakeaways: [
          'Nuclear density is constant (~2.3 × 10¹⁷ kg/m³) independent of mass number A.',
          '1 amu ≈ 931.5 MeV energy equivalent.'
        ]
      }
    ],
    notes: [
      {
        heading: 'Stability Peak & Energy Release',
        points: [
          'Iron (Fe-56) sits near peak binding energy per nucleon (~8.75 MeV).',
          'Both fission (heavy splitting) and fusion (light joining) move products toward higher BE/A and release energy.'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c12-13-1',
        year: 'NEET 2022',
        question: 'A nucleus of mass number 189 splits into two nuclei having mass number 125 and 64. The ratio of radius of two daughter nuclei respectively is:',
        options: ['5 : 4', '4 : 5', '25 : 16', '1 : 1'],
        correctIndex: 0,
        explanation: 'R = R₀ A^(1/3). Ratio = (125)^(1/3) : (64)^(1/3) = 5 : 4.',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c12-13-1', name: 'Nuclear Radius', equation: 'R = R₀ A^(1/3)', note: 'R₀ ≈ 1.2 fm' },
      { id: 'f-c12-13-2', name: 'Mass-Energy Equivalence', equation: 'Q = Δm × 931.5 MeV', note: 'Δm in atomic mass units (u)' },
      { id: 'f-c12-13-3', name: 'Binding Energy', equation: 'BE = [Z m_p + (A−Z)m_n − M_nuc]c²', note: 'Higher BE/A ⇒ more stable' }
    ]
  },
  {
    id: 'c12-14',
    classLevel: 12,
    number: 14,
    title: 'Semiconductor Electronics',
    unit: 'Modern Physics',
    weightage: '3 Qs / yr',
    summary: 'Intrinsic/extrinsic semiconductors, p-n junction diode, rectifiers, Zener diode, and digital logic gates.',
    totalQuestions: 410,
    estimatedHours: '6 hrs',
    lectures: [
      {
        id: 'l-c12-14-1',
        title: 'Diodes, Rectifiers & Logic Gates Speed Drill',
        duration: '45 min',
        instructor: 'Debangshu Panda',
        topicTag: 'Guaranteed 12 Marks',
        videoUrl: 'https://youtu.be/5h5ANJnVe08?si=OvoOStcjvALx4MSX',
        keyTakeaways: [
          'Always check forward vs reverse bias before calculating resistor current.',
          'NAND and NOR are universal logic gates capable of building every Boolean function.'
        ]
      },
      {
        id: 'l-c12-14-2',
        title: 'Class 12 Full Physics Playlist',
        duration: 'Full Series',
        instructor: 'Debangshu Panda',
        topicTag: 'Playlist',
        videoUrl: 'https://youtube.com/playlist?list=PL2xF3HCNxGM_hdFPf4epJHTasR3g2usCu&si=oZmewWkSbWlicIAy',
        keyTakeaways: [
          'Complete Class 12 chapter-wise lecture playlist for NEET revision.',
          'Includes full walkthroughs and problem-solving sessions.'
        ]
      }
    ],
    notes: [
      {
        heading: 'Logic Gate Truth Table Tips',
        points: [
          'AND: output 1 only when all inputs are 1 (Y = A·B).',
          'OR: output 1 when at least one input is 1 (Y = A+B).',
          'NAND + shorted inputs acts as a NOT gate.'
        ]
      }
    ],
    pyqs: [
      {
        id: 'p-c12-14-1',
        year: 'NEET 2023',
        question: 'In a full-wave rectifier circuit operating from 50 Hz mains frequency, the fundamental frequency in the ripple would be:',
        options: ['50 Hz', '100 Hz', '25 Hz', '70.7 Hz'],
        correctIndex: 1,
        explanation: 'A full-wave rectifier flips negative half-cycles positive, doubling output ripple frequency: 2 × 50 = 100 Hz.',
        difficulty: 'Easy'
      }
    ],
    formulas: [
      { id: 'f-c12-14-1', name: 'Mass Action Law', equation: 'n_e · n_h = n_i²', note: 'At thermal equilibrium' },
      { id: 'f-c12-14-2', name: 'Full-Wave Ripple Freq.', equation: 'f_ripple = 2 f_mains', note: 'Half-wave equals f_mains' },
      { id: 'f-c12-14-3', name: 'De Morgan Theorem', equation: '¬(A·B) = ¬A + ¬B', note: 'Essential for gate simplification' }
    ]
  }
];

export const TOTAL_QUESTIONS_BANK = '10,000+';
