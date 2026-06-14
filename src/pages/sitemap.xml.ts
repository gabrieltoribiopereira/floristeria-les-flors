import type { APIRoute } from 'astro';

/**
 * Sitemap mínim (la landing és una sola pàgina) generat a partir del `site`
 * d'astro.config.mjs. Si algun dia hi ha més pàgines, afegeix-les a l'array `urls`.
 */
export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://www.floristerialesflors.cat');
  const urls = [{ path: '/', changefreq: 'monthly', priority: '1.0' }];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${new URL(u.path, base).href}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
