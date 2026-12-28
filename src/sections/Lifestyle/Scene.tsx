import { useInView, useMotionValue, useMotionValueEvent, useSpring, useTransform, type MotionValue } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef, useState, type FocusEvent, type PointerEvent } from 'react';
import { FlavorLink } from '../../components/FlavorLink';
import { ResponsiveImage } from '../../components/ResponsiveImage';
import { imageSources } from '../../content/cans';
import { flavors } from '../../content/flavors';
import { boltClip, EDGE_PATH, edgeScale, PEAK } from './bolt';
import styles from './Lifestyle.module.css';
import { SceneAmbience } from './SceneAmbience';
import type { Universe } from './universe';
import type { UniverseMotion } from './useUniverseMotion';

const unit = (value: number): number => Math.min(1, Math.max(0, value));

interface LetterProps {
  readonly letter: string;
  readonly index: number;
  readonly enter: MotionValue<number>;
  readonly moving: boolean;
}

/** As letras do lugar sobem uma a uma enquanto a cena assenta. */
function Letter({ letter, index, enter, moving }: LetterProps) {
  const y = useTransform(enter, [0.35 + index * 0.06, 0.75 + index * 0.05], moving ? ['105%', '0%'] : ['0%', '0%']);
  return <m.span className={styles.letter} data-letter={letter} style={{ y }} />;
}

interface SceneProps {
  readonly universe: Universe;
  readonly index: number;
  readonly motion: UniverseMotion;
}

export function Scene({ universe, index, motion: { stacked, lively, moving, entry, progress } }: SceneProps) {
  const flavor = flavors.find((item) => item.id === universe.flavorId) ?? flavors[0];
  const ref = useRef<HTMLElement>(null);
  const [pressed, setPressed] = useState(false);
  // Cores do sabor da cena, para o link.
  const tone: Record<string, string> = { '--scene-bg': flavor.palette.bg, '--scene-fg': flavor.palette.fg };

  const enter = useTransform([entry, progress], ([first = 0, rest = 0]: number[]) =>
    index === 0 ? first : unit(rest * 2 - (index - 1)),
  );
  const covered = useTransform(progress, (value) => unit(value * 2 - index));

  const clipPath = useTransform(enter, (value) => (moving ? boltClip(value) : 'none'));
  const edge = useTransform(enter, (value) => (moving ? edgeScale(value) : 0));
  const edgeOpacity = useTransform(enter, (value) => (moving ? unit((1 - value) * 6) : 0));
  const zoom = useTransform(enter, [0, 1], moving ? [1.3, 1.04] : [1.04, 1.04]);
  const slide = useTransform(enter, [0, 1], moving ? [-90, 0] : [0, 0]);
  const scale = useTransform(covered, [0, 1], moving ? [1, 0.9] : [1, 1]);
  const dim = useTransform(covered, (value) => (moving ? value * 0.8 : 0));

  // Os laços só rodam na cena que está por cima.
  const inView = useInView(ref, { amount: 0.3 });
  const [buried, setBuried] = useState(false);
  useMotionValueEvent(covered, 'change', (value) => setBuried(value > 0.97));
  const live = inView && !(stacked && buried);

  // Ponteiro fino: a foto acompanha de leve. Em toque, a rolagem já dá o movimento.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 90, damping: 18 });
  const y = useSpring(pointerY, { stiffness: 90, damping: 18 });
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!lively || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - box.left) / box.width - 0.5) * -22);
    pointerY.set(((event.clientY - box.top) / box.height - 0.5) * -16);
  };
  const rest = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  // Teclado: uma cena coberta volta para a frente quando recebe o foco (WCAG 2.4.11).
  const onFocus = (event: FocusEvent<HTMLElement>) => {
    const scene = ref.current;
    const track = scene?.parentElement;
    if (!stacked || !scene || !track || !event.target.matches(':focus-visible')) return;
    const top = track.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(scene).top);
    window.scrollTo({ top: top + index * scene.offsetHeight, behavior: 'instant' });
  };

  return (
    <m.article
      ref={ref}
      className={styles.scene}
      data-scene={universe.id}
      {...(live && { 'data-live': '' })}
      {...(pressed && { 'data-energy': '' })}
      style={{ ...tone, clipPath }}
      onFocus={onFocus}
      onPointerMove={onPointerMove}
      onPointerLeave={rest}
    >
      <m.div className={styles.frame} style={{ scale }}>
        <div className={styles.media}>
          <button
            type="button"
            className={styles.tile}
            data-universe={universe.id}
            aria-pressed={pressed}
            aria-label={`Destacar ${universe.title}`}
            onClick={() => setPressed(!pressed)}
          >
            <span className={styles.photo}>
              <m.span className={styles.layer} style={{ x, y }}>
                <m.span className={styles.layer} style={{ scale: zoom }}>
                  <ResponsiveImage
                    image={{ src: imageSources(`universo-${universe.id}`, [480, 800, 960]), width: 960, height: 1200, alt: '', dominantColor: '#0b0b12' }}
                    sizes="(min-width: 48rem) and (min-aspect-ratio: 5/4) 50vw, 100vw"
                    className={styles.art}
                  />
                </m.span>
              </m.span>
            </span>
            <span className={styles.chip} aria-hidden="true">
              Destacar
            </span>
          </button>
        </div>
        <SceneAmbience id={universe.id} running={live && lively} />
        <span role="img" aria-label={universe.alt} className="visually-hidden" />
        <div className={styles.copy}>
          <m.h3 className={styles.word} style={{ x: slide }}>
            <span className="visually-hidden">{universe.title}</span>
            <span className={styles.letters} aria-hidden="true">
              {Array.from(universe.title, (letter, position) => (
                <Letter key={position} letter={letter} index={position} enter={enter} moving={moving} />
              ))}
            </span>
          </m.h3>
          <p>{universe.text}</p>
          <FlavorLink className={styles.taste} flavorId={flavor.id}>
            Ver o sabor {flavor.name}
          </FlavorLink>
        </div>
      </m.div>
      <m.span className={styles.dim} style={{ opacity: dim }} aria-hidden="true" />
      <m.svg
        className={styles.edge}
        viewBox={`0 ${-PEAK} 1440 118`}
        preserveAspectRatio="none"
        style={{ scaleY: edge, originY: 0, opacity: edgeOpacity }}
        aria-hidden="true"
      >
        <path d={EDGE_PATH} />
      </m.svg>
    </m.article>
  );
}
