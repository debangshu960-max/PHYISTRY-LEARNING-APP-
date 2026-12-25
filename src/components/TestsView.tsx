import { useMemo, useState } from 'react';
import { Clock, PlayCircle, Search, ShieldCheck, Trophy } from 'lucide-react';
import { MockTest, UserProgress } from '../types/physitry';
import { CHAPTER_TEST_BLUEPRINT, CHAPTER_TEST_SUMMARIES } from '../data/chapterTests';

interface TestsViewProps {
  mockTests: MockTest[];
  progress: UserProgress;
  onStartTest: (test: MockTest) => void;
  onStartChapterTest: (chapterId: string) => void;
}

export function TestsView({
  mockTests,
  progress,
  onStartTest,
  onStartChapterTest
}: TestsViewProps) {
  const [section, setSection] = useState<'chapter' | 'grand'>('chapter');
  const [classFilter, setClassFilter] = useState<'all' | 11 | 12>('all');
  const [search, setSearch] = useState('');

  const bestScore =
    progress.mockHistory.length > 0
      ? Math.max(...progress.mockHistory.map((m) => Math.round((m.score / m.maxScore) * 100)))
      : null;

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
            {progress.mockHistory.length}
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
          Grand Mocks ({mockTests.length})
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
        /* Grand Mocks */
        <div className="space-y-3 animate-fade-in">
          {mockTests.map((test) => {
            const lastAttempt = progress.mockHistory.find((h) => h.testId === test.id);
            return (
              <article key={test.id} className="gold-card rounded-2xl p-4 space-y-3">
                <div>
                  <p className="text-[10.5px] font-bold text-[#C4B5FD]">
                    {test.classScope} · {test.difficulty}
                  </p>
                  <h2 className="mt-0.5 text-[15px] font-bold text-[#FFE184]">{test.title}</h2>
                  <p className="mt-1 text-[11.5px] text-[#A8B8E0]">{test.subtitle}</p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-3 text-[11px] text-[#9FB0D9] tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#F5C542]" />
                      {test.durationMinutes} min
                    </span>
                    <span>{test.questionIds.length} Qs</span>
                    <span>{test.questionIds.length * test.marksPerCorrect} marks</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onStartTest(test)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] px-4 text-xs font-bold text-white shadow-[0_8px_20px_rgba(124,58,237,0.35)] hover:brightness-110 active:scale-[0.97] transition-all whitespace-nowrap"
                  >
                    <PlayCircle className="h-4 w-4" />
                    {lastAttempt ? 'Retake' : 'Start Test'}
                  </button>
                </div>

                {lastAttempt && (
                  <div className="border-t border-[#F5C542]/18 pt-2.5 flex items-center justify-between text-[11px] text-[#9FB0D9] tabular-nums">
                    <span>
                      Last score:{' '}
                      <strong className="text-white">
                        {lastAttempt.score}/{lastAttempt.maxScore}
                      </strong>
                    </span>
                    <span>{lastAttempt.completedAt}</span>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Recent Attempt History */}
      {progress.mockHistory.length > 0 && (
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
