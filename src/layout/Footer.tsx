import { brand } from '../content/brand';
import styles from './Footer.module.css';

/** Footer mínimo: assinatura e aviso. A navegação complementar chega na T083. */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.signature}>{brand.signature}</p>
      <p>{brand.fictionNotice}</p>
    </footer>
  );
}
