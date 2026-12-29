import { brand } from '../content/brand';
import type { Section } from '../content/types';
import styles from './Footer.module.css';

/** Só lista o que foi publicado no modo de build atual (release.ts). */
export function Footer({ sections }: { readonly sections: readonly Section[] }) {
  return (
    <footer className={styles.footer}>
      <img className={styles.logo} src={`${import.meta.env.BASE_URL}images/l01-logo.svg`} alt={brand.name} width="480" height="120" />
      <p className={styles.signature}>{brand.signature}</p>
      <nav aria-label="Rodapé">
        <ul className={styles.links}>
          {sections.map(({ id, navLabel }) => (
            <li key={id}>
              <a href={`#${id}`}>{navLabel}</a>
            </li>
          ))}
        </ul>
      </nav>
      <p>{brand.fictionNotice}</p>
    </footer>
  );
}
