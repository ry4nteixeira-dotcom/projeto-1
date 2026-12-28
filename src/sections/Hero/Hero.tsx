import * as m from 'motion/react-m';
import { Button } from '../../components/Button';
import { ResponsiveImage } from '../../components/ResponsiveImage';
import { SectionShell } from '../../components/SectionShell';
import { brand } from '../../content/brand';
import { canAsset } from '../../content/cans';
import styles from './Hero.module.css';
import { useHeroEntrance } from './useHeroEntrance';
import { useHeroParallax } from './useHeroParallax';

const can = canAsset('can-hero', `Lata de ${brand.name} envolta pela linha de energia`);

export function Hero() {
  const enter = useHeroEntrance();
  const { ref, titleY, echoX, canY, canRotate, canX, onPointerMove, rest } = useHeroParallax();

  return (
    <SectionShell
      ref={ref}
      id="inicio"
      level={1}
      className={styles.hero}
      titleClassName={styles.title}
      title={
        <m.span data-motion className={styles.titleLayer} style={{ y: titleY }}>
          <m.span data-motion className={styles.titleLayer} {...enter(64)}>
            {brand.name}
          </m.span>
        </m.span>
      }
    >
      <div className={styles.echo} aria-hidden="true">
        <m.span data-motion style={{ x: echoX }}>{`${brand.name} `.repeat(4)}</m.span>
      </div>
      <span className={styles.glow} aria-hidden="true" />
      <p className={styles.descriptor}>{brand.descriptor}</p>
      <div className={styles.stage} onPointerMove={onPointerMove} onPointerDown={onPointerMove} onPointerLeave={rest} onPointerUp={rest} onPointerCancel={rest}>
        <m.div data-motion className={styles.layer} style={{ y: canY }}>
          <m.div data-motion className={styles.layer} {...enter(96, 80)}>
            <m.div data-motion className={styles.layer} style={{ rotate: canRotate, x: canX }}>
              <ResponsiveImage image={can} priority sizes="(min-width: 64rem) 24rem, 56vw" className={styles.can} />
            </m.div>
          </m.div>
        </m.div>
      </div>
      <m.div data-motion className={styles.call} {...enter(32, 160)}>
        <p className={styles.slogan}>{brand.slogan}</p>
        <Button href="#sabores">Ver os sabores</Button>
      </m.div>
    </SectionShell>
  );
}
