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
  MahadanobPhysicsAttemptRecord,
  MahadanobTest02AttemptRecord,
  MahadanobTest03AttemptRecord,
  MahadanobTest04AttemptRecord,
  MainTab,
  MockAttempt,
  MockTest,
  TrackFilter,
  UserProgress
} from './types/physitry';
import { getChapterTest } from './data/chapterTests';
import { getGrandMockQuestions } from './data/grandMocks';
import { MAHADANOB_PART_1 } from './data/mahadanob/part1';
import { MAHADANOB_TEST_02_QUESTIONS } from './data/mahadanob/test02';
import { MAHADANOB_TEST_03_QUESTIONS } from './data/mahadanob/test03';
import { MAHADANOB_TEST_04_QUESTIONS } from './data/mahadanob/test04';
import { HomeView } from './components/HomeView';
import { ClassesView } from './components/ClassesView';
import { TestsView } from './components/TestsView';
import { ProfileView } from './components/ProfileView';
import { AboutView } from './components/AboutView';
import { ChapterDetailView } from './components/ChapterDetailView';
import { MockTestModal } from './components/MockTestModal';
import { ChapterTestModal } from './components/ChapterTestModal';
import { GrandMockModal } from './components/GrandMockModal';
import { MahadanobPhysicsModal } from './components/MahadanobPhysicsModal';
import { MahadanobTest02Modal } from './components/MahadanobTest02Modal';
import { MahadanobTest03Modal } from './components/MahadanobTest03Modal';
import { MahadanobTest04Modal } from './components/MahadanobTest04Modal';
import { NewYear2027Modal } from './components/NewYear2027Modal';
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
  mahadanobPhysicsHistory: [],
  mahadanobTest02History: [],
  mahadanobTest03History: [],
  mahadanobTest04History: [],
  studentReviews: [],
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
        : DEFAULT_PROGRESS.grandMockHistory,
      mahadanobPhysicsHistory: Array.isArray(parsed.mahadanobPhysicsHistory)
        ? parsed.mahadanobPhysicsHistory
        : DEFAULT_PROGRESS.mahadanobPhysicsHistory,
      mahadanobTest02History: Array.isArray(parsed.mahadanobTest02History)
        ? parsed.mahadanobTest02History
        : DEFAULT_PROGRESS.mahadanobTest02History,
      mahadanobTest03History: Array.isArray(parsed.mahadanobTest03History)
        ? parsed.mahadanobTest03History
        : DEFAULT_PROGRESS.mahadanobTest03History,
      mahadanobTest04History: Array.isArray(parsed.mahadanobTest04History)
        ? parsed.mahadanobTest04History
        : DEFAULT_PROGRESS.mahadanobTest04History,
      studentReviews: Array.isArray(parsed.studentReviews)
        ? parsed.studentReviews
        : DEFAULT_PROGRESS.studentReviews
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [trackFilter, setTrackFilter] = useState<TrackFilter>('all');
  const [selectedChapter, setSelectedChapter] = useState<{
    chapter: Chapter;
    tab: ChapterTab;
  } | null>(null);
  const [activeMockTest, setActiveMockTest] = useState<MockTest | null>(null);
  const [activeChapterTest, setActiveChapterTest] = useState<ChapterTest | null>(null);
  const [activeGrandMock, setActiveGrandMock] = useState<number | null>(null);
  const [activeMahadanobPhysics, setActiveMahadanobPhysics] = useState(false);
  const [activeMahadanobTest02, setActiveMahadanobTest02] = useState(false);
  const [activeMahadanobTest03, setActiveMahadanobTest03] = useState(false);
  const [activeMahadanobTest04, setActiveMahadanobTest04] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showNewYearModal, setShowNewYearModal] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('physitry_ny_2027_seen_v1') !== '1';
    } catch {
      return false;
    }
  });
  const [progressSheet, setProgressSheet] = useState<'streak' | 'solved' | 'rank' | null>(null);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [progress, setProgress] = useState<UserProgress>(loadProgress);

  const isAboutPage = pathname.replace(/\/+$/, '') === '/about';

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const title = isAboutPage
      ? 'About Physitry | Founded by Debangshu Panda'
      : 'PHYSITRY - NEET PHYSICS';
    const description = isAboutPage
      ? 'Physitry is a free NEET Physics and Chemistry learning app founded by Debangshu Panda.'
      : 'Master NEET Physics for Class 11 & 12 with lectures, crisp notes, PYQ bank, formula sheets, and full mock tests.';
    const pageUrl = `${window.location.origin}${isAboutPage ? '/about' : '/'}`;

    document.title = title;

    const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let tag = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', pageUrl);
    upsertMeta('property', 'og:site_name', 'Physitry');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', pageUrl);

    const schemaPayload = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Physitry',
      url: window.location.origin,
      description:
        'Physitry is a free NEET Physics and Chemistry learning app founded by Debangshu Panda.',
      founder: {
        '@type': 'Person',
        name: 'Debangshu Panda'
      }
    };

    let schemaTag = document.head.querySelector(
      'script#physitry-org-schema'
    ) as HTMLScriptElement | null;
    if (!schemaTag) {
      schemaTag = document.createElement('script');
      schemaTag.id = 'physitry-org-schema';
      schemaTag.type = 'application/ld+json';
      document.head.appendChild(schemaTag);
    }
    schemaTag.textContent = JSON.stringify(schemaPayload);
  }, [isAboutPage]);

  const navigateTo = (nextPath: string) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setPathname(nextPath);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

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

  const handleCompleteMahadanobPhysics = (attempt: MahadanobPhysicsAttemptRecord) => {
    setProgress((prev) => ({
      ...prev,
      mahadanobPhysicsHistory: [attempt, ...(prev.mahadanobPhysicsHistory ?? [])].slice(0, 50)
    }));
  };

  const handleCompleteMahadanobTest02 = (attempt: MahadanobTest02AttemptRecord) => {
    setProgress((prev) => ({
      ...prev,
      mahadanobTest02History: [attempt, ...(prev.mahadanobTest02History ?? [])].slice(0, 50)
    }));
  };

  const handleCompleteMahadanobTest03 = (attempt: MahadanobTest03AttemptRecord) => {
    setProgress((prev) => ({
      ...prev,
      mahadanobTest03History: [attempt, ...(prev.mahadanobTest03History ?? [])].slice(0, 50)
    }));
  };

  const handleCompleteMahadanobTest04 = (attempt: MahadanobTest04AttemptRecord) => {
    setProgress((prev) => ({
      ...prev,
      mahadanobTest04History: [attempt, ...(prev.mahadanobTest04History ?? [])].slice(0, 50)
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
          {isAboutPage ? (
            <AboutView
              onBackHome={() => {
                setSelectedChapter(null);
                setActiveTab('home');
                navigateTo('/');
              }}
              onOpenTests={() => {
                setSelectedChapter(null);
                setActiveTab('tests');
                navigateTo('/');
              }}
            />
          ) : selectedChapter ? (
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
              onStartMahadanobPhysics={() => setActiveMahadanobPhysics(true)}
              onStartMahadanobTest02={() => setActiveMahadanobTest02(true)}
              onStartMahadanobTest03={() => setActiveMahadanobTest03(true)}
              onStartMahadanobTest04={() => setActiveMahadanobTest04(true)}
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

        {/* Subtle App Footer with /about link */}
        {!selectedChapter && (
          <footer className="relative z-10 -mt-20 px-4 pt-3 pb-[90px]">
            <div className="flex items-center justify-start gap-3 border-t border-[#F5C542]/15 pt-3 text-[11.5px] text-[#8FA2CF]">
              <span>© Physitry</span>
              <span aria-hidden="true" className="text-[#F5C542]/40">
                ·
              </span>
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedChapter(null);
                  navigateTo('/about');
                }}
                className={`font-semibold underline-offset-4 transition-colors hover:text-[#FFE184] hover:underline ${
                  isAboutPage ? 'text-[#F5C542]' : 'text-[#C7D4F5]'
                }`}
              >
                About Physitry
              </a>
            </div>
          </footer>
        )}

        {/* Floating Action Button — Right side, pill shaped (Purple: Mock Test) */}
        {!isAboutPage && !selectedChapter && !activeMockTest && !activeChapterTest && activeGrandMock === null && !activeMahadanobPhysics && !activeMahadanobTest02 && !activeMahadanobTest03 && !activeMahadanobTest04 && (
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
            const isActive = !isAboutPage && !selectedChapter && activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedChapter(null);
                  setActiveTab(item.id);
                  if (isAboutPage) {
                    navigateTo('/');
                  } else {
                    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
                  }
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

        {/* Timed Mahadanob Test — Physics Part (45 Qs, 60 min, with diagrams) */}
        {activeMahadanobPhysics && (
          <MahadanobPhysicsModal
            questions={MAHADANOB_PART_1}
            onClose={() => setActiveMahadanobPhysics(false)}
            onComplete={handleCompleteMahadanobPhysics}
          />
        )}

        {/* Timed Mahadanob Test -02 (10 Qs, 45 min, Sec A MCQ + Sec B Numerical) */}
        {activeMahadanobTest02 && (
          <MahadanobTest02Modal
            questions={MAHADANOB_TEST_02_QUESTIONS}
            onClose={() => setActiveMahadanobTest02(false)}
            onComplete={handleCompleteMahadanobTest02}
          />
        )}

        {/* Timed Mahadanob Test -03 (30 Qs, 60 min, JEE Main Hard Mock PDF) */}
        {activeMahadanobTest03 && (
          <MahadanobTest03Modal
            questions={MAHADANOB_TEST_03_QUESTIONS}
            onClose={() => setActiveMahadanobTest03(false)}
            onComplete={handleCompleteMahadanobTest03}
          />
        )}

        {/* Timed Mahadanob Test -04 (30 Qs, 60 min, JEE Main Medium Mock PDF) */}
        {activeMahadanobTest04 && (
          <MahadanobTest04Modal
            questions={MAHADANOB_TEST_04_QUESTIONS}
            onClose={() => setActiveMahadanobTest04(false)}
            onComplete={handleCompleteMahadanobTest04}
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

        {showNewYearModal &&
          !isAboutPage &&
          !activeMockTest &&
          !activeChapterTest &&
          activeGrandMock === null &&
          !activeMahadanobPhysics &&
          !activeMahadanobTest02 &&
          !activeMahadanobTest03 &&
          !activeMahadanobTest04 && (
            <NewYear2027Modal
              onClose={() => {
                setShowNewYearModal(false);
                try {
                  window.localStorage.setItem('physitry_ny_2027_seen_v1', '1');
                } catch {
                  // Ignore storage errors
                }
              }}
              onStartTests={() => {
                setShowNewYearModal(false);
                try {
                  window.localStorage.setItem('physitry_ny_2027_seen_v1', '1');
                } catch {
                  // Ignore storage errors
                }
                setSelectedChapter(null);
                setActiveTab('tests');
              }}
            />
          )}
      </div>
    </div>
  );
}
