import { useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrophy, faForward, faTrash } from '@fortawesome/free-solid-svg-icons';

export default function SubjectTabs({ subjects, activeId, onSelect, streaks, goToTarget, onGoToQuestion, onResetProgress }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = 0;
    }
  }, [activeId]);

  const active = subjects.find((s) => s.id === activeId);
  const others = subjects.filter((s) => s.id !== activeId);

  return (
    <div className="header">
      <div className="tabs-wrap">
        <div className="tab tab--active">
          <span>{active?.name}</span>
          {streaks?.[activeId] > 0 && (
            <span className="tab-badge">
              <FontAwesomeIcon icon={faTrophy} className="tab-badge-icon" />
              <span className="tab-badge-num">{streaks[activeId]}</span>
            </span>
          )}
        </div>
        <div className="tabs-scroll" ref={scrollRef}>
          {others.map((s) => (
            <div
              key={s.id}
              className="tab"
              onClick={() => onSelect(s.id)}
            >
              <span>{s.name}</span>
              {streaks?.[s.id] > 0 && (
                <span className="tab-badge">
                  <FontAwesomeIcon icon={faTrophy} className="tab-badge-icon" />
                  <span className="tab-badge-num">{streaks[s.id]}</span>
                </span>
              )}
            </div>
          ))}
        </div>
        <div className="header-actions">
          {goToTarget && (
            <button className="header-btn" title={`Go to Q${goToTarget}`} onClick={() => onGoToQuestion(goToTarget)}>
              <FontAwesomeIcon icon={faForward} />
            </button>
          )}
          <button className="header-btn" title="Reset this subject" onClick={onResetProgress}>
            <FontAwesomeIcon icon={faTrash} />
          </button>
        </div>
      </div>
    </div>
  );
}
