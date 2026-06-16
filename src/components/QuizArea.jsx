import { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faTimes, faArrowRight, faSearch, faPause, faPlay } from '@fortawesome/free-solid-svg-icons';
import OptionButton from './OptionButton';

function openSearch(text) {
  const url = `https://www.google.com/search?q=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener');
}

export default function QuizArea({
  currentQ,
  totalQuestions,
  currentData,
  answered,
  onAnswer,
  onNext,
  streak,
  sessionCorrect,
  sessionWrong,
}) {
  const timerRef = useRef(null);
  const [countdown, setCountdown] = useState(null);
  const [holding, setHolding] = useState(false);

  const startTimer = (delay, cb) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => { setCountdown(null); cb(); }, delay);
  };

  useEffect(() => {
    setHolding(false);
    setCountdown(null);
    if (timerRef.current) clearTimeout(timerRef.current);
  }, [currentQ]);

  useEffect(() => {
    if (!answered || holding) { return; }
    setCountdown(null);
    if (timerRef.current) clearTimeout(timerRef.current);
    if (answered.isCorrect) {
      startTimer(1000, onNext);
    } else {
      setCountdown(5);
      startTimer(5000, onNext);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [answered, holding, onNext]);

  useEffect(() => {
    if (countdown === null || countdown <= 0 || holding) return;
    const id = setInterval(() => {
      setCountdown((c) => {
        if (c === null || c <= 1) { return 0; }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [countdown, holding]);

  function handleHold() {
    setHolding(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    setCountdown(null);
  }

  function handleUnhold() {
    setHolding(false);
  }

  function handleNextClick() {
    if (timerRef.current) clearTimeout(timerRef.current);
    setCountdown(null);
    onNext();
  }

  if (!currentData) {
    return (
      <div className="empty-state">
        <div className="icon">
          <FontAwesomeIcon icon={faCheck} />
        </div>
        <h2>All questions completed!</h2>
        <p>Great job! You have answered all questions for this subject.</p>
      </div>
    );
  }

  const correctAnswer = currentData[6];

  return (
    <div className="quiz-card">
      <div className="quiz-header">
        <span>Question {currentQ} / {totalQuestions}</span>
        <div className="quiz-header-stats">
          {streak > 0 && (
            <span className="streak-dot" title="Current streak">
              <span className="streak-dot-indicator" />
              {streak}
            </span>
          )}
          <span className="session-stat session-stat--right" title="Correct this session">&#10003;{sessionCorrect}</span>
          <span className="session-stat session-stat--wrong" title="Wrong this session">&#10007;{sessionWrong}</span>
        </div>
      </div>

      <div className="quiz-question" onClick={() => openSearch(currentData[1])} title="Search on Google">
        {currentData[1]}
        <FontAwesomeIcon icon={faSearch} className="search-icon" />
      </div>

      <div className="options-grid">
        {[0, 1, 2, 3].map((i) => (
          <OptionButton
            key={i}
            label={i}
            text={currentData[2 + i]}
            isSelected={answered?.selectedIndex === i}
            isCorrectAnswer={answered ? currentData[2 + i] === correctAnswer : false}
            isRevealCorrect={answered && currentData[2 + i] === correctAnswer && answered.selectedIndex !== i}
            disabled={answered !== null}
            onClick={() => onAnswer(i)}
          />
        ))}
      </div>

      {answered && (
        <div className={`answer-feedback ${answered.isCorrect ? 'correct' : 'wrong'}`}>
          <FontAwesomeIcon icon={answered.isCorrect ? faCheck : faTimes} />
          {answered.isCorrect
            ? 'Correct!'
            : `Incorrect. The correct answer is: ${correctAnswer}`}
        </div>
      )}

      {answered && !answered.isCorrect && (
        <div className="actions-row">
          <button className="hold-btn" onClick={holding ? handleUnhold : handleHold}>
            <FontAwesomeIcon icon={holding ? faPlay : faPause} />
            {holding ? ' Resume' : ' Hold'}
          </button>
          <button className="next-btn" onClick={handleNextClick}>
            Next
            <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </div>
      )}
    </div>
  );
}
