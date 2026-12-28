import type { ProductDetail } from '../../content/types';
import styles from './ProductExperience.module.css';

interface HotspotsProps {
  readonly details: readonly ProductDetail[];
  readonly openId: string | null;
  readonly onToggle: (id: string) => void;
}

export function Hotspots({ details, openId, onToggle }: HotspotsProps) {
  return details.map((detail, index) => (
    <button
      key={detail.id}
      type="button"
      data-pulse=""
      className={styles.point}
      style={{ left: `${detail.hotspot.x}%`, top: `${detail.hotspot.y}%` }}
      aria-expanded={openId === detail.id}
      aria-controls="detalhe-aberto"
      aria-label={`${index + 1}. ${detail.title}`}
      onClick={() => onToggle(detail.id)}
    >
      <span aria-hidden="true">{index + 1}</span>
    </button>
  ));
}
