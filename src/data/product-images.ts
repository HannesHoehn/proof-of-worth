// Zuordnung Produkt-Slug -> Foto in public/produkte/.
// Ohne Eintrag zeigt die Seite die SVG-Illustration (ProductIllustration.astro).
// Neues Foto: Datei nach public/produkte/ legen und hier einen Eintrag ergänzen.
export type ProductImage = {
  /** Dateiname in public/produkte/ */
  file: string;
  /** Alt-Text pro Sprache */
  alt: { de: string; en: string };
  /** Optional: Quelle/Urheber, falls die Lizenz eine Nennung verlangt */
  credit?: string;
};

export const productImages: Record<string, ProductImage> = {
  'leatherman-multitool': {
    file: 'Leatherman.jpeg',
    alt: {
      de: 'Leatherman Multitool',
      en: 'Leatherman multitool',
    },
  },
};

export function getProductImage(slug: string): ProductImage | undefined {
  return productImages[slug];
}
