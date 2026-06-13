# estructura-base

## Objectiu
Bastir l'esquelet del projecte Astro + Tailwind v4: configuració, paleta de color com a tema,
tipografies, layout base i dades del lloc.

## Fitxers que toca
- `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`
- `src/styles/global.css` (import de Tailwind + `@theme` amb la paleta)
- `src/layouts/Layout.astro`
- `src/data/site.ts`

## Decisions
- Tailwind v4 amb `@tailwindcss/vite` i tema definit a CSS (vegeu [[DECISIONS]] · D1, D2).
- Tipografies: serif elegant per a títols (Cormorant Garamond), sans per al cos.
- Paleta exposada com a utilitats: `bg-fons`, `text-or`, `bg-granate`, etc.

## Log
- 2026-06-13 — agent-A — Creada l'estructura de carpetes, configs, `global.css` amb la paleta i
  `Layout.astro` base. Dades de contacte a `site.ts`. Tasca ✅ fet.
