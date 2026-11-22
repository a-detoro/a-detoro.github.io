// @ts-check
import { defineConfig } from 'astro/config';
import { readFileSync } from 'node:fs';
import { load } from 'js-yaml';

/**
 * URL pública del sitio (para canonical y Open Graph):
 * 1) el campo `url` de data/sitio.yaml, o
 * 2) la URL de producción que Vercel inyecta en el build.
 */
const sitio = /** @type {{ url?: string }} */ (load(readFileSync(new URL('./data/sitio.yaml', import.meta.url), 'utf8')) ?? {});
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = sitio.url?.trim() || (vercel ? `https://${vercel}` : undefined);

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
  // Permite descargar y optimizar imágenes de otras webs (p. ej. la foto de
  // una noticia de prensa). Se descargan al compilar y se sirven desde aquí.
  image: { remotePatterns: [{ protocol: 'https' }] },
});
