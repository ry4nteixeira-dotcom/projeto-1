import { useTransform, type MotionValue } from 'motion/react';
import * as m from 'motion/react-m';
import styles from './Manifesto.module.css';

/**
 * Arte decorativa de cada quadro, ligada ao texto: cidade acesa, pista, grave e o limite
 * rompido. Desenhada em SVG para o projeto; herda a cor do quadro e só se move com a rolagem.
 */

interface ArtProps {
  readonly x: MotionValue<string>;
}

/** Prédios, de ponta a ponta: [posição, largura, altura]. */
const buildings: readonly (readonly [number, number, number])[] = [
  [0, 96, 210], [102, 74, 150], [182, 118, 300], [306, 84, 190], [396, 124, 260], [526, 70, 130], [602, 104, 230],
  [712, 88, 320], [806, 120, 180], [932, 72, 250], [1010, 110, 140], [1126, 92, 285], [1224, 116, 200], [1346, 94, 260],
];

/** Janelas acesas em três levas, sorteadas por uma conta fixa; o resto fica apagado. */
const waves: readonly [number, number][][] = [[], [], []];
const dark: [number, number][] = [];
buildings.forEach(([left, width, height], building) => {
  for (let column = 0; column < Math.floor((width - 12) / 20); column += 1) {
    for (let floor = 0; floor < Math.floor((height - 16) / 28); floor += 1) {
      const seed = (building * 31 + column * 17 + floor * 13) % 23;
      const at: [number, number] = [left + 12 + column * 20, 340 - height + 14 + floor * 28];
      if (seed < 5) waves[seed % 3]?.push(at);
      else dark.push(at);
    }
  }
});

const windows = (list: readonly (readonly [number, number])[]) =>
  list.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="9" height="14" />);

function Wave({ index, light }: { readonly index: number; readonly light: MotionValue<number> }) {
  const opacity = useTransform(light, [0.15 + index * 0.2, 0.45 + index * 0.2], [0, 1]);
  return (
    <m.g data-wave={index} fill="var(--color-accent)" style={{ opacity }}>
      {windows(waves[index] ?? [])}
    </m.g>
  );
}

/** A cidade acende conforme o quadro chega: "a cidade não fecha". */
function City({ x, light }: ArtProps & { readonly light: MotionValue<number> }) {
  return (
    <m.svg data-art="cidade" className={styles.art} viewBox="0 0 1440 340" preserveAspectRatio="xMidYMax slice" style={{ x }} aria-hidden="true">
      <g fill="currentColor" opacity="0.07">
        {buildings.map(([left, width, height]) => (
          <rect key={left} x={left} y={340 - height} width={width} height={height} />
        ))}
      </g>
      <g fill="currentColor" opacity="0.1">
        {windows(dark)}
      </g>
      <g data-twinkle="">
        {waves.map((_, index) => (
          <Wave key={index} index={index} light={light} />
        ))}
      </g>
    </m.svg>
  );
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
  if (index === 0) return <City x={x} light={light} />;
  if (index === 1) return <Track x={x} />;
  if (index === 2) return <Bass progress={progress} />;
  return <Break x={x} />;
}
