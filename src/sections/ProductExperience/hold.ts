/**
 * Segura a página por um instante no fim do giro, para a volta completa ser vista antes da
 * próxima seção. Só vale para quem está rolando para baixo (roda, toque ou teclado): links,
 * endereços e rolagem por código passam direto, e subir nunca é bloqueado.
 */
const HOLD_MS = 1500;
/** Depois disso sem gesto, a rolagem não é mais do visitante (cobre a inércia do toque). */
const INPUT_MS = 2500;
const DOWN_KEYS = new Set(['ArrowDown', 'PageDown', 'End', ' ']);
const UP_KEYS = new Set(['ArrowUp', 'PageUp', 'Home']);

export function holdAtEnd(range: () => { readonly start: number; readonly end: number }): () => void {
  let previous = window.scrollY;
  let input = -INPUT_MS;
  let armed = true;
  let timer = 0;
  let locked = false;
  let touchY = 0;

  const release = () => {
    window.clearTimeout(timer);
    locked = false;
  };
  const pin = () => window.scrollTo({ top: range().end, behavior: 'instant' });

  const onScroll = () => {
    const y = window.scrollY;
    const { start, end } = range();
    if (locked) {
      if (y > end + 1) pin();
    } else if (armed && previous >= start - window.innerHeight && previous < end && y >= end - 1 && performance.now() - input < INPUT_MS) {
      armed = false;
      locked = true;
      pin();
      timer = window.setTimeout(release, HOLD_MS);
    } else if (y >= end) {
      armed = false;
    }
    // Voltou ao começo do giro: vale de novo.
    if (y <= start) armed = true;
    previous = locked ? end : y;
  };

  /** `down` é a direção do gesto: para baixo espera, para cima libera. */
  const gesture = (event: Event, down: boolean) => {
    input = performance.now();
    if (!locked) return;
    if (!down) release();
    else if (event.cancelable) event.preventDefault();
  };
  const onWheel = (event: WheelEvent) => {
    if (!event.ctrlKey) gesture(event, event.deltaY > 0);
  };
  const onTouchStart = (event: TouchEvent) => {
    input = performance.now();
    touchY = event.touches[0]?.clientY ?? 0;
  };
  const onTouchMove = (event: TouchEvent) => {
    const y = event.touches[0]?.clientY ?? 0;
    gesture(event, y < touchY);
    touchY = y;
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const control = event.target instanceof Element && event.target.closest('a, button, input, select, textarea');
    if (event.key === ' ' && control) return;
    if (DOWN_KEYS.has(event.key)) gesture(event, !event.shiftKey);
    else if (UP_KEYS.has(event.key)) gesture(event, false);
  };
  // Escolheu um destino (link ou Tab): não segura.
  const leave = () => {
    input = -INPUT_MS;
    release();
  };
  const onClick = (event: MouseEvent) => {
    if (event.target instanceof Element && event.target.closest('a')) leave();
  };

  const active = { passive: false } as const;
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('wheel', onWheel, active);
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchmove', onTouchMove, active);
  window.addEventListener('keydown', onKeyDown);
  document.addEventListener('click', onClick, true);
  document.addEventListener('focusin', leave);

  return () => {
    release();
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('touchstart', onTouchStart);
    window.removeEventListener('touchmove', onTouchMove);
    window.removeEventListener('keydown', onKeyDown);
    document.removeEventListener('click', onClick, true);
    document.removeEventListener('focusin', leave);
  };
}
