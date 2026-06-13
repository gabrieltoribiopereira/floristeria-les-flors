# seo-local

## Objectiu
SEO local i rendiment: meta tags, Open Graph, dades estructurades `LocalBusiness`/`Florist` amb
adreça, telèfon i horari de Granollers, i muntatge final de la pàgina `index.astro`.

## Fitxers que toca
- `src/layouts/Layout.astro` — `<head>`, meta, OG, JSON-LD.
- `src/pages/index.astro` — composició de totes les seccions.

## Decisions
- JSON-LD `Florist` amb `address`, `telephone`, `openingHoursSpecification`, `areaServed`
  = Granollers.
- Una sola URL (selector CAT/ES al client), per tant sense `hreflang`.
- Optimitzacions de rendiment: HTML estàtic, scripts diferits, canvas limitat ([[animacio-petals]]).

## Log
- 2026-06-13 — agent-A — Afegit `<head>` complet amb meta/OG i JSON-LD de negoci local; muntada
  `index.astro` amb totes les seccions. Tasca ✅ fet.
