import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Flag,
  Grid3X3,
  Loader2,
  RotateCcw,
  Trophy,
  X
} from 'lucide-react';
import { MahadanobQuestion } from '../data/mahadanob/types';
import { estimatePhysicsPercentileAndRank, formatDuration } from '../data/grandMocks/scoring';
import { downloadBrandedTestPdf } from '../lib/brandedPdf';

export interface MahadanobPhysicsAttempt {
  id: string;
  score: number;
  maxScore: number;
  correct: number;
  wrong: number;
  skipped: number;
  accuracy: number;
  timeTakenSeconds: number;
  expectedPercentile: number;
  expectedRankRange: string;
  completedAt: string;
}

interface MahadanobPhysicsModalProps {
  questions: MahadanobQuestion[];
  onClose: () => void;
  onComplete: (attempt: MahadanobPhysicsAttempt) => void;
}

const TOTAL_SECONDS = 60 * 60; // 60 minutes for 45 Physics MCQs
type ReviewFilter = 'all' | 'wrong' | 'skipped' | 'correct';

export function MahadanobPhysicsModal({
  questions,
  onClose,
  onComplete
}: MahadanobPhysicsModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [marked, setMarked] = useState<Record<number, boolean>>({});
  const [showGrid, setShowGrid] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [submitted, setSubmitted] = useState(false);
  const [timeTakenSeconds, setTimeTakenSeconds] = useState(0);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

  const handleDownloadPdf = async () => {
    if (isDownloadingPdf) return;
    setIsDownloadingPdf(true);
    try {
      await downloadBrandedTestPdf({
        filename: 'Physitry_Learning_Mahadanob_Test_01.pdf',
        title: 'MAHADANOB TEST -01 · PHYSICS',
        subtitle: 'Physitry Special · Mathematical Tools & Vectors',
        durationMinutes: 60,
        maxMarks: questions.length * 4,
        markingScheme: '+4 / -1',
        instructions: [
          'All questions are single-correct Multiple Choice Questions (MCQs).',
          'Correct answer: +4 marks; Incorrect answer: -1 mark; Unattempted: 0.',
          'Answer key and brief solutions are placed on a separate final page.'
        ],
        questions: questions.map((q) => ({
          index: q.index,
          topic: q.subject,
          question: q.question,
          diagramUrl: q.imageUrl,
          options: q.options,
          correctIndex: q.correctIndex,
          solution: q.solution
        }))
      });
    } finally {
      setIsDownloadingPdf(false);
    }
  };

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

    questions.forEach((q) => {
      const a = answers[q.index];
      if (a === undefined) skipped += 1;
      else if (a === q.correctIndex) correct += 1;
      else wrong += 1;
    });

    const score = correct * 4 - wrong;
    const accuracy = correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0;
    const est = estimatePhysicsPercentileAndRank(score);

    onComplete({
      id: `mahadanob-phy-${Date.now()}`,
      score,
      maxScore,
      correct,
      wrong,
      skipped,
      accuracy,
      timeTakenSeconds: elapsed,
      expectedPercentile: est.percentile,
      expectedRankRange: est.rankRange,
      completedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      })
    });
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

  const resultStats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    questions.forEach((q) => {
      const a = answers[q.index];
      if (a === undefined) skipped += 1;
      else if (a === q.correctIndex) correct += 1;
      else wrong += 1;
    });
    const score = correct * 4 - wrong;
    const accuracy = correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0;
    const est = estimatePhysicsPercentileAndRank(score);
    return { correct, wrong, skipped, score, accuracy, est };
  }, [questions, answers]);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      const a = answers[q.index];
      if (reviewFilter === 'wrong') return a !== undefined && a !== q.correctIndex;
      if (reviewFilter === 'skipped') return a === undefined;
      if (reviewFilter === 'correct') return a === q.correctIndex;
      return true;
    });
  }, [questions, answers, reviewFilter]);

  const handleRestart = () => {
    setAnswers({});
    setMarked({});
    setCurrentIndex(0);
    setSecondsLeft(TOTAL_SECONDS);
    setSubmitted(false);
    setTimeTakenSeconds(0);
    setReviewFilter('all');
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 z-50 flex justify-center bg-[#030714]/92 backdrop-blur-sm">
        <div className="flex h-full w-full max-w-[430px] flex-col bg-[#050B1F] sm:border-x sm:border-[#F5C542]/20">
          {/* Header */}
          <header className="flex items-center justify-between border-b border-[#F5C542]/20 bg-[#07102B] px-4 py-3">
            <div className="min-w-0">
              <p className="text-[10px] font-bold tracking-[0.12em] text-[#F5C542]">
                MAHADANOB TEST · RESULT
              </p>
              <h2 className="truncate text-sm font-extrabold text-white">
                Physics (Mathematical Tools &amp; Vectors)
              </h2>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={isDownloadingPdf}
                aria-label="Download branded PDF paper"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F5C542]/30 bg-[#050B1F] text-[#FFE184] disabled:opacity-60"
              >
                {isDownloadingPdf ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Download className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close result"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-[#D4E0FF]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 pb-24">
            {/* Hero Score Card */}
            <div className="gold-card rounded-2xl p-4 text-center space-y-3">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5C542]/15 text-[#F5C542]">
                <Trophy className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-[#9FB0D9]">PHYSICS SCORE</p>
                <p className="mt-0.5 text-4xl font-extrabold text-white tabular-nums">
                  {resultStats.score}
                  <span className="text-lg font-bold text-[#9FB0D9]">/{maxScore}</span>
                </p>
              </div>
              <div className="grid grid-cols-4 gap-2 pt-1 text-center">
                <div className="rounded-xl bg-[#050B1F]/70 py-2">
                  <p className="text-sm font-extrabold text-emerald-300 tabular-nums">
                    {resultStats.correct}
                  </p>
                  <p className="text-[10px] text-[#9FB0D9]">Correct</p>
                </div>
                <div className="rounded-xl bg-[#050B1F]/70 py-2">
                  <p className="text-sm font-extrabold text-rose-300 tabular-nums">
                    {resultStats.wrong}
                  </p>
                  <p className="text-[10px] text-[#9FB0D9]">Wrong</p>
                </div>
                <div className="rounded-xl bg-[#050B1F]/70 py-2">
                  <p className="text-sm font-extrabold text-[#FFE184] tabular-nums">
                    {resultStats.skipped}
                  </p>
                  <p className="text-[10px] text-[#9FB0D9]">Skipped</p>
                </div>
                <div className="rounded-xl bg-[#050B1F]/70 py-2">
                  <p className="text-sm font-extrabold text-[#C4B5FD] tabular-nums">
                    {resultStats.accuracy}%
                  </p>
                  <p className="text-[10px] text-[#9FB0D9]">Accuracy</p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-[#F5C542]/18 pt-2.5 text-[11px] text-[#C7D4F5] tabular-nums">
                <span>Time: {formatDuration(timeTakenSeconds)}</span>
                <span>Est. {resultStats.est.percentile.toFixed(2)}%ile · AIR {resultStats.est.rankRange}</span>
              </div>
              <p className="text-[10px] text-[#8FA2CF]">
                Estimated from Physics score only, based on previous NEET trends.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="grid grid-cols-4 gap-1 rounded-xl border border-[#F5C542]/24 bg-[#08122E] p-1">
              {(
                [
                  { id: 'all', label: `All (${questions.length})` },
                  { id: 'wrong', label: `Wrong (${resultStats.wrong})` },
                  { id: 'skipped', label: `Skip (${resultStats.skipped})` },
                  { id: 'correct', label: `Right (${resultStats.correct})` }
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setReviewFilter(f.id)}
                  className={`h-8 rounded-lg text-[10.5px] font-semibold transition-colors whitespace-nowrap ${
                    reviewFilter === f.id
                      ? 'bg-[#F5C542] text-[#050B1F]'
                      : 'text-[#9FB0D9] hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Solutions List */}
            <div className="space-y-3">
              {filteredQuestions.map((q) => {
                const picked = answers[q.index];
                const isRight = picked === q.correctIndex;
                const isSkipped = picked === undefined;
                return (
                  <article
                    key={q.index}
                    className={`rounded-2xl border p-3.5 space-y-2.5 ${
                      isSkipped
                        ? 'border-[#F5C542]/25 bg-[#08122E]'
                        : isRight
                          ? 'border-emerald-400/35 bg-emerald-950/20'
                          : 'border-rose-400/35 bg-rose-950/20'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10.5px] font-bold">
                      <span className="text-[#F5C542]">Q{q.index} · Physics</span>
                      <span
                        className={
                          isSkipped
                            ? 'text-[#FFE184]'
                            : isRight
                              ? 'text-emerald-300'
                              : 'text-rose-300'
                        }
                      >
                        {isSkipped ? 'Skipped (0)' : isRight ? 'Correct (+4)' : 'Wrong (−1)'}
                      </span>
                    </div>

                    <p className="text-[13px] font-semibold leading-relaxed text-white">
                      {q.question}
                    </p>

                    {q.imageUrl && (
                      <div className="overflow-hidden rounded-xl border border-[#F5C542]/25 bg-white p-2">
                        <img
                          src={q.imageUrl}
                          alt={q.imageAlt ?? `Diagram for Question ${q.index}`}
                          className="mx-auto max-h-56 w-auto object-contain"
                        />
                      </div>
                    )}

                    <div className="space-y-1.5">
                      {q.options.map((opt, idx) => {
                        const isCorrectOpt = idx === q.correctIndex;
                        const isPickedOpt = idx === picked;
                        return (
                          <div
                            key={idx}
                            className={`rounded-xl border px-3 py-2 text-xs ${
                              isCorrectOpt
                                ? 'border-emerald-400/60 bg-emerald-500/15 font-semibold text-emerald-100'
                                : isPickedOpt
                                  ? 'border-rose-400/60 bg-rose-500/15 text-rose-100'
                                  : 'border-white/10 bg-[#050B1F]/50 text-[#C7D4F5]'
                            }`}
                          >
                            <span className="mr-2 font-mono font-bold text-[#F5C542]">
                              ({String.fromCharCode(65 + idx)})
                            </span>
                            {opt}
                          </div>
                        );
                      })}
                    </div>

                    <div className="rounded-xl bg-[#050B1F]/80 p-3 text-[11.5px] leading-relaxed text-[#D4E0FF]">
                      <span className="font-bold text-[#FFE184]">Solution: </span>
                      {q.solution}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <footer className="flex items-center gap-2.5 border-t border-[#F5C542]/20 bg-[#07102B] px-4 py-3">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#F5C542]/35 bg-[#08122E] text-xs font-bold text-[#FFE184]"
            >
              <RotateCcw className="h-4 w-4" />
              Retake Test
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-11 flex-1 items-center justify-center rounded-xl bg-[#F5C542] text-xs font-bold text-[#050B1F]"
            >
              Done
            </button>
          </footer>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-center bg-[#030714]/92 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-[430px] flex-col bg-[#050B1F] sm:border-x sm:border-[#F5C542]/20">
        {/* Top Bar */}
        <header className="flex items-center justify-between gap-2 border-b border-[#F5C542]/20 bg-[#07102B] px-3.5 py-2.5">
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-[0.1em] text-[#F5C542]">
              MAHADANOB TEST · PHYSICS
            </p>
            <p className="truncate text-xs font-semibold text-[#C7D4F5]">
              Q{currentQ.index} of {questions.length} · {answeredCount} answered
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-mono text-xs font-bold tabular-nums ${
                secondsLeft < 300
                  ? 'border-rose-400/60 bg-rose-500/15 text-rose-200'
                  : 'border-[#F5C542]/35 bg-[#050B1F] text-[#FFE184]'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {mins}:{secs}
            </span>
            <button
              type="button"
              onClick={() => setShowGrid((v) => !v)}
              aria-label="Toggle question palette"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F5C542]/25 bg-[#050B1F] text-[#FFE184]"
            >
              <Grid3X3 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isDownloadingPdf}
              aria-label="Download branded PDF paper"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F5C542]/25 bg-[#050B1F] text-[#FFE184] disabled:opacity-60"
            >
              {isDownloadingPdf ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Exit test"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-[#D4E0FF]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {showGrid ? (
            <div className="gold-card rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#FFE184]">Question Palette (1–45)</span>
                <span className="text-[#9FB0D9]">
                  {answeredCount} Done · {markedCount} Review
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {questions.map((q, idx) => {
                  const isAns = answers[q.index] !== undefined;
                  const isMrk = Boolean(marked[q.index]);
                  const isCur = idx === currentIndex;
                  return (
                    <button
                      key={q.index}
                      type="button"
                      onClick={() => {
                        setCurrentIndex(idx);
                        setShowGrid(false);
                      }}
                      className={`h-10 rounded-xl font-mono text-xs font-bold transition-colors ${
                        isCur
                          ? 'ring-2 ring-white bg-[#F5C542] text-[#050B1F]'
                          : isMrk
                            ? 'bg-[#7C3AED] text-white'
                            : isAns
                              ? 'bg-emerald-600/85 text-white'
                              : 'border border-white/15 bg-[#050B1F] text-[#9FB0D9]'
                      }`}
                    >
                      {q.index}
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center justify-between gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowGrid(false)}
                  className="h-10 flex-1 rounded-xl border border-[#F5C542]/30 text-xs font-semibold text-[#FFE184]"
                >
                  Back to Question
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="h-10 flex-1 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] text-xs font-bold text-white"
                >
                  Submit Test
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#C4B5FD]">
                  Mathematical Tools &amp; Vectors
                </span>
                <span className="font-mono text-[#9FB0D9]">+4 / −1</span>
              </div>

              <div className="gold-card rounded-2xl p-4 space-y-3">
                <p className="text-[14.5px] font-semibold leading-relaxed text-white">
                  <span className="mr-1.5 font-mono text-[#F5C542]">Q{currentQ.index}.</span>
                  {currentQ.question}
                </p>

                {currentQ.imageUrl && (
                  <div className="overflow-hidden rounded-xl border border-[#F5C542]/30 bg-white p-2.5">
                    <img
                      src={currentQ.imageUrl}
                      alt={currentQ.imageAlt ?? `Diagram for Question ${currentQ.index}`}
                      className="mx-auto max-h-60 w-auto object-contain"
                    />
                  </div>
                )}
              </div>

              <div className="space-y-2.5">
                {currentQ.options.map((opt, idx) => {
                  const selected = answers[currentQ.index] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [currentQ.index]: idx
                        }))
                      }
                      className={`flex w-full items-start gap-3 rounded-2xl border px-3.5 py-3 text-left text-[13px] transition-all ${
                        selected
                          ? 'border-[#F5C542] bg-[#F5C542]/16 font-semibold text-white'
                          : 'border-white/14 bg-[#08122E] text-[#D4E0FF] hover:border-[#F5C542]/45'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-bold ${
                          selected
                            ? 'bg-[#F5C542] text-[#050B1F]'
                            : 'bg-[#050B1F] text-[#F5C542]'
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="leading-snug">{opt}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    setMarked((prev) => ({
                      ...prev,
                      [currentQ.index]: !prev[currentQ.index]
                    }))
                  }
                  className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-[11.5px] font-semibold transition-colors ${
                    marked[currentQ.index]
                      ? 'border-[#A78BFA] bg-[#7C3AED]/25 text-[#E9D5FF]'
                      : 'border-white/15 bg-[#08122E] text-[#C7D4F5]'
                  }`}
                >
                  <Flag className="h-3.5 w-3.5" />
                  {marked[currentQ.index] ? 'Marked for Review' : 'Mark for Review'}
                </button>
                {answers[currentQ.index] !== undefined && (
                  <button
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => {
                        const next = { ...prev };
                        delete next[currentQ.index];
                        return next;
                      })
                    }
                    className="h-9 rounded-xl border border-white/15 px-3 text-[11.5px] font-semibold text-[#9FB0D9] hover:text-white"
                  >
                    Clear Response
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <footer className="flex items-center gap-2 border-t border-[#F5C542]/20 bg-[#07102B] px-3.5 py-3">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            className="inline-flex h-11 items-center justify-center gap-1 rounded-xl border border-[#F5C542]/30 px-3 text-xs font-semibold text-[#FFE184] disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            Prev
          </button>

          {currentIndex < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
              className="inline-flex h-11 flex-1 items-center justify-center gap-1 rounded-xl bg-[#F5C542] text-xs font-bold text-[#050B1F]"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex h-11 flex-1 items-center justify-center rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] text-xs font-bold text-white"
            >
              Submit Test
            </button>
          )}

          {currentIndex < questions.length - 1 && (
            <button
              type="button"
              onClick={handleSubmit}
              className="h-11 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] px-3.5 text-xs font-bold text-white"
            >
              Submit
            </button>
          )}
        </footer>
      </div>
    </div>
  );
}
