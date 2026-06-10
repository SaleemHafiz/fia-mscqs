export function getToday() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function getSolvedSet(progress) {
  const set = new Set();
  for (const q of progress.wrongList) set.add(q);
  for (const rl of progress.rightLists) {
    for (const q of rl.ids) set.add(q);
  }
  return set;
}

export function nextQuestion(totalQuestions, progress) {
  const solved = getSolvedSet(progress);

  for (let q = 1; q <= totalQuestions; q++) {
    if (!solved.has(q)) return q;
  }

  if (progress.wrongList.length > 0) return progress.wrongList[0];

  const sorted = [...progress.rightLists].sort((a, b) => new Date(a.date) - new Date(b.date));
  for (const rl of sorted) {
    if (rl.ids.length > 0) return rl.ids[0];
  }

  return null;
}

export function recordAnswer(progress, qNum, isCorrect) {
  const removeFromAll = (arr, val) => {
    const idx = arr.indexOf(val);
    if (idx !== -1) arr.splice(idx, 1);
  };
  const removeFromRightLists = (lists, val) => {
    for (const rl of lists) {
      const idx = rl.ids.indexOf(val);
      if (idx !== -1) { rl.ids.splice(idx, 1); break; }
    }
  };

  removeFromAll(progress.wrongList, qNum);
  removeFromRightLists(progress.rightLists, qNum);

  if (isCorrect) {
    const today = getToday();
    let list = progress.rightLists.find(r => r.date === today);
    if (!list) {
      list = { date: today, ids: [] };
      progress.rightLists.unshift(list);
      if (progress.rightLists.length > 3) {
        progress.rightLists.length = 3;
      }
    }
    list.ids.push(qNum);
  } else {
    progress.wrongList.push(qNum);
  }

  return progress;
}

export function getStats(progress, totalQuestions) {
  const solved = getSolvedSet(progress);
  const totalSolved = solved.size;
  const wrongCount = progress.wrongList.length;
  const rightCount = totalSolved - wrongCount;
  const remaining = totalQuestions - totalSolved;
  return { totalSolved, rightCount, wrongCount, remaining };
}
