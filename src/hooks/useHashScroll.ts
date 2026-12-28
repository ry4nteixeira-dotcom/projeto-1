import { useEffect, type MouseEvent } from 'react';

/** O salto nativo ocorre antes de o React renderizar; repetido após a montagem. */
export function useHashScroll(): void {
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, []);
}

/**
 * Ativação por teclado (`detail === 0`) salta na hora, sem animar a rolagem, e leva o
 * foco junto. Clique e toque seguem o comportamento nativo do link.
 */
export function jumpFromKeyboard(event: MouseEvent<HTMLAnchorElement>, id: string): void {
  if (event.detail !== 0) return;
  event.preventDefault();
  window.history.pushState(null, '', `#${id}`);
  focusSection(id);
  document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
}

export function focusSection(id: string): void {
  const section = document.getElementById(id);
  section?.setAttribute('tabindex', '-1');
  section?.focus({ preventScroll: true });
}
