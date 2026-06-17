/**
 * Prefixa una ruta d'un asset de `public/` amb la base del lloc.
 *
 * Astro reescriu automàticament els assets importats, però NO les rutes que
 * s'escriuen com a text (p. ex. `src` d'un <img> o `background-image`). Quan el
 * lloc es publica sota una subruta (GitHub Pages → /floristeria-les-flors/),
 * una ruta com `/images/foto.webp` apunta a l'arrel i dóna 404. Aquesta funció
 * hi afegeix `import.meta.env.BASE_URL` perquè funcioni tant en local (`/`) com
 * sota la subruta de Pages.
 *
 * Ús: withBase('/images/botiga.webp')  o  withBase('images/botiga.webp')
 */
export function withBase(path?: string): string {
  if (!path) return '';
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path; // URL externa
  const base = import.meta.env.BASE_URL; // sempre acaba amb '/'
  return base.replace(/\/$/, '') + '/' + path.replace(/^\//, '');
}
