# i18n-cat-es

## Objectiu
Tots els textos en català per defecte, amb selector CAT/ES que els intercanvia al client i recorda
la preferència.

## Fitxers que toca
- `src/data/i18n.ts` — diccionari de textos (claus planes `seccio.clau`) en `ca` i `es`.
- `src/scripts/i18n-client.ts` — script que aplica l'idioma als elements `[data-i18n]`.
- `src/components/LangSwitcher.astro` — botons CAT/ES.

## Decisions
- Render inicial en català; intercanvi al client per `data-i18n` (vegeu [[DECISIONS]] · D4).
- Preferència desada a `localStorage` (`lesflors-lang`).
- El diccionari es serialitza a un `<script type="application/json">` perquè el client el llegeixi.

## Log
- 2026-06-13 — agent-A — Diccionari `ca`/`es` complet (nav, hero, sobre, serveis, footer), script
  de client i selector. Tasca ✅ fet.
