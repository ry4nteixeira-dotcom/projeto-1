/** O código 3D e os rótulos só chegam quando uma lata se aproxima da tela. */
import type { CanRenderer } from './renderer';

export type CanLabel = 'linha' | 'sodio' | 'ultravioleta' | 'giz';

export const labelUrl = (label: CanLabel): string => `${import.meta.env.BASE_URL}images/label-${label}.webp`;

let ready: CanRenderer | null = null;
let loading: Promise<CanRenderer | null> | null = null;
const lostListeners = new Set<() => void>();

export const loadedRenderer = (): CanRenderer | null => ready;

export function onRendererLost(listener: () => void): () => void {
  lostListeners.add(listener);
  return () => lostListeners.delete(listener);
}

export function loadRenderer(): Promise<CanRenderer | null> {
  loading ??= import('./renderer')
    .then(({ createRenderer }) => {
      ready = createRenderer(() => {
        ready = null;
        lostListeners.forEach((listener) => listener());
      });
      return ready;
    })
    .catch(() => null);
  return loading;
}
