import { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FileText,
  History,
  Play,
  PlayCircle,
  Sigma,
  Pause
} from 'lucide-react';
import { Chapter, ChapterTab, UserProgress } from '../types/physitry';

function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace('/', '').trim();
      return id ? `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1` : null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      const v = parsed.searchParams.get('v');
      if (v) return `https://www.youtube.com/embed/${v}?rel=0&modestbranding=1`;
      const list = parsed.searchParams.get('list');
      if (list) return `https://www.youtube.com/embed/videoseries?list=${list}&rel=0`;
      const parts = parsed.pathname.split('/').filter(Boolean);
      const embedIdx = parts.indexOf('embed');
      if (embedIdx !== -1 && parts[embedIdx + 1]) {
        return `https://www.youtube.com/embed/${parts[embedIdx + 1]}?rel=0&modestbranding=1`;
      }
      const liveIdx = parts.indexOf('live');
      if (liveIdx !== -1 && parts[liveIdx + 1]) {
        return `https://www.youtube.com/embed/${parts[liveIdx + 1]}?rel=0&modestbranding=1`;
      }
    }
  } catch {
    return null;
  }
  return null;
}

interface ChapterDetailViewProps {
  chapter: Chapter;
  initialTab: ChapterTab;
  progress: UserProgress;
  onBack: () => void;
  onToggleLectureComplete: (lectureId: string) => void;
  onMarkPyqSolved: (pyqId: string) => void;
  onToggleFormulaBookmark: (formulaId: string) => void;
  onLaunchChapterMock: () => void;
}

export function ChapterDetailView({
  chapter,
  initialTab,
  progress,
  onBack,
  onToggleLectureComplete,
  onMarkPyqSolved,
  onToggleFormulaBookmark,
  onLaunchChapterMock
}: ChapterDetailViewProps) {
  const [activeTab, setActiveTab] = useState<ChapterTab>(initialTab);
  const [playingId, setPlayingId] = useState<string | null>(chapter.lectures[0]?.id ?? null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeLecture = chapter.lectures.find((l) => l.id === playingId) ?? chapter.lectures[0];
  const embedUrl = activeLecture?.videoUrl ? getYouTubeEmbedUrl(activeLecture.videoUrl) : null;

  const handleCopy = (id: string, eq: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(eq).catch(() => {});
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1500);
  };

  const tabs: { id: ChapterTab; label: string; icon: typeof Play }[] = [
    { id: 'lectures', label: 'Lectures', icon: Play },
    { id: 'notes', label: 'Notes', icon: FileText },
    { id: 'pyq', label: 'PYQ', icon: History },
    { id: 'formula', label: 'Formula', icon: Sigma }
  ];

  return (
    <div className="min-h-dvh bg-[#050B1F] pb-24 animate-fade-slide">
      {/* Sticky Compact Header */}
      <header className="sticky top-0 z-30 border-b border-[#F5C542]/22 bg-[#050B1F]/92 backdrop-blur-md px-3 py-2.5 flex items-center gap-2.5">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to chapters"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F5C542]/25 bg-[#08122E] text-[#F5C542] hover:bg-[#0D1D47]"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold tracking-[0.08em] text-[#F5C542]">
            CLASS {chapter.classLevel} · {chapter.unit.toUpperCase()}
          </p>
          <h1 className="text-[14px] font-bold text-white truncate">{chapter.title}</h1>
        </div>
        <button
          type="button"
          onClick={onLaunchChapterMock}
          className="shrink-0 h-9 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] px-3 text-[11px] font-bold text-white whitespace-nowrap"
        >
          45-Q Test
        </button>
      </header>

      <div className="px-4 pt-4 space-y-4">
        {/* Chapter Overview Card */}
        <div className="gold-card rounded-2xl p-4">
          <p className="text-[12px] leading-relaxed text-[#CBD8FF]">{chapter.summary}</p>
          <div className="mt-3 flex items-center gap-3 text-[11px] text-[#9FB0D9] tabular-nums">
            <span className="font-semibold text-[#FFE184]">{chapter.weightage}</span>
            <span aria-hidden="true">·</span>
            <span>{chapter.estimatedHours}</span>
            <span aria-hidden="true">·</span>
            <span>{chapter.totalQuestions} Qs</span>
          </div>
        </div>

        {/* 4-Tab Bar: Lectures, Notes, PYQ, Formula */}
        <div
          role="tablist"
          aria-label="Chapter content tabs"
          className="grid grid-cols-4 gap-1 rounded-2xl border border-[#F5C542]/28 bg-[#08122E] p-1"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`flex h-10 items-center justify-center gap-1 rounded-xl text-[11.5px] font-bold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#F5C542] text-[#050B1F]'
                    : 'text-[#9FB0D9] hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Lectures */}
        {activeTab === 'lectures' && (
          <div className="space-y-3 animate-fade-in">
            {activeLecture && (
              <div className="overflow-hidden rounded-2xl border border-[#F5C542]/45 bg-gradient-to-br from-[#0E286B] via-[#091843] to-[#050B1F]">
                {embedUrl && (
                  <div className="aspect-video w-full bg-black border-b border-[#F5C542]/25">
                    <iframe
                      src={embedUrl}
                      title={activeLecture.title}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  </div>
                )}

                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-[#FFE184]">{activeLecture.topicTag}</span>
                    <span className="inline-flex items-center gap-1 text-[#B8C6EC] tabular-nums">
                      <Clock className="h-3 w-3" />
                      {activeLecture.duration}
                    </span>
                  </div>
                  <h2 className="text-[16px] font-bold text-white leading-snug">
                    {activeLecture.title}
                  </h2>
                  <p className="text-[11.5px] text-[#B8C6EC]">
                    Instructor: {activeLecture.instructor}
                  </p>

                  <div className="flex items-center gap-2.5 pt-1">
                    {activeLecture.videoUrl ? (
                      <a
                        href={activeLecture.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-[#F5C542] px-4 text-xs font-bold text-[#050B1F] hover:bg-[#FFE184] transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="h-4 w-4" />
                        {activeLecture.videoUrl.includes('playlist?list=')
                          ? 'Open Playlist on YouTube'
                          : 'Watch on YouTube'}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setIsPlaying((p) => !p)}
                        className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-[#F5C542] px-4 text-xs font-bold text-[#050B1F] hover:bg-[#FFE184] transition-colors"
                      >
                        {isPlaying ? (
                          <>
                            <Pause className="h-4 w-4 fill-current" />
                            Pause Session
                          </>
                        ) : (
                          <>
                            <PlayCircle className="h-4 w-4" />
                            Play Lecture
                          </>
                        )}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onToggleLectureComplete(activeLecture.id)}
                      className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                        progress.completedLectureIds.includes(activeLecture.id)
                          ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200'
                          : 'border-[#F5C542]/35 bg-[#050B1F]/70 text-[#FFE184]'
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      {progress.completedLectureIds.includes(activeLecture.id) ? 'Done' : 'Mark Done'}
                    </button>
                  </div>

                  {/* Interactive Key Takeaways */}
                  <div className="rounded-xl border border-white/10 bg-[#050B1F]/65 p-3 space-y-1.5">
                    <p className="text-[10.5px] font-bold tracking-[0.06em] text-[#F5C542]">
                      {isPlaying ? 'NOW COVERING' : 'KEY TAKEAWAYS'}
                    </p>
                    {activeLecture.keyTakeaways.map((point, idx) => (
                      <p key={idx} className="text-[11.5px] leading-relaxed text-[#D4E0FF]">
                        • {point}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <p className="text-[11px] font-bold text-[#8FA2CF]">
                CHAPTER PLAYLIST ({chapter.lectures.length})
              </p>
              {chapter.lectures.map((lec, i) => {
                const selected = lec.id === activeLecture?.id;
                const done = progress.completedLectureIds.includes(lec.id);
                return (
                  <button
                    key={lec.id}
                    type="button"
                    onClick={() => {
                      setPlayingId(lec.id);
                      setIsPlaying(true);
                    }}
                    className={`w-full rounded-2xl border p-3.5 text-left flex items-center gap-3 transition-colors ${
                      selected
                        ? 'border-[#F5C542]/65 bg-[#0C193E]'
                        : 'border-[#F5C542]/24 bg-[#08122E]'
                    }`}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5C542]/12 font-mono text-xs font-bold text-[#F5C542] tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-bold text-white leading-snug">{lec.title}</p>
                      <p className="mt-0.5 text-[11px] text-[#9FB0D9] tabular-nums">
                        {lec.duration} · {lec.topicTag}
                      </p>
                    </div>
                    {done ? (
                      <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-400" />
                    ) : (
                      <Play className="h-4 w-4 shrink-0 text-[#F5C542]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 2: Notes */}
        {activeTab === 'notes' && (
          <div className="space-y-3 animate-fade-in">
            {chapter.notes.map((section, idx) => (
              <section key={idx} className="gold-card rounded-2xl p-4 space-y-2.5">
                <h2 className="text-[14px] font-bold text-[#FFE184]">{section.heading}</h2>
                <ul className="space-y-2">
                  {section.points.map((pt, pIdx) => (
                    <li
                      key={pIdx}
                      className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-[#D4E0FF]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5C542]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        {/* Tab 3: PYQ */}
        {activeTab === 'pyq' && (
          <div className="space-y-3 animate-fade-in">
            {chapter.pyqs.map((pyq, idx) => {
              const chosen = selectedOptions[pyq.id];
              const isAnswered = chosen !== undefined;
              const isCorrect = chosen === pyq.correctIndex;
              const alreadySolved = progress.solvedPyqIds.includes(pyq.id);

              return (
                <article key={pyq.id} className="gold-card rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-[#F5C542]">
                      Q{idx + 1} · {pyq.year}
                    </span>
                    <span className="text-[#9FB0D9]">
                      {alreadySolved ? 'Solved ✓' : pyq.difficulty}
                    </span>
                  </div>
                  <p className="text-[13px] font-medium leading-relaxed text-white">
                    {pyq.question}
                  </p>
                  <div className="space-y-2">
                    {pyq.options.map((opt, optIdx) => {
                      let cls =
                        'border-[#F5C542]/22 bg-[#050B1F]/75 text-[#D4E0FF] hover:border-[#F5C542]/55';
                      if (isAnswered) {
                        if (optIdx === pyq.correctIndex) {
                          cls = 'border-emerald-400/75 bg-emerald-500/15 text-emerald-200';
                        } else if (optIdx === chosen) {
                          cls = 'border-rose-400/75 bg-rose-500/15 text-rose-200';
                        } else {
                          cls = 'border-white/10 bg-[#050B1F]/50 text-[#7E92C2]';
                        }
                      }
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => {
                            setSelectedOptions((prev) => ({ ...prev, [pyq.id]: optIdx }));
                            if (!alreadySolved) onMarkPyqSolved(pyq.id);
                          }}
                          className={`flex min-h-[44px] w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors ${cls}`}
                        >
                          <span className="font-mono text-[11px] font-bold opacity-80">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <div className="rounded-xl border border-white/10 bg-[#040919] p-3 text-[12px] leading-relaxed text-[#CBD8FF]">
                      <p
                        className={`mb-1 font-bold ${
                          isCorrect ? 'text-emerald-300' : 'text-rose-300'
                        }`}
                      >
                        {isCorrect ? 'Spot On! (+4 marks)' : 'Review Solution (−1 mark)'}
                      </p>
                      <p>{pyq.explanation}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* Tab 4: Formula */}
        {activeTab === 'formula' && (
          <div className="space-y-3 animate-fade-in">
            {chapter.formulas.map((f) => {
              const saved = progress.bookmarkedFormulaIds.includes(f.id);
              return (
                <div key={f.id} className="gold-card rounded-2xl p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[13.5px] font-bold text-[#FFE184]">{f.name}</h3>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleCopy(f.id, f.equation)}
                        aria-label={`Copy ${f.name}`}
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
                          saved ? 'text-[#F5C542]' : 'text-[#8FA2CF]'
                        }`}
                      >
                        <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-[#F5C542]' : ''}`} />
                      </button>
                    </div>
                  </div>
                  <div className="mt-2.5 rounded-xl border border-[#F5C542]/24 bg-[#040919] px-3.5 py-3 font-mono text-[13.5px] font-medium text-white">
                    {f.equation}
                  </div>
                  <p className="mt-2 text-[11.5px] text-[#9FB0D9]">{f.note}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
