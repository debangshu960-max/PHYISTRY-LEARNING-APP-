import { useState } from 'react';
import {
  Bookmark,
  Flame,
  RotateCcw,
  Settings,
  Trophy,
  CheckCircle2,
  Target
} from 'lucide-react';
import { Chapter, StudentReview, UserProgress } from '../types/physitry';
import { FOUNDER_IMAGE } from '../data/mockTests';
import { InstallAppCard } from './InstallAppCard';
import { StudentReviewsSection } from './StudentReviewsSection';

interface ProfileViewProps {
  chapters: Chapter[];
  progress: UserProgress;
  onUpdateGoal: (goal: number) => void;
  onOpenSettings: () => void;
  onResetProgress: () => void;
  onOpenFormulaSheet: () => void;
  onAddReview: (review: Omit<StudentReview, 'id' | 'createdAt'>) => void;
  onDeleteReview: (id: string) => void;
}

export function ProfileView({
  chapters,
  progress,
  onUpdateGoal,
  onOpenSettings,
  onResetProgress,
  onOpenFormulaSheet,
  onAddReview,
  onDeleteReview
}: ProfileViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const totalSolved = progress.baseSolvedQuestions + progress.solvedPyqIds.length;
  const totalLectures = chapters.reduce((acc, c) => acc + c.lectures.length, 0);
  const completionPct = Math.round(
    (progress.completedLectureIds.length / Math.max(1, totalLectures)) * 100
  );

  return (
    <div className="space-y-5 px-4 pt-5 pb-28 animate-fade-slide">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold tracking-[0.12em] text-[#F5C542]">
            PHYSITRY ACCOUNT
          </p>
          <h1 className="text-[22px] font-extrabold text-white tracking-tight">Profile</h1>
        </div>
        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Open settings"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#F5C542]/30 bg-[#08122E] text-[#F5C542]"
        >
          <Settings className="h-5 w-5" />
        </button>
      </div>

      {/* Founder & Aspirant Card */}
      <div className="gold-card rounded-2xl p-4 flex items-center gap-3.5">
        <div className="h-16 w-16 shrink-0 rounded-full p-[2px] bg-gradient-to-br from-[#FFE184] via-[#F5C542] to-[#9B6E09]">
          {!imgFailed ? (
            <img
              src={FOUNDER_IMAGE}
              alt="Debangshu Panda"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full rounded-full object-cover object-[50%_20%]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0C1A42] text-base font-bold text-[#F5C542]">
              DP
            </div>
          )}
        </div>
        <div className="min-w-0">
          <h2 className="text-sm font-extrabold text-[#F5C542] leading-tight">
            DEBANGSHU PANDA
          </h2>
          <p className="text-[11px] font-semibold text-[#D6E0FF] mt-0.5">
            Founder of Physitry · NEET Physics Mentor
          </p>
          <p className="text-[11px] text-[#8FA2CF] mt-1">
            Target Exam: NEET {progress.targetExamYear}
          </p>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="gold-card rounded-2xl p-3 text-center">
          <Flame className="h-4.5 w-4.5 text-[#F5C542] mx-auto" />
          <p className="mt-1.5 text-lg font-extrabold text-white tabular-nums">
            {progress.streakDays}
          </p>
          <p className="text-[10.5px] text-[#9FB0D9]">Day Streak</p>
        </div>
        <div className="gold-card rounded-2xl p-3 text-center">
          <CheckCircle2 className="h-4.5 w-4.5 text-[#7CB2FF] mx-auto" />
          <p className="mt-1.5 text-lg font-extrabold text-white tabular-nums">
            {totalSolved.toLocaleString()}
          </p>
          <p className="text-[10.5px] text-[#9FB0D9]">Solved</p>
        </div>
        <div className="gold-card rounded-2xl p-3 text-center">
          <Trophy className="h-4.5 w-4.5 text-[#FFE184] mx-auto" />
          <p className="mt-1.5 text-lg font-extrabold text-white tabular-nums">
            #{progress.cityRank}
          </p>
          <p className="text-[10.5px] text-[#9FB0D9]">City Rank</p>
        </div>
      </div>

      {/* Syllabus Progress Bar */}
      <div className="gold-card rounded-2xl p-4 space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-white">Lecture Syllabus Progress</span>
          <span className="font-mono font-bold text-[#F5C542] tabular-nums">{completionPct}%</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#040919]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#E5AD1E] to-[#FFE184] transition-all duration-300"
            style={{ width: `${Math.max(4, completionPct)}%` }}
          />
        </div>
        <p className="text-[11px] text-[#9FB0D9] tabular-nums">
          {progress.completedLectureIds.length} of {totalLectures} lectures completed across 28
          chapters.
        </p>
      </div>

      {/* Daily Question Goal */}
      <div className="gold-card rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-white">
            <Target className="h-4 w-4 text-[#F5C542]" />
            Daily Question Goal
          </span>
          <span className="font-mono text-xs font-bold text-[#FFE184] tabular-nums">
            {progress.dailyGoal} Qs / day
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[20, 40, 60, 100].map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => onUpdateGoal(g)}
              className={`h-9 rounded-xl border text-xs font-bold tabular-nums transition-colors ${
                progress.dailyGoal === g
                  ? 'border-[#F5C542] bg-[#F5C542] text-[#050B1F]'
                  : 'border-[#F5C542]/25 bg-[#050B1F] text-[#B8C6EC]'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Saved Formulas Link */}
      <button
        type="button"
        onClick={onOpenFormulaSheet}
        className="gold-card w-full rounded-2xl p-4 flex items-center justify-between text-left"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5C542]/12 text-[#F5C542]">
            <Bookmark className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-bold text-[#FFE184]">Saved Formulas</p>
            <p className="text-[11px] text-[#9FB0D9] tabular-nums">
              {progress.bookmarkedFormulaIds.length} equations bookmarked for revision
            </p>
          </div>
        </div>
        <span className="text-xs font-bold text-[#F5C542]">View</span>
      </button>

      {/* Student Reviews */}
      <StudentReviewsSection
        reviews={progress.studentReviews ?? []}
        onAddReview={onAddReview}
        onDeleteReview={onDeleteReview}
      />

      {/* Install Android App / Export APK */}
      <InstallAppCard />

      {/* Reset Local Data */}
      <div className="pt-1">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/5 text-xs font-semibold text-[#9FB0D9] hover:text-white transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset local progress
          </button>
        ) : (
          <div className="rounded-xl border border-rose-500/40 bg-rose-950/30 p-3 flex items-center justify-between gap-2">
            <span className="text-xs text-rose-200">Reset solved PYQs &amp; mock history?</span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-rose-500 px-2.5 py-1.5 text-xs font-bold text-white"
              >
                Reset
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
