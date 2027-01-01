import { useCallback } from 'react';
import { STORAGE_KEYS } from '../utils/storage';
import { useLocalStorage } from './useLocalStorage';

const INITIAL_TRIAL = { used: false, result: null };

export function useGuestTrial() {
  const [trial, setTrial] = useLocalStorage(STORAGE_KEYS.GUEST_TRIAL, INITIAL_TRIAL);

  const recordGuestTrial = useCallback(
    (result) => {
      setTrial({ used: true, result });
    },
    [setTrial]
  );

  return {
    hasUsedGuestTrial: Boolean(trial?.used),
    guestResult: trial?.result || null,
    recordGuestTrial,
  };
}
