import type { ProductDetail } from './types';

/** Textos conceituais e provisórios; sem alegações (FR-013). `hotspot` é calibrado na T070. */
export const productDetails: readonly ProductDetail[] = [
  {
    id: 'topo',
    title: 'Topo e anel',
    description: 'Tampa de alumínio com anel de abertura, desenhada para aparecer na foto de cima.',
    view: 'frente',
    hotspot: { x: 50, y: 10 },
  },
  {
    id: 'rotulo',
    title: 'Identidade da linha',
    description: 'O nome corre na vertical e se mantém no mesmo lugar nos três sabores.',
    view: 'frente',
    hotspot: { x: 50, y: 46 },
  },
  {
    id: 'acabamento',
    title: 'Acabamento',
    description: 'Corpo alto e fino, com superfície escura e fosca que deixa a luz desenhar o contorno.',
    view: 'frente',
    hotspot: { x: 24, y: 78 },
  },
];
