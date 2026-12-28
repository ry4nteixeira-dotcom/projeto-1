import * as m from 'motion/react-m';
import { useState, type CSSProperties } from 'react';
import { SectionShell } from '../../components/SectionShell';
import { flavors } from '../../content/flavors';
import { useMotionState } from '../../motion/motionContext';
import { spring } from '../../motion/tokens';
import { useFlavorSelection } from '../../state/flavorContext';
import { FlavorPicker } from './FlavorPicker';
import styles from './Flavors.module.css';
import { FlavorStage } from './FlavorStage';

export function Flavors({ title }: { readonly title: string }) {
  const { selectedId, selectFlavor } = useFlavorSelection();
  const flavor = flavors.find((item) => item.id === selectedId) ?? flavors[0];
  const { reducedMotion } = useMotionState();

  // O lado de onde o novo sabor entra segue a ordem do seletor.
  const index = flavors.indexOf(flavor);
  const [last, setLast] = useState({ index, direction: 1, changed: false });
  if (last.index !== index) setLast({ index, direction: index > last.index ? 1 : -1, changed: true });

  const palette = {
    '--flavor-bg': flavor.palette.bg,
    '--color-text': flavor.palette.fg,
    '--color-focus': flavor.palette.fg,
    '--flavor-accent': flavor.palette.accent,
  } as CSSProperties;

  return (
    <SectionShell id="sabores" title={title} className={styles.flavors} titleClassName={styles.title}>
      <div className={styles.body} style={palette}>
        <FlavorStage flavor={flavor} direction={last.direction} changed={last.changed} />
        <div className={styles.text}>
          <m.div
            key={flavor.id}
            initial={last.changed && !reducedMotion ? { y: 28 } : false}
            animate={{ y: 0 }}
            transition={spring.object}
          >
            <h3 className={styles.name}>{flavor.name}</h3>
            <p>{flavor.sensory}</p>
          </m.div>
        </div>
        <p role="status" className="visually-hidden">
          {flavor.name} selecionado
        </p>
        <FlavorPicker flavors={flavors} selectedId={selectedId} onSelect={selectFlavor} />
      </div>
    </SectionShell>
  );
}
