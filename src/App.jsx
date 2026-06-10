import { useState, useCallback, useEffect, lazy, Suspense, useMemo } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import SubjectTabs from './components/SubjectTabs';
import QuizArea from './components/QuizArea';
import { useProgress } from './hooks/useProgress';
import { nextQuestion, recordAnswer, getStats } from './utils/questionSelector';
import subjectIndex from './data/subjects.json';

const Sidebar = lazy(() => import('./components/Sidebar'));

const dataModules = import.meta.glob('./data/*.json', { eager: false });

export default function App() {
  const [activeSubject, setActiveSubject] = useState(subjectIndex[0]?.id ?? null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [questions, setQuestions] = useState(null);
  const [dataLoading, setDataLoading] = useState(false);

  const { progress, loading: progressLoading, updateProgress, resetProgress } = useProgress(activeSubject);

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
  const progressData = progress ?? { wrongList: [], rightLists: [] };

  const [currentQ, setCurrentQ] = useState(null);
  const [quizAnswered, setQuizAnswered] = useState(null);

  const pickNext = useCallback((prog) => {
    const p = prog ?? progressData;
    setCurrentQ(nextQuestion(totalQuestions, p));
    setQuizAnswered(null);
  }, [totalQuestions, progressData]);

  useEffect(() => {
    if (totalQuestions > 0 && !dataLoading && !progressLoading) {
      pickNext(progressData);
    }
  }, [totalQuestions, dataLoading, progressLoading, pickNext]);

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
    pickNext(updated);
  }, [progress, currentQ, quizAnswered, updateProgress, pickNext]);

  const handleSelectSubject = useCallback((id) => {
    setActiveSubject(id);
    setCurrentQ(null);
    setQuizAnswered(null);
    setSidebarOpen(false);
  }, []);

  const currentData = currentQ && questions ? questions[currentQ - 1] : null;
  const stats = (progress && totalQuestions > 0)
    ? getStats(progress, totalQuestions)
    : null;

  const isLoading = progressLoading || dataLoading;

  return (
    <div className="app">
      <button className="sidebar-toggle" onClick={() => setSidebarOpen(true)}>
        <FontAwesomeIcon icon={faBars} />
      </button>

      <SubjectTabs
        subjects={subjectIndex}
        activeId={activeSubject}
        onSelect={handleSelectSubject}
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
          />
        )}
      </div>

      {sidebarOpen && (
        <Suspense fallback={null}>
          <Sidebar
            subjects={subjectIndex}
            activeId={activeSubject}
            stats={stats}
            onSelectSubject={handleSelectSubject}
            onResetProgress={resetProgress}
            onClose={() => setSidebarOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
