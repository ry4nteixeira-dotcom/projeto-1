import { useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { useMotionState } from '../../motion/motionContext';

/** Propósito: continuidade; colunas em velocidades ligeiramente diferentes. */
export function useUniverseMotion() {
  const ref = useRef<HTMLElement>(null);
  const { reducedMotion, motionPaused } = useMotionState();
  const narrow = window.matchMedia('(max-width: 47.99rem)').matches;
  const range = reducedMotion || motionPaused ? 0 : narrow ? 8 : 48;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const up = useTransform(scrollYProgress, [0, 1], [range, -range]);
  const down = useTransform(scrollYProgress, [0, 1], [-range / 2, range / 2]);
  return { ref, offsets: [up, down, up] as const };
}
