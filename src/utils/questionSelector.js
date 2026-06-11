export function getDefaultProgress() {
  return {
    solvedList: [],
    wrongList: [],
    permanentWrong: [],
    streak: 0,
    highestScore: 0,
    highestScoreDate: null,
    sessionCorrect: 0,
    sessionWrong: 0,
    lastCorrect: 0,
    lastWrong: 0,
    lastDate: null,
  };
}

export function getSolvedSet(progress) {
  return new Set(progress.solvedList);
}

export function nextQuestion(totalQuestions, progress) {
  const solved = getSolvedSet(progress);

  // Unsolved questions (never answered correctly)
  for (let q = 1; q <= totalQuestions; q++) {
    if (!solved.has(q)) return q;
  }

  // Permanent wrong (all-time wrong that hasn't been correctly solved yet)
  for (const q of progress.permanentWrong) {
    if (!solved.has(q)) return q;
  }

  // Regular wrong list
  for (const q of progress.wrongList) {
    if (!solved.has(q)) return q;
  }

  return null;
}

export function recordAnswer(progress, qNum, isCorrect) {
  const removeFromAll = (arr, val) => {
    const idx = arr.indexOf(val);
    if (idx !== -1) arr.splice(idx, 1);
  };

  // Remove from all lists first
  removeFromAll(progress.wrongList, qNum);
  removeFromAll(progress.permanentWrong, qNum);

  if (isCorrect) {
    progress.solvedList.push(qNum);
    progress.streak++;
    progress.sessionCorrect++;
    if (progress.streak > progress.highestScore) {
      progress.highestScore = progress.streak;
      progress.highestScoreDate = new Date().toISOString();
    }
  } else {
    progress.wrongList.push(qNum);
    progress.permanentWrong.push(qNum);
    progress.streak = 0;
    progress.sessionWrong++;
  }

  return progress;
}

export function endSession(progress) {
  progress.lastCorrect = progress.sessionCorrect;
  progress.lastWrong = progress.sessionWrong;
  progress.lastDate = new Date().toISOString();
  return progress;
}

export function startSession(progress) {
  progress.sessionCorrect = 0;
  progress.sessionWrong = 0;
  return progress;
}

export function resetWrongList(progress) {
  progress.wrongList = [];
  return progress;
}

export function getStats(progress, totalQuestions) {
  const solved = getSolvedSet(progress);
  const totalSolved = solved.size;
  const wrongCount = progress.wrongList.length;
  const permanentCount = progress.permanentWrong.length;
  const remaining = totalQuestions - totalSolved;

  let highestScoreTime = null;
  if (progress.highestScoreDate) {
    const diff = Date.now() - new Date(progress.highestScoreDate).getTime();
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(hours / 24);
    if (days > 0) highestScoreTime = `${days} day${days > 1 ? 's' : ''} ago`;
    else if (hours > 0) highestScoreTime = `${hours} hour${hours > 1 ? 's' : ''} ago`;
    else highestScoreTime = 'Less than an hour ago';
  }

  let lastSessionTime = null;
  if (progress.lastDate) {
    const diff = Date.now() - new Date(progress.lastDate).getTime();
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(hours / 24);
    if (days > 0) lastSessionTime = `${days} day${days > 1 ? 's' : ''} ago`;
    else if (hours > 0) lastSessionTime = `${hours} hour${hours > 1 ? 's' : ''} ago`;
    else lastSessionTime = 'Less than an hour ago';
  }

  return {
    totalSolved,
    wrongCount,
    permanentCount,
    remaining,
    streak: progress.streak,
    highestScore: progress.highestScore,
    highestScoreDate: progress.highestScoreDate,
    highestScoreTime,
    sessionCorrect: progress.sessionCorrect,
    sessionWrong: progress.sessionWrong,
    lastCorrect: progress.lastCorrect,
    lastWrong: progress.lastWrong,
    lastDate: progress.lastDate,
    lastSessionTime,
  };
}
