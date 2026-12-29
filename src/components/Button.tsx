import type { AnchorHTMLAttributes } from 'react';
import styles from './Button.module.css';

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  readonly href: string;
  readonly variant?: 'solid' | 'outline';
};

/** Chamada de ação. Todas levam a um destino, por isso é um link. */
export function Button({ variant = 'solid', className, ...props }: ButtonProps) {
  return <a {...props} className={[styles.button, styles[variant], className].filter(Boolean).join(' ')} />;
}
