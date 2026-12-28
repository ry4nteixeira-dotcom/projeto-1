import { useMotionValue, useSpring, useTransform } from 'motion/react';
import { useRef, type PointerEvent } from 'react';
import { useMotionState } from '../../motion/motionContext';
import { spring } from '../../motion/tokens';
import { useSmoothScroll } from '../../motion/useSmoothScroll';

const tilting = { visualDuration: spring.ui.duration, bounce: spring.ui.bounce };

/**
 * Propósito: profundidade (scroll) e resposta ao visitante (ponteiro e toque).
 * MotionValues: nada de `setState` por quadro. Reduced motion zera as amplitudes.
 */
export function useHeroParallax() {
  const ref = useRef<HTMLElement>(null);
  const { reducedMotion, motionPaused } = useMotionState();
  const narrow = window.matchMedia('(max-width: 47.99rem)').matches;
  const amount = reducedMotion || motionPaused ? 0 : narrow ? 0.4 : 1;

  const scrollYProgress = useSmoothScroll({ target: ref, offset: ['start start', 'end start'] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 120 * amount]);
  const echoX = useTransform(scrollYProgress, [0, 1], [0, -320 * amount]);
  const canY = useTransform(scrollYProgress, [0, 1], [0, -80 * amount]);
  // Ao rolar, a lata dá quase uma volta a mais.
  const canSpin = useTransform(scrollYProgress, [0, 1], [0, amount ? Math.PI * 1.6 : 0]);

  const pointer = useMotionValue(0);
  const tilt = useSpring(pointer, tilting);
  const canRotate = useTransform(tilt, [-0.5, 0.5], [-7 * amount, 7 * amount]);
  const canX = useTransform(tilt, [-0.5, 0.5], [-18 * amount, 18 * amount]);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    pointer.set(event.clientX / window.innerWidth - 0.5);
  };
  const rest = () => pointer.set(0);

  return { ref, titleY, echoX, canY, canRotate, canX, canSpin, onPointerMove, rest };
}
