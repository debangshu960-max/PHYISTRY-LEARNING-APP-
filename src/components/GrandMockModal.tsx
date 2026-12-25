import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Grid3X3,
  RotateCcw,
  Trophy,
  X
} from 'lucide-react';
import {
  DifficultyLevel,
  GrandMockAttempt,
  GrandMockQuestion,
  GrandMockSource
} from '../types/physitry';
import { estimatePhysicsPercentileAndRank, formatDuration } from '../data/grandMocks/scoring';

interface GrandMockModalProps {
  mockNumber: number;
  questions: GrandMockQuestion[];
  onClose: () => void;
  onComplete: (attempt: GrandMockAttempt) => void;
}

const TOTAL_SECONDS = 60 * 60; // 60 minutes

const SOURCE_ORDER: GrandMockSource[] = [
  'NCERT',
  'Exemplar',
  'NEET PYQ',
  'JEE Main PYQ',
  'JEE Advanced PYQ'
];

const DIFFICULTY_ORDER: DifficultyLevel[] = ['Easy', 'Medium', 'Hard'];

function diffColorClass(d: DifficultyLevel): string {
  if (d === 'Easy') return 'text-emerald-300';
  if (d === 'Medium') return 'text-[#FFE184]';
  return 'text-rose-300';
}

type SolutionFilter = 'all' | 'wrong' | 'skipped' | DifficultyLevel | GrandMockSource;

export function GrandMockModal({
  mockNumber,
  questions,
  onClose,
  onComplete
}: GrandMockModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [marked, setMarked] = useState<Record<string, boolean>>({});
  const [showGrid, setShowGrid] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [submitted, setSubmitted] = useState(false);
  const [timeTakenSeconds, setTimeTakenSeconds] = useState(0);
  const [reviewFilter, setReviewFilter] = useState<SolutionFilter>('all');

  const currentQ = questions[currentIndex];
  const maxScore = questions.length * 4;

  const handleSubmit = () => {
    if (submitted) return;
    const elapsed = Math.max(1, TOTAL_SECONDS - secondsLeft);
    setTimeTakenSeconds(elapsed);
    setSubmitted(true);
    setShowGrid(false);

    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    const chapterStats: Record<string, { chapterTag: string; missed: number; total: number }> = {};

    questions.forEach((q) => {
      if (!chapterStats[q.chapterId]) {
        chapterStats[q.chapterId] = { chapterTag: q.chapterTag, missed: 0, total: 0 };
      }
      chapterStats[q.chapterId].total += 1;

      const a = answers[q.id];
      if (a === undefined) {
        skipped += 1;
        chapterStats[q.chapterId].missed += 1;
      } else if (a === q.correctIndex) {
        correct += 1;
      } else {
        wrong += 1;
        chapterStats[q.chapterId].missed += 1;
      }
    });

    const score = correct * 4 - wrong * 1;
    const accuracy = correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0;
    const estimate = estimatePhysicsPercentileAndRank(score);

    const weakTopics = Object.entries(chapterStats)
      .filter(([, s]) => s.missed > 0)
      .map(([chapterId, s]) => ({
        chapterId,
        chapterTag: s.chapterTag,
        missed: s.missed,
        total: s.total
      }))
      .sort((a, b) => b.missed - a.missed || a.chapterTag.localeCompare(b.chapterTag));

    const attempt: GrandMockAttempt = {
      id: `gm-${mockNumber}-${Date.now()}`,
      mockNumber,
      score,
      maxScore,
      correct,
      wrong,
      skipped,
      accuracy,
      timeTakenSeconds: elapsed,
      expectedPercentile: estimate.percentile,
      expectedRankRange: estimate.rankRange,
      weakTopics,
      completedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      })
    };

    onComplete(attempt);
  };

  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted]);

  useEffect(() => {
    if (secondsLeft === 0 && !submitted) {
      handleSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, submitted]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const answeredCount = Object.keys(answers).length;
  const markedCount = Object.values(marked).filter(Boolean).length;

  const analytics = useMemo(() => {
    const bySource: Record<GrandMockSource, { total: number; correct: number; wrong: number }> = {
      NCERT: { total: 0, correct: 0, wrong: 0 },
      Exemplar: { total: 0, correct: 0, wrong: 0 },
      'NEET PYQ': { total: 0, correct: 0, wrong: 0 },
      'JEE Main PYQ': { total: 0, correct: 0, wrong: 0 },
      'JEE Advanced PYQ': { total: 0, correct: 0, wrong: 0 }
    };
    const byDiff: Record<DifficultyLevel, { total: number; correct: number; wrong: number }> = {
      Easy: { total: 0, correct: 0, wrong: 0 },
      Medium: { total: 0, correct: 0, wrong: 0 },
      Hard: { total: 0, correct: 0, wrong: 0 }
    };
    const chapterMap: Record<
      string,
      { chapterId: string; chapterTag: string; missed: number; total: number }
    > = {};

    let correct = 0;
    let wrong = 0;

    questions.forEach((q) => {
      bySource[q.source].total += 1;
      byDiff[q.difficulty].total += 1;
      if (!chapterMap[q.chapterId]) {
        chapterMap[q.chapterId] = {
          chapterId: q.chapterId,
          chapterTag: q.chapterTag,
          missed: 0,
          total: 0
        };
      }
      chapterMap[q.chapterId].total += 1;

      const a = answers[q.id];
      if (a === undefined) {
        chapterMap[q.chapterId].missed += 1;
      } else if (a === q.correctIndex) {
        correct += 1;
        bySource[q.source].correct += 1;
        byDiff[q.difficulty].correct += 1;
      } else {
        wrong += 1;
        bySource[q.source].wrong += 1;
        byDiff[q.difficulty].wrong += 1;
        chapterMap[q.chapterId].missed += 1;
      }
    });

    const skipped = questions.length - correct - wrong;
    const score = correct * 4 - wrong * 1;
    const accuracy = correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0;
    const estimate = estimatePhysicsPercentileAndRank(score);
    const weakTopics = Object.values(chapterMap)
      .filter((c) => c.missed > 0)
      .sort((a, b) => b.missed - a.missed || a.chapterTag.localeCompare(b.chapterTag));

    return {
      correct,
      wrong,
      skipped,
      score,
      accuracy,
      percentile: estimate.percentile,
      rankRange: estimate.rankRange,
      weakTopics,
      bySource,
      byDiff
    };
  }, [questions, answers]);

  const filteredSolutions = useMemo(() => {
    return questions.filter((q) => {
      if (reviewFilter === 'all') return true;
      if (reviewFilter === 'wrong') {
        const a = answers[q.id];
        return a !== undefined && a !== q.correctIndex;
      }
      if (reviewFilter === 'skipped') {
        return answers[q.id] === undefined;
      }
      if (DIFFICULTY_ORDER.includes(reviewFilter as DifficultyLevel)) {
        return q.difficulty === reviewFilter;
      }
      return q.source === reviewFilter;
    });
  }, [questions, answers, reviewFilter]);

  return (
    <div className="fixed inset-0 z-50 flex justify-center bg-[#030714]/94 backdrop-blur-sm animate-fade-in">
      <div className="relative flex h-dvh w-full max-w-[430px] flex-col bg-[#050B1F] sm:border-x sm:border-[#F5C542]/24">
        {/* Top Bar */}
        <header className="flex items-center justify-between gap-2 border-b border-[#F5C542]/26 bg-[#08122E] px-3.5 py-2.5">
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-[0.08em] text-[#C4B5FD]">
              FULL SYLLABUS · 45 Qs · 180 MARKS
            </p>
            <h2 className="text-[13px] font-bold text-white truncate">Grand Mock {mockNumber}</h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {!submitted && (
              <>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[11.5px] font-bold tabular-nums ${
                    secondsLeft <= 300
                      ? 'border-rose-400/60 bg-rose-500/15 text-rose-200'
                      : 'border-[#F5C542]/40 bg-[#050B1F] text-[#FFE184]'
                  }`}
                >
                  <Clock className="h-3 w-3" />
                  {mins}:{secs}
                </span>
                <button
                  type="button"
                  onClick={() => setShowGrid((g) => !g)}
                  aria-label="Toggle 45-question palette"
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                    showGrid
                      ? 'border-[#F5C542] bg-[#F5C542] text-[#050B1F]'
                      : 'border-[#F5C542]/25 bg-white/5 text-[#FFE184]'
                  }`}
                >
                  <Grid3X3 className="h-4 w-4" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close grand mock"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-[#C7D4F5] hover:text-white"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>
        </header>

        {!submitted ? (
          <>
            {/* Palette Overlay */}
            {showGrid && (
              <div className="border-b border-[#F5C542]/28 bg-[#07112C] px-4 py-3 space-y-3 animate-fade-in">
                <div className="flex items-center justify-between text-[11px] tabular-nums">
                  <span className="text-[#C7D4F5] font-semibold">
                    Answered: <strong className="text-white">{answeredCount}/45</strong>
                  </span>
                  <span className="text-[#FFE184] font-semibold">Marked: {markedCount}</span>
                  <span className="text-[#8FA2CF]">Left: {45 - answeredCount}</span>
                </div>
                <div className="grid grid-cols-9 gap-1.5 max-h-[210px] overflow-y-auto no-scrollbar">
                  {questions.map((q, idx) => {
                    const isAns = answers[q.id] !== undefined;
                    const isMark = !!marked[q.id];
                    const isCur = idx === currentIndex;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          setCurrentIndex(idx);
                          setShowGrid(false);
                        }}
                        className={`h-8 rounded-lg border font-mono text-[11px] font-bold tabular-nums transition-colors ${
                          isCur
                            ? 'border-[#F5C542] bg-[#F5C542] text-[#050B1F]'
                            : isMark
                              ? 'border-[#F5C542]/70 bg-[#F5C542]/22 text-[#FFE184]'
                              : isAns
                                ? 'border-[#8B5CF6] bg-[#7C3AED]/38 text-white'
                                : 'border-white/12 bg-[#050B1F] text-[#8FA2CF]'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Question Body */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 no-scrollbar">
              {/* Compact Progress Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-[#9FB0D9] tabular-nums">
                  <span>
                    Progress: <strong className="text-white">{answeredCount}</strong> / 45 answered
                  </span>
                  <span>+4 correct · −1 wrong · 0 skip</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] to-[#F5C542] transition-all duration-200"
                    style={{ width: `${(answeredCount / questions.length) * 100}%` }}
                  />
                </div>
              </div>

              {currentQ && (
                <div className="gold-card rounded-2xl p-4 space-y-3.5">
                  {/* Unboxed crisp metadata line */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="font-mono font-bold text-[#F5C542] tabular-nums">
                      Q{currentQ.index} / 45 · Class {currentQ.classLevel}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-[#C4B5FD]">{currentQ.source}</span>
                      <span aria-hidden="true" className="text-[#6E82B4]">
                        ·
                      </span>
                      <span className={`font-bold ${diffColorClass(currentQ.difficulty)}`}>
                        {currentQ.difficulty}
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] font-medium text-[#8FA2CF]">
                    {currentQ.chapterTag} · {currentQ.format}
                  </p>

                  <p className="whitespace-pre-line text-[13.5px] font-medium leading-relaxed text-white">
                    {currentQ.question}
                  </p>

                  <div className="space-y-2.5 pt-1">
                    {currentQ.options.map((opt, idx) => {
                      const selected = answers[currentQ.id] === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [currentQ.id]: idx
                            }))
                          }
                          className={`flex min-h-[46px] w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-[12.5px] font-medium transition-colors ${
                            selected
                              ? 'border-[#F5C542] bg-[#F5C542]/18 text-[#FFE184]'
                              : 'border-[#F5C542]/22 bg-[#050B1F] text-[#D4E0FF] hover:border-[#F5C542]/50'
                          }`}
                        >
                          <span className="font-mono text-xs font-bold shrink-0">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Action row: Mark Review & Clear */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() =>
                        setMarked((prev) => ({
                          ...prev,
                          [currentQ.id]: !prev[currentQ.id]
                        }))
                      }
                      className={`inline-flex items-center gap-1.5 text-[11.5px] font-semibold transition-colors ${
                        marked[currentQ.id]
                          ? 'text-[#F5C542]'
                          : 'text-[#8FA2CF] hover:text-white'
                      }`}
                    >
                      <Flag
                        className={`h-3.5 w-3.5 ${marked[currentQ.id] ? 'fill-[#F5C542]' : ''}`}
                      />
                      {marked[currentQ.id] ? 'Marked for Review' : 'Mark for Review'}
                    </button>

                    {answers[currentQ.id] !== undefined && (
                      <button
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => {
                            const next = { ...prev };
                            delete next[currentQ.id];
                            return next;
                          })
                        }
                        className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#8FA2CF] hover:text-rose-300"
                      >
                        <RotateCcw className="h-3 w-3" />
                        Clear
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Controls */}
            <footer className="border-t border-[#F5C542]/24 bg-[#08122E] px-4 py-3 flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="inline-flex h-11 items-center gap-1 rounded-xl border border-[#F5C542]/28 px-3 text-xs font-semibold text-[#C7D4F5] disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </button>

              <button
                type="button"
                onClick={handleSubmit}
                className="h-11 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] px-5 text-xs font-bold text-white shadow-[0_6px_18px_rgba(124,58,237,0.42)]"
              >
                Submit Mock
              </button>

              <button
                type="button"
                disabled={currentIndex === questions.length - 1}
                onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                className="inline-flex h-11 items-center gap-1 rounded-xl border border-[#F5C542]/28 px-3 text-xs font-semibold text-[#FFE184] disabled:opacity-35"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </footer>
          </>
        ) : (
          /* Result Screen */
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 no-scrollbar animate-fade-slide">
            {/* Hero Score Card */}
            <div className="gold-card rounded-2xl p-5 text-center space-y-2.5">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5C542]/15 text-[#F5C542]">
                <Trophy className="h-6 w-6" />
              </span>
              <p className="text-[10.5px] font-bold tracking-[0.1em] text-[#F5C542]">
                GRAND MOCK {mockNumber} SCORECARD
              </p>
              <p className="text-3xl font-extrabold text-white tabular-nums">
                {analytics.score} / {maxScore}
              </p>
              <div className="flex items-center justify-center gap-4 text-xs tabular-nums">
                <span className="text-emerald-300 font-semibold">{analytics.correct} Correct</span>
                <span className="text-rose-300 font-semibold">{analytics.wrong} Wrong</span>
                <span className="text-[#9FB0D9]">{analytics.skipped} Skipped</span>
              </div>
              <div className="flex items-center justify-center gap-4 pt-1 border-t border-white/10 text-xs text-[#C7D4F5] tabular-nums">
                <span>
                  Accuracy: <strong className="text-white">{analytics.accuracy}%</strong>
                </span>
                <span>
                  Time Taken:{' '}
                  <strong className="font-mono text-white">
                    {formatDuration(timeTakenSeconds)}
                  </strong>
                </span>
              </div>
            </div>

            {/* Expected Percentile & Rank Range */}
            <div className="rounded-2xl border border-[#A78BFA]/35 bg-gradient-to-br from-[#1B1242] via-[#0B1536] to-[#08122E] p-4 space-y-3">
              <p className="text-[10.5px] font-bold tracking-[0.08em] text-[#C4B5FD]">
                PHYSICS-ONLY NEET PROJECTION
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-[#050B1F]/70 p-3">
                  <p className="text-[10.5px] text-[#9FB0D9]">Expected Percentile</p>
                  <p className="mt-1 font-mono text-lg font-extrabold text-[#FFE184] tabular-nums">
                    {analytics.percentile.toFixed(2)}%
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#050B1F]/70 p-3">
                  <p className="text-[10.5px] text-[#9FB0D9]">Expected AIR Range</p>
                  <p className="mt-1 font-mono text-[13px] font-extrabold text-white tabular-nums leading-snug">
                    {analytics.rankRange}
                  </p>
                </div>
              </div>
              <p className="text-[10px] leading-relaxed text-[#9FB0D9]">
                Estimated from Physics score only, based on previous NEET trends.
              </p>
            </div>

            {/* Chapter-wise Weak Topics */}
            <div className="gold-card rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.06em] text-[#FFE184]">
                  <AlertTriangle className="h-3.5 w-3.5 text-rose-300" />
                  CHAPTER-WISE WEAK TOPICS
                </h3>
                <span className="text-[10.5px] text-[#9FB0D9] tabular-nums">
                  {analytics.weakTopics.length} chapters
                </span>
              </div>

              {analytics.weakTopics.length === 0 ? (
                <p className="text-xs text-emerald-300">
                  Perfect paper — zero wrong or skipped questions across all 28 chapters!
                </p>
              ) : (
                <div className="space-y-1.5 max-h-[210px] overflow-y-auto no-scrollbar pr-0.5">
                  {analytics.weakTopics.map((topic) => (
                    <div
                      key={topic.chapterId}
                      className="flex items-center justify-between rounded-xl border border-white/8 bg-[#050B1F] px-3 py-2 text-[11.5px]"
                    >
                      <span className="text-[#D4E0FF] font-medium truncate pr-2">
                        {topic.chapterTag}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-rose-300 tabular-nums shrink-0">
                        {topic.missed}/{topic.total} missed
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Source Breakdown */}
            <div className="gold-card rounded-2xl p-4 space-y-2.5">
              <h3 className="text-xs font-bold tracking-[0.06em] text-[#FFE184]">
                SOURCE-WISE BREAKDOWN
              </h3>
              <div className="space-y-2">
                {SOURCE_ORDER.map((src) => {
                  const row = analytics.bySource[src];
                  const pct = row.total ? Math.round((row.correct / row.total) * 100) : 0;
                  return (
                    <div key={src} className="space-y-1">
                      <div className="flex items-center justify-between text-[11px] tabular-nums">
                        <span className="text-[#D4E0FF] font-semibold">{src}</span>
                        <span className="font-mono text-[#9FB0D9]">
                          {row.correct}/{row.total} correct ({pct}%)
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-[#F5C542]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Difficulty Breakdown */}
            <div className="gold-card rounded-2xl p-4 space-y-2.5">
              <h3 className="text-xs font-bold tracking-[0.06em] text-[#FFE184]">
                DIFFICULTY BREAKDOWN
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {DIFFICULTY_ORDER.map((d) => {
                  const row = analytics.byDiff[d];
                  return (
                    <div
                      key={d}
                      className="rounded-xl border border-white/10 bg-[#050B1F] p-2.5 text-center"
                    >
                      <p className={`text-[11px] font-bold ${diffColorClass(d)}`}>{d}</p>
                      <p className="mt-1 font-mono text-sm font-extrabold text-white tabular-nums">
                        {row.correct}/{row.total}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Full Solutions */}
            <div className="space-y-2.5">
              <h3 className="text-sm font-bold text-white">Full Solutions</h3>
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {(
                  [
                    'all',
                    'wrong',
                    'skipped',
                    ...DIFFICULTY_ORDER,
                    ...SOURCE_ORDER
                  ] as SolutionFilter[]
                ).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setReviewFilter(f)}
                    className={`h-8 shrink-0 rounded-full border px-3 text-[11px] font-semibold whitespace-nowrap ${
                      reviewFilter === f
                        ? 'border-[#F5C542] bg-[#F5C542] text-[#050B1F]'
                        : 'border-[#F5C542]/24 bg-[#08122E] text-[#B8C6EC]'
                    }`}
                  >
                    {f === 'all'
                      ? 'All (45)'
                      : f === 'wrong'
                        ? `Wrong (${analytics.wrong})`
                        : f === 'skipped'
                          ? `Skipped (${analytics.skipped})`
                          : f}
                  </button>
                ))}
              </div>

              <div className="space-y-2.5">
                {filteredSolutions.map((q) => {
                  const chosen = answers[q.id];
                  const ok = chosen === q.correctIndex;
                  return (
                    <div key={q.id} className="gold-card rounded-2xl p-3.5 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-1 text-[10.5px]">
                        <span className="font-semibold text-[#C4B5FD]">
                          Q{q.index} · {q.chapterTag} · {q.source} · {q.difficulty}
                        </span>
                        <span
                          className={`font-bold tabular-nums ${
                            chosen === undefined
                              ? 'text-[#9FB0D9]'
                              : ok
                                ? 'text-emerald-300'
                                : 'text-rose-300'
                          }`}
                        >
                          {chosen === undefined ? 'Skipped (0)' : ok ? '+4' : '−1'}
                        </span>
                      </div>
                      <p className="whitespace-pre-line text-xs font-medium text-white leading-relaxed">
                        {q.question}
                      </p>
                      <p className="text-[11.5px] font-semibold text-emerald-300">
                        Correct ({String.fromCharCode(65 + q.correctIndex)}):{' '}
                        {q.options[q.correctIndex]}
                      </p>
                      {chosen !== undefined && chosen !== q.correctIndex && (
                        <p className="text-[11px] text-rose-300">
                          Your answer ({String.fromCharCode(65 + chosen)}): {q.options[chosen]}
                        </p>
                      )}
                      <p className="text-[11.5px] text-[#B8C6EC] leading-relaxed">{q.solution}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="h-12 w-full rounded-xl bg-[#F5C542] text-sm font-bold text-[#050B1F]"
            >
              Done &amp; Return
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
