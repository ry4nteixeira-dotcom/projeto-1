import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import type { CSSProperties } from 'react';
import { hasSources, ResponsiveImage } from '../../components/ResponsiveImage';
import type { Flavor } from '../../content/types';
import { useMotionState } from '../../motion/motionContext';
import { flavorCan, flavorName, flavorSwap } from '../../motion/variants';
import styles from './Flavors.module.css';

/** Ambiente e lata trocam juntos; interrompível, a última escolha vence. */
export function FlavorStage({ flavor, direction }: { readonly flavor: Flavor; readonly direction: number }) {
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
              <ResponsiveImage image={flavor.canImage} sizes="(min-width: 64rem) 20rem, 60vw" className={styles.can} />
            </div>
          </m.div>
        </m.div>
      </AnimatePresence>
    </div>
  );
}
