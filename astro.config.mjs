// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Astro amb sortida estàtica (per defecte) i Tailwind CSS v4 via el plugin de Vite.
// El tema (paleta, tipografies) es defineix a src/styles/global.css amb @theme.
export default defineConfig({
  site: 'https://www.floristerialesflors.cat', // ← canviar pel domini real quan es publiqui
  vite: {
    plugins: [tailwindcss()],
  },
});
