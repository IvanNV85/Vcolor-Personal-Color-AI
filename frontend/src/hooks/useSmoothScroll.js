import { createContext, useContext } from 'react';

export const SmoothScrollContext = createContext({
  stopScroll: () => {},
  startScroll: () => {},
  scrollTo: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
