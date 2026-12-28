import { useMotionState } from '../../motion/motionContext';
import { duration, easing, seconds } from '../../motion/tokens';

/**
 * Propósito: expressão da marca. Só deslocamento: nada começa invisível nem bloqueia
 * toque ou rolagem, e o total não passa de `duration.entrance`.
 */
export function useHeroEntrance() {
  const { reducedMotion } = useMotionState();
  return (y: number, delay = 0) => ({
    initial: reducedMotion ? false : { y },
    animate: { y: 0 },
    transition: {
      duration: seconds(duration.entrance - delay),
      delay: seconds(delay),
      ease: easing.out,
    },
  });
}
