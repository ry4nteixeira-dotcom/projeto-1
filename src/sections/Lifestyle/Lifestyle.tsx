import { useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { SectionShell } from '../../components/SectionShell';
import styles from './Lifestyle.module.css';
import { Scene } from './Scene';
import { universes } from './universe';
import { useUniverseMotion } from './useUniverseMotion';

export function Lifestyle({ title }: { readonly title: string }) {
  const { track, ...motion } = useUniverseMotion();
  // O título se alarga enquanto a primeira cena vem subindo.
  const stretch = useTransform(motion.entry, [0, 0.75], motion.lively ? [0.55, 1] : [1, 1]);

  return (
    <SectionShell
      id="universo"
      className={styles.lifestyle}
      titleClassName={styles.title}
      title={
        <m.span className={styles.titleLayer} style={{ scaleX: stretch }}>
          {title}
        </m.span>
      }
    >
      <div ref={track} data-track="">
        {universes.map((universe, index) => (
          <Scene key={universe.id} universe={universe} index={index} motion={motion} />
        ))}
      </div>
    </SectionShell>
  );
}
