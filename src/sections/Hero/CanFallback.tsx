import { brand } from '../../content/brand';

interface CanFallbackProps {
  /** Nome acessível. Sem ele a lata é decorativa. */
  readonly alt?: string;
  readonly label?: string;
  readonly className?: string | undefined;
}

/** Desenho vetorial PROVISÓRIO da lata (1:2), original. Cores só por tokens. */
export function CanFallback({ alt, label, className }: CanFallbackProps) {
  const a11y = alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true };
  return (
    <svg viewBox="0 0 200 400" className={className} {...a11y}>
      <ellipse cx="100" cy="22" rx="70" ry="12" fill="var(--color-text-muted)" />
      <path d="M30 22 14 52v300l16 26c20 14 120 14 140 0l16-26V52L170 22c-20 14-120 14-140 0Z" fill="var(--color-surface)" stroke="var(--color-text)" strokeWidth="3" />
      <ellipse cx="100" cy="21" rx="54" ry="7" fill="var(--color-surface)" />
      <rect x="86" y="14" width="30" height="10" rx="5" fill="none" stroke="var(--color-text)" strokeWidth="3" />
      {/* Faixa da linha do limite, recortada no corpo. */}
      <path d="M16 244 184 140v26L16 270Z" fill="var(--color-accent)" />
      <path d="M40 60v282" stroke="var(--color-text)" strokeWidth="8" opacity="0.18" />
      <text transform="translate(78 342) rotate(-90)" fill="var(--color-text)" fontFamily="var(--font-display)" fontSize="100" fontWeight="900" textLength="282" lengthAdjust="spacingAndGlyphs" dominantBaseline="middle">
        {brand.name}
      </text>
      <text transform="translate(154 342) rotate(-90)" fill="var(--color-text-muted)" fontFamily="var(--font-body)" fontSize="17" fontWeight="600">
        {label ?? 'bebida conceitual'}
      </text>
    </svg>
  );
}
