import { Bell, CheckCircle2, Flame, Trophy, X } from 'lucide-react';
import { AppNotification, UserProgress } from '../types/physitry';
import { CITY_LEADERBOARD } from '../data/mockTests';

interface BaseSheetProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}

function BottomSheet({ title, subtitle, onClose, children }: BaseSheetProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[430px] max-h-[82dvh] overflow-y-auto no-scrollbar rounded-t-3xl border-t border-x border-[#F5C542]/40 bg-[#08122E] px-4 pb-6 pt-3 animate-sheet"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-white/20" />
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[17px] font-bold text-[#FFE184]">{title}</h2>
            {subtitle && <p className="mt-0.5 text-xs text-[#9FB0D9]">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-[#C7D4F5]"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function NotificationsSheet({
  notifications,
  onClose,
  onMarkAllRead,
  onAction
}: {
  notifications: AppNotification[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onAction: (n: AppNotification) => void;
}) {
  return (
    <BottomSheet title="Notifications" subtitle="Study updates & mock test alerts" onClose={onClose}>
      <div className="space-y-2.5">
        {notifications.map((n) => (
          <button
            key={n.id}
            type="button"
            onClick={() => onAction(n)}
            className={`w-full rounded-2xl border p-3.5 text-left transition-colors ${
              n.unread
                ? 'border-[#F5C542]/55 bg-[#0E1E4A]'
                : 'border-[#F5C542]/20 bg-[#050B1F]/70'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <Bell className="h-3.5 w-3.5 text-[#F5C542]" />
                <span className="text-xs font-bold text-white">{n.title}</span>
              </div>
              <span className="text-[10px] text-[#8FA2CF] shrink-0">{n.time}</span>
            </div>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#B8C6EC]">{n.body}</p>
          </button>
        ))}

        <button
          type="button"
          onClick={onMarkAllRead}
          className="mt-2 h-10 w-full rounded-xl border border-[#F5C542]/35 bg-[#F5C542]/10 text-xs font-bold text-[#FFE184]"
        >
          Mark all as read
        </button>
      </div>
    </BottomSheet>
  );
}

export function SettingsSheet({
  progress,
  onClose,
  onUpdateSettings
}: {
  progress: UserProgress;
  onClose: () => void;
  onUpdateSettings: (partial: Partial<UserProgress>) => void;
}) {
  return (
    <BottomSheet title="Settings" subtitle="Personalize your NEET prep workspace" onClose={onClose}>
      <div className="space-y-3">
        <div className="rounded-2xl border border-[#F5C542]/25 bg-[#050B1F] p-3.5 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-white">Target Exam Year</p>
            <p className="text-[11px] text-[#8FA2CF]">Shown on your Hero readiness badge</p>
          </div>
          <div className="flex gap-1.5">
            {[2025, 2026].map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => onUpdateSettings({ targetExamYear: yr })}
                className={`h-8 rounded-lg px-2.5 text-xs font-bold tabular-nums ${
                  progress.targetExamYear === yr
                    ? 'bg-[#F5C542] text-[#050B1F]'
                    : 'bg-white/5 text-[#B8C6EC]'
                }`}
              >
                {yr}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onUpdateSettings({ remindersEnabled: !progress.remindersEnabled })}
          className="w-full rounded-2xl border border-[#F5C542]/25 bg-[#050B1F] p-3.5 flex items-center justify-between text-left"
        >
          <div>
            <p className="text-xs font-bold text-white">Daily Streak Reminder</p>
            <p className="text-[11px] text-[#8FA2CF]">Keep your {progress.streakDays}-day momentum alive</p>
          </div>
          <span
            className={`h-6 w-11 rounded-full p-0.5 transition-colors flex items-center ${
              progress.remindersEnabled ? 'bg-[#F5C542] justify-end' : 'bg-white/15 justify-start'
            }`}
          >
            <span className="h-5 w-5 rounded-full bg-[#050B1F]" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onUpdateSettings({ soundEffects: !progress.soundEffects })}
          className="w-full rounded-2xl border border-[#F5C542]/25 bg-[#050B1F] p-3.5 flex items-center justify-between text-left"
        >
          <div>
            <p className="text-xs font-bold text-white">Quiz Haptic / Chime Cues</p>
            <p className="text-[11px] text-[#8FA2CF]">Subtle feedback on PYQ submission</p>
          </div>
          <span
            className={`h-6 w-11 rounded-full p-0.5 transition-colors flex items-center ${
              progress.soundEffects ? 'bg-[#F5C542] justify-end' : 'bg-white/15 justify-start'
            }`}
          >
            <span className="h-5 w-5 rounded-full bg-[#050B1F]" />
          </span>
        </button>
      </div>
    </BottomSheet>
  );
}

export function ProgressDetailSheet({
  type,
  progress,
  onClose
}: {
  type: 'streak' | 'solved' | 'rank';
  progress: UserProgress;
  onClose: () => void;
}) {
  const totalSolved = progress.baseSolvedQuestions + progress.solvedPyqIds.length;
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  if (type === 'streak') {
    return (
      <BottomSheet
        title={`${progress.streakDays}-Day Streak`}
        subtitle="Consistent daily practice builds exam confidence"
        onClose={onClose}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-7 gap-1.5">
            {days.map((d, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-1.5 rounded-xl border border-[#F5C542]/45 bg-[#F5C542]/12 py-2.5"
              >
                <Flame className="h-4 w-4 text-[#F5C542]" />
                <span className="text-[11px] font-bold text-white">{d}</span>
              </div>
            ))}
          </div>
          <p className="text-xs leading-relaxed text-[#CBD8FF]">
            You have practiced Physics every single day this week. Solve {progress.dailyGoal} questions
            today to lock in Day {progress.streakDays + 1}.
          </p>
        </div>
      </BottomSheet>
    );
  }

  if (type === 'solved') {
    return (
      <BottomSheet
        title={`${totalSolved.toLocaleString()} Questions Solved`}
        subtitle="Breakdown across NEET Physics tracks"
        onClose={onClose}
      >
        <div className="space-y-2.5">
          {[
            { label: 'Class 11 Mechanics & Thermal', count: 640 },
            { label: 'Class 12 Electro & Optics', count: 410 },
            { label: 'Modern Physics & Semiconductors', count: 150 + progress.solvedPyqIds.length }
          ].map((row) => (
            <div
              key={row.label}
              className="rounded-xl border border-[#F5C542]/22 bg-[#050B1F] px-3.5 py-3 flex items-center justify-between"
            >
              <span className="inline-flex items-center gap-2 text-xs text-[#D4E0FF]">
                <CheckCircle2 className="h-4 w-4 text-[#7CB2FF]" />
                {row.label}
              </span>
              <span className="font-mono text-xs font-bold text-[#FFE184] tabular-nums">
                {row.count}
              </span>
            </div>
          ))}
        </div>
      </BottomSheet>
    );
  }

  return (
    <BottomSheet
      title={`#${progress.cityRank} City Level Rank`}
      subtitle="Current standing among local NEET Physics aspirants"
      onClose={onClose}
    >
      <div className="space-y-2">
        {CITY_LEADERBOARD.map((entry) => (
          <div
            key={entry.rank}
            className={`rounded-xl border px-3.5 py-2.5 flex items-center justify-between ${
              entry.isYou
                ? 'border-[#F5C542] bg-[#F5C542]/14'
                : 'border-white/10 bg-[#050B1F]'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-[#F5C542] w-7 tabular-nums">
                #{entry.rank}
              </span>
              <div>
                <p className="text-xs font-bold text-white flex items-center gap-1.5">
                  {entry.name}
                  {entry.rank <= 3 && <Trophy className="h-3 w-3 text-[#FFE184]" />}
                </p>
                <p className="text-[10.5px] text-[#9FB0D9] tabular-nums">
                  {entry.accuracy} accuracy
                </p>
              </div>
            </div>
            <span className="font-mono text-xs font-bold text-[#D4E0FF] tabular-nums">
              {entry.isYou ? totalSolved : entry.solved} Qs
            </span>
          </div>
        ))}
      </div>
    </BottomSheet>
  );
}
