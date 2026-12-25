import { CHAPTERS } from '../chapters';
import { ChapterTest } from '../../types/physitry';
import { CLASS11_GENERATORS } from './class11Tests';
import { CLASS12_GENERATORS } from './class12Tests';
import { buildChapterQuestions } from './types';

const GENERATORS = {
  ...CLASS11_GENERATORS,
  ...CLASS12_GENERATORS
};

const CACHE = new Map<string, ChapterTest>();

export function getChapterTest(chapterId: string): ChapterTest | null {
  if (CACHE.has(chapterId)) {
    return CACHE.get(chapterId)!;
  }
  const chapter = CHAPTERS.find((c) => c.id === chapterId);
  const generator = GENERATORS[chapterId];
  if (!chapter || !generator) return null;

  const built = buildChapterQuestions(chapterId, [], generator);

  const test: ChapterTest = {
    chapterId: chapter.id,
    classLevel: chapter.classLevel,
    chapterNumber: chapter.number,
    title: chapter.title,
    unit: chapter.unit,
    durationMinutes: 60,
    marksPerCorrect: 4,
    negativeMarks: 1,
    questions: built.questions,
    sourceCounts: built.sourceCounts,
    difficultyCounts: built.difficultyCounts
  };

  CACHE.set(chapterId, test);
  return test;
}

export interface ChapterTestSummary {
  chapterId: string;
  classLevel: 11 | 12;
  chapterNumber: number;
  title: string;
  unit: string;
  totalQuestions: number;
  durationMinutes: number;
  maxMarks: number;
}

export const CHAPTER_TEST_SUMMARIES: ChapterTestSummary[] = CHAPTERS.map((ch) => ({
  chapterId: ch.id,
  classLevel: ch.classLevel,
  chapterNumber: ch.number,
  title: ch.title,
  unit: ch.unit,
  totalQuestions: 45,
  durationMinutes: 60,
  maxMarks: 180
}));

export const CHAPTER_TEST_BLUEPRINT = {
  sources: [
    { label: 'NCERT', count: 15 },
    { label: 'NCERT Exemplar', count: 8 },
    { label: 'NEET PYQ', count: 8 },
    { label: 'JEE Main PYQ', count: 8 },
    { label: 'JEE Advanced PYQ', count: 6 }
  ],
  difficulties: [
    { label: 'Easy', count: 15 },
    { label: 'Medium', count: 20 },
    { label: 'Hard', count: 10 }
  ]
};
