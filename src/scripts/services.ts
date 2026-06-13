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
  // Estat inicial: col·lapsat (només quan hi ha JS).
  panel.hidden = true;
  let open = false;

  const setExpanded = (v: boolean) =>
    triggers.forEach((t) => t.setAttribute('aria-expanded', String(v)));

  const openServices = () => {
    panel.hidden = false;
    open = true;
    setExpanded(true);
    // re-dispara l'animació d'entrada de les targetes
    panel.classList.remove('animate-fade-up');
    void panel.offsetWidth; // reflow per reiniciar l'animació
    panel.classList.add('animate-fade-up');
    section?.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
  };

  const closeServices = () => {
    panel.hidden = true;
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
