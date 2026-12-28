import { createContext, useContext } from 'react';

export interface MotionState {
  readonly reducedMotion: boolean;
  /** Controle global "pausar movimento" (FR-022). Não é persistido. */
  readonly motionPaused: boolean;
  readonly setMotionPaused: (paused: boolean) => void;
}

export const MotionContext = createContext<MotionState | null>(null);

export function useMotionState(): MotionState {
  const state = useContext(MotionContext);
  if (!state) throw new Error('useMotionState exige o MotionProvider.');
  return state;
}
