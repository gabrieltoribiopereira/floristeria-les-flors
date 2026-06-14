/**
 * Aparició suau de seccions en fer scroll (IntersectionObserver).
 * Els elements amb `data-reveal` apareixen (fade + lliscament amunt) en entrar a la
 * vista. La classe `.js` a <html> els amaga d'inici només quan hi ha JS (vegeu
 * global.css), de manera que SENSE JS es veuen igualment (millora progressiva).
 * Amb `prefers-reduced-motion: reduce` es mostren directament, sense animació.
 */
const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (els.length) {
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
    els.forEach((el) => io.observe(el));
  }
}
