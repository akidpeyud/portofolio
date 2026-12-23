import { useSyncExternalStore } from 'react';

/**
 * Hook untuk mendeteksi media query CSS (misalnya ukuran layar desktop vs HP).
 */
export function useMediaQuery(query) {
  return useSyncExternalStore(
    (callback) => {
      const mediaQuery = window.matchMedia(query);
      mediaQuery.addEventListener('change', callback);
      return () => mediaQuery.removeEventListener('change', callback);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}
