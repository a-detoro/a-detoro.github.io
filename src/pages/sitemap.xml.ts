import type { APIContext } from 'astro';
import { IDIOMAS, RUTA } from '../lib/i18n';

/** Sitemap con las dos versiones de idioma enlazadas entre sí. */
export function GET({ site }: APIContext) {
  if (!site) return new Response('', { status: 404 });
  const alternas = IDIOMAS.map(
    (l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${new URL(RUTA[l], site).href}"/>`,
  ).join('');
  const urls = IDIOMAS.map(
    (l) => `<url><loc>${new URL(RUTA[l], site).href}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>${alternas}</url>`,
  ).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
