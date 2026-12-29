/**
 * A linha do limite (LimitLine) como borda da cena que chega: [x em %, desvio em unidades].
 * O pico fica 78 unidades acima da base; tudo some quando a cena assenta.
 */
const EDGE: readonly (readonly [number, number])[] = [
  [0, 0],
  [44.4, 0],
  [47.5, 40],
  [51.8, -78],
  [54.6, -26],
  [56.7, 26],
  [58.75, 0],
  [100, 0],
];

export const PEAK = 78;
/** Caminho do traço, nas mesmas unidades: `viewBox="0 -78 1440 118"`. */
export const EDGE_PATH = EDGE.map(([x, y], index) => `${index ? 'L' : 'M'}${x * 14.4} ${y}`).join(' ');

/** Pixels por unidade conforme a cena chega (0) e assenta (1). */
export const edgeScale = (enter: number): number => Math.max(0, 1 - enter) * 1.2;

export function boltClip(enter: number): string {
  const scale = edgeScale(enter);
  if (scale < 0.005) return 'polygon(0% 0px, 100% 0px, 100% 100%, 0% 100%)';
  const top = EDGE.map(([x, y]) => `${x}% ${((y + PEAK) * scale).toFixed(1)}px`).join(', ');
  return `polygon(${top}, 100% 100%, 0% 100%)`;
}
