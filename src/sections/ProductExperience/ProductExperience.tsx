import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { useState, type KeyboardEvent } from 'react';
import { SectionShell } from '../../components/SectionShell';
import { brand } from '../../content/brand';
import { productDetails } from '../../content/product';
import { CanFallback } from '../Hero/CanFallback';
import { Hotspots } from './Hotspots';
import styles from './ProductExperience.module.css';
import { useProductMotion } from './useProductMotion';

export function ProductExperience({ title }: { readonly title: string }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const variants = useProductMotion();
  const open = productDetails.find((detail) => detail.id === openId);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') setOpenId(null);
  };

  return (
    <SectionShell id="lata" title={title} className={styles.product} titleClassName={styles.title}>
      <div className={styles.bench} onKeyDown={onKeyDown}>
        <div className={styles.object}>
          <div className={styles.frame}>
            <CanFallback alt={`Vista de frente da lata de ${brand.name} (desenho provisório)`} className={styles.can} />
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
        <div>
          <ol className={styles.list} aria-label="Detalhes da lata">
            {productDetails.map((detail) => (
              <li key={detail.id} data-open={detail.id === openId}>
                <h3>{detail.title}</h3>
                <p>{detail.description}</p>
              </li>
            ))}
          </ol>
          <p className={styles.note}>Produto conceitual. {brand.fictionNotice}</p>
        </div>
      </div>
    </SectionShell>
  );
}
