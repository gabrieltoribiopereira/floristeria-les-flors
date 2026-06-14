# hero-floral-cinematic

## Objectiu
Aplicar a la pàgina l'estètica "cinematogràfica" de dues referències que va aportar el
propietari (fons fosc i elegant, flors d'alta resolució, atmosfera de poca llum amb brills
càlids i moviment subtil), **mantenint la paleta i l'harmonia** de la marca (granat, daurat,
crema; gens de rosa).

## Restricció important
No es poden generar ni enllaçar fotos/renders 3D externs (el brief ho prohibeix i no en tenim).
La solució aconsegueix el mateix "mood" amb mitjans **vectorials (SVG) + canvas**, que a més són
**alta resolució real** (nítids a qualsevol mida) i lleugers.

## Fitxers que toca
- `src/components/FloralDecor.astro` — NOU. Franja de flors silvestres SVG que creixen des de la
  base del hero i es gronxen (paleta de la marca, flors vermelles i cremes amb halo daurat).
- `src/components/FloralCenterpiece.astro` — NOU. Centre floral PROTAGONISTA (roses, flors crema,
  fulles, brots i cristalls daurats) que sura amb halo de llum i reflex inferior; estil "illa
  flotant" de la referència 1.
- `src/scripts/ambient.ts` — NOU. Pol·len/pols daurat surant al hero (canvas amb sprite
  precalculat; densitat limitada; pausa fora de vista i amb la pestanya amagada; reduced-motion).
- `src/scripts/reveal.ts` — NOU. Aparició suau de seccions en scroll (IntersectionObserver).
- `src/components/Hero.astro` — llum clau que "respira", inclou FloralDecor i el canvas ambiental,
  i Ken Burns (zoom lent) a les slides.
- `src/styles/global.css` — estils de `data-reveal` (amagats només amb `.js`; visibles amb
  reduced-motion).
- `src/layouts/Layout.astro` — carrega `reveal.ts`.
- `src/components/About.astro`, `src/components/Services.astro` — marques `data-reveal`.

## Decisions
- Vegeu [[DECISIONS]] · D9 (estètica cinematogràfica amb SVG + canvas, paleta estricta).
- Tot additiu: si el propietari posa fotos reals al hero, les capes decoratives hi conviuen.

## Log
- 2026-06-14 — agent-B — Implementada la decoració floral vectorial animada, el pol·len al canvas,
  el Ken Burns i l'aparició en scroll. Build verificat (HTML i bundle). Tasca ✅ fet.
- 2026-06-14 — agent-B — Feedback del propietari: «centre floral gran» + «més intens». Afegit el
  centre floral protagonista amb reflex, més densitat a la franja (13 plantes), més pol·len i
  pètals que cauen al canvas, i un segon focus de llum. Build verificat.
- 2026-06-14 — agent-B — Verificat amb captures reals (chrome-headless-shell). Corregit un bug:
  el centre floral apareixia a dalt a l'esquerra i tallat perquè faltava `translate(260 250)` a
  l'arranjament. Després, a petició («més luxós»), ampliat el ram (6 roses, espigues florides per
  a alçada, més fulles/brots), cristalls daurats grans i visibles als costats, i reflex/halo més
  marcats. Comprovat a escriptori i mòbil.
