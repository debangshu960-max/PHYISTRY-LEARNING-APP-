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
import {
  MAHADANOB_TEST_04_META,
  MahadanobTest04DiagramKey,
  MahadanobTest04Question
} from '../data/mahadanob/test04';
import { MahadanobTest04AttemptRecord } from '../types/physitry';
import { formatDuration } from '../data/grandMocks/scoring';
import { downloadBrandedTestPdf } from '../lib/brandedPdf';

interface MahadanobTest04ModalProps {
  questions: MahadanobTest04Question[];
  onClose: () => void;
  onComplete: (attempt: MahadanobTest04AttemptRecord) => void;
}

const TOTAL_SECONDS = MAHADANOB_TEST_04_META.durationMinutes * 60; // 60 min

function evaluateQuestion(
  q: MahadanobTest04Question,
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

function QuestionDiagram({ diagramKey }: { diagramKey: MahadanobTest04DiagramKey }) {
  if (diagramKey === 'friction-block') {
    return (
      <div className="rounded-xl border border-[#F5C542]/30 bg-white p-3">
        <svg viewBox="0 0 320 110" className="mx-auto w-full max-w-[300px]" role="img" aria-label="5 kg block pulled right by 30 N force on rough horizontal surface">
          <line x1="20" y1="80" x2="300" y2="80" stroke="#0F172A" strokeWidth="2.5" />
          {/* Surface hatch */}
          <path d="M25,80 L18,90 M45,80 L38,90 M65,80 L58,90 M85,80 L78,90 M105,80 L98,90 M125,80 L118,90 M145,80 L138,90 M165,80 L158,90 M185,80 L178,90 M205,80 L198,90 M225,80 L218,90 M245,80 L238,90 M265,80 L258,90 M285,80 L278,90" stroke="#64748B" strokeWidth="1.2" />
          {/* Block */}
          <rect x="115" y="34" width="76" height="46" rx="4" fill="#F5C542" stroke="#0F172A" strokeWidth="2" />
          <text x="153" y="62" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">5 kg</text>
          {/* Pulling force arrow */}
          <line x1="191" y1="57" x2="262" y2="57" stroke="#1D4ED8" strokeWidth="2.5" />
          <polygon points="262,51 274,57 262,63" fill="#1D4ED8" />
          <text x="230" y="47" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D4ED8">F = 30 N</text>
          {/* Friction arrow */}
          <line x1="115" y1="74" x2="62" y2="74" stroke="#DC2626" strokeWidth="2" />
          <polygon points="62,69 52,74 62,79" fill="#DC2626" />
          <text x="82" y="65" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#DC2626">f = μN</text>
          <text x="160" y="104" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#334155">Rough surface (μₖ = 0.2)</text>
        </svg>
      </div>
    );
  }

  if (diagramKey === 'com-axis') {
    return (
      <div className="rounded-xl border border-[#F5C542]/30 bg-white p-3">
        <svg viewBox="0 0 320 96" className="mx-auto w-full max-w-[300px]" role="img" aria-label="2 kg at x=0 and 3 kg at x=5 m along the x axis">
          <line x1="30" y1="54" x2="288" y2="54" stroke="#0F172A" strokeWidth="2" />
          <polygon points="288,49 299,54 288,59" fill="#0F172A" />
          <text x="303" y="58" fontSize="11" fontWeight="700" fill="#0F172A">x</text>
          {/* 2 kg mass */}
          <circle cx="70" cy="54" r="13" fill="#3730A3" stroke="#0F172A" strokeWidth="1.8" />
          <text x="70" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">2 kg</text>
          <text x="70" y="82" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">x = 0 m</text>
          {/* 3 kg mass */}
          <circle cx="240" cy="54" r="16" fill="#F5C542" stroke="#0F172A" strokeWidth="1.8" />
          <text x="240" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">3 kg</text>
          <text x="240" y="82" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">x = 5 m</text>
          {/* COM marker */}
          <line x1="172" y1="30" x2="172" y2="62" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="3 3" />
          <text x="172" y="24" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#DC2626">CM = ?</text>
        </svg>
      </div>
    );
  }

  if (diagramKey === 'standing-wave') {
    return (
      <div className="rounded-xl border border-[#F5C542]/30 bg-white p-3">
        <svg viewBox="0 0 320 96" className="mx-auto w-full max-w-[300px]" role="img" aria-label="String of length 1 m fixed at both ends vibrating in fundamental mode">
          <rect x="30" y="20" width="8" height="54" fill="#334155" />
          <rect x="282" y="20" width="8" height="54" fill="#334155" />
          {/* Equilibrium line */}
          <line x1="38" y1="47" x2="282" y2="47" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Fundamental standing wave */}
          <path d="M 38 47 Q 160 2 282 47" fill="none" stroke="#1D4ED8" strokeWidth="2.4" />
          <path d="M 38 47 Q 160 92 282 47" fill="none" stroke="#1D4ED8" strokeWidth="1.6" strokeDasharray="4 3" />
          <text x="160" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">L = 1 m · v = 100 m/s</text>
        </svg>
      </div>
    );
  }

  if (diagramKey === 'simple-circuit') {
    return (
      <div className="rounded-xl border border-[#F5C542]/30 bg-white p-3">
        <svg viewBox="0 0 300 112" className="mx-auto w-full max-w-[280px]" role="img" aria-label="12 V battery connected across a 6 ohm resistor">
          <line x1="55" y1="28" x2="120" y2="28" stroke="#0F172A" strokeWidth="2" />
          <rect x="120" y="16" width="60" height="24" rx="3" fill="#DBEAFE" stroke="#0F172A" strokeWidth="1.8" />
          <text x="150" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">6 Ω</text>
          <line x1="180" y1="28" x2="245" y2="28" stroke="#0F172A" strokeWidth="2" />
          <line x1="245" y1="28" x2="245" y2="86" stroke="#0F172A" strokeWidth="2" />
          <line x1="245" y1="86" x2="158" y2="86" stroke="#0F172A" strokeWidth="2" />
          <line x1="158" y1="71" x2="158" y2="101" stroke="#0F172A" strokeWidth="2.4" />
          <line x1="145" y1="78" x2="145" y2="94" stroke="#0F172A" strokeWidth="4" />
          <text x="165" y="75" fontSize="11" fontWeight="700" fill="#0F172A">+</text>
          <text x="130" y="75" fontSize="11" fontWeight="700" fill="#0F172A">−</text>
          <text x="152" y="109" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#3730A3">12 V</text>
          <line x1="145" y1="86" x2="55" y2="86" stroke="#0F172A" strokeWidth="2" />
          <line x1="55" y1="86" x2="55" y2="28" stroke="#0F172A" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#F5C542]/30 bg-white p-3">
      <svg viewBox="0 0 320 116" className="mx-auto w-full max-w-[300px]" role="img" aria-label="Object placed 30 cm in front of a concave mirror of focal length 15 cm">
        {/* Principal axis */}
        <line x1="24" y1="68" x2="296" y2="68" stroke="#64748B" strokeWidth="1.5" strokeDasharray="4 3" />
        {/* Concave mirror */}
        <path d="M 255 18 Q 275 68 255 104" fill="none" stroke="#0F172A" strokeWidth="3" />
        <path d="M 260 22 L 269 17 M 266 36 L 275 31 M 270 52 L 279 47 M 271 68 L 280 63 M 268 84 L 277 79 M 262 98 L 271 93" stroke="#64748B" strokeWidth="1.2" />
        {/* Pole, Focus, Centre */}
        <circle cx="265" cy="68" r="2.5" fill="#0F172A" />
        <text x="275" y="81" fontSize="10" fontWeight="700" fill="#0F172A">P</text>
        <circle cx="175" cy="68" r="3" fill="#DC2626" />
        <text x="175" y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#DC2626">F (15 cm)</text>
        <circle cx="85" cy="68" r="3" fill="#1D4ED8" />
        <text x="85" y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1D4ED8">C (30 cm)</text>
        {/* Object arrow */}
        <line x1="85" y1="68" x2="85" y2="28" stroke="#1D4ED8" strokeWidth="2.5" />
        <polygon points="80,32 85,20 90,32" fill="#1D4ED8" />
        <text x="85" y="15" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1D4ED8">Object</text>
        <text x="175" y="106" textAnchor="middle" fontSize="10" fontWeight="600" fill="#334155">Concave mirror · f = 15 cm, u = 30 cm</text>
      </svg>
    </div>
  );
}

export function MahadanobTest04Modal({
  questions,
  onClose,
  onComplete
}: MahadanobTest04ModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mcqAnswers, setMcqAnswers] = useState<Record<number, number>>({});
  const [numAnswers, setNumAnswers] = useState<Record<number, string>>({});
  const [marked, setMarked] = useState<Record<number, boolean>>({});
  const [showGrid, setShowGrid] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [submitted, setSubmitted] = useState(false);
  const [timeTakenSeconds, setTimeTakenSeconds] = useState(0);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'skipped' | 'correct'>('all');
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

  const handleDownloadPdf = async () => {
    if (isDownloadingPdf) return;
    setIsDownloadingPdf(true);
    try {
      await downloadBrandedTestPdf({
        filename: 'Physitry_Learning_Mahadanob_Test_04.pdf',
        title: MAHADANOB_TEST_04_META.title,
        subtitle: MAHADANOB_TEST_04_META.subtitle,
        durationMinutes: MAHADANOB_TEST_04_META.durationMinutes,
        maxMarks: MAHADANOB_TEST_04_META.maxMarks,
        markingScheme: '+4 / -1',
        instructions: [
          'Q1-Q20: Select one correct option. Q21-Q30: Enter a numerical value.',
          'Correct answer: +4; Incorrect answer: -1; Unattempted: 0.',
          'Use g = 10 m/s^2 unless stated otherwise. Answer key is on a separate final page.'
        ],
        questions: questions.map((q) => ({
          index: q.index,
          section: q.section,
          topic: q.topic,
          question: q.question,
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
  const maxScore = MAHADANOB_TEST_04_META.maxMarks;

  const isAnswered = (q: MahadanobTest04Question) =>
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
        // Official PDF marking: +4 / -1 for ALL 30 questions
        if (q.section === 'A') secAScore -= 1;
        else secBScore -= 1;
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
      id: `mahadanob-04-${Date.now()}`,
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

  const handleRestart = () => {
    setMcqAnswers({});
    setNumAnswers({});
    setMarked({});
    setCurrentIndex(0);
    setSecondsLeft(TOTAL_SECONDS);
    setSubmitted(false);
    setShowGrid(false);
    setReviewFilter('all');
    setTimeTakenSeconds(0);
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
    [submitted, mcqAnswers, numAnswers]
  );

  const filteredReview = useMemo(() => {
    if (reviewFilter === 'all') return questions;
    return questions.filter(
      (q) => evaluateQuestion(q, mcqAnswers[q.index], numAnswers[q.index]) === reviewFilter
    );
  }, [questions, reviewFilter, mcqAnswers, numAnswers]);

  const secAQuestions = useMemo(() => questions.filter((q) => q.section === 'A'), [questions]);
  const secBQuestions = useMemo(() => questions.filter((q) => q.section === 'B'), [questions]);

  return (
    <div className="fixed inset-0 z-50 flex justify-center bg-[#030714]/94 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-[430px] flex-col bg-[#050B1F] sm:border-x sm:border-[#F5C542]/20">
        {/* Header */}
        <header className="flex items-center justify-between gap-2 border-b border-[#F5C542]/20 bg-[#07102B] px-3.5 py-3">
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-[0.12em] text-[#F5C542]">
              {submitted ? 'MAHADANOB TEST -04 · RESULT' : 'MAHADANOB TEST -04'}
            </p>
            <h2 className="truncate text-xs font-extrabold text-white">
              {submitted
                ? 'JEE Main Physics · Medium Level'
                : `Q${currentQ.index}/${questions.length} · ${answeredCount} Answered`}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {!submitted && (
              <>
                <span
                  className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2 font-mono text-[11px] font-bold tabular-nums ${
                    secondsLeft <= 300
                      ? 'border-rose-400/50 bg-rose-950/60 text-rose-200'
                      : 'border-[#F5C542]/30 bg-[#050B1F] text-[#FFE184]'
                  }`}
                >
                  <Clock className="h-3 w-3" />
                  {mins}:{secs}
                </span>
                <button
                  type="button"
                  onClick={() => setShowGrid((prev) => !prev)}
                  aria-label="Toggle question palette"
                  className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                    showGrid
                      ? 'border-[#F5C542] bg-[#F5C542] text-[#050B1F]'
                      : 'border-white/15 bg-white/5 text-[#D4E0FF]'
                  }`}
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
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#FFE184] disabled:opacity-60"
            >
              {isDownloadingPdf ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close test"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-[#D4E0FF]"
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
                <span>Sec A: {resultStats.secAScore}/80</span>
                <span>Sec B: {resultStats.secBScore}/40</span>
                <span>{formatDuration(timeTakenSeconds)}</span>
              </div>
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

            <div className="space-y-3">
              {filteredReview.map((q) => {
                const status = evaluateQuestion(q, mcqAnswers[q.index], numAnswers[q.index]);
                const markStr =
                  status === 'skipped'
                    ? 'Skipped (0)'
                    : status === 'correct'
                      ? 'Correct (+4)'
                      : 'Wrong (−1)';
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
                    <div className="flex items-center justify-between gap-2 text-[10.5px] font-bold">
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
                    {q.diagramKey && <QuestionDiagram diagramKey={q.diagramKey} />}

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
              <div className="gold-card rounded-2xl p-4 space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#FFE184]">Question Palette (1–30)</span>
                  <span className="text-[#9FB0D9]">
                    {answeredCount} Done · {markedCount} Review
                  </span>
                </div>

                <div className="space-y-2">
                  <p className="text-[10.5px] font-bold tracking-[0.08em] text-[#C4B5FD]">
                    SECTION A · MCQ (Q1–Q20 · +4 / −1)
                  </p>
                  <div className="grid grid-cols-5 gap-2">
                    {secAQuestions.map((q) => {
                      const idx = q.index - 1;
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
                </div>

                <div className="space-y-2">
                  <p className="text-[10.5px] font-bold tracking-[0.08em] text-[#C4B5FD]">
                    SECTION B · NUMERICAL (Q21–Q30 · +4 / −1)
                  </p>
                  <div className="grid grid-cols-5 gap-2">
                    {secBQuestions.map((q) => {
                      const idx = q.index - 1;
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
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-semibold text-[#C4B5FD]">
                    Section {currentQ.section} · {currentQ.topic}
                  </span>
                  <span className="shrink-0 font-mono text-[#FFE184]">
                    {currentQ.section === 'A' ? '+4 / −1 MCQ' : '+4 / −1 Numerical'}
                  </span>
                </div>

                <div className="gold-card rounded-2xl p-4 space-y-3">
                  <p className="text-[14px] font-semibold leading-relaxed text-white">
                    <span className="mr-1.5 font-mono text-[#F5C542]">Q{currentQ.index}.</span>
                    {currentQ.question}
                  </p>
                  {currentQ.diagramKey && <QuestionDiagram diagramKey={currentQ.diagramKey} />}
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
                      htmlFor={`num-q4-${currentQ.index}`}
                      className="block text-xs font-bold text-[#FFE184]"
                    >
                      Enter Numerical Answer ({currentQ.unitLabel ?? 'Value'})
                    </label>
                    <input
                      id={`num-q4-${currentQ.index}`}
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
                      Official PDF marking: +4 correct, −1 wrong, 0 unattempted.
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
      </div>
    </div>
  );
}
