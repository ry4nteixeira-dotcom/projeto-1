import * as m from 'motion/react-m';
import { useState } from 'react';
import { ResponsiveImage } from '../../components/ResponsiveImage';
import { SectionShell } from '../../components/SectionShell';
import { imageSources } from '../../content/cans';
import styles from './Lifestyle.module.css';
import { universes } from './universe';
import { useUniverseMotion } from './useUniverseMotion';

export function Lifestyle({ title }: { readonly title: string }) {
  const { ref, offsets } = useUniverseMotion();
  const [active, setActive] = useState<string | null>(null);

  return (
    <SectionShell ref={ref} id="universo" title={title} className={styles.lifestyle} titleClassName={styles.title}>
      <div className={styles.mosaic}>
        {universes.map((universe, index) => (
          <m.article key={universe.id} className={styles.item} style={{ y: offsets[index as 0 | 1 | 2] }}>
            <button
              type="button"
              className={styles.tile}
              data-universe={universe.id}
              aria-pressed={active === universe.id}
              aria-label={`Destacar ${universe.title}`}
              onClick={() => setActive(active === universe.id ? null : universe.id)}
            >
              <ResponsiveImage
                image={{ src: imageSources(`universo-${universe.id}`, [480, 800, 960]), width: 960, height: 1200, alt: '', dominantColor: '#0b0b12' }}
                sizes="(min-width: 48rem) 33vw, 85vw"
                className={styles.art}
              />
            </button>
            <span role="img" aria-label={universe.alt} className="visually-hidden" />
            <h3>{universe.title}</h3>
            <p>{universe.text}</p>
          </m.article>
        ))}
      </div>
    </SectionShell>
  );
}
