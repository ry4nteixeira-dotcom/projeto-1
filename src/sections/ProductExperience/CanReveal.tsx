import { useEffect, useRef, useState } from 'react';
import { ResponsiveImage } from '../../components/ResponsiveImage';
import { brand } from '../../content/brand';
import { canAsset } from '../../content/cans';
import { useMotionState } from '../../motion/motionContext';
import styles from './CanReveal.module.css';
import { startReveal } from './reveal';

const captions = ['Uma lata.', 'Uma linha.', brand.slogan];
const still = canAsset('can-hero', `Lata de ${brand.name} envolta pela linha de energia`);

/** Economia de dados pedida pelo visitante: os 60 quadros não são baixados. */
const savesData = (): boolean =>
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

export function CanReveal() {
  const { reducedMotion, motionPaused } = useMotionState();
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  // `sequence` decide a altura; `animate`, o que se desenha. Pausar não encolhe a página.
  const sequence = !reducedMotion && !failed && !savesData();
  const animate = sequence && !motionPaused;
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!animate || !root.current || !canvas.current) return undefined;
    const stop = startReveal(root.current, canvas.current, {
      onReady: () => setReady(true),
      onError: () => setFailed(true),
    });
    return () => {
      stop();
      setReady(false);
    };
  }, [animate]);

  return (
    <div ref={root} className={styles.reveal} data-reveal="" data-animated={sequence}>
      <div className={styles.stage}>
        <div className={styles.rows} aria-hidden="true">
          <span data-row="1">{`${brand.name} `.repeat(6)}</span>
          <span data-row="2">{`${brand.name} `.repeat(6)}</span>
        </div>
        <span className={styles.glow} data-glow="" aria-hidden="true" />
        {animate && (
          <canvas
            ref={canvas}
            className={styles.can}
            style={ready ? undefined : { visibility: 'hidden' }}
            width="540"
            height="1080"
            role="img"
            aria-label={`Lata de ${brand.name} girando enquanto a página rola`}
          />
        )}
        {/* Lata parada: sem movimento, pausado ou enquanto os quadros não chegam. */}
        {!(animate && ready) && <ResponsiveImage image={still} sizes="(min-width: 48rem) 24rem, 60vw" className={styles.can} />}
        {(animate ? captions : [brand.slogan]).map((caption) => (
          <p key={caption} className={styles.caption} data-caption="">
            {caption}
          </p>
        ))}
      </div>
    </div>
  );
}
