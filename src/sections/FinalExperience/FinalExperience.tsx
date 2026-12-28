import { useRef } from 'react';
import { ResponsiveImage } from '../../components/ResponsiveImage';
import { canAsset } from '../../content/cans';
import { Button } from '../../components/Button';
import { Reveal } from '../../components/Reveal';
import { SectionShell } from '../../components/SectionShell';
import { brand } from '../../content/brand';
import styles from './FinalExperience.module.css';
import { LimitLine } from './LimitLine';

const can = canAsset('can-hero', `Lata de ${brand.name}`);

export function FinalExperience({ title }: { readonly title: string }) {
  const ref = useRef<HTMLElement>(null);

  return (
    <SectionShell ref={ref} id="final" title={title} className={styles.final} titleClassName="visually-hidden">
      <p className={styles.slogan}>{brand.slogan}</p>
      <ResponsiveImage image={can} sizes="16rem" className={styles.can} />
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
