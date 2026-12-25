import {
  DifficultyLevel,
  GrandMockQuestion,
  GrandMockSource
} from '../../types/physitry';
import { RawGrandMockQ, assembleGrandMock } from './builder';
import { CLASS11_TEMPLATES_A } from './genClass11A';
import { CLASS11_TEMPLATES_B } from './genClass11B';
import { CLASS12_TEMPLATES_A } from './genClass12A';
import { CLASS12_TEMPLATES_B } from './genClass12B';
import {
  C11_CHAPTER_IDS,
  C12_CHAPTER_IDS,
  QuestionTemplate,
  buildFromTemplate
} from './genHelpers';

const ALL_TEMPLATES: QuestionTemplate[] = [
  ...CLASS11_TEMPLATES_A,
  ...CLASS11_TEMPLATES_B,
  ...CLASS12_TEMPLATES_A,
  ...CLASS12_TEMPLATES_B
];

const TEMPLATE_MAP: Record<string, QuestionTemplate[]> = {};
for (const tpl of ALL_TEMPLATES) {
  const key = `${tpl.chapterId}:${tpl.difficulty}`;
  if (!TEMPLATE_MAP[key]) TEMPLATE_MAP[key] = [];
  TEMPLATE_MAP[key].push(tpl);
}

// Exact slot distribution matching Grand Mock blueprint:
// C11 (23): 7 Easy, 10 Medium, 6 Hard
//   NCERT: 4E + 2M = 6
//   Exemplar: 1E + 2M + 1H = 4
//   NEET PYQ: 2E + 3M = 5
//   JEE Main PYQ: 3M + 2H = 5
//   JEE Advanced PYQ: 3H = 3
const C11_SLOTS: Array<{ source: GrandMockSource; difficulty: DifficultyLevel }> = [
  { source: 'NCERT', difficulty: 'Easy' },
  { source: 'NCERT', difficulty: 'Easy' },
  { source: 'NCERT', difficulty: 'Easy' },
  { source: 'NCERT', difficulty: 'Easy' },
  { source: 'Exemplar', difficulty: 'Easy' },
  { source: 'NEET PYQ', difficulty: 'Easy' },
  { source: 'NEET PYQ', difficulty: 'Easy' },
  { source: 'NCERT', difficulty: 'Medium' },
  { source: 'NCERT', difficulty: 'Medium' },
  { source: 'Exemplar', difficulty: 'Medium' },
  { source: 'Exemplar', difficulty: 'Medium' },
  { source: 'NEET PYQ', difficulty: 'Medium' },
  { source: 'NEET PYQ', difficulty: 'Medium' },
  { source: 'NEET PYQ', difficulty: 'Medium' },
  { source: 'JEE Main PYQ', difficulty: 'Medium' },
  { source: 'JEE Main PYQ', difficulty: 'Medium' },
  { source: 'JEE Main PYQ', difficulty: 'Medium' },
  { source: 'Exemplar', difficulty: 'Hard' },
  { source: 'JEE Main PYQ', difficulty: 'Hard' },
  { source: 'JEE Main PYQ', difficulty: 'Hard' },
  { source: 'JEE Advanced PYQ', difficulty: 'Hard' },
  { source: 'JEE Advanced PYQ', difficulty: 'Hard' },
  { source: 'JEE Advanced PYQ', difficulty: 'Hard' }
];

// C12 (22): 6 Easy, 10 Medium, 6 Hard
//   NCERT: 4E + 2M = 6
//   Exemplar: 1E + 2M = 3
//   NEET PYQ: 1E + 3M + 1H = 5
//   JEE Main PYQ: 3M + 1H = 4
//   JEE Advanced PYQ: 4H = 4
const C12_SLOTS: Array<{ source: GrandMockSource; difficulty: DifficultyLevel }> = [
  { source: 'NCERT', difficulty: 'Easy' },
  { source: 'NCERT', difficulty: 'Easy' },
  { source: 'NCERT', difficulty: 'Easy' },
  { source: 'NCERT', difficulty: 'Easy' },
  { source: 'Exemplar', difficulty: 'Easy' },
  { source: 'NEET PYQ', difficulty: 'Easy' },
  { source: 'NCERT', difficulty: 'Medium' },
  { source: 'NCERT', difficulty: 'Medium' },
  { source: 'Exemplar', difficulty: 'Medium' },
  { source: 'Exemplar', difficulty: 'Medium' },
  { source: 'NEET PYQ', difficulty: 'Medium' },
  { source: 'NEET PYQ', difficulty: 'Medium' },
  { source: 'NEET PYQ', difficulty: 'Medium' },
  { source: 'JEE Main PYQ', difficulty: 'Medium' },
  { source: 'JEE Main PYQ', difficulty: 'Medium' },
  { source: 'JEE Main PYQ', difficulty: 'Medium' },
  { source: 'NEET PYQ', difficulty: 'Hard' },
  { source: 'JEE Main PYQ', difficulty: 'Hard' },
  { source: 'JEE Advanced PYQ', difficulty: 'Hard' },
  { source: 'JEE Advanced PYQ', difficulty: 'Hard' },
  { source: 'JEE Advanced PYQ', difficulty: 'Hard' },
  { source: 'JEE Advanced PYQ', difficulty: 'Hard' }
];

// Guaranteed format diversity chapters placed in matching difficulty slots every mock
const C11_FORMAT_EASY = ['c11-02', 'c11-04', 'c11-07', 'c11-12']; // Graph, Statement, AR, Conceptual
const C12_FORMAT_EASY = ['c12-05', 'c12-14']; // Statement, Conceptual
const C12_FORMAT_MED = ['c12-01', 'c12-11']; // AR, Graph

function rotateList<T>(arr: T[], shift: number): T[] {
  const n = arr.length;
  const s = ((shift % n) + n) % n;
  return [...arr.slice(s), ...arr.slice(0, s)];
}

// Build a chapter list of length `total` where every chapter in `ids` appears 1 or 2 times,
// while respecting pinned chapters for guaranteed format diversity.
function buildChapterOrder(
  ids: string[],
  easyCount: number,
  medCount: number,
  hardCount: number,
  pinnedEasy: string[],
  pinnedMed: string[],
  mockNum: number
): string[] {
  const total = easyCount + medCount + hardCount;
  const counts: Record<string, number> = {};
  for (const id of ids) counts[id] = 0;

  const easyList: string[] = [];
  const medList: string[] = [];
  const hardList: string[] = [];

  for (const p of pinnedEasy) {
    easyList.push(p);
    counts[p]++;
  }
  for (const p of pinnedMed) {
    medList.push(p);
    counts[p]++;
  }

  // First pass: ensure every unvisited chapter appears at least once
  const rotated = rotateList(ids, mockNum * 3);
  const missing = rotated.filter((id) => counts[id] === 0);

  for (const id of missing) {
    if (easyList.length < easyCount) {
      easyList.push(id);
      counts[id]++;
    } else if (medList.length < medCount) {
      medList.push(id);
      counts[id]++;
    } else if (hardList.length < hardCount) {
      hardList.push(id);
      counts[id]++;
    }
  }

  // Second pass: fill remaining slots with chapters having count < 2 (rotating by mockNum)
  const extras = rotateList(ids, mockNum * 5 + 1);
  let idx = 0;
  while (easyList.length < easyCount) {
    const ch = extras[idx++ % extras.length];
    if (counts[ch] < 2) {
      easyList.push(ch);
      counts[ch]++;
    }
  }
  while (medList.length < medCount) {
    const ch = extras[idx++ % extras.length];
    if (counts[ch] < 2) {
      medList.push(ch);
      counts[ch]++;
    }
  }
  while (hardList.length < hardCount) {
    const ch = extras[idx++ % extras.length];
    if (counts[ch] < 2) {
      hardList.push(ch);
      counts[ch]++;
    }
  }

  const out = [...easyList, ...medList, ...hardList];
  if (out.length !== total) {
    throw new Error(`Chapter order length mismatch: ${out.length} !== ${total}`);
  }
  return out;
}

function normStem(q: string): string {
  return q.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

let cachedBank: Record<number, GrandMockQuestion[]> | null = null;

function ensureGeneratedBank(seedStems?: Set<string>): Record<number, GrandMockQuestion[]> {
  if (cachedBank) return cachedBank;

  const bank: Record<number, GrandMockQuestion[]> = {};
  const usedStems = seedStems ? new Set<string>(seedStems) : new Set<string>();
  const templateCursor: Record<string, number> = {};

  const pickUnique = (
    tpl: QuestionTemplate,
    source: GrandMockSource,
    seedBase: number
  ): RawGrandMockQ => {
    let cursor = templateCursor[tpl.id] ?? 0;
    for (let attempt = 0; attempt < 400; attempt++) {
      const candidate = buildFromTemplate(tpl, source, cursor, seedBase + attempt * 997);
      const norm = normStem(candidate.question);
      cursor++;
      if (!usedStems.has(norm)) {
        usedStems.add(norm);
        templateCursor[tpl.id] = cursor;
        return candidate;
      }
    }
    const fallback = buildFromTemplate(tpl, source, cursor, seedBase + 1337);
    templateCursor[tpl.id] = cursor + 1;
    return fallback;
  };

  // Explicit preferred templates for format diversity on pinned chapters
  const preferredTplById = new Map<string, string>([
    ['c11-02:Easy:pin', 'c11-02-e2'],
    ['c11-04:Easy:pin', 'c11-04-e2'],
    ['c11-07:Easy:pin', 'c11-07-e2'],
    ['c11-12:Easy:pin', 'c11-12-e2'],
    ['c12-05:Easy:pin', 'c12-05-e2'],
    ['c12-14:Easy:pin', 'c12-14-e2'],
    ['c12-01:Medium:pin', 'c12-01-m2'],
    ['c12-11:Medium:pin', 'c12-11-m2']
  ]);

  const byId: Record<string, QuestionTemplate> = {};
  for (const t of ALL_TEMPLATES) byId[t.id] = t;

  for (let mockNum = 16; mockNum <= 100; mockNum++) {
    const items: RawGrandMockQ[] = [];

    const c11Chapters = buildChapterOrder(
      C11_CHAPTER_IDS,
      7,
      10,
      6,
      C11_FORMAT_EASY,
      [],
      mockNum
    );
    const c12Chapters = buildChapterOrder(
      C12_CHAPTER_IDS,
      6,
      10,
      6,
      C12_FORMAT_EASY,
      C12_FORMAT_MED,
      mockNum
    );

    const processSide = (
      slots: Array<{ source: GrandMockSource; difficulty: DifficultyLevel }>,
      chapters: string[],
      pinnedMap: Set<string>,
      sideOffset: number
    ) => {
      for (let i = 0; i < slots.length; i++) {
        const slot = slots[i];
        const ch = chapters[i];
        const key = `${ch}:${slot.difficulty}`;
        const pinKey = `${ch}:${slot.difficulty}:pin`;
        let tpl: QuestionTemplate;
        if (pinnedMap.has(pinKey) && preferredTplById.has(pinKey)) {
          pinnedMap.delete(pinKey);
          tpl = byId[preferredTplById.get(pinKey)!];
        } else {
          const pool = TEMPLATE_MAP[key];
          tpl = pool[(mockNum + i) % pool.length];
        }
        items.push(pickUnique(tpl, slot.source, mockNum * 10000 + sideOffset + i * 31));
      }
    };

    const c11Pins = new Set<string>([
      'c11-02:Easy:pin',
      'c11-04:Easy:pin',
      'c11-07:Easy:pin',
      'c11-12:Easy:pin'
    ]);
    const c12Pins = new Set<string>([
      'c12-05:Easy:pin',
      'c12-14:Easy:pin',
      'c12-01:Medium:pin',
      'c12-11:Medium:pin'
    ]);

    processSide(C11_SLOTS, c11Chapters, c11Pins, 0);
    processSide(C12_SLOTS, c12Chapters, c12Pins, 5000);

    // Interleave C11 and C12 cleanly across Easy -> Medium -> Hard so the paper reads like a real NEET Grand Mock
    const easy = items.filter((x) => x.difficulty === 'Easy');
    const med = items.filter((x) => x.difficulty === 'Medium');
    const hard = items.filter((x) => x.difficulty === 'Hard');
    bank[mockNum] = assembleGrandMock(mockNum, [...easy, ...med, ...hard]);
  }

  cachedBank = bank;
  return bank;
}

export function getGeneratedGrandMock(
  mockNumber: number,
  seedStems?: Set<string>
): GrandMockQuestion[] | null {
  if (mockNumber < 16 || mockNumber > 100) return null;
  const bank = ensureGeneratedBank(seedStems);
  return bank[mockNumber] ?? null;
}
