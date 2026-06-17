// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Astro amb sortida estàtica (per defecte) i Tailwind CSS v4 via el plugin de Vite.
// El tema (paleta, tipografies) es defineix a src/styles/global.css amb @theme.

// Quan es construeix per a la preview de GitHub Pages (variable GH_PAGES definida al
// workflow), el lloc es serveix sota /floristeria-les-flors/. En local i en el desplegament
// al domini real (floristerialesflors.cat) això no s'activa i tot funciona com sempre.
const isGhPages = !!process.env.GH_PAGES;

export default defineConfig({
  site: isGhPages
    ? 'https://gabrieltoribiopereira.github.io'
    : 'https://www.floristerialesflors.cat', // ← canviar pel domini real quan es publiqui
  base: isGhPages ? '/floristeria-les-flors/' : undefined,
  vite: {
    plugins: [tailwindcss()],
  },
});
