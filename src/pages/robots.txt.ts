import type { APIRoute } from 'astro';

/**
 * robots.txt generat a partir del `site` d'astro.config.mjs (font única de veritat).
 * Permet la indexació completa i apunta al sitemap. En sortida estàtica es prerenderitza
 * a /robots.txt en fer el build.
 */
export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://www.floristerialesflors.cat');
  const sitemap = new URL('sitemap.xml', base).href;
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
