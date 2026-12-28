export interface Universe {
  readonly id: 'rua' | 'noite' | 'treino';
  readonly title: string;
  readonly text: string;
  /** Texto alternativo do render original (assets-src/3d/scenes.py). */
  readonly alt: string;
  /** Sabor que aparece na cena (content/flavors.ts). */
  readonly flavorId: 'sodio' | 'ultravioleta' | 'giz';
}

export const universes: readonly [Universe, Universe, Universe] = [
  {
    id: 'rua',
    title: 'Rua',
    text: 'Asfalto molhado, poste aceso e o último ônibus passando.',
    alt: 'Lata VOLT Sódio no asfalto molhado, com luzes de rua ao fundo',
    flavorId: 'sodio',
  },
  {
    id: 'noite',
    title: 'Noite',
    text: 'Pista cheia, grave no peito e luz cortando a fumaça.',
    alt: 'Lata VOLT Ultravioleta sob feixes de luz de uma pista',
    flavorId: 'ultravioleta',
  },
  {
    id: 'treino',
    title: 'Treino',
    text: 'Giz nas mãos, cronômetro aberto e mais uma volta.',
    alt: 'Lata VOLT Giz em uma pista de corrida, entre pó de giz',
    flavorId: 'giz',
  },
];
