# INDEX — Floristeria Les Flors

## Descripció del projecte

Landing page d'una sola pàgina per a la **Floristeria Les Flors**, una floristeria de barri a
**Granollers (Catalunya)**. Públic local. Text en **català** amb selector per canviar a
**castellà** (CAT/ES). Objectiu: captar l'atenció i mostrar el catàleg de serveis.

- **Stack:** Astro + Tailwind CSS v4.
- **Animació d'intro:** pluja de pètals amb `<canvas>` + JavaScript vanilla (sense three.js).
- **Sensació:** càlida, elegant, poca llum. Fons fosc, acents daurats, flors en vermell profund
  i blanc crema. Gens de rosa pastel.
- Vegeu [[DECISIONS]] per a la paleta i les decisions tècniques.

## Taula de tasques

| Tasca | Estat | Agent | Fitxers afectats | Actualitzat |
| ----- | ----- | ----- | ---------------- | ----------- |
| [[estructura-base]] | ✅ fet | agent-A | `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `src/styles/global.css`, `src/layouts/Layout.astro`, `src/data/site.ts` | 2026-06-13 |
| [[i18n-cat-es]] | ✅ fet | agent-A | `src/data/i18n.ts`, `src/scripts/i18n-client.ts`, `src/components/LangSwitcher.astro` | 2026-06-13 |
| [[animacio-petals]] | ✅ fet | agent-A | `src/components/IntroAnimation.astro`, `src/scripts/intro.ts`, `src/components/Logo.astro` | 2026-06-13 |
| [[header-nav]] | ✅ fet | agent-A | `src/components/Header.astro` | 2026-06-13 |
| [[hero-carousel]] | ✅ fet | agent-A | `src/components/Hero.astro`, `src/scripts/carousel.ts`, `src/data/hero.ts` | 2026-06-13 |
| [[cataleg-serveis]] | ✅ fet | agent-A | `src/components/Services.astro`, `src/scripts/services.ts`, `src/data/services.ts` | 2026-06-13 |
| [[footer-contacte]] | ✅ fet | agent-A | `src/components/About.astro`, `src/components/Footer.astro` | 2026-06-13 |
| [[seo-local]] | ✅ fet | agent-A | `src/layouts/Layout.astro`, `src/pages/index.astro` | 2026-06-13 |
| [[poliment-qa]] | ✅ fet | agent-B | `src/layouts/Layout.astro`, `src/styles/global.css`, `src/scripts/services.ts`, `src/components/IntroAnimation.astro`, `src/pages/robots.txt.ts`, `src/pages/sitemap.xml.ts` | 2026-06-14 |
| [[hero-floral-cinematic]] | ✅ fet | agent-B | `src/components/FloralDecor.astro`, `src/scripts/ambient.ts`, `src/scripts/reveal.ts`, `src/components/Hero.astro`, `src/styles/global.css`, `src/layouts/Layout.astro`, `src/components/About.astro`, `src/components/Services.astro` | 2026-06-14 |

## Com continuar

Llegiu primer aquest tauler i [[DECISIONS]]. Trieu una tasca `🔲 pendent`, marqueu-la
`🔄 en curs` amb el vostre agent i l'hora, i seguiu les regles de [[README]].
