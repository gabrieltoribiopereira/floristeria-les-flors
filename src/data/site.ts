/**
 * Dades del lloc — Floristeria Les Flors
 * --------------------------------------
 * Edita aquí l'adreça, el telèfon, l'horari i les xarxes socials.
 * Aquests valors s'usen al footer, a la capçalera i a les dades estructurades (SEO).
 */

export interface HourRow {
  /** Etiqueta del dia/rang en català */
  ca: string;
  /** Etiqueta del dia/rang en castellà */
  es: string;
  /** Horari (o 'Tancat' / 'Cerrado') */
  ca_time: string;
  es_time: string;
}

export const site = {
  name: 'Floristeria Les Flors',

  address: {
    street: 'Carrer Thomas A. Edison, 1',
    postalCode: '08401', // ← confirmar el codi postal real del carrer Edison
    city: 'Granollers',
    region: 'Barcelona', // comarca: Vallès Oriental (Catalunya)
    country: 'ES',
  },

  phone: {
    /** Per mostrar a la pantalla */
    display: '+34 679 43 08 93',
    /** Per a enllaços tel: i wa.me (sense espais ni símbols) */
    raw: '34679430893',
  },

  /** Correu de contacte — substituir pel real si n'hi ha */
  email: 'hola@floristerialesflors.cat',

  /** Coordenades aproximades de Granollers (per a SEO). Ajusta-les a la botiga real. */
  geo: { lat: 41.6079, lng: 2.2876 },

  /**
   * Horari d'exemple — EDITA'L amb l'horari real de la botiga.
   * S'usa al footer i a les dades estructurades.
   */
  hours: [
    { ca: 'Dilluns – Divendres', es: 'Lunes – Viernes', ca_time: '9:00 – 13:30 · 16:30 – 20:00', es_time: '9:00 – 13:30 · 16:30 – 20:00' },
    { ca: 'Dissabte', es: 'Sábado', ca_time: '9:00 – 14:00', es_time: '9:00 – 14:00' },
    { ca: 'Diumenge', es: 'Domingo', ca_time: 'Tancat', es_time: 'Cerrado' },
  ] as HourRow[],

  /**
   * Xarxes socials — posa-hi els enllaços reals (o deixa '#' si no n'hi ha).
   * El WhatsApp es genera a partir del telèfon.
   */
  social: {
    instagram: 'https://instagram.com/', // ← enllaç real
    facebook: 'https://facebook.com/', // ← enllaç real
    whatsapp: 'https://wa.me/34679430893',
  },
} as const;
