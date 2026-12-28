import { useMotionState } from '../motion/motionContext';
import styles from './SiteNav.module.css';

/** Controle global "pausar movimento" (FR-022). Sem persistência. */
export function PauseButton() {
  const { reducedMotion, motionPaused, setMotionPaused } = useMotionState();
  // Com movimento reduzido no sistema não há o que pausar.
  if (reducedMotion) return null;
  return (
    <button
      type="button"
      className={styles.pause}
      aria-pressed={motionPaused}
      aria-label="Pausar movimento"
      title={motionPaused ? 'Movimento pausado' : 'Pausar movimento'}
      onClick={() => setMotionPaused(!motionPaused)}
    >
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="currentColor">
        {motionPaused ? <path d="M4 2l10 6-10 6z" /> : <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" />}
      </svg>
    </button>
  );
}
