/** Tipos do conteúdo estático (data-model.md). */

export interface Brand {
  readonly name: string;
  /** Provisório; definido só em brand.ts (FR-008). */
  readonly slogan: string;
  readonly descriptor: string;
  readonly signature: string;
  readonly fictionNotice: string;
}

export type SectionId = 'inicio' | 'manifesto' | 'sabores' | 'lata' | 'universo' | 'final';

export interface Section {
  readonly id: SectionId;
  readonly navLabel: string;
  readonly title: string;
}

export interface ImageCandidate {
  readonly url: string;
  readonly width: number;
}

export interface ImageSources {
  readonly avif: readonly ImageCandidate[];
  readonly webp: readonly ImageCandidate[];
}

export interface ImageAsset {
  readonly src: ImageSources;
  readonly width: number;
  readonly height: number;
  /** Vazio só em imagens decorativas. */
  readonly alt: string;
  readonly dominantColor: string;
  /** Recorte próprio para tela estreita, com dimensões próprias. */
  readonly narrow?: {
    readonly src: ImageSources;
    readonly width: number;
    readonly height: number;
  };
}

export interface Flavor {
  readonly id: string;
  readonly name: string;
  readonly sensory: string;
  readonly palette: {
    readonly bg: string;
    readonly fg: string;
    readonly accent: string;
  };
  readonly canImage: ImageAsset;
  readonly ambienceImage: ImageAsset;
}

export interface ProductDetail {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly view: string;
  /** Coordenadas em % da vista. */
  readonly hotspot: {
    readonly x: number;
    readonly y: number;
  };
}
