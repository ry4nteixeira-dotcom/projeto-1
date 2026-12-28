import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { useState, type KeyboardEvent } from 'react';
import { Reveal } from '../../components/Reveal';
import { SectionShell } from '../../components/SectionShell';
import { ResponsiveImage } from '../../components/ResponsiveImage';
import { brand } from '../../content/brand';
import { canAsset } from '../../content/cans';
import { productDetails } from '../../content/product';
import { CanReveal } from './CanReveal';
import { Hotspots } from './Hotspots';
import styles from './ProductExperience.module.css';
import { useProductMotion } from './useProductMotion';

const front = canAsset('can-front', `Vista de frente da lata de ${brand.name}`);

export function ProductExperience({ title }: { readonly title: string }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const variants = useProductMotion();
  const open = productDetails.find((detail) => detail.id === openId);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') setOpenId(null);
  };

  return (
    <SectionShell id="lata" title={title} className={styles.product} titleClassName={styles.title}>
      <CanReveal />
      <div className={styles.bench} onKeyDown={onKeyDown}>
        <div className={styles.object}>
          <div className={styles.frame}>
            <ResponsiveImage image={front} sizes="(min-width: 64rem) 36vh, 16rem" className={styles.can} />
            <Hotspots details={productDetails} openId={openId} onToggle={(id) => setOpenId(id === openId ? null : id)} />
            <div id="detalhe-aberto" aria-live="polite">
              <AnimatePresence>
                {open && (
                  <m.div
                    key={open.id}
                    data-testid="detail-panel"
                    className={styles.panel}
                    style={{ top: `${open.hotspot.y}%`, transformOrigin: `${open.hotspot.x}% 0` }}
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    <p className={styles.panelTitle}>{open.title}</p>
                    <p>{open.description}</p>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
        <Reveal>
          <ol className={styles.list} aria-label="Detalhes da lata">
            {productDetails.map((detail) => (
              <li key={detail.id} data-open={detail.id === openId}>
                <h3>{detail.title}</h3>
                <p>{detail.description}</p>
              </li>
            ))}
          </ol>
          <p className={styles.note}>Produto conceitual. {brand.fictionNotice}</p>
        </Reveal>
      </div>
    </SectionShell>
  );
}
