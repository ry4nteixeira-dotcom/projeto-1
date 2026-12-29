import { useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import type { RefObject } from 'react';
import { useMotionState } from '../../motion/motionContext';
import styles from './LimitLine.module.css';

/** T02. Propósito: marca; a linha do limite se rompe quando a seção chega. */
export function LimitLine({ target }: { readonly target: RefObject<HTMLElement | null> }) {
  const { reducedMotion } = useMotionState();
  const { scrollYProgress } = useScroll({ target, offset: ['start end', 'start start'] });
  const whole = useTransform(scrollYProgress, [0.6, 0.8], reducedMotion ? [0, 0] : [1, 0]);
  const broken = useTransform(scrollYProgress, [0.6, 0.8], reducedMotion ? [1, 1] : [0, 1]);
  const stretch = useTransform(scrollYProgress, [0.6, 0.85], reducedMotion ? [1, 1] : [0.4, 1]);

  return (
    <div className={styles.line} aria-hidden="true">
      <m.svg data-line="integra" viewBox="0 0 1440 200" preserveAspectRatio="none" style={{ opacity: whole }}>
        <path d="M0 100h1440" />
      </m.svg>
      <m.svg data-line="rompida" viewBox="0 0 1440 200" preserveAspectRatio="none" style={{ opacity: broken, scaleY: stretch }}>
        <path d="M0 100h640l44 40 62-118 40 52M816 126l30-26h594" />
      </m.svg>
    </div>
  );
}
