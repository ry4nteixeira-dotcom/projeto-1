import * as m from 'motion/react-m';
import { SectionShell } from '../../components/SectionShell';
import { frames } from './frames';
import styles from './Manifesto.module.css';
import { useFrameScroll, useStage } from './useManifestoScroll';

/** T03 (pista) e T04 (adesivo), decorativos. */
const art: readonly (string | null)[] = ['images/t03-pista.svg', 'images/t04-adesivo.svg', null, null];

function Frame({ text, index, staged }: { readonly text: string; readonly index: number; readonly staged: boolean }) {
  const { ref, textX, textY, artX } = useFrameScroll(staged);
  const image = art[index];

  return (
    <article ref={ref} className={styles.frame} data-tone={index}>
      <div className={styles.panel} {...(staged && { 'data-stage': 'sticky' })}>
        {image && (
          <m.img className={styles.art} src={`${import.meta.env.BASE_URL}${image}`} alt="" loading="lazy" style={{ x: artX }} />
        )}
        <m.p className={styles.text} data-frame="" style={{ x: textX, y: textY }}>
          {text}
        </m.p>
      </div>
    </article>
  );
}

export function Manifesto({ title }: { readonly title: string }) {
  const staged = useStage();

  return (
    <SectionShell id="manifesto" title={title} className={styles.manifesto} titleClassName="visually-hidden">
      {frames.map((text, index) => (
        <Frame key={text} text={text} index={index} staged={staged} />
      ))}
    </SectionShell>
  );
}
