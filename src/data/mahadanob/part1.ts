import { MahadanobQuestion } from './types';

// Q1–Q45: Physics (Mathematical Tools, Vectors)
export const MAHADANOB_PART_1: MahadanobQuestion[] = [
  {
    index: 1,
    subject: 'Physics',
    question: 'If 2x − x⁵ + y² − y = 0, find the value of dy/dx at x = 0.',
    options: ['1', '2', '−2', 'Both option 2 and 3'],
    correctIndex: 3,
    solution: 'At x = 0, y² − y = 0 gives y = 0 or y = 1. Differentiating: 2 − 5x⁴ + (2y − 1)(dy/dx) = 0 ⇒ dy/dx = (5x⁴ − 2)/(2y − 1). At (0, 0), dy/dx = 2; at (0, 1), dy/dx = −2. So both 2 and −2.'
  },
  {
    index: 2,
    subject: 'Physics',
    question: 'Find the sum of the infinite series: 27 + 9 + 3 + 1 + 1/3 + … ∞',
    options: ['81/4', '81', '81/2', '27/2'],
    correctIndex: 2,
    solution: 'This is an infinite GP with first term a = 27 and common ratio r = 1/3. S_∞ = a/(1 − r) = 27/(2/3) = 81/2.'
  },
  {
    index: 3,
    subject: 'Physics',
    question: 'Find ∫₀^(π/2) (sin θ + cos θ) dθ.',
    options: ['1', '0', '2', '−1'],
    correctIndex: 2,
    solution: '[−cos θ + sin θ]₀^(π/2) = (0 + 1) − (−1 + 0) = 2.'
  },
  {
    index: 4,
    subject: 'Physics',
    question: 'What is the value of the expression sin(25°) / cos(65°)?',
    options: ['0', '1', 'tan(25°)', 'sec(65°)'],
    correctIndex: 1,
    solution: 'Since cos(65°) = cos(90° − 25°) = sin(25°), the ratio sin(25°)/cos(65°) = 1.'
  },
  {
    index: 5,
    subject: 'Physics',
    question: 'If y = −x² + 4x + 5, what is the maximum value of y?',
    options: ['2', '5', '9', '1'],
    correctIndex: 2,
    solution: 'dy/dx = −2x + 4 = 0 ⇒ x = 2 (d²y/dx² = −2 < 0). Thus y_max = −4 + 8 + 5 = 9.'
  },
  {
    index: 6,
    subject: 'Physics',
    question: 'If y = 6√x, then the graph between x and y² (for x ≥ 0) is a:',
    options: ['circle', 'straight line', 'parabola', 'hyperbola'],
    correctIndex: 1,
    solution: 'Squaring gives y² = 36x. Plotting y² on the vertical axis against x on the horizontal axis gives a straight line through the origin.'
  },
  {
    index: 7,
    subject: 'Physics',
    question: 'The area of a parallelogram whose adjacent sides are represented by the vectors A⃗ = (2î + 3ĵ) and B⃗ = (î + 4ĵ) will be:',
    options: ['5 square units', '11 square units', '8 square units', '12 square units'],
    correctIndex: 0,
    solution: 'Area = |A⃗ × B⃗| = |(2)(4) − (3)(1)| = |8 − 3| = 5 square units.'
  },
  {
    index: 8,
    subject: 'Physics',
    question: 'If A⃗ = 4î + 5ĵ and B⃗ = 2î − ĵ, what angle does the vector (A⃗ + B⃗) make with the positive x-axis?',
    options: ['tan⁻¹(2/3)', 'tan⁻¹(3/2)', 'tan⁻¹(4)', '45°'],
    correctIndex: 0,
    solution: 'A⃗ + B⃗ = 6î + 4ĵ. Therefore tan θ = y/x = 4/6 = 2/3 ⇒ θ = tan⁻¹(2/3).'
  },
  {
    index: 9,
    subject: 'Physics',
    question: 'If √3 |A⃗ × B⃗| = A⃗ · B⃗, find the angle between A⃗ and B⃗ (A and B are non-zero vectors).',
    options: ['0°', '30°', '45°', '90°'],
    correctIndex: 1,
    solution: '√3 AB sin θ = AB cos θ ⇒ tan θ = 1/√3 ⇒ θ = 30°.'
  },
  {
    index: 10,
    subject: 'Physics',
    question: 'If y = t² sin(t), then find the value of dy/dt.',
    options: ['t²cos(t) + 2tsin(t)', '2t cos(t)', '−t²cos(t) + 2tsin(t)', '2tsin(t)'],
    correctIndex: 0,
    solution: 'By product rule: dy/dt = t²(d/dt sin t) + (sin t)(d/dt t²) = t²cos(t) + 2tsin(t).'
  },
  {
    index: 11,
    subject: 'Physics',
    question: 'Approximate value of cos(2°) + sin(2°) is:',
    options: ['4°', 'π/50', 'π/90', '1 + π/90'],
    correctIndex: 3,
    solution: 'For small θ in radians, 2° = 2π/180 = π/90 rad. Thus cos(2°) ≈ 1 and sin(2°) ≈ π/90, so sum ≈ 1 + π/90.'
  },
  {
    index: 12,
    subject: 'Physics',
    question: 'A vector P⃗ has a magnitude of 20 units. It is directed along a line that makes an angle of 60° with the y-axis, an angle of 60° with the z-axis, and an acute angle α with the x-axis. What is the vector P⃗?',
    options: ['10√2 î + 10ĵ + 10k̂', '10î + 10ĵ + 10k̂', '10√2 î + 10√2 ĵ + 10k̂', '10î + 10√2 ĵ + 10√2 k̂'],
    correctIndex: 0,
    solution: 'cos²α + cos²60° + cos²60° = 1 ⇒ cos²α = 1 − 1/4 − 1/4 = 1/2 ⇒ cos α = 1/√2. Thus P⃗ = 20[(1/√2)î + (1/2)ĵ + (1/2)k̂] = 10√2 î + 10ĵ + 10k̂.'
  },
  {
    index: 13,
    subject: 'Physics',
    question: 'Consider the parabola y = 2x² as shown in the figure. The shaded area is:',
    imageUrl: '/assets/mahadanob/q13.png',
    imageAlt: 'Parabola y = 2x² with shaded region from x = 0 to x = 1',
    options: ['1 Units', '1/3 Units', '1/2 Units', '2/3 Units'],
    correctIndex: 3,
    solution: 'Area = ∫₀¹ 2x² dx = [2x³/3]₀¹ = 2/3 square units.'
  },
  {
    index: 14,
    subject: 'Physics',
    question: 'If y = (1/(z + 1))², find dy/dz.',
    options: ['−2(z + 1)⁻³', '(−1/2)(z + 1)³', '−2(z + 1)⁻¹', '(−1/2)(z + 1)'],
    correctIndex: 0,
    solution: 'y = (z + 1)⁻² ⇒ dy/dz = −2(z + 1)⁻³. (Note: the printed paper shows dz/dy as a typo for dy/dz.)'
  },
  {
    index: 15,
    subject: 'Physics',
    question: 'The value of λ for which the two vectors a⃗ = 5î + λĵ + k̂ and b⃗ = î − 2ĵ + k̂ are perpendicular to each other is:',
    options: ['2', '−2', '3', '−3'],
    correctIndex: 2,
    solution: 'For perpendicular vectors, a⃗ · b⃗ = 0 ⇒ 5(1) + λ(−2) + 1(1) = 0 ⇒ 6 − 2λ = 0 ⇒ λ = 3.'
  },
  {
    index: 16,
    subject: 'Physics',
    question: 'Given two vectors P⃗ = 3î + ĵ − 2k̂ and Q⃗ = −î + 2ĵ + k̂, which vector R⃗ should be added to their sum so that the resultant is a unit vector along the negative y-axis?',
    options: ['−2î − 4ĵ + k̂', '2î + 4ĵ − k̂', '−2î + 4ĵ + k̂', '−2î − 2ĵ + k̂'],
    correctIndex: 0,
    solution: 'P⃗ + Q⃗ = 2î + 3ĵ − k̂. Setting P⃗ + Q⃗ + R⃗ = −ĵ gives R⃗ = −ĵ − (2î + 3ĵ − k̂) = −2î − 4ĵ + k̂.'
  },
  {
    index: 17,
    subject: 'Physics',
    question: 'If û is a unit vector, then the numerical value of (û · û) + |û × û| is:',
    options: ['0', '1', '2', '√2'],
    correctIndex: 1,
    solution: 'û · û = 1 and |û × û| = 0, so their sum is 1.'
  },
  {
    index: 18,
    subject: 'Physics',
    question: 'If A⃗ = 2î + ĵ + k̂, then the unit vector:',
    options: [
      'orthogonal to A⃗ is (ĵ + k̂)/√2',
      'parallel to A⃗ is (ĵ + k̂)/√2',
      'orthogonal to A⃗ is (k̂ − ĵ)/√2',
      'parallel to A⃗ is (k̂ − ĵ)/√2'
    ],
    correctIndex: 2,
    solution: 'Check dot product with (k̂ − ĵ)/√2: (2î + ĵ + k̂)·(−ĵ + k̂)/√2 = (−1 + 1)/√2 = 0, and its magnitude is 1. Hence it is orthogonal to A⃗.'
  },
  {
    index: 19,
    subject: 'Physics',
    question: 'Resultant of vector a⃗ and b⃗ (at 60° as shown) is having magnitude √7 |b⃗|, then the value of |b⃗|/|a⃗| is:',
    imageUrl: '/assets/mahadanob/q19.png',
    imageAlt: 'Vectors a and b making an angle of 60 degrees',
    options: ['1/2', '1', '2', '3'],
    correctIndex: 0,
    solution: 'a² + b² + 2ab cos 60° = 7b² ⇒ a² + ab − 6b² = 0 ⇒ (a + 3b)(a − 2b) = 0 ⇒ a = 2b ⇒ b/a = 1/2.'
  },
  {
    index: 20,
    subject: 'Physics',
    question: 'The curve given by the equation y = 4x − 2 is:',
    imageUrl: '/assets/mahadanob/q20.png',
    imageAlt: 'Four straight-line graph options (1) to (4)',
    options: ['Graph (1)', 'Graph (2)', 'Graph (3)', 'Graph (4)'],
    correctIndex: 3,
    solution: 'y = 4x − 2 is a straight line with positive slope (+4) and negative y-intercept (−2), which corresponds to Graph (4).'
  },
  {
    index: 21,
    subject: 'Physics',
    question: 'The equation of line making an angle 135° with positive x-axis in anticlockwise direction and passing through a point (2, 3) will be:',
    options: ['y = x − 5', 'y − x = 1', 'y = −x + 5', 'y − x = 5'],
    correctIndex: 2,
    solution: 'Slope m = tan 135° = −1. Using y − 3 = −1(x − 2) gives y = −x + 5.'
  },
  {
    index: 22,
    subject: 'Physics',
    question: 'Match List-I with List-II and choose the correct answer from the options given below:',
    imageUrl: '/assets/mahadanob/q22.png',
    imageAlt: 'Match List-I vector equations with List-II vector triangles',
    options: [
      'A-IV, B-I, C-III, D-II',
      'A-IV, B-III, C-I, D-II',
      'A-I, B-IV, C-II, D-III',
      'A-III, B-II, C-IV, D-I'
    ],
    correctIndex: 1,
    solution: 'By triangle law: (IV) A⃗ + B⃗ = C⃗ ⇒ C⃗ − A⃗ − B⃗ = 0 (A-IV); (III) C⃗ + B⃗ = A⃗ ⇒ A⃗ − C⃗ − B⃗ = 0 (B-III); (I) A⃗ + C⃗ = B⃗ ⇒ B⃗ − A⃗ − C⃗ = 0 (C-I); (II) A⃗ + B⃗ + C⃗ = 0 ⇒ A⃗ + B⃗ = −C⃗ (D-II).'
  },
  {
    index: 23,
    subject: 'Physics',
    question: 'In a right-angled triangle △ABC (∠B = 90°), if sin A · cos C = 16/25, then the value of tan C is:',
    options: ['3/4', '4/3', '1/2', '1/√3'],
    correctIndex: 0,
    solution: 'Since A + C = 90°, sin A = cos C. Thus cos²C = 16/25 ⇒ cos C = 4/5 and sin C = 3/5 ⇒ tan C = 3/4.'
  },
  {
    index: 24,
    subject: 'Physics',
    question: 'Let C⃗ = A⃗ + B⃗, then:',
    options: [
      '|C⃗| is always greater than |A⃗|',
      'It is possible to have |C⃗| < |A⃗| and |C⃗| < |B⃗|',
      '|C⃗| is always equal to |A⃗| + |B⃗|',
      '|C⃗| is never equal to |A⃗| + |B⃗|'
    ],
    correctIndex: 1,
    solution: 'When the angle between two vectors is sufficiently obtuse (e.g., equal magnitudes at >120°), their resultant magnitude can be smaller than both individual magnitudes.'
  },
  {
    index: 25,
    subject: 'Physics',
    question: 'If log₅(x − 1) + log₅(x − 2) = log₅ 12, then find the value of x.',
    options: ['3', '4', '5', '6'],
    correctIndex: 2,
    solution: '(x − 1)(x − 2) = 12 ⇒ x² − 3x − 10 = 0 ⇒ (x − 5)(x + 2) = 0. Since x > 2, x = 5.'
  },
  {
    index: 26,
    subject: 'Physics',
    question: 'Two vectors are given as A⃗ = 2î − ĵ + 2k̂ and B⃗ = −î − 2ĵ + 2k̂. Find a unit vector R̂ in the direction of the resultant vector 3A⃗ − 2B⃗.',
    options: [
      '(8î + ĵ + 2k̂)/√69',
      '(8î − ĵ + 2k̂)/√69',
      '(8î − ĵ − 2k̂)/√69',
      '(−8î − ĵ − 2k̂)/√69'
    ],
    correctIndex: 0,
    solution: '3A⃗ − 2B⃗ = (6î − 3ĵ + 6k̂) − (−2î − 4ĵ + 4k̂) = 8î + ĵ + 2k̂. Magnitude = √(64 + 1 + 4) = √69.'
  },
  {
    index: 27,
    subject: 'Physics',
    question: 'For non-zero vectors a⃗ and b⃗, the equality |a⃗ + b⃗| = |a⃗ − b⃗| is always valid if:',
    options: [
      'a⃗ ⊥ b⃗',
      'a⃗ is parallel to b⃗ and in the same direction',
      'a⃗ is parallel to b⃗ and in the opposite direction',
      '|a⃗| = |b⃗|'
    ],
    correctIndex: 0,
    solution: 'Squaring both sides gives a² + b² + 2a⃗·b⃗ = a² + b² − 2a⃗·b⃗ ⇒ a⃗·b⃗ = 0 ⇒ a⃗ ⊥ b⃗.'
  },
  {
    index: 28,
    subject: 'Physics',
    question: 'If A⃗ and B⃗ are two vectors that satisfy the relation A⃗ · B⃗ = |A⃗ × B⃗|, then the value of |A⃗ − B⃗| will be:',
    options: [
      '√(A² + B² − √2 AB)',
      '√(A² + B²)',
      '√(A² + B² + 2AB)',
      '√(A² + B² + √2 AB)'
    ],
    correctIndex: 0,
    solution: 'AB cos θ = AB sin θ ⇒ θ = 45°. Then |A⃗ − B⃗| = √(A² + B² − 2AB cos 45°) = √(A² + B² − √2 AB).'
  },
  {
    index: 29,
    subject: 'Physics',
    question: 'Find the area bounded by the curve y = 2x² − 4x + 6, the x-axis, and the lines from x = 2 to x = 4.',
    options: ['28/3', '76/3', '78/3', '64/3'],
    correctIndex: 1,
    solution: '∫₂⁴ (2x² − 4x + 6) dx = [2x³/3 − 2x² + 6x]₂⁴ = (128/3 − 32 + 24) − (16/3 − 8 + 12) = 112/3 − 12 = 76/3.'
  },
  {
    index: 30,
    subject: 'Physics',
    question: 'Area under the curve y = e^(2x) from x = ln 3 to x = ln 5 is:',
    options: ['6 sq. units', '7 sq. units', '8 sq. units', '9 sq. units'],
    correctIndex: 2,
    solution: '∫_(ln 3)^(ln 5) e^(2x) dx = [e^(2x)/2]_(ln 3)^(ln 5) = (25 − 9)/2 = 8 sq. units.'
  },
  {
    index: 31,
    subject: 'Physics',
    question: 'For acute angle θ, if tan θ = 3/4, then the value of sin 2θ − cos 2θ is:',
    options: ['31/25', '17/25', '24/25', '7/25'],
    correctIndex: 1,
    solution: 'sin θ = 3/5, cos θ = 4/5. sin 2θ = 24/25 and cos 2θ = 16/25 − 9/25 = 7/25. Difference = 17/25.'
  },
  {
    index: 32,
    subject: 'Physics',
    question: 'If x = sin θ − cos θ, find (d²x/dθ²)² + (dx/dθ)².',
    options: ['1', '2', '−1', '0'],
    correctIndex: 1,
    solution: 'dx/dθ = cos θ + sin θ and d²x/dθ² = −sin θ + cos θ. Sum of squares = (cos θ − sin θ)² + (cos θ + sin θ)² = 2(sin²θ + cos²θ) = 2.'
  },
  {
    index: 33,
    subject: 'Physics',
    question: 'If the roots of a quadratic equation are 4 and −2, then the correct quadratic equation is:',
    options: ['x² + 2x − 8 = 0', 'x² − 2x − 8 = 0', 'x² − 4x + 2 = 0', 'x² + 4x − 2 = 0'],
    correctIndex: 1,
    solution: 'Sum of roots = 4 + (−2) = 2, product = 4(−2) = −8 ⇒ x² − 2x − 8 = 0.'
  },
  {
    index: 34,
    subject: 'Physics',
    question: 'Find the approximate value of √0.23.',
    options: ['0.42', '0.44', '0.46', '0.48'],
    correctIndex: 3,
    solution: '√(0.25 − 0.02) ≈ 0.5 − 0.02/(2 × 0.5) = 0.5 − 0.02 = 0.48.'
  },
  {
    index: 35,
    subject: 'Physics',
    question: 'The equation of the line making an angle 45° with the positive x-axis in anti-clockwise direction and passing through the point (−1, 2) is:',
    options: ['y = −x − 3', 'y = x + 3', 'y − x = −3', 'y + x = 3'],
    correctIndex: 1,
    solution: 'Slope m = tan 45° = 1. y − 2 = 1(x + 1) ⇒ y = x + 3.'
  },
  {
    index: 36,
    subject: 'Physics',
    question: 'What is the value of (cos 40° cos 20°) − (sin 40° sin 20°)?',
    options: ['1/2', '√3/2', '1/√2', '1'],
    correctIndex: 0,
    solution: 'Using cos(A + B) = cos A cos B − sin A sin B, this equals cos(40° + 20°) = cos 60° = 1/2.'
  },
  {
    index: 37,
    subject: 'Physics',
    question: 'Find the scalar projection of vector A⃗ on vector B⃗, where A⃗ = î + ĵ + k̂ and B⃗ = 4î + 3ĵ + 5k̂.',
    options: ['10/(5√2) unit', '11/(5√2) unit', '12/(5√2) unit', '13/(5√2) unit'],
    correctIndex: 2,
    solution: 'Scalar projection = (A⃗ · B⃗)/|B⃗| = (4 + 3 + 5)/√(16 + 9 + 25) = 12/√50 = 12/(5√2) unit.'
  },
  {
    index: 38,
    subject: 'Physics',
    question: 'If y = (ln x)² / x for x > 0, then dy/dx equals:',
    options: [
      '(2ln x − (ln x)²)/x²',
      '(2ln x + (ln x)²)/x²',
      '((ln x)² − 2ln x)/x²',
      '(2 − ln x)/x²'
    ],
    correctIndex: 0,
    solution: 'By quotient rule: dy/dx = [x · 2(ln x)/x − (ln x)²(1)] / x² = [2ln x − (ln x)²] / x².'
  },
  {
    index: 39,
    subject: 'Physics',
    question: 'Which term of series 3, 5, 7, 9, … is 101?',
    options: ['46', '48', '50', '52'],
    correctIndex: 2,
    solution: 'AP with a = 3, d = 2: 3 + (n − 1)2 = 101 ⇒ 2(n − 1) = 98 ⇒ n = 50.'
  },
  {
    index: 40,
    subject: 'Physics',
    question: 'Let A⃗ and B⃗ be two vectors as shown (with angle 120° between A⃗ and −B⃗). Find the angle β between vector A⃗ and the resultant vector (A⃗ − B⃗).',
    imageUrl: '/assets/mahadanob/q40.png',
    imageAlt: 'Vector diagram showing A, B, -B, angle 120 degrees, and resultant angle beta',
    options: [
      'tan⁻¹(√3 B / (2A − B))',
      'tan⁻¹(B cos θ / (A − B sin θ))',
      'tan⁻¹(A / (0.7B))',
      'tan⁻¹(−B / (2A − B√3))'
    ],
    correctIndex: 0,
    solution: 'Here A⃗ − B⃗ = A⃗ + (−B⃗) with angle 120° between A⃗ and −B⃗. Thus tan β = (B sin 120°)/(A + B cos 120°) = (√3 B / 2)/(A − B/2) = √3 B/(2A − B).'
  },
  {
    index: 41,
    subject: 'Physics',
    question: 'The equation of a curve is given as y = x² + 2 − 3x. The curve intersects the x-axis at:',
    options: ['(1, 0)', '(2, 0)', 'Both options (1) and (2)', '(3, 0)'],
    correctIndex: 2,
    solution: 'Setting y = 0: x² − 3x + 2 = (x − 1)(x − 2) = 0 ⇒ x = 1 and x = 2.'
  },
  {
    index: 42,
    subject: 'Physics',
    question: 'Find a unit vector perpendicular to both î + ĵ − k̂ and −2î − 3ĵ + 5k̂.',
    options: [
      '(−2î + 3ĵ − k̂)/√14',
      '(2î − 3ĵ − k̂)/√14',
      '(2î + 3ĵ + k̂)/√14',
      '(2î + 3ĵ − k̂)/√14'
    ],
    correctIndex: 1,
    solution: 'Cross product = (5 − 3)î − (5 − 2)ĵ + (−3 + 2)k̂ = 2î − 3ĵ − k̂. Dividing by magnitude √(4 + 9 + 1) = √14 gives (2î − 3ĵ − k̂)/√14.'
  },
  {
    index: 43,
    subject: 'Physics',
    question: 'If velocity v varies with time t as v = 3t², then the graph between v and t² will be given as:',
    imageUrl: '/assets/mahadanob/q43.png',
    imageAlt: 'Four v versus t-squared graph options (1) to (4)',
    options: ['Graph (1)', 'Graph (2)', 'Graph (3)', 'Graph (4)'],
    correctIndex: 0,
    solution: 'Since v = 3(t²), v is directly proportional to t² (y = 3x), giving a straight line passing through the origin — Graph (1).'
  },
  {
    index: 44,
    subject: 'Physics',
    question: 'Simplify the following using binomial theorem: E = K[(1 + Δθ/θ₀)⁴ − 1], where Δθ << θ₀.',
    options: ['2KΔθ/θ₀', '4KΔθ/θ₀', '6KΔθ/θ₀', 'Data is insufficient.'],
    correctIndex: 1,
    solution: 'For Δθ << θ₀, (1 + Δθ/θ₀)⁴ ≈ 1 + 4Δθ/θ₀. Thus E ≈ K(4Δθ/θ₀) = 4KΔθ/θ₀.'
  },
  {
    index: 45,
    subject: 'Physics',
    question: 'Which of the following vector identities is false?',
    options: [
      'P⃗ + Q⃗ = Q⃗ + P⃗',
      'P⃗ × Q⃗ = Q⃗ × P⃗',
      'P⃗ · Q⃗ = Q⃗ · P⃗',
      'P⃗ × Q⃗ = −(Q⃗ × P⃗)'
    ],
    correctIndex: 1,
    solution: 'Vector (cross) product is anti-commutative: P⃗ × Q⃗ = −(Q⃗ × P⃗), so P⃗ × Q⃗ = Q⃗ × P⃗ is false.'
  }
];
