import type { ReactNode, Ref } from 'react';
import type { SectionId } from '../content/types';

interface SectionShellProps {
  readonly id: SectionId;
  readonly title: ReactNode;
  readonly level?: 1 | 2;
  readonly titleClassName?: string | undefined;
  readonly className?: string | undefined;
  readonly ref?: Ref<HTMLElement>;
  readonly children: ReactNode;
}

/** `id` e título acessível; o layout é de cada seção (FR-024). */
export function SectionShell({ id, title, level = 2, titleClassName, className, ref, children }: SectionShellProps) {
  const Heading = level === 1 ? 'h1' : 'h2';
  return (
    <section ref={ref} id={id} className={className} aria-labelledby={`${id}-titulo`}>
      <Heading id={`${id}-titulo`} className={titleClassName}>
        {title}
      </Heading>
      {children}
    </section>
  );
}
