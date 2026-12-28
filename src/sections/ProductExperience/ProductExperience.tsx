import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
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
  const frame = useRef<HTMLDivElement>(null);
  const variants = useProductMotion();
  const open = productDetails.find((detail) => detail.id === openId);
  const toggle = (id: string) => setOpenId(id === openId ? null : id);

  // Aberto pela ficha: em tela estreita a lata está acima, então ela volta à vista.
  const toggleFromList = (id: string) => {
    toggle(id);
    if (id !== openId) frame.current?.scrollIntoView({ block: 'nearest' });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') setOpenId(null);
  };

  return (
    <SectionShell id="lata" title={title} className={styles.product} titleClassName={styles.title}>
      <CanReveal />
      <div className={styles.bench} onKeyDown={onKeyDown}>
        <div className={styles.object}>
          <div ref={frame} className={styles.frame}>
            <ResponsiveImage image={front} sizes="(min-width: 64rem) 40vh, 16rem" className={styles.can} />
            {/* Foco de luz no detalhe aberto: o resto da lata escurece. */}
            {open && (
              <span
                className={styles.spotlight}
                data-spotlight=""
                aria-hidden="true"
                style={{ '--x': `${open.hotspot.x}%`, '--y': `${open.hotspot.y}%` } as CSSProperties}
              />
            )}
            <Hotspots details={productDetails} openId={openId} onToggle={toggle} />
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
                <h3>
                  <button type="button" aria-pressed={detail.id === openId} onClick={() => toggleFromList(detail.id)}>
                    {detail.title}
                  </button>
                </h3>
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
