import { ChapterTestQuestion, DifficultyLevel, QuestionSource } from '../../types/physitry';

export interface QuestionBlueprint {
  concept: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  source?: QuestionSource;
  difficulty?: DifficultyLevel;
}

// Exact required distributions per 45-question chapter test
export const SOURCE_SLOTS: QuestionSource[] = [
  ...Array<QuestionSource>(15).fill('NCERT'),
  ...Array<QuestionSource>(8).fill('NCERT Exemplar'),
  ...Array<QuestionSource>(8).fill('NEET PYQ'),
  ...Array<QuestionSource>(8).fill('JEE Main PYQ'),
  ...Array<QuestionSource>(6).fill('JEE Advanced PYQ')
];

// Difficulty mix aligned to sources:
// Easy (15): 12 NCERT + 3 NEET PYQ
// Medium (20): 3 NCERT + 5 Exemplar + 5 NEET PYQ + 7 JEE Main PYQ
// Hard (10): 3 Exemplar + 1 JEE Main PYQ + 6 JEE Advanced PYQ
export const DIFFICULTY_BY_SOURCE_PLAN: DifficultyLevel[] = [
  // 15 NCERT (indices 0..14): 12 Easy, 3 Medium
  ...Array<DifficultyLevel>(12).fill('Easy'),
  ...Array<DifficultyLevel>(3).fill('Medium'),
  // 8 NCERT Exemplar (indices 15..22): 5 Medium, 3 Hard
  ...Array<DifficultyLevel>(5).fill('Medium'),
  ...Array<DifficultyLevel>(3).fill('Hard'),
  // 8 NEET PYQ (indices 23..30): 3 Easy, 5 Medium
  ...Array<DifficultyLevel>(3).fill('Easy'),
  ...Array<DifficultyLevel>(5).fill('Medium'),
  // 8 JEE Main PYQ (indices 31..38): 7 Medium, 1 Hard
  ...Array<DifficultyLevel>(7).fill('Medium'),
  'Hard',
  // 6 JEE Advanced PYQ (indices 39..44): 6 Hard
  ...Array<DifficultyLevel>(6).fill('Hard')
];

export function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function fmt(val: number, decimals = 2): string {
  if (!Number.isFinite(val)) return '0';
  if (Math.abs(val) >= 100 || Number.isInteger(val)) {
    return Number(val.toFixed(decimals)).toString();
  }
  return Number(val.toFixed(decimals)).toString();
}

export function numericMcq(
  rng: () => number,
  correct: number,
  unit: string,
  factors: number[] = [0.5, 2, 1.5, 0.75, 1.25, 0.25, 3],
  decimals = 2
): { options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3 } {
  const suffix = unit ? ` ${unit}` : '';
  const correctStr = `${fmt(correct, decimals)}${suffix}`;
  const seen = new Set<string>([correctStr]);
  const distractors: string[] = [];

  for (const f of factors) {
    if (distractors.length >= 3) break;
    const candidateVal = correct === 0 ? f : correct * f;
    const candidateStr = `${fmt(candidateVal, decimals)}${suffix}`;
    if (!seen.has(candidateStr)) {
      seen.add(candidateStr);
      distractors.push(candidateStr);
    }
  }

  let step = 1;
  while (distractors.length < 3) {
    const candidateVal = correct + step * (correct === 0 ? 1 : Math.max(0.5, Math.abs(correct) * 0.35));
    const candidateStr = `${fmt(candidateVal, decimals)}${suffix}`;
    if (!seen.has(candidateStr)) {
      seen.add(candidateStr);
      distractors.push(candidateStr);
    }
    step += 1;
  }

  const raw: string[] = [correctStr, distractors[0], distractors[1], distractors[2]];
  // Deterministic Fisher-Yates shuffle
  const order = [0, 1, 2, 3];
  for (let i = 3; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const options: [string, string, string, string] = [
    raw[order[0]],
    raw[order[1]],
    raw[order[2]],
    raw[order[3]]
  ];
  const correctIndex = order.indexOf(0) as 0 | 1 | 2 | 3;
  return { options, correctIndex };
}

export function textMcq(
  rng: () => number,
  correct: string,
  wrong1: string,
  wrong2: string,
  wrong3: string
): { options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3 } {
  const raw = [correct, wrong1, wrong2, wrong3];
  const order = [0, 1, 2, 3];
  for (let i = 3; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return {
    options: [raw[order[0]], raw[order[1]], raw[order[2]], raw[order[3]]],
    correctIndex: order.indexOf(0) as 0 | 1 | 2 | 3
  };
}

export type ChapterGeneratorFn = (
  slotIndex: number,
  source: QuestionSource,
  difficulty: DifficultyLevel,
  rng: () => number
) => QuestionBlueprint;

export function buildChapterQuestions(
  chapterId: string,
  authored: QuestionBlueprint[],
  generator: ChapterGeneratorFn
): {
  questions: ChapterTestQuestion[];
  sourceCounts: Record<QuestionSource, number>;
  difficultyCounts: Record<DifficultyLevel, number>;
} {
  const rng = mulberry32(hashSeed(chapterId));
  const questions: ChapterTestQuestion[] = [];

  for (let i = 0; i < 45; i++) {
    const source = SOURCE_SLOTS[i];
    const difficulty = DIFFICULTY_BY_SOURCE_PLAN[i];

    // Prefer authored question matching this slot index if available
    const bp = i < authored.length ? authored[i] : generator(i, source, difficulty, rng);

    questions.push({
      id: `${chapterId}-q${String(i + 1).padStart(2, '0')}`,
      chapterId,
      index: i + 1,
      source,
      difficulty,
      concept: bp.concept,
      question: bp.question,
      options: bp.options,
      correctIndex: bp.correctIndex,
      explanation: bp.explanation
    });
  }

  const sourceCounts: Record<QuestionSource, number> = {
    NCERT: 0,
    'NCERT Exemplar': 0,
    'NEET PYQ': 0,
    'JEE Main PYQ': 0,
    'JEE Advanced PYQ': 0
  };
  const difficultyCounts: Record<DifficultyLevel, number> = {
    Easy: 0,
    Medium: 0,
    Hard: 0
  };

  for (const q of questions) {
    sourceCounts[q.source] += 1;
    difficultyCounts[q.difficulty] += 1;
  }

  return { questions, sourceCounts, difficultyCounts };
}
