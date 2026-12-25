import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, Trophy, X } from 'lucide-react';
import { Chapter, MockAttempt, MockTest } from '../types/physitry';

interface MockTestModalProps {
  test: MockTest;
  chapters: Chapter[];
  onClose: () => void;
  onComplete: (attempt: MockAttempt, solvedIds: string[]) => void;
}

export function MockTestModal({ test, chapters, onClose, onComplete }: MockTestModalProps) {
  const questions = useMemo(() => {
    return test.questionIds
      .map(({ chapterId, pyqId }) => {
        const ch = chapters.find((c) => c.id === chapterId);
        const pyq = ch?.pyqs.find((p) => p.id === pyqId);
        if (!ch || !pyq) return null;
        return { ...pyq, chapterTitle: ch.title, classLevel: ch.classLevel };
      })
      .filter(Boolean) as Array<{
      id: string;
      year: string;
      question: string;
      options: string[];
      correctIndex: number;
      explanation: string;
      difficulty: 'Easy' | 'Moderate' | 'Tricky';
      chapterTitle: string;
      classLevel: 11 | 12;
    }>;
  }, [test, chapters]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(test.durationMinutes * 60);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (submitted) return;
    setSubmitted(true);
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    const answeredIds: string[] = [];

    questions.forEach((q) => {
      const a = answers[q.id];
      if (a === undefined) {
        unanswered += 1;
      } else {
        answeredIds.push(q.id);
        if (a === q.correctIndex) correct += 1;
        else wrong += 1;
      }
    });

    const score = correct * test.marksPerCorrect - wrong * test.negativeMarks;
    const maxScore = questions.length * test.marksPerCorrect;

    onComplete(
      {
        id: `${test.id}-${Date.now()}`,
        testId: test.id,
        testTitle: test.title,
        score,
        maxScore,
        correct,
        wrong,
        unanswered,
        completedAt: 'Just now'
      },
      answeredIds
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
  const currentQ = questions[currentIndex];

  const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const wrongCount = questions.filter(
    (q) => answers[q.id] !== undefined && answers[q.id] !== q.correctIndex
  ).length;
  const score = correctCount * test.marksPerCorrect - wrongCount * test.negativeMarks;
  const maxScore = questions.length * test.marksPerCorrect;

  return (
    <div className="fixed inset-0 z-50 flex justify-center bg-[#030714]/92 backdrop-blur-sm animate-fade-in">
      <div className="relative flex h-dvh w-full max-w-[430px] flex-col bg-[#050B1F] border-x border-[#F5C542]/22">
        {/* Top Bar */}
        <header className="flex items-center justify-between gap-2 border-b border-[#F5C542]/25 bg-[#08122E] px-3.5 py-3">
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-[0.08em] text-[#C4B5FD]">
              MOCK TEST MODE
            </p>
            <h2 className="text-xs font-bold text-white truncate">{test.title}</h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {!submitted && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#F5C542]/40 bg-[#050B1F] px-2.5 py-1 font-mono text-xs font-bold text-[#FFE184] tabular-nums">
                <Clock className="h-3.5 w-3.5" />
                {mins}:{secs}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close mock test"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-[#C7D4F5] hover:text-white"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>
        </header>

        {/* Body */}
        {!submitted ? (
          <>
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 no-scrollbar">
              {/* Question Index Strip */}
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {questions.map((q, idx) => {
                  const answered = answers[q.id] !== undefined;
                  const active = idx === currentIndex;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-9 w-9 shrink-0 rounded-xl border font-mono text-xs font-bold tabular-nums transition-colors ${
                        active
                          ? 'border-[#F5C542] bg-[#F5C542] text-[#050B1F]'
                          : answered
                            ? 'border-[#7C3AED] bg-[#7C3AED]/30 text-white'
                            : 'border-[#F5C542]/22 bg-[#08122E] text-[#8FA2CF]'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {currentQ && (
                <div className="gold-card rounded-2xl p-4 space-y-3.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-[#F5C542]">
                      Question {currentIndex + 1} of {questions.length}
                    </span>
                    <span className="text-[#9FB0D9]">{currentQ.year}</span>
                  </div>
                  <p className="text-[10.5px] font-semibold text-[#C4B5FD]">
                    Class {currentQ.classLevel} · {currentQ.chapterTitle}
                  </p>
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
                              : 'border-[#F5C542]/20 bg-[#050B1F] text-[#D4E0FF] hover:border-[#F5C542]/45'
                          }`}
                        >
                          <span className="font-mono text-xs font-bold">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Controls */}
            <footer className="border-t border-[#F5C542]/22 bg-[#08122E] px-4 py-3 flex items-center justify-between gap-2">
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
                className="h-11 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] px-5 text-xs font-bold text-white shadow-[0_6px_18px_rgba(124,58,237,0.4)]"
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
          /* Result Summary & Solutions */
          <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4 no-scrollbar animate-fade-slide">
            <div className="gold-card rounded-2xl p-5 text-center space-y-2">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5C542]/15 text-[#F5C542]">
                <Trophy className="h-6 w-6" />
              </span>
              <p className="text-[11px] font-bold tracking-[0.1em] text-[#F5C542]">
                TEST COMPLETED
              </p>
              <p className="text-3xl font-extrabold text-white tabular-nums">
                {score} / {maxScore}
              </p>
              <div className="flex items-center justify-center gap-4 pt-1 text-xs tabular-nums">
                <span className="text-emerald-300 font-semibold">{correctCount} Correct</span>
                <span className="text-rose-300 font-semibold">{wrongCount} Wrong</span>
                <span className="text-[#9FB0D9]">
                  {questions.length - correctCount - wrongCount} Skipped
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white">Detailed Solutions</h3>
              {questions.map((q, idx) => {
                const chosen = answers[q.id];
                const ok = chosen === q.correctIndex;
                return (
                  <div key={q.id} className="gold-card rounded-2xl p-3.5 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-[#F5C542]">
                        Q{idx + 1} · {q.year}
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
                    <p className="text-[11.5px] text-emerald-300 font-semibold">
                      Answer: {q.options[q.correctIndex]}
                    </p>
                    <p className="text-[11.5px] text-[#B8C6EC] leading-relaxed">{q.explanation}</p>
                  </div>
                );
              })}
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
