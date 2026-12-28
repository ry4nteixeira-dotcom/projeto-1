import { useEffect, useMemo } from 'react';
import { sectionsFor } from './content/release';
import type { SectionId } from './content/types';
import { useActiveSection } from './hooks/useActiveSection';
import { Footer } from './layout/Footer';
import { MenuDialog } from './layout/MenuDialog';
import { SiteNav } from './layout/SiteNav';
import { SkipLink } from './layout/SkipLink';
import { FinalExperience } from './sections/FinalExperience/FinalExperience';
import { Flavors } from './sections/Flavors/Flavors';
import { Hero } from './sections/Hero/Hero';
import { Lifestyle } from './sections/Lifestyle/Lifestyle';
import { Manifesto } from './sections/Manifesto/Manifesto';
import { ProductExperience } from './sections/ProductExperience/ProductExperience';

const views: Record<SectionId, (props: { readonly title: string }) => React.ReactNode> = {
  inicio: Hero,
  manifesto: Manifesto,
  sabores: Flavors,
  lata: ProductExperience,
  universo: Lifestyle,
  final: FinalExperience,
};

const published = sectionsFor(import.meta.env.MODE);

export function App() {
  const ids = useMemo(() => published.map((section) => section.id), []);
  const active = useActiveSection(ids);

  // O salto nativo ocorre antes de o React renderizar; repetido após a montagem.
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, []);

  useEffect(() => {
    if (active) document.documentElement.dataset['activeSection'] = active;
  }, [active]);

  return (
    <>
      <SkipLink />
      <SiteNav />
      <MenuDialog />
      <main id="conteudo" tabIndex={-1}>
        {published.map(({ id, title }) => {
          const View = views[id];
          return <View key={id} title={title} />;
        })}
      </main>
      <Footer />
    </>
  );
}
