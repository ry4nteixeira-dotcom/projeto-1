import { useMotionValueEvent, type MotionValue } from 'motion/react';
import { useEffect, useRef } from 'react';
import { useMotionState } from '../../motion/motionContext';
import { createCity, type CityScene } from './cityScene';
import styles from './Manifesto.module.css';

interface CityProps {
  readonly progress: MotionValue<number>;
  readonly light: MotionValue<number>;
}

/** Instante do quadro parado: trem no elevado e carros na rua. */
const STILL = 2.4;

/** A cidade acende conforme o quadro chega e segue viva: "a cidade não fecha". */
export function City({ progress, light }: CityProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const redraw = useRef(() => {});
  const { reducedMotion, motionPaused } = useMotionState();
  const running = !reducedMotion && !motionPaused;

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    let scene: CityScene | null = null;
    let frame = 0;
    let visible = false;
    let time = STILL;
    let last = 0;
    let size = '';

    const paint = () => {
      element.dataset['lit'] = light.get().toFixed(2);
      scene?.draw({ time, light: light.get(), arrival: progress.get() });
    };
    const tick = (now: number) => {
      time += last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      paint();
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      if (visible && running) frame = requestAnimationFrame(tick);
      else paint();
    };
    // Parado, a rolagem ainda atualiza o desenho.
    redraw.current = () => {
      if (!frame) paint();
    };

    const sizeObserver = new ResizeObserver(() => {
      const width = element.clientWidth;
      const height = element.clientHeight;
      if (size === `${width}x${height}`) return;
      size = `${width}x${height}`;
      const style = getComputedStyle(element);
      const color = (name: string) => style.getPropertyValue(name).trim();
      scene = createCity(element, width, height, Math.min(2, window.devicePixelRatio || 1), {
        bg: color('--color-bg'),
        text: color('--color-text'),
        accent: color('--color-accent'),
        violet: color('--color-ultraviolet'),
      });
      paint();
    });
    sizeObserver.observe(element);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      sync();
    });
    viewObserver.observe(element);

    return () => {
      cancelAnimationFrame(frame);
      redraw.current = () => {};
      sizeObserver.disconnect();
      viewObserver.disconnect();
    };
  }, [running, progress, light]);

  useMotionValueEvent(light, 'change', () => redraw.current());
  useMotionValueEvent(progress, 'change', () => redraw.current());

  return <canvas ref={canvas} data-art="cidade" className={styles.art} aria-hidden="true" />;
}
