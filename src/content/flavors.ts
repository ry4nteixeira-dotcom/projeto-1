import type { Flavor, ImageAsset } from './types';

/** PROVISÓRIO até o GATE T030: nomes, descrições, cores e imagens. */
const placeholderImage = (alt: string, dominantColor: string): ImageAsset => ({
  src: { avif: [], webp: [] },
  width: 1200,
  height: 2400,
  alt,
  dominantColor,
});

const flavor = (n: 1 | 2 | 3, sensory: string, bg: string, accent: string): Flavor => ({
  id: `sabor-${n}`,
  name: `Sabor ${n}`,
  sensory,
  palette: { bg, fg: '#f2f2f2', accent },
  canImage: placeholderImage(`Lata VOLT do Sabor ${n} (desenho provisório)`, bg),
  ambienceImage: placeholderImage('', bg),
});

export const flavors: readonly [Flavor, Flavor, Flavor] = [
  flavor(1, 'Descrição provisória: a sensação do primeiro sabor.', '#141414', '#f2f2f2'),
  flavor(2, 'Descrição provisória: a sensação do segundo sabor.', '#262626', '#bdbdbd'),
  flavor(3, 'Descrição provisória: a sensação do terceiro sabor.', '#383838', '#d9d9d9'),
];
