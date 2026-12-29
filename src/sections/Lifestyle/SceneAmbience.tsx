import { useEffect, useRef, type CSSProperties } from 'react';
import styles from './Ambience.module.css';
import type { Universe } from './universe';

/** Posições fixas e espalhadas: o mesmo desenho em toda visita. */
const spread = (index: number, step: number): number => ((index * step) % 97) / 97;

const particles = (count: number) =>
  Array.from({ length: count }, (_, index) => (
    <i
      key={index}
      style={
        {
          '--x': `${spread(index + 1, 37) * 100}%`,
          '--y': `${spread(index + 3, 53) * 100}%`,
          '--size': `${2 + spread(index + 5, 29) * 6}px`,
          '--delay': `${-spread(index + 7, 41) * 9}s`,
        } as CSSProperties
      }
    />
  ));

/** "O último ônibus passando": rastros de longa exposição e postes que tremulam. */
function Street() {
  return (
    <>
      <span className={styles.lamps}>{particles(14)}</span>
      <span className={`${styles.trail} ${styles.windows}`} />
      <span className={`${styles.trail} ${styles.headlight}`} />
      <span className={`${styles.trail} ${styles.taillight}`} />
    </>
  );
}

/** "Grave no peito e luz cortando a fumaça": feixes varrendo e um equalizador. */
function Night() {
  return (
    <>
      {[0, 1, 2].map((beam) => (
        <span key={beam} className={styles.beam} style={{ '--beam': beam } as CSSProperties} />
      ))}
      <span className={styles.equalizer}>
        {Array.from({ length: 32 }, (_, index) => (
          <i
            key={index}
            style={
              {
                '--level': 0.25 + spread(index + 2, 31) * 0.75,
                '--beat': `${0.6 + spread(index + 4, 17) * 0.7}s`,
              } as CSSProperties
            }
          />
        ))}
      </span>
    </>
  );
}

const format = (elapsed: number): string => {
  const centiseconds = Math.floor(elapsed / 10);
  const two = (value: number) => String(value % 100).padStart(2, '0');
  return `${two(Math.floor(centiseconds / 6000))}:${two(Math.floor(centiseconds / 100) % 60)},${two(centiseconds)}`;
};

/** "Cronômetro aberto": conta o tempo real em que a cena esteve à vista. */
function Stopwatch({ running }: { readonly running: boolean }) {
  const output = useRef<HTMLSpanElement>(null);
  const elapsed = useRef(0);

  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      elapsed.current += Math.max(0, now - last);
      last = now;
      if (output.current) output.current.textContent = format(elapsed.current);
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [running]);

  return (
    <span ref={output} className={styles.stopwatch} data-stopwatch="">
      00:00,00
    </span>
  );
}

/** Decorativo: fora da árvore de acessibilidade e sem capturar o ponteiro. */
export function SceneAmbience({ id, running }: { readonly id: Universe['id']; readonly running: boolean }) {
  return (
    <div className={styles.ambience} aria-hidden="true">
      {id === 'rua' && <Street />}
      {id === 'noite' && <Night />}
      {id === 'treino' && (
        <>
          <span className={styles.chalk}>{particles(36)}</span>
          <Stopwatch running={running} />
        </>
      )}
    </div>
  );
}
