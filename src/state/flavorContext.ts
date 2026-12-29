import { createContext, useContext } from 'react';

export interface FlavorSelection {
  readonly selectedId: string;
  readonly selectFlavor: (id: string) => void;
}

export const FlavorContext = createContext<FlavorSelection | null>(null);

export function useFlavorSelection(): FlavorSelection {
  const selection = useContext(FlavorContext);
  if (!selection) throw new Error('useFlavorSelection exige o FlavorProvider.');
  return selection;
}
