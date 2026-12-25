import { useMemo, useState } from 'react';
import {
  Atom,
  Bell,
  BookOpen,
  ChevronDown,
  ChevronRight,
  FileText,
  Flame,
  History,
  Orbit,
  Play,
  Settings,
  Sigma,
  Trophy,
  Zap,
  CheckCircle2,
  Search
} from 'lucide-react';
import { Chapter, ChapterTab, TrackFilter, UserProgress } from '../types/physitry';
import { FOUNDER_IMAGE, HERO_BG_IMAGE } from '../data/mockTests';

interface HomeViewProps {
  chapters: Chapter[];
  progress: UserProgress;
  unreadCount: number;
  onOpenNotifications: () => void;
  onOpenSettings: () => void;
  onOpenProgressSheet: (type: 'streak' | 'solved' | 'rank') => void;
  onSelectTrack: (track: TrackFilter) => void;
  onOpenChapter: (chapter: Chapter, initialTab?: ChapterTab) => void;
  onOpenMockLauncher: () => void;
}

const PINNED_CHAPTER_IDS = ['c11-06', 'c11-07', 'c11-08', 'c11-09', 'c11-10'];

export function HomeView({
  chapters,
  progress,
  unreadCount,
  onOpenNotifications,
  onOpenSettings,
  onOpenProgressSheet,
  onSelectTrack,
  onOpenChapter,
  onOpenMockLauncher
}: HomeViewProps) {
  const [expandedId, setExpandedId] = useState<string | null>('c11-06');
  const [classFilter, setClassFilter] = useState<'all' | 11 | 12>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [avatarFailed, setAvatarFailed] = useState(false);

  const totalSolved = progress.baseSolvedQuestions + progress.solvedPyqIds.length;

  // Keep the 5 requested Class 11 chapters at the top when viewing "All",
  // followed by the remaining Class 11 chapters and all 14 Class 12 chapters.
  const orderedChapters = useMemo(() => {
    const pinned = PINNED_CHAPTER_IDS.map((id) => chapters.find((c) => c.id === id)).filter(
      Boolean
    ) as Chapter[];
    const rest = chapters.filter((c) => !PINNED_CHAPTER_IDS.includes(c.id));
    const combined = classFilter === 'all' ? [...pinned, ...rest] : chapters;

    return combined.filter((chapter) => {
      const matchesClass = classFilter === 'all' || chapter.classLevel === classFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        chapter.title.toLowerCase().includes(q) ||
        chapter.unit.toLowerCase().includes(q) ||
        `${chapter.classLevel}: ${chapter.title}`.toLowerCase().includes(q);
      return matchesClass && matchesSearch;
    });
  }, [chapters, classFilter, searchQuery]);

  return (
    <div className="space-y-5 px-4 pt-4 pb-28 animate-fade-slide">
      {/* 1. Top Profile Card */}
      <header className="gold-card rounded-2xl p-3 flex items-center gap-3">
        <div className="relative h-12 w-12 shrink-0 rounded-full p-[1.5px] bg-gradient-to-br from-[#FFE184] via-[#F5C542] to-[#9B6E09]">
          {!avatarFailed ? (
            <img
              src={FOUNDER_IMAGE}
              alt="Debangshu Panda, Founder of Physitry"
              referrerPolicy="no-referrer"
              onError={() => setAvatarFailed(true)}
              className="h-full w-full rounded-full object-cover object-[50%_20%] bg-[#08122E]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0C1A42] text-sm font-bold text-[#F5C542]">
              DP
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold tracking-[0.04em] text-[#F5C542] leading-tight">
            DEBANGSHU PANDA · FOUNDER OF PHYSITRY
          </p>
          <p className="mt-0.5 text-[11px] text-[#9FB0D9] truncate">
            Online · Building for NEET Aspirants
          </p>
        </div>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="Notifications"
            className="relative flex h-11 w-11 items-center justify-center rounded-xl text-[#D6E0FF] hover:bg-white/5 hover:text-[#F5C542] transition-colors"
          >
            <Bell className="h-[19px] w-[19px]" />
            {unreadCount > 0 && (
              <span className="absolute right-2.5 top-2.5 flex h-2 w-2 rounded-full bg-[#F5C542]" />
            )}
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Settings"
            className="flex h-11 w-11 items-center justify-center rounded-xl text-[#D6E0FF] hover:bg-white/5 hover:text-[#F5C542] transition-colors"
          >
            <Settings className="h-[19px] w-[19px]" />
          </button>
        </div>
      </header>

      {/* 2. Hero Banner */}
      <button
        type="button"
        onClick={onOpenMockLauncher}
        className="group relative w-full overflow-hidden rounded-[22px] border border-[#F5C542]/50 text-left shadow-[0_14px_34px_rgba(4,12,46,0.65)] transition-transform duration-150 active:scale-[0.985]"
      >
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#0E328A] via-[#0B2061] to-[#061030]"
          aria-hidden="true"
        />
        <img
          src={HERO_BG_IMAGE}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-55 mix-blend-screen transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#050E2A]/90 via-[#081A4D]/70 to-[#050E2A]/45"
          aria-hidden="true"
        />

        <div className="relative p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C542]/50 bg-[#050B1F]/70 px-2.5 py-1 text-[10px] font-bold tracking-[0.06em] text-[#FFE184]">
              <Zap className="h-3 w-3 fill-[#F5C542] text-[#F5C542]" />
              READY FOR JEE/NEET EXAMS
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F5C542]/45 bg-[#F5C542]/15 text-[#FFE184]">
              <Zap className="h-5 w-5 fill-[#F5C542]/80" />
            </span>
          </div>

          <h1 className="mt-4 text-[26px] font-extrabold leading-[1.08] tracking-[-0.02em] text-white">
            PHYSITRY
            <span className="block text-[#F5C542]">NEET PHYSICS</span>
          </h1>

          <p className="mt-2 text-[12.5px] font-medium text-[#CBD8FF] leading-relaxed">
            Master NEET Physics · Class 11 &amp; 12 · 10,000+ Questions
          </p>

          <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#FFE184]">
            <span>Launch Quick Mock Test</span>
            <ChevronRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </div>
        </div>
      </button>

      {/* Fixed Motivational Quote Card */}
      <figure className="gold-card rounded-2xl px-4 py-3 text-center">
        <blockquote className="text-[12.5px] italic leading-relaxed text-[#FFE184]">
          &ldquo;Work hard in silence; let your success be your noise.&rdquo;
        </blockquote>
        <figcaption className="mt-1 text-[11px] font-semibold text-[#9FB0D9]">
          — Frank Ocean
        </figcaption>
      </figure>

      {/* 3. Progress Section */}
      <section aria-labelledby="progress-heading">
        <div className="mb-3 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-bold tracking-[0.12em] text-[#F5C542]">
              MOMENTUM MATTERS
            </p>
            <h2 id="progress-heading" className="text-[18px] font-bold text-white tracking-tight">
              Your Progress
            </h2>
          </div>
          <span className="text-[11px] font-medium text-[#8FA2CF] tabular-nums">
            Goal {progress.dailyGoal} Qs/day
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => onOpenProgressSheet('streak')}
            className="gold-card rounded-2xl p-3 text-left flex flex-col justify-between min-h-[104px]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5C542]/12 text-[#F5C542]">
              <Flame className="h-4.5 w-4.5" />
            </span>
            <div className="mt-2.5">
              <p className="text-[15px] font-extrabold text-white tabular-nums leading-tight">
                {progress.streakDays}-Day
              </p>
              <p className="text-[10.5px] font-medium text-[#9FB0D9] leading-tight mt-0.5">
                Streak
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenProgressSheet('solved')}
            className="gold-card rounded-2xl p-3 text-left flex flex-col justify-between min-h-[104px]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#3B82F6]/15 text-[#7CB2FF]">
              <CheckCircle2 className="h-4.5 w-4.5" />
            </span>
            <div className="mt-2.5">
              <p className="text-[15px] font-extrabold text-white tabular-nums leading-tight">
                {totalSolved.toLocaleString()}
              </p>
              <p className="text-[10.5px] font-medium text-[#9FB0D9] leading-tight mt-0.5">
                Questions Solved
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenProgressSheet('rank')}
            className="gold-card rounded-2xl p-3 text-left flex flex-col justify-between min-h-[104px]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5C542]/12 text-[#FFE184]">
              <Trophy className="h-4.5 w-4.5" />
            </span>
            <div className="mt-2.5">
              <p className="text-[15px] font-extrabold text-white tabular-nums leading-tight">
                #{progress.cityRank}
              </p>
              <p className="text-[10.5px] font-medium text-[#9FB0D9] leading-tight mt-0.5">
                City Level Rank
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* 4. Choose Your Track — 2x2 Grid */}
      <section aria-labelledby="track-heading">
        <div className="mb-3">
          <p className="text-[10px] font-bold tracking-[0.12em] text-[#F5C542]">
            CHOOSE YOUR TRACK
          </p>
          <h2 id="track-heading" className="text-[18px] font-bold text-white tracking-tight">
            Start Learning
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onSelectTrack('11')}
            className="gold-card rounded-2xl p-3.5 text-left flex flex-col justify-between min-h-[126px]"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5C542]/12 border border-[#F5C542]/30 text-[#F5C542]">
                <Orbit className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-mono text-[#8FA2CF] tabular-nums">14 Ch</span>
            </div>
            <div className="mt-3">
              <h3 className="text-[14.5px] font-bold text-[#FFE184]">Class 11</h3>
              <p className="mt-1 text-[11px] text-[#A8B8E0] leading-snug">
                Mechanics, Waves, Thermodynamics
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectTrack('12')}
            className="gold-card rounded-2xl p-3.5 text-left flex flex-col justify-between min-h-[126px]"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#3B82F6]/15 border border-[#60A5FA]/35 text-[#8EC5FF]">
                <Atom className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-mono text-[#8FA2CF] tabular-nums">14 Ch</span>
            </div>
            <div className="mt-3">
              <h3 className="text-[14.5px] font-bold text-[#FFE184]">Class 12</h3>
              <p className="mt-1 text-[11px] text-[#A8B8E0] leading-snug">
                Electrostatics, Modern Physics, Optics
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectTrack('formulas')}
            className="gold-card rounded-2xl p-3.5 text-left flex flex-col justify-between min-h-[126px]"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5C542]/12 border border-[#F5C542]/30 text-[#F5C542]">
                <Sigma className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-mono text-[#8FA2CF] tabular-nums">84 Eq</span>
            </div>
            <div className="mt-3">
              <h3 className="text-[14.5px] font-bold text-[#FFE184]">Formula Sheet</h3>
              <p className="mt-1 text-[11px] text-[#A8B8E0] leading-snug">
                All formulas, Quick revision
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectTrack('pyq')}
            className="gold-card rounded-2xl p-3.5 text-left flex flex-col justify-between min-h-[126px]"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7C3AED]/18 border border-[#A78BFA]/35 text-[#C4B5FD]">
                <History className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-mono text-[#8FA2CF] tabular-nums">NEET</span>
            </div>
            <div className="mt-3">
              <h3 className="text-[14.5px] font-bold text-[#FFE184]">PYQ Bank</h3>
              <p className="mt-1 text-[11px] text-[#A8B8E0] leading-snug">
                Previous year questions
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* 5. Complete Expandable Chapter List (All Class 11 & 12) */}
      <section aria-labelledby="chapters-heading">
        <div className="mb-3 flex items-end justify-between gap-2">
          <div>
            <p className="text-[10px] font-bold tracking-[0.12em] text-[#F5C542]">
              COMPLETE SYLLABUS
            </p>
            <h2 id="chapters-heading" className="text-[18px] font-bold text-white tracking-tight">
              Class 11 &amp; 12 Chapters
            </h2>
          </div>
          <span className="text-[11px] font-mono text-[#8FA2CF] tabular-nums">
            {orderedChapters.length} chapters
          </span>
        </div>

        {/* Filter Bar + Compact Search */}
        <div className="mb-3 space-y-2.5">
          <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#F5C542]/25 bg-[#08122E] p-1">
            {([
              { id: 'all', label: 'All (28)' },
              { id: 11, label: 'Class 11' },
              { id: 12, label: 'Class 12' }
            ] as const).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setClassFilter(item.id)}
                className={`h-9 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  classFilter === item.id
                    ? 'bg-[#F5C542] text-[#050B1F]'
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
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chapter or unit (e.g., Gravitation, Optics)"
              className="h-11 w-full rounded-xl border border-[#F5C542]/25 bg-[#08122E] pl-10 pr-3 text-xs text-white placeholder:text-[#6E82B4] focus:border-[#F5C542]/70 focus:outline-none"
            />
          </div>
        </div>

        {/* Expandable Gold Text Chapter List */}
        {orderedChapters.length === 0 ? (
          <div className="gold-card rounded-2xl p-6 text-center">
            <p className="text-sm font-semibold text-white">No chapters match “{searchQuery}”</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setClassFilter('all');
              }}
              className="mt-3 rounded-lg bg-[#F5C542]/15 px-3.5 py-2 text-xs font-semibold text-[#F5C542]"
            >
              Reset filter
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {orderedChapters.map((chapter) => {
              const isOpen = expandedId === chapter.id;
              const solvedCount = chapter.pyqs.filter((p) =>
                progress.solvedPyqIds.includes(p.id)
              ).length;
              const lectureDoneCount = chapter.lectures.filter((l) =>
                progress.completedLectureIds.includes(l.id)
              ).length;

              return (
                <article
                  key={chapter.id}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#F5C542]/65 bg-[#0C193E]'
                      : 'border-[#F5C542]/28 bg-[#08122E] hover:border-[#F5C542]/50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : chapter.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left min-h-[56px]"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-[13.5px] font-bold text-[#F5C542] leading-snug">
                        {chapter.classLevel}: {chapter.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#8FA2CF] tabular-nums">
                        {chapter.unit} · {chapter.weightage} · {chapter.totalQuestions} Qs
                      </p>
                    </div>
                    <ChevronDown
                      className={`h-4.5 w-4.5 shrink-0 text-[#F5C542] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#F5C542]/20 px-4 pb-4 pt-3 animate-fade-in">
                      <p className="text-[12px] leading-relaxed text-[#C7D4F5]">{chapter.summary}</p>

                      {/* Quick tab jump buttons */}
                      <div className="mt-3 grid grid-cols-4 gap-1.5">
                        <button
                          type="button"
                          onClick={() => onOpenChapter(chapter, 'lectures')}
                          className="flex flex-col items-center justify-center gap-1 rounded-xl border border-[#F5C542]/25 bg-[#050B1F]/70 py-2 text-[10.5px] font-semibold text-[#FFE184] hover:border-[#F5C542]/60"
                        >
                          <Play className="h-3.5 w-3.5" />
                          <span>Lectures</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenChapter(chapter, 'notes')}
                          className="flex flex-col items-center justify-center gap-1 rounded-xl border border-[#F5C542]/25 bg-[#050B1F]/70 py-2 text-[10.5px] font-semibold text-[#FFE184] hover:border-[#F5C542]/60"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          <span>Notes</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenChapter(chapter, 'pyq')}
                          className="flex flex-col items-center justify-center gap-1 rounded-xl border border-[#F5C542]/25 bg-[#050B1F]/70 py-2 text-[10.5px] font-semibold text-[#FFE184] hover:border-[#F5C542]/60"
                        >
                          <History className="h-3.5 w-3.5" />
                          <span>PYQ</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenChapter(chapter, 'formula')}
                          className="flex flex-col items-center justify-center gap-1 rounded-xl border border-[#F5C542]/25 bg-[#050B1F]/70 py-2 text-[10.5px] font-semibold text-[#FFE184] hover:border-[#F5C542]/60"
                        >
                          <Sigma className="h-3.5 w-3.5" />
                          <span>Formula</span>
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-3">
                        <span className="text-[11px] text-[#9FB0D9] tabular-nums">
                          {lectureDoneCount}/{chapter.lectures.length} lectures · {solvedCount}/
                          {chapter.pyqs.length} PYQs done
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenChapter(chapter, 'lectures')}
                          className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#F5C542] px-3.5 text-xs font-bold text-[#050B1F] hover:bg-[#FFE184] transition-colors whitespace-nowrap"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          Open Chapter
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
