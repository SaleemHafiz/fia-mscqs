import { useState, useEffect, useCallback, useRef } from 'react';
import { getProgress, saveProgress, getAllProgress } from '../utils/storage';
import { getDefaultProgress, resetWrongList, endSession, startSession } from '../utils/questionSelector';

function migrateProgress(p) {
  if (!p) return getDefaultProgress();
  // Old format: { wrongList: [], rightLists: [] } → new format
  if (p.rightLists) {
    const solvedList = [];
    for (const rl of p.rightLists) {
      for (const id of rl.ids) {
        if (!solvedList.includes(id)) solvedList.push(id);
      }
    }
    return {
      solvedList,
      wrongList: p.wrongList ?? [],
      permanentWrong: [...(p.wrongList ?? [])],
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
  // Already new format
  if (p.solvedList) return p;
  return getDefaultProgress();
}

export function useProgress(subjectId) {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const prevSubjectRef = useRef(null);

  useEffect(() => {
    if (!subjectId) { setLoading(false); return; }
    setLoading(true);
    getProgress(subjectId).then(p => {
      const prog = migrateProgress(p);
      setProgress(startSession(prog));
      setLoading(false);
    });
    prevSubjectRef.current = subjectId;
  }, [subjectId]);

  const updateProgress = useCallback(async (updater) => {
    if (!progress) return;
    const updated = updater(structuredClone(progress));
    setProgress(updated);
    await saveProgress(subjectId, updated);
  }, [progress, subjectId]);

  const saveSession = useCallback(async () => {
    if (!progress || !subjectId) return;
    const updated = endSession(structuredClone(progress));
    setProgress(updated);
    await saveProgress(subjectId, updated);
  }, [progress, subjectId]);

  const resetProgressLocal = useCallback(async () => {
    if (!subjectId) return;
    const preserved = progress
      ? {
          permanentWrong: progress.permanentWrong ?? [],
          highestScore: progress.highestScore ?? 0,
          highestScoreDate: progress.highestScoreDate ?? null,
          lastCorrect: progress.sessionCorrect ?? 0,
          lastWrong: progress.sessionWrong ?? 0,
          lastDate: new Date().toISOString(),
        }
      : { permanentWrong: [], highestScore: 0, highestScoreDate: null, lastCorrect: 0, lastWrong: 0, lastDate: null };
    const newProgress = { ...getDefaultProgress(), ...preserved };
    setProgress(newProgress);
    await saveProgress(subjectId, newProgress);
  }, [subjectId, progress]);

  const clearWrongList = useCallback(async () => {
    if (!progress) return;
    const updated = resetWrongList(structuredClone(progress));
    setProgress(updated);
    await saveProgress(subjectId, updated);
  }, [progress, subjectId]);

  return {
    progress,
    loading,
    updateProgress,
    resetProgress: resetProgressLocal,
    clearWrongList,
    saveSession,
  };
}

export function useClearAllProgress() {
  const [clearing, setClearing] = useState(false);

  const clearAll = useCallback(async () => {
    setClearing(true);
    const all = await getAllProgress();
    for (const [id, prog] of Object.entries(all)) {
      const preserved = {
        permanentWrong: prog.permanentWrong ?? [],
        highestScore: prog.highestScore ?? 0,
        highestScoreDate: prog.highestScoreDate ?? null,
        lastCorrect: prog.sessionCorrect ?? 0,
        lastWrong: prog.sessionWrong ?? 0,
        lastDate: new Date().toISOString(),
      };
      await saveProgress(id, { ...getDefaultProgress(), ...preserved });
    }
    setClearing(false);
  }, []);

  return { clearAll, clearing };
}
