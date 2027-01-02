import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  FileImage,
  Flag,
  Grid3X3,
  Loader2,
  RotateCcw,
  Trophy,
  X
} from 'lucide-react';
import {
  MAHADANOB_TEST_02_META,
  MahadanobTest02Question
} from '../data/mahadanob/test02';
import { MahadanobTest02AttemptRecord } from '../types/physitry';
import { formatDuration } from '../data/grandMocks/scoring';
import { downloadBrandedTestPdf } from '../lib/brandedPdf';

interface MahadanobTest02ModalProps {
  questions: MahadanobTest02Question[];
  onClose: () => void;
  onComplete: (attempt: MahadanobTest02AttemptRecord) => void;
}

const TOTAL_SECONDS = MAHADANOB_TEST_02_META.durationMinutes * 60; // 45 min

function evaluateQuestion(
  q: MahadanobTest02Question,
  mcqAnswer: number | undefined,
  numAnswer: string | undefined
): 'correct' | 'wrong' | 'skipped' {
  if (q.section === 'A') {
    if (mcqAnswer === undefined) return 'skipped';
    return mcqAnswer === q.correctIndex ? 'correct' : 'wrong';
  }
  const raw = (numAnswer ?? '').trim();
  if (!raw) return 'skipped';
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || q.correctNumeric === undefined) return 'wrong';
  const tol = q.numericTolerance ?? 0.05;
  return Math.abs(parsed - q.correctNumeric) <= tol ? 'correct' : 'wrong';
}

export function MahadanobTest02Modal({
  questions,
  onClose,
  onComplete
}: MahadanobTest02ModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mcqAnswers, setMcqAnswers] = useState<Record<number, number>>({});
  const [numAnswers, setNumAnswers] = useState<Record<number, string>>({});
  const [marked, setMarked] = useState<Record<number, boolean>>({});
  const [showGrid, setShowGrid] = useState(false);
  const [showSheet, setShowSheet] = useState(false);
  const [zoomDiagram, setZoomDiagram] = useState<{ url: string; alt: string } | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [submitted, setSubmitted] = useState(false);
  const [timeTakenSeconds, setTimeTakenSeconds] = useState(0);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

  const handleDownloadPdf = async () => {
    if (isDownloadingPdf) return;
    setIsDownloadingPdf(true);
    try {
      await downloadBrandedTestPdf({
        filename: 'Physitry_Learning_Mahadanob_Test_02.pdf',
        title: MAHADANOB_TEST_02_META.title,
        subtitle: MAHADANOB_TEST_02_META.subtitle,
        durationMinutes: MAHADANOB_TEST_02_META.durationMinutes,
        maxMarks: MAHADANOB_TEST_02_META.maxMarks,
        markingScheme: 'Sec A +4/-1 | Sec B +4/0',
        instructions: [
          'Section A (Q1-Q7): Single-correct MCQs (+4 correct, -1 wrong, 0 skipped).',
          'Section B (Q8-Q10): Numerical value questions (+4 correct, 0 wrong/skipped).',
          'Diagrams are embedded inline; answer key and solutions are on the final page.'
        ],
        questions: questions.map((q) => ({
          index: q.index,
          section: q.section,
          topic: q.topic,
          question: q.question,
          diagramUrl: q.diagramUrl,
          options: q.options,
          correctIndex: q.correctIndex,
          correctNumeric: q.correctNumeric,
          unitLabel: q.unitLabel,
          solution: q.solution
        }))
      });
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const currentQ = questions[currentIndex];
  const maxScore = MAHADANOB_TEST_02_META.maxMarks;

  const isAnswered = (q: MahadanobTest02Question) =>
    q.section === 'A'
      ? mcqAnswers[q.index] !== undefined
      : (numAnswers[q.index] ?? '').trim().length > 0;

  const computeStats = () => {
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    let secAScore = 0;
    let secBScore = 0;

    questions.forEach((q) => {
      const res = evaluateQuestion(q, mcqAnswers[q.index], numAnswers[q.index]);
      if (res === 'skipped') skipped += 1;
      else if (res === 'correct') {
        correct += 1;
        if (q.section === 'A') secAScore += 4;
        else secBScore += 4;
      } else {
        wrong += 1;
        if (q.section === 'A') secAScore -= 1; // Section B has no negative marking
      }
    });

    const score = secAScore + secBScore;
    const accuracy = correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0;
    return { correct, wrong, skipped, score, secAScore, secBScore, accuracy };
  };

  const handleSubmit = () => {
    if (submitted) return;
    const elapsed = Math.max(1, TOTAL_SECONDS - secondsLeft);
    setTimeTakenSeconds(elapsed);
    setSubmitted(true);
    setShowGrid(false);

    const stats = computeStats();
    onComplete({
      id: `mahadanob-02-${Date.now()}`,
      score: stats.score,
      maxScore,
      correct: stats.correct,
      wrong: stats.wrong,
      skipped: stats.skipped,
      accuracy: stats.accuracy,
      timeTakenSeconds: elapsed,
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
  const answeredCount = questions.filter(isAnswered).length;
  const markedCount = Object.values(marked).filter(Boolean).length;

  const resultStats = useMemo(
    () => computeStats(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [questions, mcqAnswers, numAnswers]
  );

  const handleRestart = () => {
    setMcqAnswers({});
    setNumAnswers({});
    setMarked({});
    setCurrentIndex(0);
    setSecondsLeft(TOTAL_SECONDS);
    setSubmitted(false);
    setTimeTakenSeconds(0);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center bg-[#030714]/92 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-[430px] flex-col bg-[#050B1F] sm:border-x sm:border-[#F5C542]/20">
        {/* Header */}
        <header className="flex items-center justify-between gap-2 border-b border-[#F5C542]/20 bg-[#07102B] px-3.5 py-2.5">
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-[0.1em] text-[#F5C542]">
              {MAHADANOB_TEST_02_META.title} {submitted ? '· RESULT' : ''}
            </p>
            <p className="truncate text-xs font-semibold text-[#C7D4F5]">
              {submitted
                ? 'Section A (+4/−1) · Section B (+4/0)'
                : `Q${currentQ.index} of ${questions.length} · Sec ${currentQ.section} · ${answeredCount} done`}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {!submitted && (
              <>
                <span
                  className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 font-mono text-xs font-bold tabular-nums ${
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
              </>
            )}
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
              onClick={() => setShowSheet(true)}
              aria-label="View original question paper"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#A78BFA]/35 bg-[#1B1242] text-[#E9D5FF]"
            >
              <FileImage className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close test"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-[#D4E0FF]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Body */}
        {submitted ? (
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 pb-24">
            <div className="gold-card rounded-2xl p-4 text-center space-y-3">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5C542]/15 text-[#F5C542]">
                <Trophy className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-[#9FB0D9]">TOTAL SCORE</p>
                <p className="mt-0.5 text-4xl font-extrabold text-white tabular-nums">
                  {resultStats.score}
                  <span className="text-lg font-bold text-[#9FB0D9]">/{maxScore}</span>
                </p>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center">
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
                <span>Sec A: {resultStats.secAScore}/28</span>
                <span>Sec B: {resultStats.secBScore}/12</span>
                <span>{formatDuration(timeTakenSeconds)}</span>
              </div>
            </div>

            <div className="space-y-3">
              {questions.map((q) => {
                const status = evaluateQuestion(q, mcqAnswers[q.index], numAnswers[q.index]);
                const markStr =
                  status === 'skipped'
                    ? 'Skipped (0)'
                    : status === 'correct'
                      ? 'Correct (+4)'
                      : q.section === 'A'
                        ? 'Wrong (−1)'
                        : 'Wrong (0)';
                return (
                  <article
                    key={q.index}
                    className={`rounded-2xl border p-3.5 space-y-2.5 ${
                      status === 'skipped'
                        ? 'border-[#F5C542]/25 bg-[#08122E]'
                        : status === 'correct'
                          ? 'border-emerald-400/35 bg-emerald-950/20'
                          : 'border-rose-400/35 bg-rose-950/20'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10.5px] font-bold">
                      <span className="text-[#F5C542]">
                        Q{q.index} · Sec {q.section} · {q.topic}
                      </span>
                      <span
                        className={
                          status === 'skipped'
                            ? 'text-[#FFE184]'
                            : status === 'correct'
                              ? 'text-emerald-300'
                              : 'text-rose-300'
                        }
                      >
                        {markStr}
                      </span>
                    </div>
                    <p className="text-[13px] font-semibold leading-relaxed text-white">
                      {q.question}
                    </p>
                    {q.diagramUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setZoomDiagram({
                            url: q.diagramUrl!,
                            alt: q.diagramAlt ?? `Diagram for Question ${q.index}`
                          })
                        }
                        className="block w-full overflow-hidden rounded-xl border border-[#F5C542]/28 bg-white p-2.5 transition-transform active:scale-[0.99]"
                        aria-label={`Zoom diagram for Question ${q.index}`}
                      >
                        <img
                          src={q.diagramUrl}
                          alt={q.diagramAlt ?? `Diagram for Question ${q.index}`}
                          className="mx-auto max-h-40 w-auto object-contain"
                        />
                      </button>
                    )}

                    {q.section === 'A' && q.options ? (
                      <div className="space-y-1.5">
                        {q.options.map((opt, idx) => {
                          const isCorrect = idx === q.correctIndex;
                          const isPicked = idx === mcqAnswers[q.index];
                          return (
                            <div
                              key={idx}
                              className={`rounded-xl border px-3 py-2 text-xs ${
                                isCorrect
                                  ? 'border-emerald-400/60 bg-emerald-500/15 font-semibold text-emerald-100'
                                  : isPicked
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
                    ) : (
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="rounded-xl border border-white/10 bg-[#050B1F]/60 px-3 py-2">
                          <p className="text-[10px] text-[#9FB0D9]">Your Answer</p>
                          <p className="font-mono font-bold text-white">
                            {(numAnswers[q.index] ?? '').trim() || '—'}
                          </p>
                        </div>
                        <div className="rounded-xl border border-emerald-400/45 bg-emerald-500/10 px-3 py-2">
                          <p className="text-[10px] text-emerald-200">Correct Answer</p>
                          <p className="font-mono font-bold text-emerald-300">
                            {q.correctNumeric}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="rounded-xl bg-[#050B1F]/80 p-3 text-[11.5px] leading-relaxed text-[#D4E0FF]">
                      <span className="font-bold text-[#FFE184]">Solution: </span>
                      {q.solution}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {showGrid ? (
              <div className="gold-card rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#FFE184]">Question Palette (1–10)</span>
                  <span className="text-[#9FB0D9]">
                    {answeredCount} Done · {markedCount} Review
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {questions.map((q, idx) => {
                    const ans = isAnswered(q);
                    const mrk = Boolean(marked[q.index]);
                    const cur = idx === currentIndex;
                    return (
                      <button
                        key={q.index}
                        type="button"
                        onClick={() => {
                          setCurrentIndex(idx);
                          setShowGrid(false);
                        }}
                        className={`h-10 rounded-xl font-mono text-xs font-bold transition-colors ${
                          cur
                            ? 'ring-2 ring-white bg-[#F5C542] text-[#050B1F]'
                            : mrk
                              ? 'bg-[#7C3AED] text-white'
                              : ans
                                ? 'bg-emerald-600/85 text-white'
                                : 'border border-white/15 bg-[#050B1F] text-[#9FB0D9]'
                        }`}
                      >
                        {q.index}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowGrid(false)}
                    className="h-10 flex-1 rounded-xl border border-[#F5C542]/30 text-xs font-semibold text-[#FFE184]"
                  >
                    Back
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
                    Section {currentQ.section} · {currentQ.topic}
                  </span>
                  <span className="font-mono text-[#FFE184]">
                    {currentQ.section === 'A' ? '+4 / −1 MCQ' : '+4 / 0 Numerical'}
                  </span>
                </div>

                <div className="gold-card rounded-2xl p-4 space-y-3">
                  <p className="text-[14px] font-semibold leading-relaxed text-white">
                    <span className="mr-1.5 font-mono text-[#F5C542]">Q{currentQ.index}.</span>
                    {currentQ.question}
                  </p>
                  {currentQ.diagramUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        setZoomDiagram({
                          url: currentQ.diagramUrl!,
                          alt: currentQ.diagramAlt ?? `Diagram for Question ${currentQ.index}`
                        })
                      }
                      className="block w-full overflow-hidden rounded-xl border border-[#F5C542]/35 bg-white p-3 transition-transform active:scale-[0.99]"
                      aria-label={`Zoom diagram for Question ${currentQ.index}`}
                    >
                      <img
                        src={currentQ.diagramUrl}
                        alt={currentQ.diagramAlt ?? `Diagram for Question ${currentQ.index}`}
                        className="mx-auto max-h-44 w-auto object-contain"
                      />
                    </button>
                  )}
                </div>

                {currentQ.section === 'A' && currentQ.options ? (
                  <div className="space-y-2.5">
                    {currentQ.options.map((opt, idx) => {
                      const selected = mcqAnswers[currentQ.index] === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setMcqAnswers((prev) => ({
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
                ) : (
                  <div className="gold-card rounded-2xl p-4 space-y-2.5">
                    <label
                      htmlFor={`num-q-${currentQ.index}`}
                      className="block text-xs font-bold text-[#FFE184]"
                    >
                      Enter Numerical Answer ({currentQ.unitLabel ?? 'Value'})
                    </label>
                    <input
                      id={`num-q-${currentQ.index}`}
                      type="number"
                      step="any"
                      value={numAnswers[currentQ.index] ?? ''}
                      onChange={(e) =>
                        setNumAnswers((prev) => ({
                          ...prev,
                          [currentQ.index]: e.target.value
                        }))
                      }
                      placeholder="Type integer or decimal value"
                      className="h-12 w-full rounded-xl border border-[#F5C542]/40 bg-[#050B1F] px-3.5 font-mono text-base font-bold text-white placeholder:text-[#6E82B4] focus:border-[#F5C542] focus:outline-none"
                    />
                    <p className="text-[11px] text-[#9FB0D9]">
                      No negative marking in Section B (+4 correct, 0 wrong/skipped).
                    </p>
                  </div>
                )}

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
                  {isAnswered(currentQ) && (
                    <button
                      type="button"
                      onClick={() => {
                        if (currentQ.section === 'A') {
                          setMcqAnswers((prev) => {
                            const next = { ...prev };
                            delete next[currentQ.index];
                            return next;
                          });
                        } else {
                          setNumAnswers((prev) => {
                            const next = { ...prev };
                            delete next[currentQ.index];
                            return next;
                          });
                        }
                      }}
                      className="h-9 rounded-xl border border-white/15 px-3 text-[11.5px] font-semibold text-[#9FB0D9] hover:text-white"
                    >
                      Clear Response
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <footer className="flex items-center gap-2 border-t border-[#F5C542]/20 bg-[#07102B] px-3.5 py-3">
          {submitted ? (
            <>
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
            </>
          ) : (
            <>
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
            </>
          )}
        </footer>

        {/* Original Attached Sheet Lightbox */}
        {showSheet && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm">
            <div className="relative flex max-h-[90dvh] w-full max-w-[420px] flex-col rounded-2xl border border-[#F5C542]/35 bg-[#08122E] overflow-hidden">
              <div className="flex items-center justify-between border-b border-[#F5C542]/20 px-4 py-2.5">
                <span className="text-xs font-bold text-[#FFE184]">Original Uploaded Sheet</span>
                <button
                  type="button"
                  onClick={() => setShowSheet(false)}
                  aria-label="Close sheet preview"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="overflow-y-auto bg-black p-2">
                <img
                  src={MAHADANOB_TEST_02_META.originalSheetUrl}
                  alt="Original Mahadanob Test -02 sheet"
                  className="w-full rounded-lg object-contain"
                />
              </div>
            </div>
          </div>
        )}
        {/* Diagram Zoom Lightbox */}
        {zoomDiagram && (
          <div
            onClick={() => setZoomDiagram(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[400px] overflow-hidden rounded-2xl border border-[#F5C542]/40 bg-white p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setZoomDiagram(null)}
                aria-label="Close diagram preview"
                className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#050B1F] text-white"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={zoomDiagram.url}
                alt={zoomDiagram.alt}
                className="mx-auto max-h-[70dvh] w-full object-contain pt-2"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
