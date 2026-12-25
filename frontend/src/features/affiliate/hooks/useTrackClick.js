import { useCallback } from 'react';
import { STORAGE_KEYS, readStorage, writeStorage } from '../../../utils/storage';
import { useLocalStorage } from '../../../hooks/useLocalStorage';

export function useTrackClick() {
  const [clicks, setClicks] = useLocalStorage(STORAGE_KEYS.AFFILIATE_CLICKS, {});

  const trackClick = useCallback(
    ({ productId, productName, platform = 'shopee', url }) => {
      const current = readStorage(STORAGE_KEYS.AFFILIATE_CLICKS, {});
      const prevCount = current[productId]?.count || 0;
      const next = {
        ...current,
        [productId]: {
          productId,
          productName,
          platform,
          count: prevCount + 1,
          lastClickedAt: new Date().toISOString(),
        },
      };
      writeStorage(STORAGE_KEYS.AFFILIATE_CLICKS, next);
      setClicks(next);

      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    },
    [setClicks]
  );

  const getClickCount = useCallback(
    (productId) => clicks?.[productId]?.count || 0,
    [clicks]
  );

  return { clicks, trackClick, getClickCount };
}
