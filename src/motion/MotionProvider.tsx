import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { useReducedMotionLive } from '../hooks/useReducedMotionLive';
import { MotionContext } from './motionContext';

/** Com `strict`, os componentes precisam usar `m` (de `motion/react-m`). */
export function MotionProvider({ children }: { readonly children: ReactNode }) {
  const reducedMotion = useReducedMotionLive();
  const [motionPaused, setMotionPaused] = useState(false);
  const state = useMemo(
    () => ({ reducedMotion, motionPaused, setMotionPaused }),
    [reducedMotion, motionPaused],
  );

  // O CSS só anima em laço com `data-motion="on"`: pausa e movimento reduzido param tudo.
  useEffect(() => {
    document.documentElement.dataset['motion'] = reducedMotion || motionPaused ? 'off' : 'on';
  }, [reducedMotion, motionPaused]);

  return (
    <MotionContext value={state}>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion={reducedMotion ? 'always' : 'never'}>{children}</MotionConfig>
      </LazyMotion>
    </MotionContext>
  );
}
