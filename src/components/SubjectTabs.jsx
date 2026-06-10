import { useRef, useEffect } from 'react';

export default function SubjectTabs({ subjects, activeId, onSelect }) {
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
            {s.name}
          </div>
        ))}
      </div>
    </div>
  );
}
