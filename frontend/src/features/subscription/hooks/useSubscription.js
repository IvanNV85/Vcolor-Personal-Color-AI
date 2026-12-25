import { useCallback, useState } from 'react';
import { STORAGE_KEYS } from '../../../utils/storage';
import { useLocalStorage } from '../../../hooks/useLocalStorage';

const FREEMIUM_DAILY_LIMIT = 3;
const getTodayKey = () => new Date().toISOString().slice(0, 10);

export function useSubscription() {
  const [today] = useState(getTodayKey);
  const [sub, setSub] = useLocalStorage(STORAGE_KEYS.SUBSCRIPTION, {
    tier: 'freemium', // 'freemium' | 'pay-per-use' | 'premium' | 'annual'
    payPerUseCredits: 0,
    analysesUsedToday: 0,
    lastResetDate: today,
  });

  // Normalize legacy tier names ('free', 'plus', 'pro') if present in localStorage
  const normalizedTier =
    sub.tier === 'free'
      ? 'freemium'
      : sub.tier === 'plus'
      ? 'pay-per-use'
      : sub.tier === 'pro'
      ? 'premium'
      : sub.tier || 'freemium';

  const usedToday = sub.lastResetDate === today ? sub.analysesUsedToday : 0;
  const credits = sub.payPerUseCredits || 0;
  const isPaidSubscription = normalizedTier === 'premium' || normalizedTier === 'annual';
  const hasFullReportAccess = isPaidSubscription || credits > 0;
  const hasLongTermDossier = isPaidSubscription;

  const remaining =
    normalizedTier === 'freemium'
      ? Math.max(0, FREEMIUM_DAILY_LIMIT - usedToday)
      : normalizedTier === 'pay-per-use'
      ? credits
      : Infinity;

  const canAnalyze = isPaidSubscription || remaining > 0;

  const consumeAnalysis = useCallback(() => {
    setSub((prev) => {
      const currentUsed = prev.lastResetDate === today ? prev.analysesUsedToday : 0;
      const nextCredits =
        prev.tier === 'pay-per-use' && (prev.payPerUseCredits || 0) > 0
          ? prev.payPerUseCredits - 1
          : prev.payPerUseCredits || 0;
      return {
        ...prev,
        payPerUseCredits: nextCredits,
        analysesUsedToday: currentUsed + 1,
        lastResetDate: today,
      };
    });
  }, [setSub, today]);

  const upgradeTier = useCallback(
    (tier) => {
      setSub((prev) => ({
        ...prev,
        tier,
        payPerUseCredits: tier === 'pay-per-use' ? (prev.payPerUseCredits || 0) + 1 : prev.payPerUseCredits || 0,
      }));
    },
    [setSub]
  );

  return {
    tier: normalizedTier,
    usedToday,
    remaining,
    payPerUseCredits: credits,
    freeLimit: FREEMIUM_DAILY_LIMIT,
    canAnalyze,
    hasFullReportAccess,
    hasLongTermDossier,
    consumeAnalysis,
    upgradeTier,
  };
}
