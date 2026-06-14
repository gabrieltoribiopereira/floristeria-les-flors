# DECISIONS — registre de decisions tècniques

Registre de les decisions importants del projecte. Cada entrada enllaça amb les tasques
relacionades.

## D1 · Stack: Astro + Tailwind CSS v4

- **Decisió:** Astro (sortida estàtica) + Tailwind CSS v4 via el plugin `@tailwindcss/vite`.
- **Motiu:** Astro genera HTML estàtic molt lleuger (zero JS per defecte), ideal per a una
  landing ràpida i orientada a mòbil. Tailwind v4 permet definir el tema (paleta, tipografies)
  directament en CSS amb `@theme`, sense fitxer de config JS.
- Relacionada amb: [[estructura-base]].

## D2 · Paleta de color (estricta)

Extreta de la decoració real de la botiga. **No s'hi afegeixen tons rosa pastel.**

| Token | Hex | Ús |
| ----- | --- | -- |
| `granate` | `#7B1E2B` | vermell carmesí fosc principal |
| `granate-clar` | `#A52A35` | vermell carmesí secundari / pètals |
| `or` | `#C8A24B` | daurat ocre càlid, acents |
| `or-fosc` | `#9A7B30` | daurat fosc, vores i detalls |
| `fons` | `#2B1D16` | marró càlid fosc de fons |
| `crema` | `#F4ECE0` | blanc crema / os, text i pètals clars |

- Relacionada amb: [[estructura-base]], [[animacio-petals]].

## D3 · Animació d'intro amb canvas vanilla

- **Decisió:** `<canvas>` 2D + `requestAnimationFrame`, sense llibreries.
- **Fases:** (1) pluja de pètals ~2,5 s amb oscil·lació lateral tipus fulla; (2) atracció cap a
  la cantonada superior esquerra ~0,8 s; (3) revelat del logo i fade-out del canvas. Total < 3,5 s.
- **Rendiment:** nombre de partícules limitat segons amplada de pantalla (mòbil < escriptori),
  `devicePixelRatio` limitat a 2, i `cancelAnimationFrame` en acabar.
- **Accessibilitat:** amb `prefers-reduced-motion: reduce` no s'executa l'animació; es mostra el
  logo directament. Botó discret de «saltar intro».
- Relacionada amb: [[animacio-petals]].

## D4 · i18n CAT/ES al client

- **Decisió:** tots els textos viuen a `src/data/i18n.ts` (claus planes amb punt). La pàgina es
  renderitza en català per defecte; un petit script de client (`i18n-client.ts`) intercanvia els
  textos dels elements amb `data-i18n` quan es prem CAT/ES, i desa la preferència a
  `localStorage`.
- **Motiu:** una sola pàgina estàtica, sense rutes duplicades; senzill d'editar per al propietari.
- Relacionada amb: [[i18n-cat-es]].

## D5 · Imatges: només placeholders

- **Decisió:** no s'enllacen ni s'inventen fotos externes. El hero i les targetes de servei usen
  **placeholders** clarament marcats (degradat càlid + etiqueta «Substituir per foto real»).
- **Com substituir-les:** el propietari posa les seves fotos a `public/images/` i edita els arrays
  de dades (`src/data/hero.ts`, `src/data/services.ts`) per apuntar-hi.
- Relacionada amb: [[hero-carousel]], [[cataleg-serveis]].

## D6 · Dades separades del marcat

- **Decisió:** categories de servei, slides del hero, textos i dades de contacte viuen en fitxers
  de `src/data/`. Afegir o treure una categoria = editar un array.
- Relacionada amb: [[cataleg-serveis]], [[hero-carousel]], [[i18n-cat-es]], [[footer-contacte]].

## D7 · Millora progressiva

- **Decisió:** sense JS, la pàgina segueix sent usable: el logo es veu, el catàleg de serveis es
  mostra obert i no hi ha overlay que bloquegi. El JS només *afegeix* l'animació i el desplegament.
- Relacionada amb: [[animacio-petals]], [[cataleg-serveis]].

## D8 · Millora progressiva del catàleg sense "flash"

- **Decisió:** un script inline al `<head>` afegeix la classe `.js` a `<html>` abans del primer
  pintat. El catàleg de serveis arrenca **col·lapsat** quan hi ha JS
  (`.js [data-services-panel]:not(.is-open)`) i **obert** quan no n'hi ha. Així s'elimina el
  "flash" del catàleg obrint-se i tancant-se, sobretot amb `prefers-reduced-motion` (cas en què
  no hi ha overlay d'intro que ho tapi). El desplegament passa a fer-se per classe `.is-open`.
- **Accessibilitat:** l'overlay d'intro ja no porta `aria-hidden`; el porta el `<canvas>` (que és
  decoratiu), de manera que el botó «saltar intro» queda operable per a tecnologia d'assistència.
- **SEO:** `robots.txt` i `sitemap.xml` es generen com a endpoints d'Astro a partir del `site`.
- Relacionada amb: [[cataleg-serveis]], [[animacio-petals]], [[seo-local]], [[poliment-qa]].

## D9 · Estètica "cinematogràfica" amb SVG + canvas (no fotos externes)

- **Context:** el propietari va aportar dues referències amb fons fosc elegant, flors d'alta
  resolució i moviment subtil, i va demanar aplicar-ne l'estil mantenint la paleta.
- **Decisió:** com que no es poden generar ni enllaçar fotos/renders externs (brief · D5),
  s'aconsegueix el mateix "mood" amb mitjans **vectorials i canvas**, que són alta resolució real
  i lleugers:
  - un **centre floral protagonista** (roses, flors crema, fulles i cristalls daurats) que sura
    amb halo de llum i reflex inferior, a l'estil de la referència 1 ("illa flotant");
  - franja de **flors silvestres SVG** que creixen des de la base del hero i es gronxen;
  - **llum càlida clau** que "respira" (radial gradient daurat);
  - **pol·len daurat** surant en un `<canvas>` (sprite precalculat, densitat limitada);
  - **Ken Burns** (zoom lent) a les slides del hero per a quan hi hagi fotos reals;
  - **aparició en scroll** de les seccions (IntersectionObserver).
- **Paleta:** estricta de la marca (granat, daurat, crema); **gens de rosa** (les referències en
  tenien, però es manté l'harmonia de la pàgina).
- **Rendiment/accessibilitat:** `requestAnimationFrame` + pausa fora de vista i amb la pestanya
  amagada; tot es desactiva amb `prefers-reduced-motion`; `data-reveal` només s'amaga amb `.js`
  (millora progressiva, [[DECISIONS]] · D8).
- **Additiu:** les capes decoratives conviuen amb les fotos reals del hero quan s'hi posin.
- Relacionada amb: [[hero-floral-cinematic]], [[hero-carousel]], [[animacio-petals]].
