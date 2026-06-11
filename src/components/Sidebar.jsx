import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faTimes,
  faTrash,
  faTrophy,
  faExclamationTriangle,
  faArrowRight,
  faUndo,
  faBroom,
} from '@fortawesome/free-solid-svg-icons';

export default function Sidebar({
  subjects,
  activeId,
  stats,
  wrongQuizMode,
  onSelectSubject,
  onResetProgress,
  onClearWrongList,
  onClearAll,
  clearing,
  onStartWrongQuiz,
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
          <label className="sidebar-select-label" htmlFor="subject-select">Subject</label>
          <select
            id="subject-select"
            className="sidebar-select"
            value={activeId}
            onChange={(e) => { onSelectSubject(e.target.value); onClose(); }}
          >
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.count})
              </option>
            ))}
          </select>
        </div>

        {stats && !wrongQuizMode && (
          <div className="sidebar-section">
            <div className="stat-boxes">
              <div className="stat-box stat-box--streak">
                <span className="stat-box-num">{stats.highestScore}</span>
                <span className="stat-box-lbl">Best streak</span>
              </div>
              <div className="stat-box stat-box--review" onClick={() => { onStartWrongQuiz(); onClose(); }}>
                <span className="stat-box-num">{stats.permanentCount}</span>
                <span className="stat-box-lbl">To review</span>
              </div>
            </div>

            <div className="stat-row">
              <span className="stat-row-lbl">Solved</span>
              <span className="stat-row-val stat-row-val--green">{stats.totalSolved} / {stats.totalSolved + stats.remaining}</span>
            </div>

            <div className="stat-row">
              <span className="stat-row-lbl">Session</span>
              <span className="stat-row-val stat-row-val--green">{stats.sessionCorrect}</span>
              <span className="stat-row-sub">r</span>
              <span className="stat-row-val stat-row-val--red">{stats.sessionWrong}</span>
              <span className="stat-row-sub">w</span>
            </div>

            {stats.lastDate && (
              <div className="stat-row">
                <span className="stat-row-lbl">Last</span>
                <span className="stat-row-val stat-row-val--green">{stats.lastCorrect}</span>
                <span className="stat-row-sub">r</span>
                <span className="stat-row-val stat-row-val--red">{stats.lastWrong}</span>
                <span className="stat-row-sub">w</span>
                {stats.lastSessionTime && <span className="stat-row-sub">{stats.lastSessionTime}</span>}
              </div>
            )}
          </div>
        )}

        {stats && wrongQuizMode && (
          <div className="sidebar-section">
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Reviewing {stats.permanentCount} wrong questions.
              Solve them correctly to remove.
            </p>
          </div>
        )}

        <div className="sidebar-section" style={{ marginTop: 'auto' }}>
          {stats?.wrongCount > 0 && (
            <button className="sidebar-btn" onClick={onClearWrongList} style={{ marginBottom: 8 }}>
              <FontAwesomeIcon icon={faUndo} />
              Clear wrong list
            </button>
          )}
          <button className="sidebar-btn danger" onClick={onResetProgress}>
            <FontAwesomeIcon icon={faTrash} />
            Reset this subject
          </button>
          <button className="sidebar-btn danger" onClick={onClearAll} disabled={clearing} style={{ marginTop: 8 }}>
            <FontAwesomeIcon icon={faBroom} />
            {clearing ? 'Clearing...' : 'Reset all subjects'}
          </button>
        </div>
      </div>
    </>
  );
}
