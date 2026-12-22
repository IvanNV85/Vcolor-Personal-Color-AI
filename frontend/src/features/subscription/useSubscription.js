import { useCallback, useState } from 'react';
import { STORAGE_KEYS } from '../../utils/storage';
import { useLocalStorage } from '../../hooks/useLocalStorage';

const FREE_DAILY_LIMIT = 3;
const getTodayKey = () => new Date().toISOString().slice(0, 10);

export function useSubscription() {
  const [today] = useState(getTodayKey);
  const [sub, setSub] = useLocalStorage(STORAGE_KEYS.SUBSCRIPTION, {
    tier: 'free', // 'free' | 'plus' | 'pro'
    analysesUsedToday: 0,
    lastResetDate: today,
  });

  const usedToday = sub.lastResetDate === today ? sub.analysesUsedToday : 0;
  const remaining = sub.tier === 'free' ? Math.max(0, FREE_DAILY_LIMIT - usedToday) : Infinity;
  const canAnalyze = sub.tier !== 'free' || remaining > 0;

  const consumeAnalysis = useCallback(() => {
    setSub((prev) => {
      const currentUsed = prev.lastResetDate === today ? prev.analysesUsedToday : 0;
      return {
        ...prev,
        analysesUsedToday: currentUsed + 1,
        lastResetDate: today,
      };
    });
  }, [setSub, today]);

  const upgradeTier = useCallback(
    (tier) => {
      setSub((prev) => ({ ...prev, tier }));
    },
    [setSub]
  );

  return {
    tier: sub.tier,
    usedToday,
    remaining,
    freeLimit: FREE_DAILY_LIMIT,
    canAnalyze,
    consumeAnalysis,
    upgradeTier,
  };
}
