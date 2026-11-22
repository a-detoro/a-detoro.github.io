/**
 * Fotos de la carpeta /fotos. En los YAML se escribe solo el nombre del
 * archivo (p. ej. "ucami-2025.jpg"); aquí se localiza y Astro la optimiza
 * (redimensiona y convierte a WebP) al compilar.
 */
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

const archivos = import.meta.glob<{ default: ImageMetadata }>('/fotos/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}', {
  eager: true,
});

export function buscarFoto(nombre: string, origen: string): ImageMetadata {
  const limpio = nombre.replace(/^\/?(fotos\/)?/, '');
  const clave = Object.keys(archivos).find((k) => k.toLowerCase() === `/fotos/${limpio}`.toLowerCase());
  if (!clave) {
    const hay = Object.keys(archivos).map((k) => k.replace('/fotos/', '')).join(', ') || '(carpeta vacía)';
    throw new Error(
      `\n\n✖ ${origen}: no encuentro la foto "fotos/${limpio}".\n   Fotos disponibles: ${hay}\n`,
    );
  }
  return archivos[clave].default;
}

/** Versión grande para el visor (máx. 1800 px de ancho, sin ampliar). */
export async function fotoGrande(img: ImageMetadata): Promise<string> {
  const r = await getImage({ src: img, width: Math.min(img.width, 1800), format: 'webp', quality: 82 });
  return r.src;
}
