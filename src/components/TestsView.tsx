import { useMemo, useState } from 'react';
import { Clock, PlayCircle, Search, ShieldCheck, Trophy, X } from 'lucide-react';
import { GrandMockAttempt, MockTest, UserProgress } from '../types/physitry';
import { CHAPTER_TEST_BLUEPRINT, CHAPTER_TEST_SUMMARIES } from '../data/chapterTests';
import {
  GRAND_MOCK_BLUEPRINT,
  GRAND_MOCK_LIST,
  READY_GRAND_MOCK_COUNT,
  TOTAL_GRAND_MOCKS
} from '../data/grandMocks';
import { formatDuration } from '../data/grandMocks/scoring';

interface TestsViewProps {
  mockTests: MockTest[];
  progress: UserProgress;
  onStartTest: (test: MockTest) => void;
  onStartChapterTest: (chapterId: string) => void;
  onStartGrandMock: (mockNumber: number) => void;
  onStartMahadanobPhysics: () => void;
  onStartMahadanobTest02: () => void;
  onStartMahadanobTest03: () => void;
  onStartMahadanobTest04: () => void;
}

export function TestsView({
  mockTests: _mockTests,
  progress,
  onStartTest: _onStartTest,
  onStartChapterTest,
  onStartGrandMock,
  onStartMahadanobPhysics,
  onStartMahadanobTest02,
  onStartMahadanobTest03,
  onStartMahadanobTest04
}: TestsViewProps) {
  const [section, setSection] = useState<'chapter' | 'grand'>('chapter');
  const [classFilter, setClassFilter] = useState<'all' | 11 | 12>('all');
  const [search, setSearch] = useState('');
  const [grandSearch, setGrandSearch] = useState('');
  const [grandFilter, setGrandFilter] = useState<'all' | 'attempted' | 'unattempted'>('all');
  const [queuedMockNotice, setQueuedMockNotice] = useState<number | null>(null);

  const grandHistory = useMemo<GrandMockAttempt[]>(
    () => progress.grandMockHistory ?? [],
    [progress.grandMockHistory]
  );

  const bestGrandByMock = useMemo(() => {
    const map: Record<number, { bestScore: number; bestPercentile: number; attempts: number }> = {};
    grandHistory.forEach((a) => {
      const prev = map[a.mockNumber];
      if (!prev) {
        map[a.mockNumber] = {
          bestScore: a.score,
          bestPercentile: a.expectedPercentile,
          attempts: 1
        };
      } else {
        map[a.mockNumber] = {
          bestScore: Math.max(prev.bestScore, a.score),
          bestPercentile: Math.max(prev.bestPercentile, a.expectedPercentile),
          attempts: prev.attempts + 1
        };
      }
    });
    return map;
  }, [grandHistory]);

  const mahadanobHistory = useMemo(
    () => progress.mahadanobPhysicsHistory ?? [],
    [progress.mahadanobPhysicsHistory]
  );

  const mahadanobBest = useMemo(() => {
    if (mahadanobHistory.length === 0) return null;
    return Math.max(...mahadanobHistory.map((m) => m.score));
  }, [mahadanobHistory]);

  const mahadanob02History = useMemo(
    () => progress.mahadanobTest02History ?? [],
    [progress.mahadanobTest02History]
  );

  const mahadanob02Best = useMemo(() => {
    if (mahadanob02History.length === 0) return null;
    return Math.max(...mahadanob02History.map((m) => m.score));
  }, [mahadanob02History]);

  const mahadanob03History = useMemo(
    () => progress.mahadanobTest03History ?? [],
    [progress.mahadanobTest03History]
  );

  const mahadanob03Best = useMemo(() => {
    if (mahadanob03History.length === 0) return null;
    return Math.max(...mahadanob03History.map((m) => m.score));
  }, [mahadanob03History]);

  const mahadanob04History = useMemo(
    () => progress.mahadanobTest04History ?? [],
    [progress.mahadanobTest04History]
  );

  const mahadanob04Best = useMemo(() => {
    if (mahadanob04History.length === 0) return null;
    return Math.max(...mahadanob04History.map((m) => m.score));
  }, [mahadanob04History]);

  const totalTestsTaken =
    progress.mockHistory.length +
    grandHistory.length +
    mahadanobHistory.length +
    mahadanob02History.length +
    mahadanob03History.length +
    mahadanob04History.length;

  const bestScore = useMemo(() => {
    const pcts: number[] = [
      ...progress.mockHistory.map((m) => Math.round((m.score / m.maxScore) * 100)),
      ...grandHistory.map((g) => g.accuracy),
      ...mahadanobHistory.map((m) => m.accuracy),
      ...mahadanob02History.map((m) => m.accuracy),
      ...mahadanob03History.map((m) => m.accuracy),
      ...mahadanob04History.map((m) => m.accuracy)
    ];
    return pcts.length > 0 ? Math.max(...pcts) : null;
  }, [
    progress.mockHistory,
    grandHistory,
    mahadanobHistory,
    mahadanob02History,
    mahadanob03History,
    mahadanob04History
  ]);

  const filteredGrandMocks = useMemo(() => {
    const q = grandSearch.trim().toLowerCase();
    return GRAND_MOCK_LIST.filter((mock) => {
      const isAttempted = Boolean(bestGrandByMock[mock.mockNumber]);
      const okStatus =
        grandFilter === 'all' ||
        (grandFilter === 'attempted' && isAttempted) ||
        (grandFilter === 'unattempted' && !isAttempted);
      const okSearch =
        !q ||
        mock.title.toLowerCase().includes(q) ||
        String(mock.mockNumber) === q ||
        `#${mock.mockNumber}` === q ||
        `mock ${mock.mockNumber}`.includes(q);
      return okStatus && okSearch;
    });
  }, [grandSearch, grandFilter, bestGrandByMock]);

  const attemptedGrandCount = Object.keys(bestGrandByMock).length;

  const filteredChapters = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CHAPTER_TEST_SUMMARIES.filter((ch) => {
      const okClass = classFilter === 'all' || ch.classLevel === classFilter;
      const okSearch =
        !q || ch.title.toLowerCase().includes(q) || ch.unit.toLowerCase().includes(q);
      return okClass && okSearch;
    });
  }, [classFilter, search]);

  return (
    <div className="space-y-4 px-4 pt-5 pb-28 animate-fade-slide">
      <div>
        <p className="text-[10px] font-bold tracking-[0.12em] text-[#C4B5FD]">
          NEET EXAM SIMULATOR
        </p>
        <h1 className="text-[22px] font-extrabold text-white tracking-tight">Tests</h1>
        <p className="mt-1 text-xs text-[#9FB0D9]">
          28 Chapter-wise 45-MCQ tests &amp; grand mocks · +4 / −1 marking
        </p>
      </div>

      {/* Compact Stats Row */}
      <div className="grid grid-cols-2 gap-3">
        <div className="gold-card rounded-2xl p-3.5">
          <div className="flex items-center gap-2 text-[#F5C542]">
            <ShieldCheck className="h-4 w-4" />
            <span className="text-[11px] font-semibold">Tests Taken</span>
          </div>
          <p className="mt-1.5 text-2xl font-extrabold text-white tabular-nums">
            {totalTestsTaken}
          </p>
        </div>
        <div className="gold-card rounded-2xl p-3.5">
          <div className="flex items-center gap-2 text-[#C4B5FD]">
            <Trophy className="h-4 w-4" />
            <span className="text-[11px] font-semibold">Best Accuracy</span>
          </div>
          <p className="mt-1.5 text-2xl font-extrabold text-white tabular-nums">
            {bestScore !== null ? `${bestScore}%` : '—'}
          </p>
        </div>
      </div>

      {/* Featured Mahadanob Test — Physics Part (45 PDF Questions) */}
      <article className="rounded-2xl border border-[#F5C542]/45 bg-gradient-to-br from-[#14204D] via-[#0B1536] to-[#08122E] p-4 space-y-3 shadow-[0_10px_28px_rgba(245,197,66,0.12)]">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-[0.12em] text-[#F5C542]">
              MAHADANOB TEST · PHYSICS PART
            </p>
            <h2 className="mt-0.5 text-[15px] font-extrabold text-white leading-snug">
              Mathematical Tools &amp; Vectors
            </h2>
            <p className="mt-0.5 text-[11px] text-[#C4B5FD]">
              Physitry Special Mahadanob Test -01
            </p>
          </div>
          {mahadanobBest !== null && (
            <div className="shrink-0 text-right">
              <p className="text-[10px] text-[#9FB0D9]">Best Score</p>
              <p className="font-mono text-xs font-extrabold text-[#FFE184] tabular-nums">
                {mahadanobBest}/180
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#C7D4F5] tabular-nums">
            <span>45 Qs</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3 text-[#F5C542]" />
              60 min
            </span>
            <span>180 Marks</span>
          </div>
          <button
            type="button"
            onClick={onStartMahadanobPhysics}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[#F5C542] px-4 text-[11.5px] font-bold text-[#050B1F] shadow-[0_6px_16px_rgba(245,197,66,0.28)] transition-all hover:bg-[#FFE184] active:scale-[0.97] whitespace-nowrap"
          >
            <PlayCircle className="h-3.5 w-3.5" />
            {mahadanobHistory.length > 0 ? 'Retake' : 'Start Physics'}
          </button>
        </div>

        {mahadanobHistory.length > 0 && (
          <div className="border-t border-[#F5C542]/18 pt-2 flex items-center justify-between text-[10.5px] text-[#9FB0D9] tabular-nums">
            <span>
              Last: <strong className="text-white">{mahadanobHistory[0].score}/180</strong> (
              {mahadanobHistory[0].correct}R · {mahadanobHistory[0].wrong}W)
            </span>
            <span>
              {mahadanobHistory.length} {mahadanobHistory.length === 1 ? 'attempt' : 'attempts'}
            </span>
          </div>
        )}
      </article>

      {/* Featured Mahadanob Test -02 (Section A MCQ + Section B Numerical) */}
      <article className="rounded-2xl border border-[#F5C542]/45 bg-gradient-to-br from-[#14204D] via-[#0B1536] to-[#08122E] p-4 space-y-3 shadow-[0_10px_28px_rgba(245,197,66,0.12)]">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-[0.12em] text-[#F5C542]">
              MAHADANOB TEST -02
            </p>
            <h2 className="mt-0.5 text-[15px] font-extrabold text-white leading-snug">
              Mechanics, Electrodynamics &amp; Optics
            </h2>
            <p className="mt-0.5 text-[11px] text-[#C4B5FD]">
              Physitry Special Mahadanob Test -02
            </p>
          </div>
          {mahadanob02Best !== null && (
            <div className="shrink-0 text-right">
              <p className="text-[10px] text-[#9FB0D9]">Best Score</p>
              <p className="font-mono text-xs font-extrabold text-[#FFE184] tabular-nums">
                {mahadanob02Best}/40
              </p>
            </div>
          )}
        </div>

        <p className="text-[10.5px] font-semibold text-[#C4B5FD]">
          Sec A: Q1–Q7 (+4 / −1) · Sec B: Q8–Q10 Numerical (+4 / 0)
        </p>

        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#C7D4F5] tabular-nums">
            <span>10 Qs</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3 text-[#F5C542]" />
              45 min
            </span>
            <span>40 Marks</span>
          </div>
          <button
            type="button"
            onClick={onStartMahadanobTest02}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[#F5C542] px-4 text-[11.5px] font-bold text-[#050B1F] shadow-[0_6px_16px_rgba(245,197,66,0.28)] transition-all hover:bg-[#FFE184] active:scale-[0.97] whitespace-nowrap"
          >
            <PlayCircle className="h-3.5 w-3.5" />
            {mahadanob02History.length > 0 ? 'Retake' : 'Start Test'}
          </button>
        </div>

        {mahadanob02History.length > 0 && (
          <div className="border-t border-[#F5C542]/18 pt-2 flex items-center justify-between text-[10.5px] text-[#9FB0D9] tabular-nums">
            <span>
              Last: <strong className="text-white">{mahadanob02History[0].score}/40</strong> (
              {mahadanob02History[0].correct}R · {mahadanob02History[0].wrong}W)
            </span>
            <span>
              {mahadanob02History.length} {mahadanob02History.length === 1 ? 'attempt' : 'attempts'}
            </span>
          </div>
        )}
      </article>

      {/* Featured Mahadanob Test -03 (30 Qs · JEE Main Hard Mock PDF) */}
      <article className="rounded-2xl border border-[#F5C542]/45 bg-gradient-to-br from-[#14204D] via-[#0B1536] to-[#08122E] p-4 space-y-3 shadow-[0_10px_28px_rgba(245,197,66,0.12)]">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-[0.12em] text-[#F5C542]">
              MAHADANOB TEST -03
            </p>
            <h2 className="mt-0.5 text-[15px] font-extrabold text-white leading-snug">
              JEE Main Physics · Full Syllabus
            </h2>
            <p className="mt-0.5 text-[11px] text-[#C4B5FD]">
              Physitry Special Mahadanob Test -03
            </p>
          </div>
          {mahadanob03Best !== null && (
            <div className="shrink-0 text-right">
              <p className="text-[10px] text-[#9FB0D9]">Best Score</p>
              <p className="font-mono text-xs font-extrabold text-[#FFE184] tabular-nums">
                {mahadanob03Best}/120
              </p>
            </div>
          )}
        </div>

        <p className="text-[10.5px] font-semibold text-[#C4B5FD]">
          Sec A: Q1–Q20 MCQ · Sec B: Q21–Q30 Numerical · +4 / −1
        </p>

        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#C7D4F5] tabular-nums">
            <span>30 Qs</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3 text-[#F5C542]" />
              60 min
            </span>
            <span>120 Marks</span>
          </div>
          <button
            type="button"
            onClick={onStartMahadanobTest03}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[#F5C542] px-4 text-[11.5px] font-bold text-[#050B1F] shadow-[0_6px_16px_rgba(245,197,66,0.28)] transition-all hover:bg-[#FFE184] active:scale-[0.97] whitespace-nowrap"
          >
            <PlayCircle className="h-3.5 w-3.5" />
            {mahadanob03History.length > 0 ? 'Retake' : 'Start Test'}
          </button>
        </div>

        {mahadanob03History.length > 0 && (
          <div className="border-t border-[#F5C542]/18 pt-2 flex items-center justify-between text-[10.5px] text-[#9FB0D9] tabular-nums">
            <span>
              Last: <strong className="text-white">{mahadanob03History[0].score}/120</strong> (
              {mahadanob03History[0].correct}R · {mahadanob03History[0].wrong}W)
            </span>
            <span>
              {mahadanob03History.length} {mahadanob03History.length === 1 ? 'attempt' : 'attempts'}
            </span>
          </div>
        )}
      </article>

      {/* Featured Mahadanob Test -04 (30 Qs · JEE Main Medium Mock PDF) */}
      <article className="rounded-2xl border border-[#F5C542]/45 bg-gradient-to-br from-[#14204D] via-[#0B1536] to-[#08122E] p-4 space-y-3 shadow-[0_10px_28px_rgba(245,197,66,0.12)]">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-[0.12em] text-[#F5C542]">
              MAHADANOB TEST -04
            </p>
            <h2 className="mt-0.5 text-[15px] font-extrabold text-white leading-snug">
              JEE Main Physics · Medium Level
            </h2>
            <p className="mt-0.5 text-[11px] text-[#C4B5FD]">
              Physitry Special Mahadanob Test -04
            </p>
          </div>
          {mahadanob04Best !== null && (
            <div className="shrink-0 text-right">
              <p className="text-[10px] text-[#9FB0D9]">Best Score</p>
              <p className="font-mono text-xs font-extrabold text-[#FFE184] tabular-nums">
                {mahadanob04Best}/120
              </p>
            </div>
          )}
        </div>

        <p className="text-[10.5px] font-semibold text-[#C4B5FD]">
          Sec A: Q1–Q20 MCQ · Sec B: Q21–Q30 Numerical · +4 / −1
        </p>

        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#C7D4F5] tabular-nums">
            <span>30 Qs</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3 text-[#F5C542]" />
              60 min
            </span>
            <span>120 Marks</span>
          </div>
          <button
            type="button"
            onClick={onStartMahadanobTest04}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[#F5C542] px-4 text-[11.5px] font-bold text-[#050B1F] shadow-[0_6px_16px_rgba(245,197,66,0.28)] transition-all hover:bg-[#FFE184] active:scale-[0.97] whitespace-nowrap"
          >
            <PlayCircle className="h-3.5 w-3.5" />
            {mahadanob04History.length > 0 ? 'Retake' : 'Start Test'}
          </button>
        </div>

        {mahadanob04History.length > 0 && (
          <div className="border-t border-[#F5C542]/18 pt-2 flex items-center justify-between text-[10.5px] text-[#9FB0D9] tabular-nums">
            <span>
              Last: <strong className="text-white">{mahadanob04History[0].score}/120</strong> (
              {mahadanob04History[0].correct}R · {mahadanob04History[0].wrong}W)
            </span>
            <span>
              {mahadanob04History.length} {mahadanob04History.length === 1 ? 'attempt' : 'attempts'}
            </span>
          </div>
        )}
      </article>

      {/* Segmented Section Switch */}
      <div className="grid grid-cols-2 gap-1 rounded-2xl border border-[#F5C542]/28 bg-[#08122E] p-1">
        <button
          type="button"
          onClick={() => setSection('chapter')}
          className={`h-10 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
            section === 'chapter'
              ? 'bg-[#F5C542] text-[#050B1F]'
              : 'text-[#9FB0D9] hover:text-white'
          }`}
        >
          Chapter-wise (28)
        </button>
        <button
          type="button"
          onClick={() => setSection('grand')}
          className={`h-10 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
            section === 'grand'
              ? 'bg-[#F5C542] text-[#050B1F]'
              : 'text-[#9FB0D9] hover:text-white'
          }`}
        >
          Grand Mocks ({TOTAL_GRAND_MOCKS})
        </button>
      </div>

      {section === 'chapter' ? (
        <div className="space-y-3.5 animate-fade-in">
          {/* Exact 45-Question Blueprint Summary */}
          <div className="rounded-2xl border border-[#A78BFA]/35 bg-gradient-to-br from-[#1B1242] via-[#0B1536] to-[#08122E] p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-[10.5px] font-bold tracking-[0.08em] text-[#C4B5FD]">
                EVERY CHAPTER TEST BLUEPRINT
              </p>
              <span className="font-mono text-[11px] font-bold text-[#FFE184] tabular-nums">
                45 MCQs · 180 Marks
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-[#D4E0FF]">
              {CHAPTER_TEST_BLUEPRINT.sources.map((s) => `${s.count} ${s.label}`).join(' · ')}
            </p>
            <p className="text-[11px] font-semibold text-[#FFE184]">
              Difficulty: {CHAPTER_TEST_BLUEPRINT.difficulties.map((d) => `${d.count} ${d.label}`).join(' · ')}
            </p>
          </div>

          {/* Class Filter + Search */}
          <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#F5C542]/24 bg-[#08122E] p-1">
            {([
              { id: 'all', label: 'All (28)' },
              { id: 11, label: 'Class 11 (14)' },
              { id: 12, label: 'Class 12 (14)' }
            ] as const).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setClassFilter(item.id)}
                className={`h-8 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap ${
                  classFilter === item.id
                    ? 'bg-[#7C3AED] text-white'
                    : 'text-[#9FB0D9] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7E92C2]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search chapter test (e.g., Electrostatics, Waves)"
              className="h-11 w-full rounded-xl border border-[#F5C542]/25 bg-[#08122E] pl-10 pr-3 text-xs text-white placeholder:text-[#6E82B4] focus:border-[#F5C542]/70 focus:outline-none"
            />
          </div>

          {/* 28 Chapter Test Cards */}
          <div className="space-y-2.5">
            {filteredChapters.map((ch) => {
              const lastAttempt = progress.mockHistory.find(
                (h) => h.isChapterTest && h.chapterId === ch.chapterId
              );
              return (
                <article key={ch.chapterId} className="gold-card rounded-2xl p-3.5 space-y-2.5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F5C542]/35 bg-[#050B1F] font-mono text-[11px] font-bold text-[#F5C542] tabular-nums">
                      {ch.classLevel}.{String(ch.chapterNumber).padStart(2, '0')}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10.5px] font-semibold text-[#C4B5FD]">
                        Class {ch.classLevel} · {ch.unit}
                      </p>
                      <h2 className="text-[13.5px] font-bold text-[#FFE184] leading-snug">
                        {ch.title}
                      </h2>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <div className="flex items-center gap-2.5 text-[11px] text-[#9FB0D9] tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3 text-[#F5C542]" />
                        {ch.durationMinutes} min
                      </span>
                      <span>45 MCQs</span>
                      <span>180 M</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onStartChapterTest(ch.chapterId)}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] px-3.5 text-[11.5px] font-bold text-white shadow-[0_6px_16px_rgba(124,58,237,0.34)] hover:brightness-110 active:scale-[0.97] transition-all whitespace-nowrap"
                    >
                      <PlayCircle className="h-3.5 w-3.5" />
                      {lastAttempt ? 'Retake' : 'Start Test'}
                    </button>
                  </div>

                  {lastAttempt && (
                    <div className="border-t border-[#F5C542]/18 pt-2 flex items-center justify-between text-[10.5px] text-[#9FB0D9] tabular-nums">
                      <span>
                        Last score:{' '}
                        <strong className="text-white">
                          {lastAttempt.score}/{lastAttempt.maxScore}
                        </strong>
                      </span>
                      <span>
                        {lastAttempt.correct}R · {lastAttempt.wrong}W · {lastAttempt.completedAt}
                      </span>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        /* Grand Mocks (1 to 100) */
        <div className="space-y-3.5 animate-fade-in">
          {/* Grand Mock Blueprint Summary */}
          <div className="rounded-2xl border border-[#A78BFA]/35 bg-gradient-to-br from-[#1B1242] via-[#0B1536] to-[#08122E] p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10.5px] font-bold tracking-[0.08em] text-[#C4B5FD]">
                100 FULL SYLLABUS GRAND MOCKS
              </p>
              <span className="font-mono text-[11px] font-bold text-[#FFE184] tabular-nums">
                45 Qs · 60 min · 180 M
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-[#D4E0FF]">
              {GRAND_MOCK_BLUEPRINT.class11} Class 11 + {GRAND_MOCK_BLUEPRINT.class12} Class 12 · 12
              NCERT · 7 Exemplar · 10 NEET PYQ · 9 JEE Main · 7 JEE Advanced
            </p>
            <p className="text-[11px] font-semibold text-[#FFE184]">
              Difficulty: 13 Easy · 20 Medium · 12 Hard · All {TOTAL_GRAND_MOCKS} Open (1–
              {READY_GRAND_MOCK_COUNT} ready now)
            </p>
          </div>

          {/* Status Filter */}
          <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#F5C542]/24 bg-[#08122E] p-1">
            {(
              [
                { id: 'all', label: `All (${TOTAL_GRAND_MOCKS})` },
                { id: 'attempted', label: `Attempted (${attemptedGrandCount})` },
                {
                  id: 'unattempted',
                  label: `New (${TOTAL_GRAND_MOCKS - attemptedGrandCount})`
                }
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setGrandFilter(item.id)}
                className={`h-8 rounded-lg text-[10.5px] font-semibold transition-colors whitespace-nowrap ${
                  grandFilter === item.id
                    ? 'bg-[#7C3AED] text-white'
                    : 'text-[#9FB0D9] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7E92C2]" />
            <input
              type="text"
              value={grandSearch}
              onChange={(e) => setGrandSearch(e.target.value)}
              placeholder="Search mock number (e.g., 1, 12, Grand Mock 50)"
              className="h-11 w-full rounded-xl border border-[#F5C542]/25 bg-[#08122E] pl-10 pr-3 text-xs text-white placeholder:text-[#6E82B4] focus:border-[#F5C542]/70 focus:outline-none"
            />
          </div>

          {/* 100 Grand Mock Cards */}
          <div className="space-y-2.5">
            {filteredGrandMocks.length === 0 ? (
              <div className="gold-card rounded-2xl p-5 text-center text-xs text-[#9FB0D9]">
                No Grand Mocks match your current search or filter.
              </div>
            ) : (
              filteredGrandMocks.map((mock) => {
                const stats = bestGrandByMock[mock.mockNumber];
                const isAttempted = Boolean(stats);
                return (
                  <article key={mock.mockNumber} className="gold-card rounded-2xl p-3.5 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F5C542]/35 bg-[#050B1F] font-mono text-[12px] font-bold text-[#F5C542] tabular-nums">
                          {String(mock.mockNumber).padStart(2, '0')}
                        </div>
                        <div className="min-w-0">
                          <h2 className="text-[14px] font-bold text-[#FFE184] leading-snug">
                            {mock.title}
                          </h2>
                          <p className="text-[10.5px] font-semibold text-[#C4B5FD]">
                            {isAttempted ? 'Attempted' : 'Not Attempted'} · Full Syllabus
                          </p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-[10px] text-[#9FB0D9]">Best Score</p>
                        <p className="font-mono text-xs font-bold text-white tabular-nums">
                          {stats ? `${stats.bestScore}/${mock.maxMarks}` : '—'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#9FB0D9] tabular-nums">
                        <span>{mock.totalQuestions} Questions</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3 text-[#F5C542]" />
                          {mock.durationMinutes} Minutes
                        </span>
                        <span>{mock.maxMarks} Marks</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          if (mock.isReady) {
                            onStartGrandMock(mock.mockNumber);
                          } else {
                            setQueuedMockNotice(mock.mockNumber);
                          }
                        }}
                        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] px-4 text-[11.5px] font-bold text-white shadow-[0_6px_16px_rgba(124,58,237,0.34)] hover:brightness-110 active:scale-[0.97] transition-all whitespace-nowrap"
                      >
                        <PlayCircle className="h-3.5 w-3.5" />
                        {isAttempted ? 'Retake' : 'Start'}
                      </button>
                    </div>

                    {stats && (
                      <div className="border-t border-[#F5C542]/18 pt-2 flex items-center justify-between text-[10.5px] text-[#9FB0D9] tabular-nums">
                        <span>
                          Best Percentile:{' '}
                          <strong className="text-[#FFE184]">
                            {stats.bestPercentile.toFixed(2)}%
                          </strong>
                        </span>
                        <span>
                          {stats.attempts} {stats.attempts === 1 ? 'attempt' : 'attempts'}
                        </span>
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>

          {/* Grand Mock Attempt History */}
          {grandHistory.length > 0 && (
            <section className="space-y-2.5 pt-2">
              <h2 className="text-[15px] font-bold text-white">Grand Mock History</h2>
              <div className="space-y-2">
                {grandHistory.slice(0, 8).map((attempt) => (
                  <div
                    key={attempt.id}
                    className="rounded-xl border border-[#F5C542]/22 bg-[#08122E] px-3.5 py-3 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#FFE184] truncate">
                        Grand Mock {attempt.mockNumber} · {attempt.expectedPercentile.toFixed(2)}%ile
                      </p>
                      <p className="text-[10.5px] text-[#9FB0D9] tabular-nums">
                        {attempt.correct}R · {attempt.wrong}W · {attempt.skipped}S ·{' '}
                        {formatDuration(attempt.timeTakenSeconds)} · {attempt.completedAt}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-bold text-white tabular-nums shrink-0">
                      {attempt.score}/{attempt.maxScore}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Clean Notice when tapping Start on queued Grand Mocks 6–100 */}
      {queuedMockNotice !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#030714]/82 px-5 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-[360px] rounded-2xl border border-[#F5C542]/38 bg-[#08122E] p-5 space-y-3 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10.5px] font-bold tracking-[0.08em] text-[#C4B5FD]">
                  GRAND MOCK {queuedMockNotice} · OPEN
                </p>
                <h3 className="mt-0.5 text-base font-extrabold text-[#FFE184]">
                  Questions Queued Next
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setQueuedMockNotice(null)}
                aria-label="Close notice"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-[#C7D4F5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs leading-relaxed text-[#D4E0FF]">
              All 100 Grand Mocks are unlocked for everyone. Grand Mocks 1 to{' '}
              {READY_GRAND_MOCK_COUNT} already have all 45 original questions ready. Grand Mock{' '}
              {queuedMockNotice} will be loaded in the upcoming batch — say &ldquo;next&rdquo; in
              chat to generate the next 5 mocks.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setQueuedMockNotice(null);
                  onStartGrandMock(1);
                }}
                className="h-10 flex-1 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] text-xs font-bold text-white"
              >
                Start Grand Mock 1
              </button>
              <button
                type="button"
                onClick={() => setQueuedMockNotice(null)}
                className="h-10 rounded-xl border border-[#F5C542]/30 px-4 text-xs font-semibold text-[#FFE184]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Recent Chapter / Legacy Attempt History */}
      {section === 'chapter' && progress.mockHistory.length > 0 && (
        <section className="space-y-2.5 pt-2">
          <h2 className="text-[15px] font-bold text-white">Recent Attempts</h2>
          <div className="space-y-2">
            {progress.mockHistory.slice(0, 5).map((attempt) => (
              <div
                key={attempt.id}
                className="rounded-xl border border-[#F5C542]/22 bg-[#08122E] px-3.5 py-3 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#FFE184] truncate">{attempt.testTitle}</p>
                  <p className="text-[10.5px] text-[#9FB0D9] tabular-nums">
                    {attempt.correct} right · {attempt.wrong} wrong · {attempt.completedAt}
                  </p>
                </div>
                <span className="font-mono text-sm font-bold text-white tabular-nums shrink-0">
                  {attempt.score}/{attempt.maxScore}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
