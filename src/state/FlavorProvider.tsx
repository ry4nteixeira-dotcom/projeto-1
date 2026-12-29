import { useMemo, useState, type ReactNode } from 'react';
import { flavors } from '../content/flavors';
import { FlavorContext } from './flavorContext';

/** Sabor escolhido, compartilhado entre a seção de sabores e os atalhos das outras. */
export function FlavorProvider({ children }: { readonly children: ReactNode }) {
  const [selectedId, selectFlavor] = useState(flavors[0].id);
  const selection = useMemo(() => ({ selectedId, selectFlavor }), [selectedId]);
  return <FlavorContext value={selection}>{children}</FlavorContext>;
}
