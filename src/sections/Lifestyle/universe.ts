export interface Universe {
  readonly id: 'rua' | 'noite' | 'treino';
  readonly title: string;
  readonly text: string;
  /** Texto alternativo do quadro gráfico provisório (fotos: GATE T076). */
  readonly alt: string;
}

export const universes: readonly [Universe, Universe, Universe] = [
  {
    id: 'rua',
    title: 'Rua',
    text: 'Asfalto molhado, poste aceso e o último ônibus passando.',
    alt: 'Composição gráfica de faixas de rua (imagem provisória)',
  },
  {
    id: 'noite',
    title: 'Noite',
    text: 'Pista cheia, grave no peito e luz cortando a fumaça.',
    alt: 'Composição gráfica de ondas de som (imagem provisória)',
  },
  {
    id: 'treino',
    title: 'Treino',
    text: 'Giz nas mãos, cronômetro aberto e mais uma volta.',
    alt: 'Composição gráfica de raias de pista (imagem provisória)',
  },
];
