import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import type { CSSProperties } from 'react';
import { Can3D, type CanLabel } from '../../components/can3d/Can3D';
import { hasSources, ResponsiveImage } from '../../components/ResponsiveImage';
import type { Flavor } from '../../content/types';
import { useMotionState } from '../../motion/motionContext';
import { flavorCan, flavorName, flavorSwap } from '../../motion/variants';
import styles from './Flavors.module.css';

/** Cor da fita nos renders de cada sabor (assets-src/3d). */
const ribbons: Record<string, string> = { sodio: '#FF5A1F', ultravioleta: '#6B3BFF', giz: '#FFF1DA' };

const labels: readonly CanLabel[] = ['sodio', 'ultravioleta', 'giz'];

/** Ambiente e lata trocam juntos; interrompível, a última escolha vence. */
interface FlavorStageProps {
  readonly flavor: Flavor;
  readonly direction: number;
  /** Já houve uma troca: a lata nova chega girando. */
  readonly changed: boolean;
}

export function FlavorStage({ flavor, direction, changed }: FlavorStageProps) {
  const { reducedMotion } = useMotionState();
  const mode = reducedMotion ? 'reduced' : 'full';

  return (
    <div className={styles.stage} data-flavor={flavor.id}>
      <AnimatePresence initial={false} custom={direction}>
        <m.div
          key={flavor.id}
          className={styles.scene}
          style={{ '--letters': flavor.name.length, backgroundColor: flavor.palette.bg } as CSSProperties}
          custom={direction}
          variants={flavorSwap[mode]}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <div className={styles.ambience} data-ambience={flavor.id} aria-hidden="true">
            {hasSources(flavor.ambienceImage) && <ResponsiveImage image={flavor.ambienceImage} sizes="100vw" />}
          </div>
          {/* Nome gigante atrás da lata: texto gerado por CSS, fora da árvore de leitura. */}
          <m.div className={styles.layer} custom={direction} variants={flavorName[mode]} aria-hidden="true">
            <span className={styles.giant} data-name={flavor.name} />
          </m.div>
          <m.div className={styles.layer} custom={direction} variants={flavorCan[mode]}>
            <div className={styles.float} data-float="">
              <Can3D
                image={flavor.canImage}
                sizes="(min-width: 64rem) 20rem, 60vw"
                className={styles.can}
                label={flavor.id as CanLabel}
                accent={ribbons[flavor.id] ?? flavor.palette.accent}
                preload={labels}
                arrive={changed && !reducedMotion ? direction : 0}
              />
            </div>
          </m.div>
        </m.div>
      </AnimatePresence>
    </div>
  );
}
