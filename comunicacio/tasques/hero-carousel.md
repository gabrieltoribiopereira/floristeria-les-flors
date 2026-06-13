# hero-carousel

## Objectiu
Hero a pantalla completa amb carrusel de fons en cross-fade suau cada ~5 s, titular elegant i botó
principal «Serveis». Imatges = placeholders d'alta resolució clarament marcats.

## Fitxers que toca
- `src/components/Hero.astro`
- `src/scripts/carousel.ts`
- `src/data/hero.ts` — array de slides (fàcil d'editar / substituir per fotos reals).

## Decisions
- Cross-fade amb opacitat via JS cada 5 s; amb `prefers-reduced-motion` es mostra una slide fixa.
- Placeholders amb degradat càlid + etiqueta «Substituir per foto real» (vegeu [[DECISIONS]] · D5).
- El botó «Serveis» desplega el catàleg ([[cataleg-serveis]]).

## Log
- 2026-06-13 — agent-A — Hero a pantalla completa amb carrusel cross-fade, titular i CTA. Slides
  com a placeholders editables a `hero.ts`. Tasca ✅ fet.
