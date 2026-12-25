import { useEffect, useState } from 'react';
import { BookOpen, ClipboardCheck, Home, User, Zap } from 'lucide-react';
import { CHAPTERS } from './data/chapters';
import { INITIAL_NOTIFICATIONS, MOCK_TESTS } from './data/mockTests';
import {
  AppNotification,
  Chapter,
  ChapterTab,
  ChapterTest,
  GrandMockAttempt,
  MainTab,
  MockAttempt,
  MockTest,
  TrackFilter,
  UserProgress
} from './types/physitry';
import { getChapterTest } from './data/chapterTests';
import { getGrandMockQuestions } from './data/grandMocks';
import { HomeView } from './components/HomeView';
import { ClassesView } from './components/ClassesView';
import { TestsView } from './components/TestsView';
import { ProfileView } from './components/ProfileView';
import { ChapterDetailView } from './components/ChapterDetailView';
import { MockTestModal } from './components/MockTestModal';
import { ChapterTestModal } from './components/ChapterTestModal';
import { GrandMockModal } from './components/GrandMockModal';
import {
  NotificationsSheet,
  ProgressDetailSheet,
  SettingsSheet
} from './components/SheetsAndModals';

const STORAGE_KEY = 'physitry_neet_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
  streakDays: 7,
  baseSolvedQuestions: 1200,
  solvedPyqIds: [],
  completedLectureIds: ['l-c11-01-1'],
  bookmarkedFormulaIds: ['f-c11-06-1', 'f-c12-09-1'],
  cityRank: 45,
  mockHistory: [],
  grandMockHistory: [],
  dailyGoal: 40,
  targetExamYear: 2025,
  remindersEnabled: true,
  soundEffects: true
};

function loadProgress(): UserProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return DEFAULT_PROGRESS;
    }
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      streakDays:
        typeof parsed.streakDays === 'number' && Number.isFinite(parsed.streakDays)
          ? parsed.streakDays
          : DEFAULT_PROGRESS.streakDays,
      baseSolvedQuestions:
        typeof parsed.baseSolvedQuestions === 'number' && Number.isFinite(parsed.baseSolvedQuestions)
          ? parsed.baseSolvedQuestions
          : DEFAULT_PROGRESS.baseSolvedQuestions,
      cityRank:
        typeof parsed.cityRank === 'number' && Number.isFinite(parsed.cityRank)
          ? parsed.cityRank
          : DEFAULT_PROGRESS.cityRank,
      dailyGoal:
        typeof parsed.dailyGoal === 'number' && Number.isFinite(parsed.dailyGoal)
          ? parsed.dailyGoal
          : DEFAULT_PROGRESS.dailyGoal,
      targetExamYear:
        typeof parsed.targetExamYear === 'number' && Number.isFinite(parsed.targetExamYear)
          ? parsed.targetExamYear
          : DEFAULT_PROGRESS.targetExamYear,
      solvedPyqIds: Array.isArray(parsed.solvedPyqIds)
        ? parsed.solvedPyqIds
        : DEFAULT_PROGRESS.solvedPyqIds,
      completedLectureIds: Array.isArray(parsed.completedLectureIds)
        ? parsed.completedLectureIds
        : DEFAULT_PROGRESS.completedLectureIds,
      bookmarkedFormulaIds: Array.isArray(parsed.bookmarkedFormulaIds)
        ? parsed.bookmarkedFormulaIds
        : DEFAULT_PROGRESS.bookmarkedFormulaIds,
      mockHistory: Array.isArray(parsed.mockHistory)
        ? parsed.mockHistory
        : DEFAULT_PROGRESS.mockHistory,
      grandMockHistory: Array.isArray(parsed.grandMockHistory)
        ? parsed.grandMockHistory
        : DEFAULT_PROGRESS.grandMockHistory
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [trackFilter, setTrackFilter] = useState<TrackFilter>('all');
  const [selectedChapter, setSelectedChapter] = useState<{
    chapter: Chapter;
    tab: ChapterTab;
  } | null>(null);
  const [activeMockTest, setActiveMockTest] = useState<MockTest | null>(null);
  const [activeChapterTest, setActiveChapterTest] = useState<ChapterTest | null>(null);
  const [activeGrandMock, setActiveGrandMock] = useState<number | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [progressSheet, setProgressSheet] = useState<'streak' | 'solved' | 'rank' | null>(null);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [progress, setProgress] = useState<UserProgress>(loadProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const openChapter = (chapter: Chapter, tab: ChapterTab = 'lectures') => {
    setSelectedChapter({ chapter, tab });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleSelectTrack = (track: TrackFilter) => {
    setTrackFilter(track);
    setSelectedChapter(null);
    setActiveTab('classes');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleToggleLectureComplete = (lectureId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLectureIds.includes(lectureId);
      return {
        ...prev,
        completedLectureIds: exists
          ? prev.completedLectureIds.filter((id) => id !== lectureId)
          : [...prev.completedLectureIds, lectureId]
      };
    });
  };

  const handleMarkPyqSolved = (pyqId: string) => {
    setProgress((prev) => {
      if (prev.solvedPyqIds.includes(pyqId)) return prev;
      return { ...prev, solvedPyqIds: [...prev.solvedPyqIds, pyqId] };
    });
  };

  const handleToggleFormulaBookmark = (formulaId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedFormulaIds.includes(formulaId);
      return {
        ...prev,
        bookmarkedFormulaIds: exists
          ? prev.bookmarkedFormulaIds.filter((id) => id !== formulaId)
          : [...prev.bookmarkedFormulaIds, formulaId]
      };
    });
  };

  const handleCompleteMock = (attempt: MockAttempt, solvedIds: string[]) => {
    setProgress((prev) => {
      const mergedSolved = Array.from(new Set([...prev.solvedPyqIds, ...solvedIds]));
      return {
        ...prev,
        solvedPyqIds: mergedSolved,
        mockHistory: [attempt, ...prev.mockHistory].slice(0, 20)
      };
    });
  };

  const handleCompleteGrandMock = (attempt: GrandMockAttempt) => {
    setProgress((prev) => ({
      ...prev,
      grandMockHistory: [attempt, ...(prev.grandMockHistory ?? [])].slice(0, 200)
    }));
  };

  const handleNotificationAction = (n: AppNotification) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === n.id ? { ...item, unread: false } : item))
    );
    setShowNotifications(false);

    if (n.actionType === 'mock') {
      const found = MOCK_TESTS.find((m) => m.id === n.targetId) ?? MOCK_TESTS[0];
      setActiveMockTest(found);
    } else if (n.actionType === 'chapter') {
      const ch = CHAPTERS.find((c) => c.id === n.targetId);
      if (ch) openChapter(ch, 'lectures');
    } else if (n.actionType === 'formula') {
      handleSelectTrack('formulas');
    }
  };

  const navItems: { id: MainTab; label: string; icon: typeof Home }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'classes', label: 'Classes', icon: BookOpen },
    { id: 'tests', label: 'Tests', icon: ClipboardCheck },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  const openChapterTest = (chapterId: string) => {
    const test = getChapterTest(chapterId);
    if (test) setActiveChapterTest(test);
  };

  const openGrandMock = (mockNumber: number) => {
    const qs = getGrandMockQuestions(mockNumber);
    if (qs) setActiveGrandMock(mockNumber);
  };

  const activeGrandMockQuestions =
    activeGrandMock !== null ? getGrandMockQuestions(activeGrandMock) : null;

  return (
    <div className="min-h-dvh w-full flex justify-center bg-[#030714]">
      {/* Centered 430px Mobile-First App Shell */}
      <div className="relative min-h-dvh w-full max-w-[430px] bg-[#050B1F] shadow-[0_0_60px_rgba(0,0,0,0.65)] sm:border-x sm:border-[#F5C542]/18">
        {/* Main Active Screen */}
        <main>
          {selectedChapter ? (
            <ChapterDetailView
              chapter={selectedChapter.chapter}
              initialTab={selectedChapter.tab}
              progress={progress}
              onBack={() => setSelectedChapter(null)}
              onToggleLectureComplete={handleToggleLectureComplete}
              onMarkPyqSolved={handleMarkPyqSolved}
              onToggleFormulaBookmark={handleToggleFormulaBookmark}
              onLaunchChapterMock={() => openChapterTest(selectedChapter.chapter.id)}
            />
          ) : activeTab === 'home' ? (
            <HomeView
              chapters={CHAPTERS}
              progress={progress}
              unreadCount={unreadCount}
              onOpenNotifications={() => setShowNotifications(true)}
              onOpenSettings={() => setShowSettings(true)}
              onOpenProgressSheet={(type) => setProgressSheet(type)}
              onSelectTrack={handleSelectTrack}
              onOpenChapter={openChapter}
              onOpenMockLauncher={() => openGrandMock(1)}
            />
          ) : activeTab === 'classes' ? (
            <ClassesView
              chapters={CHAPTERS}
              activeTrack={trackFilter}
              onChangeTrack={setTrackFilter}
              progress={progress}
              onOpenChapter={openChapter}
              onToggleFormulaBookmark={handleToggleFormulaBookmark}
              onMarkPyqSolved={handleMarkPyqSolved}
            />
          ) : activeTab === 'tests' ? (
            <TestsView
              mockTests={MOCK_TESTS}
              progress={progress}
              onStartTest={(test) => setActiveMockTest(test)}
              onStartChapterTest={openChapterTest}
              onStartGrandMock={openGrandMock}
            />
          ) : (
            <ProfileView
              chapters={CHAPTERS}
              progress={progress}
              onUpdateGoal={(dailyGoal) => setProgress((prev) => ({ ...prev, dailyGoal }))}
              onOpenSettings={() => setShowSettings(true)}
              onResetProgress={() => setProgress(DEFAULT_PROGRESS)}
              onOpenFormulaSheet={() => handleSelectTrack('formulas')}
            />
          )}
        </main>

        {/* Floating Action Button — Right side, pill shaped (Purple: Mock Test) */}
        {!selectedChapter && !activeMockTest && !activeChapterTest && activeGrandMock === null && (
          <div className="pointer-events-none fixed bottom-[82px] left-1/2 z-30 flex w-full max-w-[430px] -translate-x-1/2 flex-col items-end gap-2.5 pr-4">
            <button
              type="button"
              onClick={() => openGrandMock(1)}
              aria-label="Open Mock Test"
              className="pointer-events-auto inline-flex h-11 items-center gap-1.5 rounded-full border border-[#C4B5FD]/45 bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] px-4 text-xs font-bold text-white shadow-[0_10px_24px_rgba(124,58,237,0.48)] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.96]"
            >
              <Zap className="h-3.5 w-3.5 fill-white" />
              <span>Mock Test</span>
            </button>
          </div>
        )}

        {/* Fixed Bottom Navigation Bar */}
        <nav
          aria-label="Primary navigation"
          className="fixed bottom-0 left-1/2 z-40 grid h-[66px] w-full max-w-[430px] -translate-x-1/2 grid-cols-4 items-center border-t border-[#F5C542]/24 bg-[#060E27]/95 backdrop-blur-md px-2"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = !selectedChapter && activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedChapter(null);
                  setActiveTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex h-12 flex-col items-center justify-center gap-1 rounded-xl transition-colors ${
                  isActive ? 'text-[#F5C542]' : 'text-[#8496C4] hover:text-[#D4E0FF]'
                }`}
              >
                {isActive && (
                  <span
                    className="absolute top-0 h-[2.5px] w-8 rounded-full bg-[#F5C542]"
                    aria-hidden="true"
                  />
                )}
                <Icon className="h-[20px] w-[20px]" strokeWidth={isActive ? 2.4 : 1.9} />
                <span className={`text-[10.5px] ${isActive ? 'font-bold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Timed Chapter-wise 45-Q Test Runner */}
        {activeChapterTest && (
          <ChapterTestModal
            test={activeChapterTest}
            onClose={() => setActiveChapterTest(null)}
            onComplete={handleCompleteMock}
          />
        )}

        {/* Timed Grand Mock Runner (60 min, 45 Qs, full syllabus) */}
        {activeGrandMock !== null && activeGrandMockQuestions && (
          <GrandMockModal
            mockNumber={activeGrandMock}
            questions={activeGrandMockQuestions}
            onClose={() => setActiveGrandMock(null)}
            onComplete={handleCompleteGrandMock}
          />
        )}

        {/* Timed Mock Test Runner */}
        {activeMockTest && (
          <MockTestModal
            test={activeMockTest}
            chapters={CHAPTERS}
            onClose={() => setActiveMockTest(null)}
            onComplete={handleCompleteMock}
          />
        )}

        {/* Sheets */}
        {showNotifications && (
          <NotificationsSheet
            notifications={notifications}
            onClose={() => setShowNotifications(false)}
            onMarkAllRead={() =>
              setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
            }
            onAction={handleNotificationAction}
          />
        )}

        {showSettings && (
          <SettingsSheet
            progress={progress}
            onClose={() => setShowSettings(false)}
            onUpdateSettings={(partial) => setProgress((prev) => ({ ...prev, ...partial }))}
          />
        )}

        {progressSheet && (
          <ProgressDetailSheet
            type={progressSheet}
            progress={progress}
            onClose={() => setProgressSheet(null)}
          />
        )}
      </div>
    </div>
  );
}
