/**
 * Slides del carrusel del hero
 * ----------------------------
 * Cada slide és una imatge de fons a pantalla completa que es va alternant en
 * cross-fade cada ~5 s.
 *
 * MENTRE NO HI HAGI FOTOS REALS: deixa `image` buit i es mostrarà un placeholder
 * clarament marcat amb el degradat de la marca.
 *
 * QUAN TINGUIS LES FOTOS: posa-les a `public/images/` (recomanat 1920×1080 o més,
 * optimitzades) i indica la ruta a `image`, p. ex. image: '/images/hero-1.jpg'.
 */

export interface HeroSlide {
  id: string;
  /** Ruta a la foto real dins public/ (deixa-ho buit per usar el placeholder). */
  image?: string;
  /** Text alternatiu de la imatge (accessibilitat). */
  alt: string;
}

export const heroSlides: HeroSlide[] = [
  { id: 'hero-1', image: '', alt: 'Ram de flors de temporada' },
  { id: 'hero-2', image: '', alt: 'Centre floral sobre taula de fusta' },
  { id: 'hero-3', image: '', alt: 'Detall de pètals vermells i flor crema' },
];
