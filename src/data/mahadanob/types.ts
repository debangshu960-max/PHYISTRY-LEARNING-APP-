export type MahadanobSubject = 'Physics' | 'Chemistry' | 'Botany' | 'Zoology';

export interface MahadanobQuestion {
  index: number; // 1..180
  subject: MahadanobSubject;
  question: string;
  imageUrl?: string;
  imageAlt?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  solution: string;
}

export interface MahadanobAttempt {
  id: string;
  score: number;
  maxScore: number;
  correct: number;
  wrong: number;
  skipped: number;
  accuracy: number;
  timeTakenSeconds: number;
  completedAt: string;
  subjectBreakdown: Record<
    MahadanobSubject,
    { correct: number; wrong: number; skipped: number; score: number }
  >;
}

export const MAHADANOB_META = {
  id: 'mahadanob-rbt-01',
  title: 'MAHADANOB TEST',
  subtitle: 'Arjuna NEET (2027) · Rank Booster Test - 01',
  dateLabel: '28/06/2026',
  totalQuestions: 180,
  durationMinutes: 180,
  maxMarks: 720,
  marksPerCorrect: 4,
  negativeMarks: 1,
  topics: [
    { subject: 'Physics' as MahadanobSubject, topic: 'Mathematical Tools, Vectors' },
    { subject: 'Chemistry' as MahadanobSubject, topic: 'Some Basic Concepts of Chemistry' },
    { subject: 'Botany' as MahadanobSubject, topic: 'Cell - The Unit of Life' },
    { subject: 'Zoology' as MahadanobSubject, topic: 'Animal Kingdom' }
  ]
};
