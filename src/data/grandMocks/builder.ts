import {
  DifficultyLevel,
  GrandMockFormat,
  GrandMockQuestion,
  GrandMockSource
} from '../../types/physitry';

export interface RawGrandMockQ {
  chapterId: string;
  chapterTag: string;
  classLevel: 11 | 12;
  source: GrandMockSource;
  difficulty: DifficultyLevel;
  format: GrandMockFormat;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  solution: string;
}

// Required Grand Mock blueprint:
// Total: 45 | Class 11: 23, Class 12: 22
// Chapters: all 28 present (1 <= count <= 3)
// Sources: 12 NCERT, 7 Exemplar, 10 NEET PYQ, 9 JEE Main PYQ, 7 JEE Advanced PYQ
// Difficulty: 13 Easy, 20 Medium, 12 Hard

export function assembleGrandMock(mockNumber: number, items: RawGrandMockQ[]): GrandMockQuestion[] {
  return items.map((item, idx) => ({
    id: `gm${String(mockNumber).padStart(3, '0')}-q${String(idx + 1).padStart(2, '0')}`,
    mockNumber,
    index: idx + 1,
    classLevel: item.classLevel,
    chapterId: item.chapterId,
    chapterTag: item.chapterTag,
    source: item.source,
    difficulty: item.difficulty,
    format: item.format,
    question: item.question,
    options: item.options,
    correctIndex: item.correctIndex,
    solution: item.solution
  }));
}

export const GRAND_MOCK_BLUEPRINT = {
  total: 45,
  class11: 23,
  class12: 22,
  durationMinutes: 60,
  maxMarks: 180,
  sources: {
    NCERT: 12,
    Exemplar: 7,
    'NEET PYQ': 10,
    'JEE Main PYQ': 9,
    'JEE Advanced PYQ': 7
  } as Record<GrandMockSource, number>,
  difficulties: {
    Easy: 13,
    Medium: 20,
    Hard: 12
  } as Record<DifficultyLevel, number>
};
