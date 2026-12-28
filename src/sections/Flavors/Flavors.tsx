import { useState, type CSSProperties } from 'react';
import { SectionShell } from '../../components/SectionShell';
import { flavors } from '../../content/flavors';
import { FlavorPicker } from './FlavorPicker';
import styles from './Flavors.module.css';
import { FlavorStage } from './FlavorStage';

export function Flavors({ title }: { readonly title: string }) {
  const [selectedId, setSelectedId] = useState(flavors[0].id);
  const flavor = flavors.find((item) => item.id === selectedId) ?? flavors[0];
  const palette = {
    '--flavor-bg': flavor.palette.bg,
    '--color-text': flavor.palette.fg,
    '--color-focus': flavor.palette.fg,
    '--flavor-accent': flavor.palette.accent,
  } as CSSProperties;

  return (
    <SectionShell id="sabores" title={title} className={styles.flavors} titleClassName={styles.title}>
      <div className={styles.body} style={palette}>
        <FlavorStage flavor={flavor} />
        <div className={styles.text}>
          <h3 className={styles.name}>{flavor.name}</h3>
          <p>{flavor.sensory}</p>
        </div>
        <p role="status" className="visually-hidden">
          {flavor.name} selecionado
        </p>
        <FlavorPicker flavors={flavors} selectedId={selectedId} onSelect={setSelectedId} />
      </div>
    </SectionShell>
  );
}
