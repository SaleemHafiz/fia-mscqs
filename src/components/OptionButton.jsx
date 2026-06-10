import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faTimes } from '@fortawesome/free-solid-svg-icons';

const LABELS = ['A', 'B', 'C', 'D'];

export default function OptionButton({
  label,
  text,
  isSelected,
  isCorrectAnswer,
  isRevealCorrect,
  disabled,
  onClick,
}) {
  let className = 'option-btn';
  if (disabled) className += ' disabled';
  if (isSelected && isCorrectAnswer) className += ' correct';
  else if (isSelected && !isCorrectAnswer) className += ' wrong';
  else if (!isSelected && isRevealCorrect && disabled) className += ' reveal-correct';

  return (
    <button className={className} onClick={onClick} disabled={disabled}>
      <span className="option-label">
        {isSelected ? (
          <FontAwesomeIcon icon={isCorrectAnswer ? faCheck : faTimes} size="xs" />
        ) : (
          LABELS[label]
        )}
      </span>
      <span className="option-text">{text}</span>
    </button>
  );
}
