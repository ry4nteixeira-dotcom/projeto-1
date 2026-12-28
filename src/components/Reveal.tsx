import * as m from 'motion/react-m';
import type { ReactNode } from 'react';
import { useMotionState } from '../motion/motionContext';
import { duration, easing, seconds } from '../motion/tokens';

interface RevealProps {
  readonly children: ReactNode;
  readonly className?: string | undefined;
  /** Atraso em milissegundos, para ordenar irmãos. */
  readonly delay?: number;
}

/**
 * Propósito: hierarquia; o bloco assenta quando entra na tela, uma única vez.
 * Só deslocamento: nada fica invisível se o observador falhar.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const { reducedMotion, motionPaused } = useMotionState();
  const still = reducedMotion || motionPaused;
  return (
    <m.div
      className={className}
      initial={still ? false : { y: 40 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: seconds(duration.entrance), delay: seconds(delay), ease: easing.out }}
    >
      {children}
    </m.div>
  );
}
