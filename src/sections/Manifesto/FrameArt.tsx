import { useTransform, type MotionValue } from 'motion/react';
import * as m from 'motion/react-m';
import { City } from './City';
import styles from './Manifesto.module.css';

/**
 * Arte decorativa de cada quadro, ligada ao texto: cidade acesa, pista, grave e o limite
 * rompido. Desenhada para o projeto; a cidade é a única que se move sozinha (City.tsx).
 */

interface ArtProps {
  readonly x: MotionValue<string>;
}

/** T03 (pista) e T04 (adesivo). */
function Track({ x }: ArtProps) {
  return (
    <m.div data-art="pista" className={`${styles.art} ${styles.track}`} style={{ x }} aria-hidden="true">
      <img className={styles.sticker} src={`${import.meta.env.BASE_URL}images/t04-adesivo.svg`} alt="" loading="lazy" />
      <img className={styles.ruler} src={`${import.meta.env.BASE_URL}images/t03-pista.svg`} alt="" loading="lazy" />
    </m.div>
  );
}

const levels = [0.35, 0.6, 0.45, 0.9, 0.7, 1, 0.55, 0.8, 0.4, 0.95, 0.65, 0.5, 0.75, 0.3];

function Bar({ level, index, progress }: { readonly level: number; readonly index: number; readonly progress: MotionValue<number> }) {
  // Cada barra sobe no seu tempo, conforme a rolagem: o grave só bate quando o visitante anda.
  const scaleY = useTransform(progress, [0, 0.4 + (index % 5) * 0.12, 1], [0.12, 1, level]);
  return <m.rect x={index * 50} y="0" width="32" height={level * 300} fill="currentColor" style={{ scaleY, originY: 1 }} />;
}

function Bass({ progress }: { readonly progress: MotionValue<number> }) {
  return (
    <svg data-art="grave" className={styles.art} viewBox="0 0 682 300" aria-hidden="true">
      {levels.map((level, index) => (
        <g key={index} transform={`translate(0 ${300 - level * 300})`}>
          <Bar level={level} index={index} progress={progress} />
        </g>
      ))}
    </svg>
  );
}

function Break({ x }: ArtProps) {
  return (
    <m.svg data-art="limite" className={styles.art} viewBox="0 0 1440 200" preserveAspectRatio="none" style={{ x }} aria-hidden="true">
      <path
        d="M0 100h640l44 40 62-118 40 52M816 126l30-26h594"
        fill="none"
        stroke="currentColor"
        strokeWidth="14"
        vectorEffect="non-scaling-stroke"
      />
    </m.svg>
  );
}

interface FrameArtProps extends ArtProps {
  readonly index: number;
  readonly progress: MotionValue<number>;
  /** Como `progress`, mas também em tela estreita. */
  readonly light: MotionValue<number>;
}

export function FrameArt({ index, x, progress, light }: FrameArtProps) {
  if (index === 0) return <City progress={progress} light={light} />;
  if (index === 1) return <Track x={x} />;
  if (index === 2) return <Bass progress={progress} />;
  return <Break x={x} />;
}
