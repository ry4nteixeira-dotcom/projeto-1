import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void): () => void {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

const getSnapshot = (): boolean => window.matchMedia(QUERY).matches;

/** Preferência de movimento reduzido, atualizada sem recarregar a página. */
export function useReducedMotionLive(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot);
}
