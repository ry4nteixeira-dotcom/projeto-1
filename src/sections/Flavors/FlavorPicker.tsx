import type { CSSProperties } from 'react';
import type { Flavor } from '../../content/types';
import styles from './FlavorPicker.module.css';

interface FlavorPickerProps {
  readonly flavors: readonly Flavor[];
  readonly selectedId: string;
  readonly onSelect: (id: string) => void;
}

/** Radios nativos: setas, toque e leitores de tela sem código extra. */
export function FlavorPicker({ flavors, selectedId, onSelect }: FlavorPickerProps) {
  const index = flavors.findIndex((flavor) => flavor.id === selectedId);
  return (
    <fieldset className={styles.picker} style={{ '--index': index } as CSSProperties}>
      <legend className="visually-hidden">Escolha o sabor</legend>
      {flavors.map((flavor) => (
        <label key={flavor.id} className={styles.option}>
          <input
            className={styles.radio}
            type="radio"
            name="sabor"
            value={flavor.id}
            checked={flavor.id === selectedId}
            onChange={() => onSelect(flavor.id)}
          />
          <span>{flavor.name}</span>
        </label>
      ))}
      {/* Marca de seleção além da cor: barra que desliza e número maior. */}
      <span className={styles.indicator} aria-hidden="true" />
    </fieldset>
  );
}
