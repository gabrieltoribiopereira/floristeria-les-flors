/**
 * Carrusel del hero — cross-fade suau
 * -----------------------------------
 * Alterna les slides canviant la classe `is-active` (l'opacitat la fa el CSS).
 * Amb `prefers-reduced-motion` no fa res: es queda la primera slide fixa.
 */
const root = document.querySelector<HTMLElement>('[data-carousel]');

if (root) {
  const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-slide]'));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (slides.length > 1 && !reduce) {
    const INTERVAL = 5000; // ms entre slides
    let current = 0;

    setInterval(() => {
      slides[current].classList.remove('is-active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('is-active');
    }, INTERVAL);
  }
}
