import * as m from 'motion/react-m';
import { useRef } from 'react';
import { FlavorLink } from '../../components/FlavorLink';
import { ResponsiveImage } from '../../components/ResponsiveImage';
import { Button } from '../../components/Button';
import { Reveal } from '../../components/Reveal';
import { SectionShell } from '../../components/SectionShell';
import { brand } from '../../content/brand';
import { flavors } from '../../content/flavors';
import { useMotionState } from '../../motion/motionContext';
import { spring } from '../../motion/tokens';
import styles from './FinalExperience.module.css';
import { LimitLine } from './LimitLine';

export function FinalExperience({ title }: { readonly title: string }) {
  const ref = useRef<HTMLElement>(null);
  const { reducedMotion, motionPaused } = useMotionState();
  const still = reducedMotion || motionPaused;

  return (
    <SectionShell ref={ref} id="final" title={title} className={styles.final} titleClassName="visually-hidden">
      <p className={styles.slogan}>{brand.slogan}</p>
      {/* A linha completa, lado a lado: cada lata volta ao seu sabor. */}
      <ul className={styles.lineup}>
        {flavors.map((flavor, index) => (
          // As três latas saltam em sequência quando o encerramento chega.
          <m.li
            key={flavor.id}
            initial={still ? false : { y: 90, rotate: (index - 1) * 14 }}
            whileInView={{ y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ ...spring.object, delay: index * 0.1 }}
          >
            <FlavorLink className={styles.pick} flavorId={flavor.id} aria-label={`Ver o sabor ${flavor.name}`}>
              <span className={styles.float} data-float="">
                <ResponsiveImage image={{ ...flavor.canImage, alt: '' }} sizes="(min-width: 64rem) 16rem, 34vw" className={styles.can} />
              </span>
            </FlavorLink>
          </m.li>
        ))}
      </ul>
      <div className={styles.line}>
        <LimitLine target={ref} />
      </div>
      <Reveal className={styles.actions} delay={80}>
        <Button href="#sabores">Rever sabores</Button>
        <Button href="#inicio" variant="outline">
          Voltar ao início
        </Button>
      </Reveal>
    </SectionShell>
  );
}
