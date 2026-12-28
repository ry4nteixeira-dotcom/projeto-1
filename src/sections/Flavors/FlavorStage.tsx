import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { hasSources, ResponsiveImage } from '../../components/ResponsiveImage';
import type { Flavor } from '../../content/types';
import { useMotionState } from '../../motion/motionContext';
import { flavorSwap } from '../../motion/variants';
import { CanFallback } from '../Hero/CanFallback';
import styles from './Flavors.module.css';

/** Ambiente e lata trocam juntos; interrompível, a última escolha vence. */
export function FlavorStage({ flavor }: { readonly flavor: Flavor }) {
  const { reducedMotion } = useMotionState();
  const variants = reducedMotion ? flavorSwap.reduced : flavorSwap.full;

  return (
    <div className={styles.stage} data-flavor={flavor.id}>
      <AnimatePresence initial={false}>
        <m.div key={flavor.id} className={styles.scene} variants={variants} initial="hidden" animate="visible" exit="exit">
          <div className={styles.ambience} data-ambience={flavor.id} aria-hidden="true">
            {hasSources(flavor.ambienceImage) && <ResponsiveImage image={flavor.ambienceImage} sizes="100vw" />}
          </div>
          {hasSources(flavor.canImage) ? (
            <ResponsiveImage image={flavor.canImage} sizes="(min-width: 64rem) 24rem, 50vw" className={styles.can} />
          ) : (
            <CanFallback alt={flavor.canImage.alt} label={flavor.name} className={styles.can} />
          )}
        </m.div>
      </AnimatePresence>
    </div>
  );
}
