import { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Copy,
  Check,
  Search,
  Sigma
} from 'lucide-react';
import { Chapter, ChapterTab, TrackFilter, UserProgress } from '../types/physitry';

interface ClassesViewProps {
  chapters: Chapter[];
  activeTrack: TrackFilter;
  onChangeTrack: (track: TrackFilter) => void;
  progress: UserProgress;
  onOpenChapter: (chapter: Chapter, tab?: ChapterTab) => void;
  onToggleFormulaBookmark: (formulaId: string) => void;
  onMarkPyqSolved: (pyqId: string) => void;
}

export function ClassesView({
  chapters,
  activeTrack,
  onChangeTrack,
  progress,
  onOpenChapter,
  onToggleFormulaBookmark,
  onMarkPyqSolved
}: ClassesViewProps) {
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});

  const filteredChapters = useMemo(() => {
    const q = search.trim().toLowerCase();
    return chapters.filter((ch) => {
      const matchesClass =
        activeTrack === '11'
          ? ch.classLevel === 11
          : activeTrack === '12'
            ? ch.classLevel === 12
            : true;
      const matchesSearch =
        !q || ch.title.toLowerCase().includes(q) || ch.unit.toLowerCase().includes(q);
      return matchesClass && matchesSearch;
    });
  }, [chapters, activeTrack, search]);

  const allFormulas = useMemo(() => {
    const q = search.trim().toLowerCase();
    return chapters.flatMap((ch) =>
      ch.formulas
        .filter(
          (f) =>
            !q ||
            f.name.toLowerCase().includes(q) ||
            f.equation.toLowerCase().includes(q) ||
            ch.title.toLowerCase().includes(q)
        )
        .map((f) => ({ ...f, chapter: ch }))
    );
  }, [chapters, search]);

  const allPyqs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return chapters.flatMap((ch) =>
      ch.pyqs
        .filter(
          (p) =>
            !q ||
            p.question.toLowerCase().includes(q) ||
            p.year.toLowerCase().includes(q) ||
            ch.title.toLowerCase().includes(q)
        )
        .map((p) => ({ ...p, chapter: ch }))
    );
  }, [chapters, search]);

  const handleCopy = (id: string, text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1500);
  };

  return (
    <div className="space-y-4 px-4 pt-5 pb-28 animate-fade-slide">
      <div>
        <p className="text-[10px] font-bold tracking-[0.12em] text-[#F5C542]">
          STRUCTURED LEARNING
        </p>
        <h1 className="text-[22px] font-extrabold text-white tracking-tight">
          Classes &amp; Study Bank
        </h1>
      </div>

      {/* Track selector tabs */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        {([
          { id: 'all', label: 'All' },
          { id: '11', label: 'Class 11' },
          { id: '12', label: 'Class 12' },
          { id: 'formulas', label: 'Formulas' },
          { id: 'pyq', label: 'PYQ Bank' }
        ] as { id: TrackFilter; label: string }[]).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onChangeTrack(t.id)}
            className={`h-9 shrink-0 rounded-full border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTrack === t.id
                ? 'border-[#F5C542] bg-[#F5C542] text-[#050B1F]'
                : 'border-[#F5C542]/28 bg-[#08122E] text-[#C2D0F4] hover:border-[#F5C542]/60'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Search bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7E92C2]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={
            activeTrack === 'formulas'
              ? 'Search any formula or equation'
              : activeTrack === 'pyq'
                ? 'Search NEET year or question keyword'
                : 'Search Class 11 & 12 chapters'
          }
          className="h-11 w-full rounded-xl border border-[#F5C542]/25 bg-[#08122E] pl-10 pr-3 text-xs text-white placeholder:text-[#6E82B4] focus:border-[#F5C542]/70 focus:outline-none"
        />
      </div>

      {/* Formula Sheet View */}
      {activeTrack === 'formulas' ? (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[11px] text-[#8FA2CF] tabular-nums">
            <span>{allFormulas.length} essential formulas</span>
            <span>{progress.bookmarkedFormulaIds.length} bookmarked</span>
          </div>
          {allFormulas.map((f) => {
            const isBookmarked = progress.bookmarkedFormulaIds.includes(f.id);
            return (
              <div key={f.id} className="gold-card rounded-2xl p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[10.5px] font-semibold text-[#9FB0D9]">
                      Class {f.chapter.classLevel} · {f.chapter.title}
                    </p>
                    <h3 className="mt-0.5 text-[13.5px] font-bold text-[#FFE184]">{f.name}</h3>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleCopy(f.id, f.equation)}
                      aria-label={`Copy formula ${f.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-[#C7D4F5] hover:text-[#F5C542]"
                    >
                      {copiedId === f.id ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFormulaBookmark(f.id)}
                      aria-label={`Bookmark ${f.name}`}
                      className={`flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 ${
                        isBookmarked ? 'text-[#F5C542]' : 'text-[#8FA2CF]'
                      }`}
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-[#F5C542]' : ''}`} />
                    </button>
                  </div>
                </div>
                <div className="mt-2.5 rounded-xl border border-[#F5C542]/20 bg-[#040919] px-3 py-2.5 font-mono text-[13px] font-medium text-white">
                  {f.equation}
                </div>
                <p className="mt-2 text-[11px] text-[#9FB0D9] flex items-center gap-1.5">
                  <Sigma className="h-3 w-3 text-[#F5C542]" />
                  {f.note}
                </p>
              </div>
            );
          })}
        </div>
      ) : activeTrack === 'pyq' ? (
        /* PYQ Bank View */
        <div className="space-y-3">
          <div className="flex items-center justify-between text-[11px] text-[#8FA2CF] tabular-nums">
            <span>{allPyqs.length} curated NEET PYQs</span>
            <span>{progress.solvedPyqIds.length} solved in app</span>
          </div>
          {allPyqs.map((pyq) => {
            const chosen = selectedOptions[pyq.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === pyq.correctIndex;
            const isSavedSolved = progress.solvedPyqIds.includes(pyq.id);

            return (
              <article key={pyq.id} className="gold-card rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-bold text-[#F5C542]">
                    {pyq.year} · Class {pyq.chapter.classLevel}
                  </span>
                  <span className="text-[#9FB0D9]">
                    {isSavedSolved ? 'Solved ✓' : pyq.difficulty}
                  </span>
                </div>
                <p className="text-[12.5px] font-medium leading-relaxed text-[#EEF2FF]">
                  {pyq.question}
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {pyq.options.map((opt, idx) => {
                    let cls =
                      'border-[#F5C542]/20 bg-[#050B1F]/70 text-[#D4E0FF] hover:border-[#F5C542]/50';
                    if (isAnswered) {
                      if (idx === pyq.correctIndex) {
                        cls = 'border-emerald-400/70 bg-emerald-500/15 text-emerald-200';
                      } else if (idx === chosen) {
                        cls = 'border-rose-400/70 bg-rose-500/15 text-rose-200';
                      } else {
                        cls = 'border-white/10 bg-[#050B1F]/50 text-[#7E92C2]';
                      }
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setSelectedOptions((prev) => ({ ...prev, [pyq.id]: idx }));
                          if (!isSavedSolved) {
                            onMarkPyqSolved(pyq.id);
                          }
                        }}
                        className={`flex min-h-[42px] items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors ${cls}`}
                      >
                        <span className="font-mono text-[11px] font-bold opacity-80">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {isAnswered && (
                  <div className="rounded-xl border border-white/10 bg-[#040919] p-3 text-[11.5px] leading-relaxed text-[#C7D4F5]">
                    <p
                      className={`font-bold mb-1 ${
                        isCorrect ? 'text-emerald-300' : 'text-rose-300'
                      }`}
                    >
                      {isCorrect ? 'Correct Answer (+4)' : 'Incorrect (−1)'}
                    </p>
                    <p>{pyq.explanation}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        /* Class 11 & 12 Chapters Directory */
        <div className="space-y-2.5">
          {filteredChapters.map((ch) => {
            const doneCount = ch.lectures.filter((l) =>
              progress.completedLectureIds.includes(l.id)
            ).length;
            const complete = doneCount === ch.lectures.length;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onOpenChapter(ch, 'lectures')}
                className="gold-card w-full rounded-2xl p-3.5 text-left flex items-center gap-3"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F5C542]/35 bg-[#050B1F] font-mono text-xs font-bold text-[#F5C542] tabular-nums">
                  {ch.classLevel}.{String(ch.number).padStart(2, '0')}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13.5px] font-bold text-[#FFE184] leading-snug truncate">
                    {ch.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#9FB0D9] tabular-nums">
                    {ch.unit} · {ch.estimatedHours} · {ch.totalQuestions} Qs
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {complete && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                  <ChevronRight className="h-4 w-4 text-[#F5C542]" />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
