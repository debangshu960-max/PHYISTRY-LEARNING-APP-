export type ClassLevel = 11 | 12;

export type MainTab = 'home' | 'classes' | 'tests' | 'profile';

export type ChapterTab = 'lectures' | 'notes' | 'pyq' | 'formula';

export type TrackFilter = 'all' | '11' | '12' | 'formulas' | 'pyq';

export interface LectureItem {
  id: string;
  title: string;
  duration: string;
  instructor: string;
  topicTag: string;
  videoUrl?: string;
  keyTakeaways: string[];
}

export interface NoteSection {
  heading: string;
  points: string[];
}

export interface PyqItem {
  id: string;
  year: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: 'Easy' | 'Moderate' | 'Tricky';
}

export interface FormulaItem {
  id: string;
  name: string;
  equation: string;
  note: string;
}

export interface Chapter {
  id: string;
  classLevel: ClassLevel;
  number: number;
  title: string;
  unit: string;
  weightage: string;
  summary: string;
  totalQuestions: number;
  estimatedHours: string;
  lectures: LectureItem[];
  notes: NoteSection[];
  pyqs: PyqItem[];
  formulas: FormulaItem[];
}

export interface MockTest {
  id: string;
  title: string;
  subtitle: string;
  classScope: 'Class 11' | 'Class 12' | 'Full Syllabus';
  durationMinutes: number;
  marksPerCorrect: number;
  negativeMarks: number;
  difficulty: 'Foundation' | 'NEET Standard' | 'High Yield';
  questionIds: { chapterId: string; pyqId: string }[];
}

export interface MahadanobPhysicsAttemptRecord {
  id: string;
  score: number;
  maxScore: number;
  correct: number;
  wrong: number;
  skipped: number;
  accuracy: number;
  timeTakenSeconds: number;
  expectedPercentile: number;
  expectedRankRange: string;
  completedAt: string;
}

export interface MahadanobTest02AttemptRecord {
  id: string;
  score: number;
  maxScore: number;
  correct: number;
  wrong: number;
  skipped: number;
  accuracy: number;
  timeTakenSeconds: number;
  completedAt: string;
}

export interface MahadanobTest03AttemptRecord {
  id: string;
  score: number;
  maxScore: number;
  correct: number;
  wrong: number;
  skipped: number;
  accuracy: number;
  timeTakenSeconds: number;
  completedAt: string;
}

export interface MahadanobTest04AttemptRecord {
  id: string;
  score: number;
  maxScore: number;
  correct: number;
  wrong: number;
  skipped: number;
  accuracy: number;
  timeTakenSeconds: number;
  completedAt: string;
}

export interface StudentReview {
  id: string;
  name: string;
  classLabel: 'Class 11' | 'Class 12' | 'Dropper';
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  createdAt: string;
}

export interface UserProgress {
  streakDays: number;
  baseSolvedQuestions: number;
  solvedPyqIds: string[];
  completedLectureIds: string[];
  bookmarkedFormulaIds: string[];
  cityRank: number;
  mockHistory: MockAttempt[];
  grandMockHistory?: GrandMockAttempt[];
  mahadanobPhysicsHistory?: MahadanobPhysicsAttemptRecord[];
  mahadanobTest02History?: MahadanobTest02AttemptRecord[];
  mahadanobTest03History?: MahadanobTest03AttemptRecord[];
  mahadanobTest04History?: MahadanobTest04AttemptRecord[];
  studentReviews?: StudentReview[];
  dailyGoal: number;
  targetExamYear: number;
  remindersEnabled: boolean;
  soundEffects: boolean;
}

export type GrandMockSource =
  | 'NCERT'
  | 'Exemplar'
  | 'NEET PYQ'
  | 'JEE Main PYQ'
  | 'JEE Advanced PYQ';

export type GrandMockFormat =
  | 'Numerical'
  | 'Conceptual'
  | 'Statement'
  | 'Assertion-Reason'
  | 'Graph';

export interface GrandMockQuestion {
  id: string;
  mockNumber: number;
  index: number; // 1..45
  classLevel: ClassLevel;
  chapterId: string;
  chapterTag: string;
  source: GrandMockSource;
  difficulty: DifficultyLevel;
  format: GrandMockFormat;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  solution: string;
}

export interface GrandMockAttempt {
  id: string;
  mockNumber: number;
  score: number;
  maxScore: number;
  correct: number;
  wrong: number;
  skipped: number;
  accuracy: number;
  timeTakenSeconds: number;
  expectedPercentile: number;
  expectedRankRange: string;
  weakTopics: { chapterId: string; chapterTag: string; missed: number; total: number }[];
  completedAt: string;
}

export type QuestionSource =
  | 'NCERT'
  | 'NCERT Exemplar'
  | 'NEET PYQ'
  | 'JEE Main PYQ'
  | 'JEE Advanced PYQ';

export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';

export interface ChapterTestQuestion {
  id: string;
  chapterId: string;
  index: number; // 1..45
  source: QuestionSource;
  difficulty: DifficultyLevel;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  concept: string;
}

export interface ChapterTest {
  chapterId: string;
  classLevel: ClassLevel;
  chapterNumber: number;
  title: string;
  unit: string;
  durationMinutes: number;
  marksPerCorrect: number;
  negativeMarks: number;
  questions: ChapterTestQuestion[];
  sourceCounts: Record<QuestionSource, number>;
  difficultyCounts: Record<DifficultyLevel, number>;
}

export interface MockAttempt {
  id: string;
  testId: string;
  testTitle: string;
  score: number;
  maxScore: number;
  correct: number;
  wrong: number;
  unanswered: number;
  completedAt: string;
  isChapterTest?: boolean;
  chapterId?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  actionType: 'mock' | 'chapter' | 'formula';
  targetId?: string;
}
