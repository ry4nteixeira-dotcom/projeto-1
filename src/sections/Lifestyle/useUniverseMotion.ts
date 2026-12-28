import { useRef, useSyncExternalStore } from 'react';
import { useMotionState } from '../../motion/motionContext';
import { useSmoothScroll } from '../../motion/useSmoothScroll';

/** Mesma consulta de Lifestyle.module.css: só aqui as cenas se empilham. */
const STACKED = '(min-height: 36rem) and (prefers-reduced-motion: no-preference)';

function subscribe(onChange: () => void): () => void {
  const media = window.matchMedia(STACKED);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

/** Propósito: narrativa; cada lugar sobe sobre o anterior no ritmo da rolagem. */
export function useUniverseMotion() {
  const track = useRef<HTMLDivElement>(null);
  const { reducedMotion, motionPaused } = useMotionState();
  const tall = useSyncExternalStore(subscribe, () => window.matchMedia(STACKED).matches);
  const stacked = tall && !reducedMotion;
  const lively = !reducedMotion && !motionPaused;
  // `entry`: a primeira cena chegando. `progress`: as duas seguintes, meia rolagem cada.
  const entry = useSmoothScroll({ target: track, offset: ['start end', 'start 64px'] });
  const progress = useSmoothScroll({ target: track, offset: ['start 64px', 'end end'] });
  // Pausado: o empilhamento fica (a página não muda de altura), o deslocamento para.
  return { track, stacked, lively, moving: stacked && lively, entry, progress };
}

export type UniverseMotion = Omit<ReturnType<typeof useUniverseMotion>, 'track'>;
