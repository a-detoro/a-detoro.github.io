import { t, type Idioma } from './i18n';

/** "2025" → "2025" · "2025-11" → "nov. 2025" · "2025-11-26" → "26 nov. 2025" · "actualidad" → "Actualidad" */
export function formatFecha(v?: string, lang: Idioma = 'es'): string {
  if (!v) return '';
  if (/^actual/i.test(v)) return t(lang).actualidad;
  const m = v.match(/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?$/);
  if (!m) return v;
  const mes = t(lang).meses[Number(m[2]) - 1];
  if (!mes) return v;
  return m[3] ? `${Number(m[3])} ${mes} ${m[1]}` : `${mes} ${m[1]}`;
}

/** Periodo "inicio – fin"; si solo hay una de las dos fechas devuelve esa. */
export function formatPeriodo(inicio?: string, fin?: string, lang: Idioma = 'es'): string {
  const a = formatFecha(inicio, lang);
  const b = formatFecha(fin, lang);
  if (a && b && a === b) return a;
  if (a && b) return `${a} – ${b}`;
  if (a) return `${t(lang).desde} ${a}`;
  return b;
}

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

/** Resalta en negrita al autor propio dentro de la lista de autores. */
export function resaltarAutor(autores: string, destacado?: string): string {
  const safe = escapeHtml(autores);
  if (!destacado) return safe;
  const needle = escapeHtml(destacado);
  // Busca el autor completo (iniciales + apellido) que contiene el texto destacado.
  return safe
    .split(/,\s*/)
    .map((a) => (a.includes(needle) ? `<strong>${a}</strong>` : a))
    .join(', ');
}

/** Plural sencillo: plural(3, 'publicación', 'publicaciones'). */
export function plural(n: number, uno: string, varios: string): string {
  return `${n} ${n === 1 ? uno : varios}`;
}

/** Iniciales para el avatar cuando no hay foto: "Antonio De Toro Castro" → "AT". */
export function iniciales(nombre: string): string {
  const partes = nombre.split(/\s+/).filter((p) => p.length > 2 || /^[A-ZÁÉÍÓÚÑ]/.test(p));
  const sig = partes.filter((p) => !/^(de|del|la|las|los|y)$/i.test(p));
  return ((sig[0]?.[0] ?? '') + (sig[1]?.[0] ?? '')).toUpperCase();
}

export function parrafos(texto?: string): string[] {
  if (!texto) return [];
  return texto
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s*\n\s*/g, ' ').trim())
    .filter(Boolean);
}
