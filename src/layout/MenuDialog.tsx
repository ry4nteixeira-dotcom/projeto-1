import { useEffect, useRef } from 'react';
import type { Section } from '../content/types';
import { focusSection } from '../hooks/useHashScroll';
import styles from './MenuDialog.module.css';

interface MenuDialogProps {
  readonly sections: readonly Section[];
  readonly active: string | undefined;
  readonly open: boolean;
  readonly onClose: () => void;
}

/** `<dialog>` modal: o navegador cuida do Esc, do foco preso e da devolução ao botão. */
export function MenuDialog({ sections, active, open, onClose }: MenuDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const destination = useRef<string | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const onClosed = () => {
    const id = destination.current;
    destination.current = null;
    // Depois da devolução nativa do foco ao botão, o destino assume.
    if (id) requestAnimationFrame(() => focusSection(id));
    onClose();
  };

  return (
    <dialog ref={ref} className={styles.dialog} aria-label="Menu" onClose={onClosed}>
      <button type="button" className={styles.close} onClick={() => ref.current?.close()}>
        Fechar
      </button>
      <ul className={styles.links}>
        {sections.map(({ id, navLabel }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={id === active ? 'location' : undefined}
              onClick={() => {
                destination.current = id;
                ref.current?.close();
              }}
            >
              {navLabel}
            </a>
          </li>
        ))}
      </ul>
    </dialog>
  );
}
