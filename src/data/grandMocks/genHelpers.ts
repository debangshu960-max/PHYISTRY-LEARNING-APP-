import {
  DifficultyLevel,
  GrandMockFormat,
  GrandMockSource
} from '../../types/physitry';
import { RawGrandMockQ } from './builder';

export interface ChapterMeta {
  id: string;
  tag: string;
  classLevel: 11 | 12;
}

export const CHAPTER_META: Record<string, ChapterMeta> = {
  'c11-01': { id: 'c11-01', tag: 'Units & Measurements', classLevel: 11 },
  'c11-02': { id: 'c11-02', tag: 'Motion in a Straight Line', classLevel: 11 },
  'c11-03': { id: 'c11-03', tag: 'Motion in a Plane', classLevel: 11 },
  'c11-04': { id: 'c11-04', tag: 'Laws of Motion', classLevel: 11 },
  'c11-05': { id: 'c11-05', tag: 'Work, Energy & Power', classLevel: 11 },
  'c11-06': { id: 'c11-06', tag: 'Rotational Motion', classLevel: 11 },
  'c11-07': { id: 'c11-07', tag: 'Gravitation', classLevel: 11 },
  'c11-08': { id: 'c11-08', tag: 'Mechanical Properties of Solids', classLevel: 11 },
  'c11-09': { id: 'c11-09', tag: 'Mechanical Properties of Fluids', classLevel: 11 },
  'c11-10': { id: 'c11-10', tag: 'Thermal Properties of Matter', classLevel: 11 },
  'c11-11': { id: 'c11-11', tag: 'Thermodynamics', classLevel: 11 },
  'c11-12': { id: 'c11-12', tag: 'Kinetic Theory', classLevel: 11 },
  'c11-13': { id: 'c11-13', tag: 'Oscillations', classLevel: 11 },
  'c11-14': { id: 'c11-14', tag: 'Waves', classLevel: 11 },
  'c12-01': { id: 'c12-01', tag: 'Electric Charges & Fields', classLevel: 12 },
  'c12-02': { id: 'c12-02', tag: 'Electrostatic Potential & Capacitance', classLevel: 12 },
  'c12-03': { id: 'c12-03', tag: 'Current Electricity', classLevel: 12 },
  'c12-04': { id: 'c12-04', tag: 'Moving Charges & Magnetism', classLevel: 12 },
  'c12-05': { id: 'c12-05', tag: 'Magnetism & Matter', classLevel: 12 },
  'c12-06': { id: 'c12-06', tag: 'Electromagnetic Induction', classLevel: 12 },
  'c12-07': { id: 'c12-07', tag: 'Alternating Current', classLevel: 12 },
  'c12-08': { id: 'c12-08', tag: 'Electromagnetic Waves', classLevel: 12 },
  'c12-09': { id: 'c12-09', tag: 'Ray Optics & Optical Instruments', classLevel: 12 },
  'c12-10': { id: 'c12-10', tag: 'Wave Optics', classLevel: 12 },
  'c12-11': { id: 'c12-11', tag: 'Dual Nature of Radiation & Matter', classLevel: 12 },
  'c12-12': { id: 'c12-12', tag: 'Atoms', classLevel: 12 },
  'c12-13': { id: 'c12-13', tag: 'Nuclei', classLevel: 12 },
  'c12-14': { id: 'c12-14', tag: 'Semiconductor Electronics', classLevel: 12 }
};

export const C11_CHAPTER_IDS = Array.from({ length: 14 }, (_, i) => `c11-${String(i + 1).padStart(2, '0')}`);
export const C12_CHAPTER_IDS = Array.from({ length: 14 }, (_, i) => `c12-${String(i + 1).padStart(2, '0')}`);

export interface GeneratedBody {
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  solution: string;
}

export interface QuestionTemplate {
  id: string;
  chapterId: string;
  difficulty: DifficultyLevel;
  format: GrandMockFormat;
  make: (v: number, seed: number) => GeneratedBody;
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function fmtNum(val: number, decimals = 2): string {
  if (Math.abs(val) < 1e-12) return '0';
  const rounded = Number(val.toFixed(decimals));
  if (Number.isInteger(rounded)) return String(rounded);
  return rounded.toFixed(decimals).replace(/\.?0+$/, '');
}

export function placeOptions(
  correct: string,
  wrongs: string[],
  seed: number
): { options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3 } {
  const uniqueWrongs: string[] = [];
  for (const w of wrongs) {
    if (w !== correct && !uniqueWrongs.includes(w)) {
      uniqueWrongs.push(w);
    }
    if (uniqueWrongs.length === 3) break;
  }
  let extra = 1;
  while (uniqueWrongs.length < 3) {
    const candidate = `${correct} (${extra})`;
    if (!uniqueWrongs.includes(candidate)) uniqueWrongs.push(candidate);
    extra++;
  }
  const all = [correct, uniqueWrongs[0], uniqueWrongs[1], uniqueWrongs[2]];
  const rng = mulberry32(seed);
  const order = [0, 1, 2, 3];
  for (let i = 3; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const options = order.map((idx) => all[idx]) as [string, string, string, string];
  const correctIndex = order.indexOf(0) as 0 | 1 | 2 | 3;
  return { options, correctIndex };
}

export function numOpts(
  correct: number,
  wrongs: number[],
  unit: string,
  decimals: number,
  seed: number
): { options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3 } {
  const suffix = unit ? ` ${unit}` : '';
  const correctStr = `${fmtNum(correct, decimals)}${suffix}`;
  const used = new Set<string>([correctStr]);
  const wrongStrs: string[] = [];
  for (const w of wrongs) {
    if (!Number.isFinite(w)) continue;
    const s = `${fmtNum(w, decimals)}${suffix}`;
    if (!used.has(s)) {
      used.add(s);
      wrongStrs.push(s);
    }
  }
  const fallbacks = [0.5, 2, 1.5, 0.25, 4, 3, 1.25, 0.75, 2.5];
  for (const f of fallbacks) {
    if (wrongStrs.length >= 3) break;
    const val = Math.abs(correct) > 1e-6 ? correct * f : f * 2;
    const s = `${fmtNum(val, decimals)}${suffix}`;
    if (!used.has(s)) {
      used.add(s);
      wrongStrs.push(s);
    }
  }
  return placeOptions(correctStr, wrongStrs, seed);
}

export const AR_OPTIONS: [string, string, string, string] = [
  'Both A and R are true, and R is the correct explanation of A',
  'Both A and R are true, but R is not the correct explanation of A',
  'A is true, but R is false',
  'A is false, but R is true'
];

export const STMT_OPTIONS: [string, string, string, string] = [
  'Both Statement I and Statement II are correct',
  'Both Statement I and Statement II are incorrect',
  'Statement I is correct, but Statement II is incorrect',
  'Statement I is incorrect, but Statement II is correct'
];

export function makeAR(
  assertion: string,
  reason: string,
  correctIndex: 0 | 1 | 2 | 3,
  solution: string
): GeneratedBody {
  return {
    question: `Assertion (A): ${assertion}\nReason (R): ${reason}`,
    options: [...AR_OPTIONS] as [string, string, string, string],
    correctIndex,
    solution
  };
}

export function makeStmt(
  s1: string,
  s2: string,
  correctIndex: 0 | 1 | 2 | 3,
  solution: string
): GeneratedBody {
  return {
    question: `Statement I: ${s1}\nStatement II: ${s2}`,
    options: [...STMT_OPTIONS] as [string, string, string, string],
    correctIndex,
    solution
  };
}

export function pick<T>(arr: T[], idx: number): T {
  return arr[((idx % arr.length) + arr.length) % arr.length];
}

export function buildFromTemplate(
  tpl: QuestionTemplate,
  source: GrandMockSource,
  variant: number,
  seed: number
): RawGrandMockQ {
  const meta = CHAPTER_META[tpl.chapterId];
  const body = tpl.make(variant, seed);
  return {
    chapterId: meta.id,
    chapterTag: meta.tag,
    classLevel: meta.classLevel,
    source,
    difficulty: tpl.difficulty,
    format: tpl.format,
    question: body.question,
    options: body.options,
    correctIndex: body.correctIndex,
    solution: body.solution
  };
}
