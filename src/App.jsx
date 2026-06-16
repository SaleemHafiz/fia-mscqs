import { useState, useCallback, useEffect, lazy, Suspense, useMemo } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import SubjectTabs from './components/SubjectTabs';
import QuizArea from './components/QuizArea';
import { useProgress, useClearAllProgress } from './hooks/useProgress';
import { nextQuestion, recordAnswer, getStats, getDefaultProgress } from './utils/questionSelector';
import { getAllProgress } from './utils/storage';
import subjectIndex from './data/subjects.json';

const Sidebar = lazy(() => import('./components/Sidebar'));

const dataModules = import.meta.glob('./data/*.json', { eager: false });

export default function App() {
  const [activeSubject, setActiveSubject] = useState(() => {
    const saved = localStorage.getItem('activeSubject');
    if (saved && subjectIndex.some(s => s.id === saved)) return saved;
    return subjectIndex[0]?.id ?? null;
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [questions, setQuestions] = useState(null);
  const [dataLoading, setDataLoading] = useState(false);
  const [wrongQuizMode, setWrongQuizMode] = useState(false);

  const { progress, loading: progressLoading, updateProgress, resetProgress, clearWrongList, saveSession } = useProgress(activeSubject);
  const { clearAll, clearing } = useClearAllProgress();

  const activeEntry = useMemo(
    () => subjectIndex.find((s) => s.id === activeSubject),
    [activeSubject]
  );

  useEffect(() => {
    if (!activeEntry) { setQuestions(null); return; }
    setDataLoading(true);
    setQuestions(null);
    const key = `./data/${activeEntry.file}`;
    const loader = dataModules[key];
    if (loader) {
      loader().then((mod) => {
        setQuestions(mod.default);
        setDataLoading(false);
      });
    } else {
      setDataLoading(false);
    }
  }, [activeEntry]);

  const totalQuestions = questions?.length ?? 0;
  const progressData = progress ?? getDefaultProgress();

  const [currentQ, setCurrentQ] = useState(null);
  const [quizAnswered, setQuizAnswered] = useState(null);

  const pickNext = useCallback((prog) => {
    const p = prog ?? progressData;
    setCurrentQ(nextQuestion(totalQuestions, p));
    setQuizAnswered(null);
  }, [totalQuestions, progressData]);

  const pickNextWrong = useCallback((prog) => {
    const p = prog ?? progressData;
    const permWrong = p.permanentWrong;
    if (permWrong.length === 0) { setCurrentQ(null); return; }
    setCurrentQ(permWrong[0]);
    setQuizAnswered(null);
  }, [progressData]);

  useEffect(() => {
    if (totalQuestions > 0 && !dataLoading && !progressLoading) {
      if (wrongQuizMode) {
        pickNextWrong(progressData);
      } else {
        pickNext(progressData);
      }
    }
  }, [totalQuestions, dataLoading, progressLoading, pickNext, pickNextWrong, wrongQuizMode]);

  const [streaks, setStreaks] = useState({});

  const reloadStreaks = useCallback(() => {
    getAllProgress().then((all) => {
      const m = {};
      for (const [id, p] of Object.entries(all)) {
        if (typeof p.highestScore === 'number' && p.highestScore > 0) {
          m[id] = p.highestScore;
        }
      }
      setStreaks(m);
    });
  }, []);

  useEffect(() => { reloadStreaks(); }, [reloadStreaks]);

  const handleAnswer = useCallback((selectedIndex) => {
    if (quizAnswered !== null || currentQ === null || !questions) return;
    const qData = questions[currentQ - 1];
    const correct = qData[6];
    const isCorrect = qData[2 + selectedIndex] === correct;
    setQuizAnswered({ selectedIndex, correct, isCorrect });
  }, [quizAnswered, currentQ, questions]);

  const handleNext = useCallback(async () => {
    if (!progress || currentQ === null || !quizAnswered) return;
    const updated = recordAnswer(structuredClone(progress), currentQ, quizAnswered.isCorrect);
    await updateProgress(() => updated);
    setStreaks(prev => ({...prev, [activeSubject]: updated.highestScore}));
    if (wrongQuizMode) {
      pickNextWrong(updated);
    } else {
      pickNext(updated);
    }
  }, [progress, currentQ, quizAnswered, updateProgress, pickNext, pickNextWrong, wrongQuizMode, activeSubject]);

  const handleSelectSubject = useCallback(async (id) => {
    if (activeSubject && activeSubject !== id) {
      await saveSession();
    }
    setWrongQuizMode(false);
    setActiveSubject(id);
    localStorage.setItem('activeSubject', id);
    setCurrentQ(null);
    setQuizAnswered(null);
    setSidebarOpen(false);
  }, [activeSubject, saveSession]);

  const handleStartWrongQuiz = useCallback(() => {
    setWrongQuizMode(true);
    setCurrentQ(null);
    setQuizAnswered(null);
    setSidebarOpen(false);
  }, []);

  const handleExitWrongQuiz = useCallback(() => {
    setWrongQuizMode(false);
    setCurrentQ(null);
    setQuizAnswered(null);
  }, []);

  const handleGoToQuestion = useCallback((q) => {
    setCurrentQ(q);
    setQuizAnswered(null);
  }, []);

  const currentData = currentQ && questions ? questions[currentQ - 1] : null;
  const stats = (progress && totalQuestions > 0)
    ? getStats(progress, totalQuestions)
    : null;

  const handleResetProgress = useCallback(async () => {
    await resetProgress();
    reloadStreaks();
    setWrongQuizMode(false);
    if (totalQuestions > 0) {
      setCurrentQ(1);
      setQuizAnswered(null);
    }
  }, [resetProgress, reloadStreaks, totalQuestions]);

  const handleClearAll = useCallback(async () => {
    await clearAll();
    reloadStreaks();
    setWrongQuizMode(false);
    if (totalQuestions > 0) {
      setCurrentQ(1);
      setQuizAnswered(null);
    }
  }, [clearAll, reloadStreaks, totalQuestions]);

  const goToTarget = (progressData.highestScore > 0 && progressData.highestScore < totalQuestions)
    ? progressData.highestScore + 1
    : null;

  const isLoading = progressLoading || dataLoading;

  if (wrongQuizMode) {
    return (
      <div className="app">
        <button className="sidebar-toggle" onClick={() => setSidebarOpen(true)}>
          <FontAwesomeIcon icon={faBars} />
        </button>

        <SubjectTabs
          subjects={subjectIndex}
          activeId={activeSubject}
          onSelect={handleSelectSubject}
          streaks={streaks}
          goToTarget={goToTarget}
          onGoToQuestion={handleGoToQuestion}
          onResetProgress={handleResetProgress}
        />

        <div className="main">
          {isLoading ? (
            <div className="empty-state"><p>Loading...</p></div>
          ) : currentQ === null ? (
            <div className="empty-state">
              <h2>All wrong questions reviewed!</h2>
              <p>You have answered all permanent wrong questions correctly.</p>
              <button className="sidebar-btn" onClick={handleExitWrongQuiz} style={{marginTop:16}}>
                Back to Normal Quiz
              </button>
            </div>
          ) : (
            <QuizArea
              currentQ={currentQ}
              totalQuestions={totalQuestions}
              currentData={currentData}
              answered={quizAnswered}
              onAnswer={handleAnswer}
              onNext={handleNext}
              streak={progressData.streak}
              sessionCorrect={progressData.sessionCorrect}
              sessionWrong={progressData.sessionWrong}
            />
          )}

          {sidebarOpen && (
          <Suspense fallback={null}>
            <Sidebar
              subjects={subjectIndex}
              activeId={activeSubject}
              stats={stats}
              wrongQuizMode={wrongQuizMode}
              onSelectSubject={handleSelectSubject}
              onResetProgress={handleResetProgress}
              onClearWrongList={clearWrongList}
              onClearAll={handleClearAll}
              clearing={clearing}
              onStartWrongQuiz={handleStartWrongQuiz}
              onClose={() => setSidebarOpen(false)}
            />
          </Suspense>
        )}
        </div>

        {sidebarOpen && (
          <Suspense fallback={null}>
            <Sidebar
              subjects={subjectIndex}
              activeId={activeSubject}
              stats={stats}
              wrongQuizMode={wrongQuizMode}
              onSelectSubject={handleSelectSubject}
              onResetProgress={handleResetProgress}
              onClearWrongList={clearWrongList}
              onClearAll={handleClearAll}
              clearing={clearing}
              onStartWrongQuiz={handleStartWrongQuiz}
              onClose={() => setSidebarOpen(false)}
            />
          </Suspense>
        )}
      </div>
    );
  }

  return (
    <div className="app">
      <button className="sidebar-toggle" onClick={() => setSidebarOpen(true)}>
        <FontAwesomeIcon icon={faBars} />
      </button>

      <SubjectTabs
          subjects={subjectIndex}
          activeId={activeSubject}
          onSelect={handleSelectSubject}
          streaks={streaks}
          goToTarget={goToTarget}
          onGoToQuestion={handleGoToQuestion}
          onResetProgress={handleResetProgress}
        />

        <div className="main">
          {isLoading ? (
          <div className="empty-state"><p>Loading...</p></div>
        ) : !activeSubject ? (
          <div className="empty-state">
            <h2>Select a subject</h2>
            <p>Choose a subject from the header or sidebar to begin.</p>
          </div>
        ) : !questions ? (
          <div className="empty-state">
            <h2>No questions loaded</h2>
            <p>Could not load question data for this subject.</p>
          </div>
        ) : (
            <QuizArea
              currentQ={currentQ}
              totalQuestions={totalQuestions}
              currentData={currentData}
              answered={quizAnswered}
              onAnswer={handleAnswer}
              onNext={handleNext}
              streak={progressData.streak}
              sessionCorrect={progressData.sessionCorrect}
              sessionWrong={progressData.sessionWrong}
            />
          )}
        </div>

        {sidebarOpen && (
          <Suspense fallback={null}>
            <Sidebar
              subjects={subjectIndex}
              activeId={activeSubject}
              stats={stats}
              wrongQuizMode={wrongQuizMode}
              onSelectSubject={handleSelectSubject}
              onResetProgress={handleResetProgress}
              onClearWrongList={clearWrongList}
              onClearAll={handleClearAll}
              clearing={clearing}
              onStartWrongQuiz={handleStartWrongQuiz}
              onClose={() => setSidebarOpen(false)}
            />
          </Suspense>
        )}
    </div>
  );
}
