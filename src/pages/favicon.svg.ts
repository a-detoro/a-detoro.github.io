import { perfil } from '../lib/data';
import { iniciales } from '../lib/format';

/** Favicon generado a partir de las iniciales del nombre. */
export function GET() {
  const txt = iniciales(perfil.nombre);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="6" fill="#0b0b0c"/><text x="32" y="42" font-family="Inter,Arial,sans-serif" font-size="26" font-weight="800" fill="#c2a774" text-anchor="middle">${txt}</text></svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
