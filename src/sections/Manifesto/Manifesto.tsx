import { useTransform, type MotionValue } from 'motion/react';
import * as m from 'motion/react-m';
import { Fragment } from 'react';
import { SectionShell } from '../../components/SectionShell';
import { FrameArt } from './FrameArt';
import { frames } from './frames';
import styles from './Manifesto.module.css';
import { useFrameScroll, useStage } from './useManifestoScroll';

/** Cada palavra sobe e endireita no seu próprio trecho da rolagem. */
function Word({ text, at, progress }: { readonly text: string; readonly at: number; readonly progress: MotionValue<number> }) {
  const range = [at * 0.5, at * 0.5 + 0.45];
  const y = useTransform(progress, range, ['0.7em', '0em']);
  const rotate = useTransform(progress, range, [8, 0]);
  return (
    <m.span data-word="" className={styles.word} style={{ y, rotate }}>
      {text}
    </m.span>
  );
}

function Frame({ text, index, staged }: { readonly text: string; readonly index: number; readonly staged: boolean }) {
  const { ref, textX, textY, artX, progress, words } = useFrameScroll(staged);
  const list = text.split(' ');

  return (
    <article ref={ref} className={styles.frame} data-tone={index}>
      <div className={styles.panel} {...(staged && { 'data-stage': 'sticky' })}>
        <FrameArt index={index} x={artX} progress={progress} light={words} />
        <m.p className={styles.text} data-frame="" style={{ x: textX, y: textY }}>
          {list.map((word, position) => (
            <Fragment key={position}>
              {position > 0 && ' '}
              <Word text={word} at={position / list.length} progress={words} />
            </Fragment>
          ))}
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
