import { SectionShell } from '../../components/SectionShell';
import styles from './Manifesto.module.css';

/** Texto aguarda revisão (GATE T058). Fora do build do MVP. */
export function Manifesto({ title }: { readonly title: string }) {
  return (
    <SectionShell id="manifesto" title={title} className={styles.manifesto}>
      <p>Seção em construção.</p>
    </SectionShell>
  );
}
