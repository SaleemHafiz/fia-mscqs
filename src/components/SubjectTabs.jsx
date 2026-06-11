import { useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrophy } from '@fortawesome/free-solid-svg-icons';

export default function SubjectTabs({ subjects, activeId, onSelect, streaks }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollLeft = 0;
    }
  }, [activeId]);

  return (
    <div className="header">
      <div className="tabs-container" ref={containerRef}>
        {subjects.map((s) => (
          <div
            key={s.id}
            className={`tab${s.id === activeId ? ' active' : ''}`}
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
    </div>
  );
}
