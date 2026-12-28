import type { Section, SectionId } from './types';

type SectionOf<Id extends SectionId> = Section & { readonly id: Id };

/** Ordem canônica (FR-001, FR-004). Rótulos e títulos são provisórios. */
export const sections: readonly [
  SectionOf<'inicio'>,
  SectionOf<'manifesto'>,
  SectionOf<'sabores'>,
  SectionOf<'lata'>,
  SectionOf<'universo'>,
  SectionOf<'final'>,
] = [
  { id: 'inicio', navLabel: 'Início', title: 'Início' },
  { id: 'manifesto', navLabel: 'Manifesto', title: 'Manifesto' },
  { id: 'sabores', navLabel: 'Sabores', title: 'Sabores' },
  { id: 'lata', navLabel: 'A lata', title: 'A lata' },
  { id: 'universo', navLabel: 'Universo', title: 'Universo' },
  { id: 'final', navLabel: 'Final', title: 'Final' },
];
