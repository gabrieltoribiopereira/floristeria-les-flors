/**
 * Desplegament del catàleg de serveis
 * -----------------------------------
 * Millora progressiva: sense JS, el catàleg es mostra OBERT. Amb JS, el col·lapsem
 * d'inici i el botó «Serveis» (al hero i a la nav) el desplega amb un scroll suau.
 */
const section = document.getElementById('serveis');
const panel = document.querySelector<HTMLElement>('[data-services-panel]');
const triggers = document.querySelectorAll<HTMLElement>('[data-services-open]');
const collapseBtn = document.querySelector<HTMLElement>('[data-services-collapse]');

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const scrollBehavior: ScrollBehavior = reduce ? 'auto' : 'smooth';

if (panel) {
  // Estat inicial: col·lapsat. La classe `.js` al <html> (afegida abans del primer
  // pintat, vegeu Layout.astro) ja l'amaga via CSS, així evitem el "flash" del catàleg
  // obrint-se i tancant-se. Obrir/tancar = afegir/treure la classe `.is-open`.
  let open = false;

  const setExpanded = (v: boolean) =>
    triggers.forEach((t) => t.setAttribute('aria-expanded', String(v)));

  const openServices = () => {
    panel.classList.add('is-open');
    open = true;
    setExpanded(true);
    // re-dispara l'animació d'entrada de les targetes
    panel.classList.remove('animate-fade-up');
    void panel.offsetWidth; // reflow per reiniciar l'animació
    panel.classList.add('animate-fade-up');
    section?.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
  };

  const closeServices = () => {
    panel.classList.remove('is-open');
    open = false;
    setExpanded(false);
    section?.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
  };

  triggers.forEach((t) => {
    t.setAttribute('aria-expanded', 'false');
    t.addEventListener('click', (e) => {
      e.preventDefault();
      if (open) {
        section?.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
      } else {
        openServices();
      }
    });
  });

  collapseBtn?.addEventListener('click', closeServices);
}
