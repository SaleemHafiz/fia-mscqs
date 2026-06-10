import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faTimes,
  faBook,
  faTrash,
  faCheck,
  faTimesCircle,
} from '@fortawesome/free-solid-svg-icons';

export default function Sidebar({
  subjects,
  activeId,
  stats,
  onSelectSubject,
  onResetProgress,
  onClose,
}) {
  return (
    <>
      <div className="sidebar-overlay" onClick={onClose} />
      <div className="sidebar">
        <button className="sidebar-close" onClick={onClose}>
          <FontAwesomeIcon icon={faTimes} />
        </button>

        <div>
          <h2>Quiz App</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>
            Offline MCQ Practice
          </p>
        </div>

        <div className="sidebar-section">
          <h3>Subjects</h3>
          {subjects.map((s) => (
            <div
              key={s.id}
              className={`sidebar-subject-item${s.id === activeId ? ' active' : ''}`}
              onClick={() => { onSelectSubject(s.id); onClose(); }}
            >
              <span className="fa-icon">
                <FontAwesomeIcon icon={faBook} />
              </span>
              {s.name}
              <span style={{ marginLeft: 'auto', fontSize: 12, opacity: 0.6 }}>
                {s.count}
              </span>
            </div>
          ))}
        </div>

        {stats && (
          <div className="sidebar-section">
            <h3>Progress</h3>
            <div className="stats-grid">
              <div className="stat-card blue">
                <div className="stat-value">{stats.totalSolved}</div>
                <div className="stat-label">Solved</div>
              </div>
              <div className="stat-card green">
                <div className="stat-value">{stats.rightCount}</div>
                <div className="stat-label">
                  <FontAwesomeIcon icon={faCheck} size="xs" /> Correct
                </div>
              </div>
              <div className="stat-card red">
                <div className="stat-value">{stats.wrongCount}</div>
                <div className="stat-label">
                  <FontAwesomeIcon icon={faTimesCircle} size="xs" /> Wrong
                </div>
              </div>
              <div className="stat-card muted">
                <div className="stat-value">{stats.remaining}</div>
                <div className="stat-label">Remaining</div>
              </div>
            </div>
          </div>
        )}

        <div className="sidebar-section" style={{ marginTop: 'auto' }}>
          <button className="sidebar-btn danger" onClick={onResetProgress}>
            <FontAwesomeIcon icon={faTrash} />
            Reset Progress
          </button>
        </div>
      </div>
    </>
  );
}
