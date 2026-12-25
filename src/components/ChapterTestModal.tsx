import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Grid3X3,
  Trophy,
  X,
  RotateCcw
} from 'lucide-react';
import {
  ChapterTest,
  DifficultyLevel,
  MockAttempt,
  QuestionSource
} from '../types/physitry';

interface ChapterTestModalProps {
  test: ChapterTest;
  onClose: () => void;
  onComplete: (attempt: MockAttempt, solvedCountIds: string[]) => void;
}

const SOURCE_ORDER: QuestionSource[] = [
  'NCERT',
  'NCERT Exemplar',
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

export function ChapterTestModal({ test, onClose, onComplete }: ChapterTestModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [marked, setMarked] = useState<Record<string, boolean>>({});
  const [showGrid, setShowGrid] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(test.durationMinutes * 60);
  const [submitted, setSubmitted] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | QuestionSource>('all');

  const questions = test.questions;
  const currentQ = questions[currentIndex];
  const maxScore = questions.length * test.marksPerCorrect;

  const handleSubmit = () => {
    if (submitted) return;
    setSubmitted(true);
    setShowGrid(false);

    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    const solvedIds: string[] = [];

    questions.forEach((q) => {
      const a = answers[q.id];
      if (a === undefined) {
        unanswered += 1;
      } else {
        solvedIds.push(q.id);
        if (a === q.correctIndex) correct += 1;
        else wrong += 1;
      }
    });

    const score = correct * test.marksPerCorrect - wrong * test.negativeMarks;

    onComplete(
      {
        id: `ch-${test.chapterId}-${Date.now()}`,
        testId: `ch-${test.chapterId}`,
        testTitle: `${test.classLevel}: ${test.title} (45 Qs)`,
        score,
        maxScore,
        correct,
        wrong,
        unanswered,
        completedAt: 'Just now',
        isChapterTest: true,
        chapterId: test.chapterId
      },
      solvedIds
    );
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
    const bySource: Record<QuestionSource, { total: number; correct: number; wrong: number }> = {
      NCERT: { total: 0, correct: 0, wrong: 0 },
      'NCERT Exemplar': { total: 0, correct: 0, wrong: 0 },
      'NEET PYQ': { total: 0, correct: 0, wrong: 0 },
      'JEE Main PYQ': { total: 0, correct: 0, wrong: 0 },
      'JEE Advanced PYQ': { total: 0, correct: 0, wrong: 0 }
    };
    const byDiff: Record<DifficultyLevel, { total: number; correct: number; wrong: number }> = {
      Easy: { total: 0, correct: 0, wrong: 0 },
      Medium: { total: 0, correct: 0, wrong: 0 },
      Hard: { total: 0, correct: 0, wrong: 0 }
    };

    let correct = 0;
    let wrong = 0;

    questions.forEach((q) => {
      bySource[q.source].total += 1;
      byDiff[q.difficulty].total += 1;
      const a = answers[q.id];
      if (a !== undefined) {
        if (a === q.correctIndex) {
          correct += 1;
          bySource[q.source].correct += 1;
          byDiff[q.difficulty].correct += 1;
        } else {
          wrong += 1;
          bySource[q.source].wrong += 1;
          byDiff[q.difficulty].wrong += 1;
        }
      }
    });

    const skipped = questions.length - correct - wrong;
    const score = correct * test.marksPerCorrect - wrong * test.negativeMarks;
    const accuracy = correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0;

    return { correct, wrong, skipped, score, accuracy, bySource, byDiff };
  }, [questions, answers, test.marksPerCorrect, test.negativeMarks]);

  const filteredSolutions = useMemo(() => {
    return questions.filter((q) => {
      if (reviewFilter === 'all') return true;
      if (reviewFilter === 'wrong') {
        const a = answers[q.id];
        return a !== undefined && a !== q.correctIndex;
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
              CLASS {test.classLevel} · 45-Q CHAPTER TEST
            </p>
            <h2 className="text-[12.5px] font-bold text-white truncate">{test.title}</h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {!submitted && (
              <>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#F5C542]/40 bg-[#050B1F] px-2.5 py-1 font-mono text-[11.5px] font-bold text-[#FFE184] tabular-nums">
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
              aria-label="Close chapter test"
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
              {/* Compact progress bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-[#9FB0D9] tabular-nums">
                  <span>
                    Progress: <strong className="text-white">{answeredCount}</strong> / 45 answered
                  </span>
                  <span>+4 correct · −1 wrong</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] to-[#F5C542] transition-all duration-200"
                    style={{ width: `${(answeredCount / 45) * 100}%` }}
                  />
                </div>
              </div>

              {currentQ && (
                <div className="gold-card rounded-2xl p-4 space-y-3.5">
                  {/* Question metadata line — clean unboxed typography */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="font-mono font-bold text-[#F5C542] tabular-nums">
                      Q{currentQ.index} / 45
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

                  <p className="text-[11px] font-medium text-[#8FA2CF]">{currentQ.concept}</p>

                  <p className="text-[13.5px] font-medium leading-relaxed text-white">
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
                      <Flag className={`h-3.5 w-3.5 ${marked[currentQ.id] ? 'fill-[#F5C542]' : ''}`} />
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
                Submit Test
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
          /* Result Summary & Analytics */
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 no-scrollbar animate-fade-slide">
            <div className="gold-card rounded-2xl p-5 text-center space-y-2">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5C542]/15 text-[#F5C542]">
                <Trophy className="h-6 w-6" />
              </span>
              <p className="text-[10.5px] font-bold tracking-[0.1em] text-[#F5C542]">
                CHAPTER TEST SCORECARD
              </p>
              <p className="text-3xl font-extrabold text-white tabular-nums">
                {analytics.score} / {maxScore}
              </p>
              <p className="text-xs font-semibold text-[#C4B5FD] tabular-nums">
                Accuracy: {analytics.accuracy}%
              </p>
              <div className="flex items-center justify-center gap-4 pt-1 text-xs tabular-nums">
                <span className="text-emerald-300 font-semibold">{analytics.correct} Right</span>
                <span className="text-rose-300 font-semibold">{analytics.wrong} Wrong</span>
                <span className="text-[#9FB0D9]">{analytics.skipped} Skipped</span>
              </div>
            </div>

            {/* Source-wise Breakdown (15 / 8 / 8 / 8 / 6) */}
            <div className="gold-card rounded-2xl p-4 space-y-2.5">
              <h3 className="text-xs font-bold tracking-[0.06em] text-[#FFE184]">
                SOURCE-WISE BREAKDOWN (45 Qs)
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

            {/* Difficulty-wise Breakdown (15 / 20 / 10) */}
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

            {/* Solutions Filter */}
            <div className="space-y-2.5">
              <h3 className="text-sm font-bold text-white">Detailed Solutions</h3>
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {(['all', 'wrong', ...SOURCE_ORDER] as const).map((f) => (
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
                    {f === 'all' ? 'All (45)' : f === 'wrong' ? `Wrong (${analytics.wrong})` : f}
                  </button>
                ))}
              </div>

              <div className="space-y-2.5">
                {filteredSolutions.map((q) => {
                  const chosen = answers[q.id];
                  const ok = chosen === q.correctIndex;
                  return (
                    <div key={q.id} className="gold-card rounded-2xl p-3.5 space-y-1.5">
                      <div className="flex items-center justify-between text-[10.5px]">
                        <span className="font-semibold text-[#C4B5FD]">
                          Q{q.index} · {q.source} · {q.difficulty}
                        </span>
                        <span
                          className={`font-bold ${
                            chosen === undefined
                              ? 'text-[#9FB0D9]'
                              : ok
                                ? 'text-emerald-300'
                                : 'text-rose-300'
                          }`}
                        >
                          {chosen === undefined ? 'Skipped' : ok ? '+4' : '−1'}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-white leading-relaxed">{q.question}</p>
                      <p className="text-[11.5px] font-semibold text-emerald-300">
                        Correct ({String.fromCharCode(65 + q.correctIndex)}): {q.options[q.correctIndex]}
                      </p>
                      {chosen !== undefined && chosen !== q.correctIndex && (
                        <p className="text-[11px] text-rose-300">
                          Your answer ({String.fromCharCode(65 + chosen)}): {q.options[chosen]}
                        </p>
                      )}
                      <p className="text-[11.5px] text-[#B8C6EC] leading-relaxed">
                        {q.explanation}
                      </p>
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
