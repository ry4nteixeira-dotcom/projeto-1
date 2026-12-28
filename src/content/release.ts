import { sections } from './sections';
import type { Section, SectionId } from './types';

/** Seções do MVP publicável (spec.md, "Versões de entrega"). */
const mvpIds: readonly SectionId[] = ['inicio', 'sabores'];

/** Fonte única do que é publicado em cada modo de build. */
export function sectionsFor(mode: string): readonly Section[] {
  return mode === 'mvp' ? sections.filter((section) => mvpIds.includes(section.id)) : sections;
}
