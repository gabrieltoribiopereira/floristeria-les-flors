/**
 * Categories del catàleg de serveis
 * ---------------------------------
 * Per AFEGIR o TREURE una categoria, edita aquest array.
 *  - `id`   : identificador únic. Els textos viuen a src/data/i18n.ts amb les claus
 *             "services.<id>.name" i "services.<id>.desc" (recorda afegir-los en ca i es).
 *  - `icon` : nom d'una icona del mapa d'icones (vegeu src/components/Services.astro).
 *  - `image`: ruta opcional a una foto real dins de public/images/. Si es deixa buida,
 *             es mostra un placeholder marcat.
 */

export interface Service {
  id: string;
  icon: 'ram' | 'centre' | 'planta' | 'boda' | 'decoracio' | 'enviament';
  image?: string;
}

export const services: Service[] = [
  { id: 'rams', icon: 'ram' },
  { id: 'centres', icon: 'centre' },
  { id: 'plantes', icon: 'planta' },
  { id: 'bodes', icon: 'boda' },
  { id: 'decoracio', icon: 'decoracio' },
  { id: 'enviament', icon: 'enviament' },
];
