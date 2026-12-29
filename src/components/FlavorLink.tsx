import type { AnchorHTMLAttributes } from 'react';
import { jumpFromKeyboard } from '../hooks/useHashScroll';
import { useFlavorSelection } from '../state/flavorContext';

type FlavorLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> & {
  readonly flavorId: string;
};

/** Escolhe o sabor e leva até ele. É um link: funciona como qualquer âncora. */
export function FlavorLink({ flavorId, ...props }: FlavorLinkProps) {
  const { selectFlavor } = useFlavorSelection();
  return (
    <a
      {...props}
      href="#sabores"
      onClick={(event) => {
        selectFlavor(flavorId);
        jumpFromKeyboard(event, 'sabores');
      }}
    />
  );
}
