/**
 * Textos del lloc (CAT / ES)
 * --------------------------
 * Tots els textos visibles viuen aquí, amb claus planes "seccio.clau".
 * - Català ('ca') és l'idioma per defecte.
 * - El selector CAT/ES intercanvia els textos al client (vegeu src/scripts/i18n-client.ts).
 *
 * Per afegir o canviar un text: edita les dues columnes ('ca' i 'es') amb la mateixa clau.
 * Els noms i descripcions de les categories de servei segueixen el patró
 * "services.<id>.name" i "services.<id>.desc" (l'<id> ve de src/data/services.ts).
 */

export const LANGS = ['ca', 'es'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'ca';

export const i18n: Record<Lang, Record<string, string>> = {
  ca: {
    // — Selector d'idioma —
    'lang.ca': 'CAT',
    'lang.es': 'ES',
    'lang.aria': 'Canviar idioma',

    // — Navegació —
    'nav.inici': 'Inici',
    'nav.serveis': 'Serveis',
    'nav.sobre': 'Sobre nosaltres',
    'nav.contacte': 'Contacte',
    'nav.menu': 'Menú',

    // — Intro —
    'intro.skip': 'Saltar intro',

    // — Hero —
    'hero.kicker': 'Floristeria de barri · Granollers',
    'hero.title': 'Flors que parlen per tu',
    'hero.subtitle':
      'Rams, centres i plantes fets a mà amb cura, per a cada moment i cada racó de casa.',
    'hero.cta': 'Serveis',
    'hero.scroll': 'Descobreix-nos',

    // — Sobre nosaltres —
    'about.title': 'Sobre nosaltres',
    'about.lead': 'Una floristeria de barri, de tota la vida.',
    'about.p1':
      'A Les Flors treballem amb flor fresca de temporada i molt d’ofici. Cada ram el preparem a mà, escollint els tons i les textures que millor expliquen el que vols dir.',
    'about.p2':
      'Som al cor de Granollers i atenem amb la calma i la confiança de sempre. Vine, explica’ns la teva idea i la fem realitat.',
    'about.badge1': 'Flor fresca de temporada',
    'about.badge2': 'Fet a mà al taller',
    'about.badge3': 'Tracte de barri',

    // — Serveis (catàleg) —
    'services.title': 'El nostre catàleg',
    'services.intro':
      'Tot el que fem, en un cop d’ull. Tria una categoria i parlem-ne.',
    'services.cta': 'Demanar informació',
    'services.collapse': 'Amaga el catàleg',

    'services.rams.name': 'Rams',
    'services.rams.desc':
      'Rams a mà per a regalar o per a tu, amb flor de temporada i el teu estil.',
    'services.centres.name': 'Centres florals',
    'services.centres.desc':
      'Centres de taula i composicions per a celebracions, comiats i detalls especials.',
    'services.plantes.name': 'Plantes',
    'services.plantes.desc':
      'Plantes d’interior i d’exterior, amb consells per cuidar-les durant molt de temps.',
    'services.bodes.name': 'Esdeveniments i bodes',
    'services.bodes.desc':
      'Decoració floral integral per a bodes i esdeveniments, del ram de núvia als rams de taula.',
    'services.decoracio.name': 'Decoració',
    'services.decoracio.desc':
      'Ambientació floral per a comerços, aparadors i espais, per temporades o per encàrrec.',
    'services.enviament.name': 'Enviament a domicili',
    'services.enviament.desc':
      'Portem les teves flors a Granollers i rodalia, fresques i a punt.',

    // — Footer —
    'footer.contact': 'Contacte',
    'footer.orders': 'Comandes per telèfon o WhatsApp',
    'footer.visit': 'Vine a veure’ns',
    'footer.hours': 'Horari',
    'footer.follow': 'Segueix-nos',
    'footer.rights': 'Tots els drets reservats.',
    'footer.made': 'Feta amb cura a Granollers.',
  },

  es: {
    // — Selector de idioma —
    'lang.ca': 'CAT',
    'lang.es': 'ES',
    'lang.aria': 'Cambiar idioma',

    // — Navegación —
    'nav.inici': 'Inicio',
    'nav.serveis': 'Servicios',
    'nav.sobre': 'Sobre nosotros',
    'nav.contacte': 'Contacto',
    'nav.menu': 'Menú',

    // — Intro —
    'intro.skip': 'Saltar intro',

    // — Hero —
    'hero.kicker': 'Floristería de barrio · Granollers',
    'hero.title': 'Flores que hablan por ti',
    'hero.subtitle':
      'Ramos, centros y plantas hechos a mano con cuidado, para cada momento y cada rincón de casa.',
    'hero.cta': 'Servicios',
    'hero.scroll': 'Descúbrenos',

    // — Sobre nosotros —
    'about.title': 'Sobre nosotros',
    'about.lead': 'Una floristería de barrio, de toda la vida.',
    'about.p1':
      'En Les Flors trabajamos con flor fresca de temporada y mucho oficio. Cada ramo lo preparamos a mano, escogiendo los tonos y las texturas que mejor cuentan lo que quieres decir.',
    'about.p2':
      'Estamos en el corazón de Granollers y atendemos con la calma y la confianza de siempre. Ven, cuéntanos tu idea y la hacemos realidad.',
    'about.badge1': 'Flor fresca de temporada',
    'about.badge2': 'Hecho a mano en el taller',
    'about.badge3': 'Trato de barrio',

    // — Servicios (catálogo) —
    'services.title': 'Nuestro catálogo',
    'services.intro':
      'Todo lo que hacemos, de un vistazo. Elige una categoría y hablamos.',
    'services.cta': 'Pedir información',
    'services.collapse': 'Ocultar el catálogo',

    'services.rams.name': 'Ramos',
    'services.rams.desc':
      'Ramos a mano para regalar o para ti, con flor de temporada y tu estilo.',
    'services.centres.name': 'Centros florales',
    'services.centres.desc':
      'Centros de mesa y composiciones para celebraciones, despedidas y detalles especiales.',
    'services.plantes.name': 'Plantas',
    'services.plantes.desc':
      'Plantas de interior y exterior, con consejos para cuidarlas durante mucho tiempo.',
    'services.bodes.name': 'Eventos y bodas',
    'services.bodes.desc':
      'Decoración floral integral para bodas y eventos, del ramo de novia a los centros de mesa.',
    'services.decoracio.name': 'Decoración',
    'services.decoracio.desc':
      'Ambientación floral para comercios, escaparates y espacios, por temporadas o por encargo.',
    'services.enviament.name': 'Envío a domicilio',
    'services.enviament.desc':
      'Llevamos tus flores a Granollers y alrededores, frescas y a punto.',

    // — Footer —
    'footer.contact': 'Contacto',
    'footer.orders': 'Pedidos por teléfono o WhatsApp',
    'footer.visit': 'Ven a vernos',
    'footer.hours': 'Horario',
    'footer.follow': 'Síguenos',
    'footer.rights': 'Todos los derechos reservados.',
    'footer.made': 'Hecha con cariño en Granollers.',
  },
};

// Injectem les etiquetes d'horari (que viuen a site.ts perquè són dades de negoci)
// dins del diccionari, amb les claus "footer.hours.day.<i>" i "footer.hours.time.<i>",
// així el selector CAT/ES les tradueix igual que la resta de textos.
import { site } from './site';
site.hours.forEach((row, i) => {
  i18n.ca[`footer.hours.day.${i}`] = row.ca;
  i18n.es[`footer.hours.day.${i}`] = row.es;
  i18n.ca[`footer.hours.time.${i}`] = row.ca_time;
  i18n.es[`footer.hours.time.${i}`] = row.es_time;
});

/** Helper per al render inicial al servidor (català per defecte). */
export function tt(key: string, lang: Lang = DEFAULT_LANG): string {
  return i18n[lang][key] ?? i18n[DEFAULT_LANG][key] ?? key;
}
