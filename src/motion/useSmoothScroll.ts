import { useScroll, useSpring } from 'motion/react';

type ScrollOptions = Parameters<typeof useScroll>[0];

/**
 * Progresso da rolagem amortecido por mola: o movimento alcança a página em vez de saltar
 * com ela. A rolagem em si continua nativa.
 */
export function useSmoothScroll(options?: ScrollOptions) {
  const { scrollYProgress } = useScroll(options);
  return useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.0005, skipInitialAnimation: true });
}
