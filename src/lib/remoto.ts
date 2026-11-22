/**
 * Imagen principal de una noticia publicada en otra web.
 *
 * Al compilar se descarga la página de la noticia y se busca su imagen:
 *   1. Etiquetas para redes sociales (og:image, twitter:image).
 *   2. Datos estructurados (JSON-LD "image").
 *   3. La imagen destacada del artículo (clases habituales de WordPress).
 * Si algo falla (web caída, sin imagen...), devuelve undefined y la tarjeta
 * se muestra sin foto: el build nunca se rompe por esto.
 */
const cache = new Map<string, Promise<string | undefined>>();

const UA = 'Mozilla/5.0 (compatible; web-personal-build/1.0)';

function attr(tag: string, name: string): string | undefined {
  const m = tag.match(new RegExp(String.raw`\b${name}\s*=\s*(["'])(.*?)\1`, 'i'));
  return m?.[2]?.replace(/&amp;/g, '&').trim() || undefined;
}

function extraer(html: string, base: string): string | undefined {
  const metas = [...html.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0]);
  for (const clave of ['og:image:secure_url', 'og:image', 'twitter:image', 'twitter:image:src']) {
    const tag = metas.find((t) => (attr(t, 'property') ?? attr(t, 'name'))?.toLowerCase() === clave);
    const c = tag && attr(tag, 'content');
    if (c) return new URL(c, base).href;
  }
  for (const bloque of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    const m = bloque[1].match(/"image"\s*:\s*(?:\{[^}]*?"url"\s*:\s*"([^"]+)"|\[\s*"([^"]+)"|"([^"]+)")/);
    const c = m?.[1] ?? m?.[2] ?? m?.[3];
    if (c) return new URL(c.replaceAll('\\/', '/'), base).href;
  }
  const img = [...html.matchAll(/<img\b[^>]*>/gi)]
    .map((m) => m[0])
    .find((t) => /wp-post-image|entry-thumb|featured|attachment-full/i.test(attr(t, 'class') ?? ''));
  const c = img && (attr(img, 'data-src') ?? attr(img, 'src'));
  if (c && !c.startsWith('data:')) return new URL(c, base).href;
  return undefined;
}

export function imagenDeNoticia(url: string): Promise<string | undefined> {
  if (!cache.has(url)) {
    cache.set(
      url,
      (async () => {
        try {
          const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(10000) });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return extraer(await res.text(), res.url || url);
        } catch (e) {
          console.warn(`[prensa] No se pudo obtener la imagen de ${url}: ${(e as Error).message}`);
          return undefined;
        }
      })(),
    );
  }
  return cache.get(url)!;
}
