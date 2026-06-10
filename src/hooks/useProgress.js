import { useState, useEffect, useCallback } from 'react';
import { getProgress, saveProgress, resetProgress as resetDB } from '../utils/storage';

export function useProgress(subjectId) {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!subjectId) { setLoading(false); return; }
    setLoading(true);
    getProgress(subjectId).then(p => {
      setProgress(p);
      setLoading(false);
    });
  }, [subjectId]);

  const updateProgress = useCallback(async (updater) => {
    if (!progress) return;
    const updated = updater(structuredClone(progress));
    setProgress(updated);
    await saveProgress(subjectId, updated);
  }, [progress, subjectId]);

  const resetProgressLocal = useCallback(async () => {
    await resetDB(subjectId);
    setProgress({ wrongList: [], rightLists: [] });
  }, [subjectId]);

  return { progress, loading, updateProgress, resetProgress: resetProgressLocal };
}
