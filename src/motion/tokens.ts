/** Fonte única de tempo e curvas (plan.md). O plugin do Vite gera as variáveis CSS. */

/** Durações em milissegundos. */
export const duration = {
  press: 140,
  micro: 180,
  ui: 260,
  swap: 450,
  entrance: 800,
} as const;

export const easing = {
  out: [0.23, 1, 0.32, 1],
  inOut: [0.77, 0, 0.175, 1],
  /** Passa um pouco do ponto e volta: botões, seletor, menu. */
  spring: [0.34, 1.45, 0.5, 1],
} as const satisfies Record<string, readonly [number, number, number, number]>;

export const spring = {
  ui: { type: 'spring', duration: 0.5, bounce: 0.2 },
  /** Objetos grandes (latas, letras): assentam com um balanço curto. */
  object: { type: 'spring', visualDuration: 0.6, bounce: 0.32 },
  /** Troca de sabor: responde na hora ao toque. */
  swap: { type: 'spring', visualDuration: 0.35, bounce: 0.22 },
} as const;

/** O Motion usa segundos. */
export const seconds = (milliseconds: number): number => milliseconds / 1000;

export function toCssVariables(): string {
  const durations = Object.entries(duration).map(([name, ms]) => `--dur-${name}:${ms}ms`);
  const easings = Object.entries(easing).map(
    ([name, curve]) =>
      `--ease-${name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}:cubic-bezier(${curve.join(', ')})`,
  );
  return `:root{${[...durations, ...easings].join(';')}}`;
}
