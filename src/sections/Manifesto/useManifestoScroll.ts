import { useTransform } from 'motion/react';
import { useRef, useSyncExternalStore } from 'react';
import { useMotionState } from '../../motion/motionContext';
import { useSmoothScroll } from '../../motion/useSmoothScroll';

/** O palco só existe em tela larga e alta o bastante para um quadro inteiro. */
const WIDE = '(min-width: 48rem) and (min-height: 32rem)';

function subscribe(onChange: () => void): () => void {
  const media = window.matchMedia(WIDE);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

export function useStage(): boolean {
  const { reducedMotion } = useMotionState();
  const wide = useSyncExternalStore(subscribe, () => window.matchMedia(WIDE).matches);
  return wide && !reducedMotion;
}

/**
 * Propósito: marca; texto e marcação chegam pela diagonal, no ritmo da rolagem.
 * Só deslocamento: o texto nunca fica transparente nem preso fora da tela.
 */
export function useFrameScroll(staged: boolean) {
  // Pausado: o palco fica, o deslocamento para. Assim a página não muda de altura.
  const { reducedMotion, motionPaused } = useMotionState();
  const moving = staged && !motionPaused;
  // As palavras sobem também no celular; o deslocamento do bloco é só do palco.
  const lively = !reducedMotion && !motionPaused;
  const ref = useRef<HTMLElement>(null);
  const scrollYProgress = useSmoothScroll({ target: ref, offset: ['start end', 'start start'] });
  const textX = useTransform(scrollYProgress, [0, 1], moving ? ['-12%', '0%'] : ['0%', '0%']);
  const textY = useTransform(scrollYProgress, [0, 1], moving ? [64, 0] : [0, 0]);
  const artX = useTransform(scrollYProgress, [0, 1], moving ? ['30%', '0%'] : ['0%', '0%']);
  // Sem movimento, a arte fica no estado final.
  const progress = useTransform(scrollYProgress, (value) => (moving ? value : 1));
  const words = useTransform(scrollYProgress, (value) => (lively ? value : 1));
  return { ref, textX, textY, artX, progress, words };
}
