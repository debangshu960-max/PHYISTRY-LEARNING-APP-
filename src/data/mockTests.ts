import { AppNotification, MockTest } from '../types/physitry';

export const MOCK_TESTS: MockTest[] = [
  {
    id: 'mock-full-01',
    title: 'NEET 2025 Grand Mock #01',
    subtitle: 'Mixed Class 11 & 12 high-weightage problems',
    classScope: 'Full Syllabus',
    durationMinutes: 20,
    marksPerCorrect: 4,
    negativeMarks: 1,
    difficulty: 'NEET Standard',
    questionIds: [
      { chapterId: 'c11-01', pyqId: 'p-c11-01-1' },
      { chapterId: 'c11-06', pyqId: 'p-c11-06-1' },
      { chapterId: 'c11-07', pyqId: 'p-c11-07-1' },
      { chapterId: 'c11-09', pyqId: 'p-c11-09-1' },
      { chapterId: 'c11-11', pyqId: 'p-c11-11-1' },
      { chapterId: 'c12-01', pyqId: 'p-c12-01-1' },
      { chapterId: 'c12-03', pyqId: 'p-c12-03-1' },
      { chapterId: 'c12-07', pyqId: 'p-c12-07-1' },
      { chapterId: 'c12-09', pyqId: 'p-c12-09-1' },
      { chapterId: 'c12-14', pyqId: 'p-c12-14-1' }
    ]
  },
  {
    id: 'mock-c11-mech',
    title: 'Class 11 Mechanics Sprint',
    subtitle: 'Kinematics, NLM, Rotation, Gravitation & Fluids',
    classScope: 'Class 11',
    durationMinutes: 12,
    marksPerCorrect: 4,
    negativeMarks: 1,
    difficulty: 'High Yield',
    questionIds: [
      { chapterId: 'c11-02', pyqId: 'p-c11-02-1' },
      { chapterId: 'c11-03', pyqId: 'p-c11-03-1' },
      { chapterId: 'c11-04', pyqId: 'p-c11-04-1' },
      { chapterId: 'c11-05', pyqId: 'p-c11-05-1' },
      { chapterId: 'c11-06', pyqId: 'p-c11-06-2' },
      { chapterId: 'c11-08', pyqId: 'p-c11-08-1' }
    ]
  },
  {
    id: 'mock-c12-electro',
    title: 'Class 12 Electro & Modern Drill',
    subtitle: 'Charges, Capacitance, Current, Atoms & Nuclei',
    classScope: 'Class 12',
    durationMinutes: 12,
    marksPerCorrect: 4,
    negativeMarks: 1,
    difficulty: 'Foundation',
    questionIds: [
      { chapterId: 'c12-02', pyqId: 'p-c12-02-1' },
      { chapterId: 'c12-04', pyqId: 'p-c12-04-1' },
      { chapterId: 'c12-06', pyqId: 'p-c12-06-1' },
      { chapterId: 'c12-10', pyqId: 'p-c12-10-1' },
      { chapterId: 'c12-11', pyqId: 'p-c12-11-1' },
      { chapterId: 'c12-12', pyqId: 'p-c12-12-1' }
    ]
  },
  {
    id: 'mock-modern-fast',
    title: 'Rapid Fire: High ROI Chapters',
    subtitle: 'Zero-fluff revision of scoring NEET topics',
    classScope: 'Full Syllabus',
    durationMinutes: 10,
    marksPerCorrect: 4,
    negativeMarks: 1,
    difficulty: 'NEET Standard',
    questionIds: [
      { chapterId: 'c11-10', pyqId: 'p-c11-10-1' },
      { chapterId: 'c11-12', pyqId: 'p-c11-12-1' },
      { chapterId: 'c11-14', pyqId: 'p-c11-14-1' },
      { chapterId: 'c12-05', pyqId: 'p-c12-05-1' },
      { chapterId: 'c12-08', pyqId: 'p-c12-08-1' },
      { chapterId: 'c12-13', pyqId: 'p-c12-13-1' }
    ]
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'ny-2027',
    title: 'Happy New Year 2027! 🎉',
    body: 'Wishing every Physitry student great focus, high mock scores, and a dream NEET/JEE rank in 2027! — Debangshu Panda',
    time: 'Just now',
    unread: true,
    actionType: 'mock',
    targetId: 'mock-full-01'
  },
  {
    id: 'n1',
    title: 'NEET 2025 Grand Mock #01 is Live',
    body: 'Attempt 10 hand-picked high-weightage PYQs with +4 / −1 official marking.',
    time: '12 min ago',
    unread: true,
    actionType: 'mock',
    targetId: 'mock-full-01'
  },
  {
    id: 'n2',
    title: 'High-Yield Chapter Spotlight',
    body: 'System of Particles and Rotational Motion carries 3–4 questions every year.',
    time: '2 hrs ago',
    unread: true,
    actionType: 'chapter',
    targetId: 'c11-06'
  },
  {
    id: 'n3',
    title: 'Sunday Formula Sheet Updated',
    body: 'Review all Class 11 & 12 equations in one distraction-free formula view.',
    time: 'Today',
    unread: false,
    actionType: 'formula'
  }
];

export const CITY_LEADERBOARD = [
  { rank: 1, name: 'Aarav Sen', solved: 1840, accuracy: '94%' },
  { rank: 2, name: 'Meera Nair', solved: 1795, accuracy: '92%' },
  { rank: 3, name: 'Rohan Kulkarni', solved: 1742, accuracy: '91%' },
  { rank: 44, name: 'Ananya Das', solved: 1208, accuracy: '85%' },
  { rank: 45, name: 'You (Physitry Scholar)', solved: 1200, accuracy: '86%', isYou: true },
  { rank: 46, name: 'Siddharth Roy', solved: 1192, accuracy: '83%' }
];

export const FOUNDER_IMAGE = '/assets/aistudio/file_00000000d594720689f753aec5a61e61_4150a853.png';
export const HERO_BG_IMAGE = '/src/assets/images/hero_physics_bg_1798133243976.jpg';
