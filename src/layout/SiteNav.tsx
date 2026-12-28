import * as m from 'motion/react-m';
import { useState } from 'react';
import { brand } from '../content/brand';
import type { Section } from '../content/types';
import { jumpFromKeyboard } from '../hooks/useHashScroll';
import { useSmoothScroll } from '../motion/useSmoothScroll';
import { MenuDialog } from './MenuDialog';
import { PauseButton } from './PauseButton';
import styles from './SiteNav.module.css';

interface SiteNavProps {
  readonly sections: readonly Section[];
  readonly active: string | undefined;
}

export function SiteNav({ sections, active }: SiteNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const first = sections[0];
  const scrollYProgress = useSmoothScroll();

  return (
    <header className={styles.header}>
      {first && (
        <a className={styles.home} href={`#${first.id}`} onClick={(event) => jumpFromKeyboard(event, first.id)}>
          <img src={`${import.meta.env.BASE_URL}images/l01-logo.svg`} alt={`${brand.name}, ir ao início`} width="480" height="120" />
        </a>
      )}
      <nav aria-label="Principal" className={styles.nav}>
        <ul className={styles.links}>
          {sections.map(({ id, navLabel }) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={id === active ? 'location' : undefined} onClick={(event) => jumpFromKeyboard(event, id)}>
                {navLabel}
              </a>
            </li>
          ))}
        </ul>
        <PauseButton />
        <button type="button" className={styles.menuButton} aria-haspopup="dialog" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
          Menu
        </button>
      </nav>
      {/* Orientação: quanto da página já passou. Segue a rolagem, sem movimento próprio. */}
      <m.span className={styles.progress} data-progress="" aria-hidden="true" style={{ scaleX: scrollYProgress }} />
      <MenuDialog sections={sections} active={active} open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
