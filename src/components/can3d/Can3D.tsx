import type { MotionValue } from 'motion/react';
import { useEffect, useLayoutEffect, useRef, type PointerEvent } from 'react';
import type { ImageAsset } from '../../content/types';
import { useMotionState } from '../../motion/motionContext';
import { ResponsiveImage } from '../ResponsiveImage';
import styles from './Can3D.module.css';
import { labelUrl, loadedRenderer, loadRenderer, onRendererLost, type CanLabel } from './loader';

/** Volta completa a cada 6 s. */
const IDLE = (Math.PI * 2) / 6;
/** Quanto depressa o impulso (arrasto, troca de sabor) volta ao ritmo normal. */
const FRICTION = 3.5;
/** A cada ciclo, o pulso de energia sobe a fita uma vez (segundos). */
const PULSE_EVERY = 3.2;
const PULSE_FOR = 1.1;
/** A lata se inclina com a força do impulso, até este limite (radianos). */
const LEAN_MAX = 0.09;

export type { CanLabel };

const savesData = (): boolean =>
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

interface Can3DProps {
  readonly image: ImageAsset;
  readonly sizes: string;
  readonly priority?: boolean;
  readonly className?: string;
  readonly label: CanLabel;
  /** Cor da fita e do contorno de luz. */
  readonly accent: string;
  /** Lado de onde a lata chega: ela entra dando uma volta. */
  readonly arrive?: number;
  /** Giro extra, em radianos, ligado à rolagem. */
  readonly scrollSpin?: MotionValue<number>;
  /** Rótulos das próximas trocas: carregados antes, a lata nova já chega girando. */
  readonly preload?: readonly CanLabel[];
}

/**
 * Propósito: apresentar o produto como objeto. A lata gira em 3D sob luzes paradas,
 * aceita o arrasto com inércia e se inclina com o impulso. Sem WebGL, com economia de dados ou movimento reduzido,
 * fica o render parado.
 */
export function Can3D({ image, sizes, priority, className, label, accent, arrive = 0, scrollSpin, preload }: Can3DProps) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const { reducedMotion, motionPaused } = useMotionState();
  const state = useRef({
    angle: -arrive * Math.PI * 2,
    velocity: arrive * Math.PI * 2 * FRICTION,
    lean: 0,
    clock: 0,
    paused: motionPaused,
    drag: null as { x: number; time: number } | null,
    wake: () => {},
  });

  useEffect(() => {
    state.current.paused = motionPaused;
    state.current.wake();
  }, [motionPaused]);

  useLayoutEffect(() => {
    const host = box.current;
    const target = canvas.current?.getContext('2d');
    if (!host || !target || reducedMotion || savesData()) return;
    const url = labelUrl(label);
    const spin = state.current;
    let frame = 0;
    let last = 0;
    let visible = false;
    let shown = false;
    let alive = true;

    const paint = (): boolean => {
      const renderer = loadedRenderer();
      if (!renderer) return false;
      const scroll = scrollSpin?.get() ?? 0;
      const angle = spin.angle + scroll;
      const sweep = (spin.clock % PULSE_EVERY) / PULSE_FOR;
      const pulse = spin.paused || sweep > 1 ? -1 : sweep * 1.3 - 0.15;
      // A fita gira mais devagar que a lata: dá profundidade.
      return renderer.draw(target, { label: url, accent, angle, ribbon: angle * 0.45, lean: spin.lean, pulse });
    };

    const tick = (now: number) => {
      frame = 0;
      const step = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      // Antes do primeiro quadro nada anda: a lata 3D nasce no mesmo ângulo da foto, sem
      // imagem dobrada na fusão. Quem carrega chama `wake`.
      if (!shown) {
        if (!paint()) return;
        show('fade');
      }
      const cruise = spin.paused ? 0 : IDLE;
      if (!spin.drag) {
        spin.velocity = cruise + (spin.velocity - cruise) * Math.exp(-FRICTION * step);
        spin.angle += spin.velocity * step;
      }
      const resting = spin.drag !== null && now - spin.drag.time > 80;
      const push = resting ? 0 : spin.velocity - cruise;
      const lean = Math.max(-LEAN_MAX, Math.min(LEAN_MAX, -push * 0.008));
      spin.lean += (lean - spin.lean) * (1 - Math.exp(-10 * step));
      spin.clock += step;
      paint();
      const still = spin.paused && !spin.drag && Math.abs(spin.velocity) < 0.02 && Math.abs(spin.lean) < 0.001;
      if (visible && !still) frame = requestAnimationFrame(tick);
    };
    spin.wake = () => {
      if (!frame && visible) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    };

    const show = (mode: 'fade' | 'now') => {
      shown = true;
      host.dataset['ready'] = mode;
    };

    const resize = () => {
      const scale = Math.min(2, window.devicePixelRatio || 1);
      const width = Math.round(host.clientWidth * scale);
      const height = Math.round(host.clientHeight * scale);
      if (target.canvas.width === width && target.canvas.height === height) return;
      target.canvas.width = width;
      target.canvas.height = height;
      if (shown) paint();
    };
    resize();
    // Já carregado (troca de sabor): desenha antes da primeira pintura, sem piscar a foto.
    if (loadedRenderer()?.has(url) && paint()) show('now');

    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(host);
    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        nearObserver.disconnect();
        void loadRenderer().then(async (renderer) => {
          await renderer?.load(url).catch(() => undefined);
          if (alive) spin.wake();
          preload?.forEach((next) => void renderer?.load(labelUrl(next)).catch(() => undefined));
        });
      },
      { rootMargin: '100%' },
    );
    nearObserver.observe(host);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      spin.wake();
    });
    viewObserver.observe(host);
    const unsubscribeScroll = scrollSpin?.on('change', () => spin.wake());
    const unsubscribeLost = onRendererLost(() => delete host.dataset['ready']);

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      spin.wake = () => {};
      sizeObserver.disconnect();
      nearObserver.disconnect();
      viewObserver.disconnect();
      unsubscribeScroll?.();
      unsubscribeLost();
      delete host.dataset['ready'];
    };
  }, [label, accent, reducedMotion, scrollSpin, preload]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!box.current?.dataset['ready'] || !event.isPrimary) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    state.current.drag = { x: event.clientX, time: event.timeStamp };
    state.current.velocity = 0;
    state.current.wake();
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const spin = state.current;
    const host = box.current;
    if (!spin.drag || !host) return;
    // O rótulo acompanha o dedo: um raio da lata arrastado é um radiano.
    const radius = Math.max(48, Math.min(host.clientWidth, host.clientHeight / 2) * 0.32);
    const turn = (event.clientX - spin.drag.x) / radius;
    const seconds = Math.max(8, event.timeStamp - spin.drag.time) / 1000;
    spin.angle += turn;
    spin.velocity = Math.max(-18, Math.min(18, turn / seconds));
    spin.drag = { x: event.clientX, time: event.timeStamp };
  };
  const release = (event: PointerEvent<HTMLDivElement>) => {
    const spin = state.current;
    if (!spin.drag) return;
    // Parado antes de soltar: sem inércia.
    if (event.timeStamp - spin.drag.time > 80) spin.velocity = 0;
    spin.drag = null;
    spin.wake();
  };

  return (
    <div
      ref={box}
      className={styles.box}
      data-can={label}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={release}
      onPointerCancel={release}
      onDragStart={(event) => event.preventDefault()}
    >
      <ResponsiveImage image={image} sizes={sizes} {...(priority && { priority })} {...(className && { className })} />
      <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
    </div>
  );
}
