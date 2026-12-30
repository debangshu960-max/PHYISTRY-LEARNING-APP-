export type MahadanobTest02Section = 'A' | 'B';

export interface MahadanobTest02Question {
  index: number; // 1..10
  section: MahadanobTest02Section; // A: +4/-1 MCQ, B: +4/0 Numerical
  topic: string;
  question: string;
  options?: [string, string, string, string]; // Section A
  correctIndex?: 0 | 1 | 2 | 3; // Section A
  correctNumeric?: number; // Section B
  numericTolerance?: number; // Section B
  unitLabel?: string; // Section B
  diagramUrl?: string;
  diagramAlt?: string;
  solution: string;
}

export const MAHADANOB_TEST_02_META = {
  id: 'mahadanob-02',
  title: 'MAHADANOB TEST -02',
  subtitle: 'Physitry Special Mahadanob Test -02',
  topics: 'Mechanics, Electrodynamics & Optics · JEE Main & Advanced',
  durationMinutes: 45,
  totalQuestions: 10,
  maxMarks: 40,
  originalSheetUrl: '/assets/aistudio/IMG_dda4594c-77f7-4242-a5e4-0f6531a6ade3_8790a0dd.jpg'
};

export const MAHADANOB_TEST_02_QUESTIONS: MahadanobTest02Question[] = [
  // ================= SECTION A: Single Correct Choice (+4 / -1) =================
  {
    index: 1,
    section: 'A',
    topic: 'Rotational Motion',
    question:
      'Two thin uniform circular discs of masses m and 4m, and radii a and 2a respectively, are rigidly fixed to the ends of a massless rod of length l = √24 a so that the assembly rolls without slipping on a flat horizontal surface. If the point of contact of the smaller disc moves along a circle on the table at speed v, what is the angular speed Ω of the assembly about the vertical axis passing through the apex of the cone?',
    options: ['v / (2a)', 'v / (5a)', 'v / (√24 a)', '2v / (5a)'],
    correctIndex: 1,
    diagramUrl: '/assets/mahadanob/test02/q1.png',
    diagramAlt: 'Two circular discs fixed to a massless rod rolling on a horizontal plane (Fig. 1)',
    solution:
      'By similar triangles, the distance along the rod from the cone apex O to the centre C₁ of the smaller disc is d = l = √24 a (since a/d = 2a/(d + l) ⇒ d = l). Because the radius C₁P₁ = a is perpendicular to the rod OC₁, the distance along the table from O to the contact point P₁ is R₁ = √(l² + a²) = √(24a² + a²) = 5a. Hence the angular speed about the vertical axis is Ω = v / R₁ = v / (5a).'
  },
  {
    index: 2,
    section: 'A',
    topic: 'Capacitance',
    question:
      'Two semicircular parallel conducting plates of radius R are separated by a small distance d. A dielectric slab of dielectric constant K fills a sector of central angle θ (0 < θ < π), while the remaining sector (π − θ) contains air. What is the equivalent capacitance of the system?',
    options: [
      '[ε₀ R² / (2d)] [π + (K − 1)θ]',
      '[ε₀ R² / d] [π + Kθ]',
      '[ε₀ R² / (2d)] [Kπ − (K − 1)θ]',
      '[ε₀ R² / (2d)] [π + Kθ]'
    ],
    correctIndex: 0,
    diagramUrl: '/assets/mahadanob/test02/q2.png',
    diagramAlt: 'Semicircular parallel conducting plates of radius R with a dielectric sector of angle theta',
    solution:
      'Both sectors experience the same potential difference, so they act as two capacitors in parallel. Sector 1 (dielectric, area ½R²θ): C₁ = Kε₀(½R²θ)/d. Sector 2 (air, area ½R²(π − θ)): C₂ = ε₀(½R²(π − θ))/d. Adding gives C = C₁ + C₂ = [ε₀R²/(2d)][π + (K − 1)θ].'
  },
  {
    index: 3,
    section: 'A',
    topic: 'Electrostatics',
    question:
      'A very long solid non-conducting cylinder of radius R carries a uniform volume charge density ρ. A long cylindrical cavity of radius R/2 is cut parallel to the axis such that its surface touches the outer surface of the cylinder (centre-to-centre distance R/2). What is the magnitude of the electric field inside the cavity?',
    options: ['ρR / (2ε₀)', 'ρR / (4ε₀)', 'ρR / (8ε₀)', 'Zero'],
    correctIndex: 1,
    diagramUrl: '/assets/mahadanob/test02/q3.png',
    diagramAlt: 'Cross-section of charged solid cylinder of radius R with cylindrical cavity of radius R/2',
    solution:
      'By superposition, treat the system as a full cylinder of density +ρ plus a smaller cylinder of density −ρ centred at displacement OO⃗′ (|OO⃗′| = R/2). Inside the cavity, E⃗ = (ρ/2ε₀)r⃗ − (ρ/2ε₀)(r⃗ − OO⃗′) = (ρ/2ε₀)OO⃗′. Thus the field is uniform with magnitude E = (ρ/2ε₀)(R/2) = ρR / (4ε₀).'
  },
  {
    index: 4,
    section: 'A',
    topic: 'Capacitance',
    question:
      'A parallel-plate capacitor consists of two identical square conducting plates of side L. One plate is tilted relative to the other by a very small angle θ (such that Lθ ≪ d), where d is the minimum separation along one edge. Up to first order in θ, what is the capacitance?',
    options: [
      '(ε₀ L² / d) (1 − Lθ / 2d)',
      '(ε₀ L² / d) (1 + Lθ / 2d)',
      '(ε₀ L² / d) (1 − Lθ / d)',
      '(ε₀ L² / d) (1 − θ / d)'
    ],
    correctIndex: 0,
    diagramUrl: '/assets/mahadanob/test02/q4.png',
    diagramAlt: 'Two square parallel plates tilted at a small angle theta with edge length L',
    solution:
      'Consider a strip of width dx and area L dx at distance x from the narrow edge, where separation is d + x tan θ ≈ d + xθ. Integrating in parallel gives C = ∫₀^L [ε₀L dx / (d + xθ)] = (ε₀L/θ) ln(1 + Lθ/d). Using ln(1 + u) ≈ u − u²/2 yields C ≈ (ε₀L²/d)(1 − Lθ/2d).'
  },
  {
    index: 5,
    section: 'A',
    topic: 'Electromagnetic Induction',
    question:
      'Two smooth parallel conducting rails separated by width l are inclined at an angle θ to the horizontal and connected at their lower ends by a resistance R. A uniform vertical upward magnetic field B pervades the region. A conducting rod of mass m slides down the rails from rest. What is its terminal velocity?',
    options: [
      '(mg R sin θ) / (B² l² cos² θ)',
      '(mg R cos θ) / (B² l² sin² θ)',
      '(mg R tan θ) / (B² l²)',
      '(mg R) / (B² l² cos θ)'
    ],
    correctIndex: 0,
    diagramUrl: '/assets/mahadanob/test02/q5.png',
    diagramAlt: 'Conducting rod sliding down inclined parallel rails in a vertical magnetic field B',
    solution:
      'The magnetic field component perpendicular to the plane of the rails is B cos θ, so induced emf ε = Blv cos θ and current I = Blv cos θ / R. The horizontal magnetic force F_m = BIl has an upward component along the incline equal to F_m cos θ = B²l²v cos²θ / R. At terminal speed, mg sin θ = B²l²v_T cos²θ / R ⇒ v_T = (mgR sin θ) / (B²l² cos²θ).'
  },
  {
    index: 6,
    section: 'A',
    topic: 'Work, Energy & Power',
    question:
      'A uniform flexible chain of mass M and length L rests on a smooth horizontal table such that a fraction (1/n) of its total length hangs vertically over the edge. How much work is required to slowly pull the hanging portion completely back onto the table?',
    options: ['MgL / (2n²)', 'MgL / n²', 'MgL / (2n)', 'MgL / n'],
    correctIndex: 0,
    diagramUrl: '/assets/mahadanob/test02/q6.png',
    diagramAlt: 'Uniform flexible chain of length L resting on a horizontal table with part hanging over the edge',
    solution:
      'The hanging portion has mass m_h = M/n and length L_h = L/n. Its centre of mass lies at a depth h_cm = L_h / 2 = L / (2n) below the tabletop. Therefore, the minimum work required is W = m_h g h_cm = (M/n) · g · (L/2n) = MgL / (2n²).'
  },
  {
    index: 7,
    section: 'A',
    topic: 'Electrostatics',
    question:
      'A thin non-conducting spherical shell of radius R carries a non-uniform surface charge density σ(θ) = σ₀ cos θ, where θ is the polar angle measured from the +z axis. What is the magnitude of the electric field at the centre of the shell?',
    options: ['Zero', 'σ₀ / (2ε₀)', 'σ₀ / (3ε₀)', 'σ₀ / (4ε₀)'],
    correctIndex: 2,
    diagramUrl: '/assets/mahadanob/test02/q7.png',
    diagramAlt: 'Thin non-conducting spherical shell with polar angle theta marked',
    solution:
      'Take a circular ring element at angle θ with charge dq = (σ₀ cos θ)(2πR² sin θ dθ). By symmetry, only the z-component survives at the centre: dE_z = −[dq / (4πε₀R²)] cos θ = −(σ₀ / 2ε₀) cos²θ sin θ dθ. Integrating from θ = 0 to π gives E_z = −(σ₀ / 2ε₀)(2/3) = −σ₀ / (3ε₀). Magnitude is σ₀ / (3ε₀).'
  },

  // ================= SECTION B: Numerical Value Type (+4 / 0) =================
  {
    index: 8,
    section: 'B',
    topic: 'Ray Optics',
    question:
      'A car moves directly toward a stationary convex mirror of focal length f = 20 cm at a constant speed of u_speed = 10 m/s. When the car is at a distance of 60 cm from the mirror, the magnitude of the acceleration of its image is 125/N m/s². Find the integer N.',
    correctNumeric: 8,
    numericTolerance: 0.05,
    unitLabel: 'N =',
    solution:
      'Using SI units: f = +0.2 m, u = −0.6 m, du/dt = +10 m/s, d²u/dt² = 0. From 1/v + 1/u = 1/f, v/u = f/(u − f), so v_img = dv/dt = −[f/(u − f)]²(du/dt). Differentiating again gives a_img = 2f²(du/dt)² / (u − f)³ = 2(0.04)(100) / (−0.8)³ = 8 / (−0.512) = −125/8 m/s². Magnitude is 125/8 m/s², so N = 8.'
  },
  {
    index: 9,
    section: 'B',
    topic: 'Current Electricity & Capacitors',
    question:
      'A 12 V DC battery is connected in series with a 2 Ω resistor, a 4 Ω resistor (with a 2 μF capacitor connected in parallel across it), and a 6 Ω resistor (with a 4 μF capacitor connected in parallel across it). Find the steady-state charge Q (in μC) stored on the 4 μF capacitor.',
    correctNumeric: 24,
    numericTolerance: 0.05,
    unitLabel: 'Q (μC) =',
    diagramUrl: '/assets/mahadanob/test02/q9.png',
    diagramAlt: 'Electrical RC circuit diagram from the question sheet',
    solution:
      'At steady state, both capacitors behave as open circuits. Total loop resistance = 2 + 4 + 6 = 12 Ω, so steady current I = 12 V / 12 Ω = 1 A. Voltage across the 6 Ω resistor is V = I × 6 = 6 V. Thus charge on the 4 μF capacitor is Q = C × V = 4 μF × 6 V = 24 μC.'
  },
  {
    index: 10,
    section: 'B',
    topic: 'Laws of Motion',
    question:
      'A wedge of mass M = 4 kg and angle θ = 30° rests on a smooth horizontal floor. A block of mass m₁ = 6 kg lies on its smooth inclined face and is tied via a light string over a frictionless pulley at the apex to a vertically hanging block m₂. Find the tension T (in N) in the string when the system remains in static equilibrium. (Take g = 10 m/s²)',
    correctNumeric: 30,
    numericTolerance: 0.05,
    unitLabel: 'T (N) =',
    diagramUrl: '/assets/mahadanob/test02/q10.png',
    diagramAlt: 'Wedge of mass M and angle theta with pulley and two blocks on a horizontal floor',
    solution:
      'At equilibrium (a = 0), force balance along the smooth incline gives T = m₁ g sin 30° = 6 × 10 × 0.5 = 30 N (requiring m₂ = 3 kg). Checking horizontal force on the wedge: N₁ sin 30° = (60 cos 30°)(0.5) = 15√3 N right, balanced by T cos 30° = 30(√3/2) = 15√3 N left.'
  }
];
