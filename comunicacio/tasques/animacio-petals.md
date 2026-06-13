# animacio-petals

## Objectiu
Animació d'intro (un sol cop en carregar): pluja de pètals estilitzats (vermell carmesí i crema)
amb oscil·lació lateral durant ~2,5 s; després els pètals són atrets cap a la cantonada superior
esquerra i revelen el logo. Total < 3,5 s. Botó «saltar intro». Respecta `prefers-reduced-motion`.

## Fitxers que toca
- `src/components/IntroAnimation.astro` — overlay amb `<canvas>` i botó de saltar.
- `src/scripts/intro.ts` — lògica del canvas (partícules, fases, rendiment).
- `src/components/Logo.astro` — logo (marca floral SVG + tipografia) que es revela.

## Decisions
- Canvas 2D vanilla + `requestAnimationFrame`; `cancelAnimationFrame` en acabar (vegeu
  [[DECISIONS]] · D3).
- Partícules limitades segons amplada (mòbil ~28, escriptori ~70); `devicePixelRatio` ≤ 2.
- Fases: caiguda (2500 ms) → atracció (800 ms) → fade-out i revelat del logo.
- `prefers-reduced-motion`: se salta l'animació i es mostra el logo (vegeu [[DECISIONS]] · D7).

## Log
- 2026-06-13 — agent-A — Implementat el canvas amb pètals (forma bezier), oscil·lació tipus fulla,
  atracció amb easing i revelat del logo. Botó de saltar i reduced-motion. Tasca ✅ fet.
