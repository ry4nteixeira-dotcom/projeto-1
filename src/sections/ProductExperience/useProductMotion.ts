import { useMotionState } from '../../motion/motionContext';
import { panel } from '../../motion/variants';

/** Propósito: orientação; o painel cresce do ponto acionado. */
export function useProductMotion() {
  const { reducedMotion } = useMotionState();
  return reducedMotion ? panel.reduced : panel.full;
}
