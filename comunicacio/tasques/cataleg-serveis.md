# cataleg-serveis

## Objectiu
En prémer «Serveis», es desplega el catàleg complet: graella de categories (Rams, Centres florals,
Plantes, Esdeveniments i bodes, Decoració, Enviament a domicili), cada una amb targeta, placeholder
d'imatge i descripció breu. Fàcil d'afegir/treure categories editant un array.

## Fitxers que toca
- `src/components/Services.astro`
- `src/scripts/services.ts` — desplegament i scroll.
- `src/data/services.ts` — array de categories (id + icona).

## Decisions
- Les categories viuen a `services.ts`; els noms/descripcions a `i18n.ts` (`services.<id>.name/desc`)
  per ser bilingües (vegeu [[DECISIONS]] · D6, [[i18n-cat-es]]).
- Per defecte el catàleg es mostra obert (sense JS); el JS el col·lapsa i el botó el desplega
  (millora progressiva, [[DECISIONS]] · D7).
- Placeholders d'imatge marcats com a [[hero-carousel]].

## Log
- 2026-06-13 — agent-A — Graella de 6 categories des d'array, desplegament amb el botó del hero i
  des de la nav, placeholders editables. Tasca ✅ fet.
