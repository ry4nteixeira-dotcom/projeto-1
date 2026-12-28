/**
 * Variantes reutilizáveis (plan.md, Plano de animações). Cada uma tem a forma completa
 * e a reduzida. Só `transform` e `opacity`; escalas nunca partem de zero.
 */
import { stagger as staggerDelay, type Variants } from 'motion/react';
import { duration, easing, seconds, spring } from './tokens';

export interface MotionVariant {
  readonly full: Variants;
  readonly reduced: Variants;
}

const transition = (ms: number) => ({ duration: seconds(ms), ease: easing.out });

const fade = (ms: number): Variants => ({
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transition(ms) },
  exit: { opacity: 0, transition: transition(ms) },
});

/** Propósito: hierarquia; o conteúdo chega quando entra na tela. */
export const reveal: MotionVariant = {
  full: {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: transition(duration.ui) },
  },
  reduced: fade(duration.ui),
};

/** Propósito: ordem de leitura. Aplicada ao contêiner dos itens. */
export const stagger: MotionVariant = {
  full: {
    hidden: {},
    visible: { transition: { delayChildren: staggerDelay(0.06) } },
  },
  reduced: { hidden: {}, visible: {} },
};

/** Propósito: marca; segue a diagonal da linha. Sem `clip-path` até haver medição. */
export const cutReveal: MotionVariant = {
  full: {
    hidden: { opacity: 0, x: -24, y: 12 },
    visible: { opacity: 1, x: 0, y: 0, transition: transition(duration.swap) },
  },
  reduced: {
    hidden: { opacity: 1 },
    visible: { opacity: 1 },
  },
};

/**
 * Propósito: continuidade entre um sabor e o outro. A cor nova se abre em círculo a partir
 * da lata, por cima da cena anterior, que só some depois de coberta.
 */
export const flavorSwap: MotionVariant = {
  full: {
    hidden: { clipPath: 'circle(0% at 50% 60%)' },
    visible: { clipPath: 'circle(150% at 50% 60%)', transition: transition(duration.entrance) },
    exit: { opacity: 0, transition: { delay: seconds(duration.entrance), duration: 0.01 } },
  },
  reduced: fade(duration.micro),
};

/** A lata chega girando e assenta; a anterior sai para o outro lado. */
export const flavorCan: MotionVariant = {
  full: {
    hidden: (side: number) => ({ x: `${side * 70}%`, rotate: side * 24, scale: 0.8 }),
    visible: { x: '0%', rotate: 0, scale: 1, transition: spring.object },
    exit: (side: number) => ({ x: `${side * -70}%`, rotate: side * -24, scale: 0.8, transition: transition(duration.swap) }),
  },
  reduced: { hidden: {}, visible: {}, exit: {} },
};

/** O nome gigante corre no sentido contrário ao da lata: profundidade. */
export const flavorName: MotionVariant = {
  full: {
    hidden: (side: number) => ({ x: `${side * -35}%` }),
    visible: { x: '0%', transition: spring.object },
    exit: (side: number) => ({ x: `${side * 35}%`, transition: transition(duration.swap) }),
  },
  reduced: { hidden: {}, visible: {}, exit: {} },
};

/** Propósito: orientação; quem usa define `transformOrigin` no ponto acionado. */
export const panel: MotionVariant = {
  full: {
    hidden: { opacity: 0, scale: 0.96 },
    visible: { opacity: 1, scale: 1, transition: transition(duration.ui) },
    exit: { opacity: 0, scale: 0.96, transition: transition(duration.micro) },
  },
  reduced: fade(duration.micro),
};

/** Propósito: orientação; quem usa define `transformOrigin` no botão do menu. */
export const menu: MotionVariant = {
  full: {
    hidden: { opacity: 0, y: -8, scale: 0.96 },
    visible: { opacity: 1, y: 0, scale: 1, transition: transition(duration.ui) },
    exit: { opacity: 0, y: -8, scale: 0.96, transition: transition(duration.micro) },
  },
  reduced: fade(duration.micro),
};
