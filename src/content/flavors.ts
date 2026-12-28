import { canAsset, imageSources as sources } from './cans';
import type { Flavor, ImageAsset } from './types';

/** Nomes, descrições e cores aprovados na T030; latas renderizadas com a mesma geometria. */
const ambience = (id: string, dominantColor: string): ImageAsset => ({
  src: sources(`ambience-${id}`, [960, 1280, 1920, 2400]),
  width: 2400,
  height: 1350,
  alt: '',
  dominantColor,
  narrow: { src: sources(`ambience-${id}-tall`, [480, 800, 1200]), width: 1200, height: 1500 },
});

const flavor = (id: string, name: string, sensory: string, bg: string, fg: string, accent: string): Flavor => ({
  id,
  name,
  sensory,
  palette: { bg, fg, accent },
  canImage: canAsset(`can-${id}`, `Lata VOLT do sabor ${name}`),
  ambienceImage: ambience(id, bg),
});

export const flavors: readonly [Flavor, Flavor, Flavor] = [
  flavor('sodio', 'Sódio', 'Cítrico, quente, fim seco.', '#FF5A1F', '#0B0B12', '#FF5A1F'),
  flavor('ultravioleta', 'Ultravioleta', 'Frutas escuras, gelado.', '#5A2BF0', '#F2EFE6', '#5A2BF0'),
  flavor('giz', 'Giz', 'Limpo, mineral, leve.', '#F2EFE6', '#0B0B12', '#8A877F'),
];
