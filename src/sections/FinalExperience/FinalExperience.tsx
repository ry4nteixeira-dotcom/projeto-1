import { Button } from '../../components/Button';
import { SectionShell } from '../../components/SectionShell';
import { brand } from '../../content/brand';
import { CanFallback } from '../Hero/CanFallback';
import styles from './FinalExperience.module.css';

export function FinalExperience({ title }: { readonly title: string }) {
  return (
    <SectionShell id="final" title={title} className={styles.final} titleClassName="visually-hidden">
      <p className={styles.slogan}>{brand.slogan}</p>
      <CanFallback className={styles.can} />
      <div className={styles.actions}>
        <Button href="#sabores">Rever sabores</Button>
        <Button href="#inicio" variant="outline">
          Voltar ao início
        </Button>
      </div>
    </SectionShell>
  );
}
