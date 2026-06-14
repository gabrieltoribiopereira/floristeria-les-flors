# poliment-qa

## Objectiu
Repàs de QA i poliment final sobre el projecte ja complet (les 8 tasques anteriors a ✅).
Verificar el build i la sortida, i resoldre tres detalls reals de qualitat:

1. **"Flash" del catàleg.** Amb `prefers-reduced-motion` no hi ha overlay d'intro que tapi
   la pàgina, i el catàleg de serveis es veia un instant OBERT abans que el JS el col·lapsés.
2. **Accessibilitat de l'intro.** L'overlay portava `aria-hidden="true"` però contenia el botó
   «saltar intro» (un control focusable amagat de la tecnologia d'assistència = incorrecte).
3. **SEO local.** Faltaven `robots.txt` i `sitemap.xml`.

## Fitxers que toca
- `src/layouts/Layout.astro` — script inline (`is:inline`) que afegeix la classe `.js` i fixa
  l'idioma desat abans del primer pintat; `<link rel="sitemap">`.
- `src/styles/global.css` — amb JS el catàleg arrenca col·lapsat (`.js [data-services-panel]:not(.is-open)`); sense JS, obert.
- `src/scripts/services.ts` — desplegament per classe `.is-open` en comptes de l'atribut `hidden`.
- `src/components/IntroAnimation.astro` — `aria-hidden` al `<canvas>` (decoratiu), no a l'overlay.
- `src/pages/robots.txt.ts`, `src/pages/sitemap.xml.ts` — generats des del `site` (font única).

## Decisions
- Vegeu [[DECISIONS]] · D8 (anti-flash i estat inicial del catàleg).
- robots i sitemap es generen des del `site` d'`astro.config.mjs`, no es codifiquen a mà.

## Verificació
- `npm run build` correcte. Paritat de claus i18n CA/ES: 44 = 44, cap traducció absent.
- A `dist/` es generen `robots.txt` i `sitemap.xml` amb el domini configurat.
- JSON-LD `Florist`, `canonical`, telèfon i WhatsApp correctes a la sortida.

## Log
- 2026-06-14 — agent-B — QA + poliment. Guard anti-flash, fix d'accessibilitat de l'intro i
  robots+sitemap. Build verificat. Tasca ✅ fet.
