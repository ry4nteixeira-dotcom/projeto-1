import * as m from 'motion/react-m';
import { Button } from '../../components/Button';
import { Can3D } from '../../components/can3d/Can3D';
import { SectionShell } from '../../components/SectionShell';
import { brand } from '../../content/brand';
import { canAsset } from '../../content/cans';
import { useMotionState } from '../../motion/motionContext';
import { spring } from '../../motion/tokens';
import styles from './Hero.module.css';
import { useHeroEntrance } from './useHeroEntrance';
import { useHeroParallax } from './useHeroParallax';

const can = canAsset('can-hero', `Lata de ${brand.name} envolta pela linha de energia`);

export function Hero() {
  const enter = useHeroEntrance();
  const { reducedMotion } = useMotionState();
  const { ref, titleY, echoX, canY, canRotate, canX, canSpin, onPointerMove, rest } = useHeroParallax();

  return (
    <SectionShell
      ref={ref}
      id="inicio"
      level={1}
      className={styles.hero}
      titleClassName={styles.title}
      title={
        <m.span data-motion className={styles.titleLayer} style={{ y: titleY }}>
          {/* O nome é lido uma vez; as letras desenhadas são geradas por CSS. */}
          <span className="visually-hidden">{brand.name}</span>
          <span className={styles.letters} aria-hidden="true">
            {Array.from(brand.name, (letter, index) => (
              <m.span
                key={index}
                data-motion
                data-letter={letter}
                className={styles.letter}
                initial={reducedMotion ? false : { y: '0.42em', rotate: 9 }}
                animate={{ y: '0em', rotate: 0 }}
                transition={{ ...spring.object, delay: index * 0.07 }}
              />
            ))}
          </span>
        </m.span>
      }
    >
      <div className={styles.echo} aria-hidden="true">
        <m.span data-motion style={{ x: echoX }}>
          <span data-drift="">{`${brand.name} `.repeat(6)}</span>
        </m.span>
      </div>
      <span className={styles.glow} data-breathe="" aria-hidden="true" />
      <div className={styles.stage} onPointerMove={onPointerMove} onPointerDown={onPointerMove} onPointerLeave={rest} onPointerUp={rest} onPointerCancel={rest}>
        <m.div data-motion className={styles.layer} style={{ y: canY }}>
          <m.div data-motion className={styles.layer} {...enter(96, 80)}>
            <m.div data-motion data-float="" className={styles.layer} style={{ rotate: canRotate, x: canX }}>
              <Can3D
                image={can}
                priority
                sizes="(min-width: 64rem) 24rem, 56vw"
                className={styles.can}
                label="linha"
                accent="#FF5A1F"
                scrollSpin={canSpin}
              />
            </m.div>
          </m.div>
        </m.div>
      </div>
      <m.div data-motion className={styles.call} {...enter(32, 160)}>
        <p className={styles.slogan}>{brand.slogan}</p>
        <div className={styles.action}>
          <p className={styles.descriptor}>{brand.descriptor}</p>
          <Button href="#sabores">Ver os sabores</Button>
        </div>
      </m.div>
    </SectionShell>
  );
}
