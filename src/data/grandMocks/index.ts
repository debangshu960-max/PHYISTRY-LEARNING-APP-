import { GrandMockQuestion } from '../../types/physitry';
import { GRAND_MOCK_BLUEPRINT } from './builder';
import { GRAND_MOCK_1 } from './mock1';
import { GRAND_MOCK_2 } from './mock2';
import { GRAND_MOCK_3 } from './mock3';
import { GRAND_MOCK_4 } from './mock4';
import { GRAND_MOCK_5 } from './mock5';
import { GRAND_MOCK_6 } from './mock6';
import { GRAND_MOCK_7 } from './mock7';
import { GRAND_MOCK_8 } from './mock8';
import { GRAND_MOCK_9 } from './mock9';
import { GRAND_MOCK_10 } from './mock10';

export interface GrandMockSummary {
  mockNumber: number;
  title: string;
  totalQuestions: number;
  durationMinutes: number;
  maxMarks: number;
  isReady: boolean;
}

const GRAND_MOCK_BANK: Record<number, GrandMockQuestion[]> = {
  1: GRAND_MOCK_1,
  2: GRAND_MOCK_2,
  3: GRAND_MOCK_3,
  4: GRAND_MOCK_4,
  5: GRAND_MOCK_5,
  6: GRAND_MOCK_6,
  7: GRAND_MOCK_7,
  8: GRAND_MOCK_8,
  9: GRAND_MOCK_9,
  10: GRAND_MOCK_10
};

export const TOTAL_GRAND_MOCKS = 100;
export const READY_GRAND_MOCK_COUNT = Object.keys(GRAND_MOCK_BANK).length;

export const GRAND_MOCK_LIST: GrandMockSummary[] = Array.from(
  { length: TOTAL_GRAND_MOCKS },
  (_, idx) => {
    const mockNumber = idx + 1;
    return {
      mockNumber,
      title: `Grand Mock ${mockNumber}`,
      totalQuestions: GRAND_MOCK_BLUEPRINT.total,
      durationMinutes: GRAND_MOCK_BLUEPRINT.durationMinutes,
      maxMarks: GRAND_MOCK_BLUEPRINT.maxMarks,
      isReady: Boolean(GRAND_MOCK_BANK[mockNumber])
    };
  }
);

export function getGrandMockQuestions(mockNumber: number): GrandMockQuestion[] | null {
  return GRAND_MOCK_BANK[mockNumber] ?? null;
}

export { GRAND_MOCK_BLUEPRINT };
