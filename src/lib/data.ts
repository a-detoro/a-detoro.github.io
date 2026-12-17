/**
 * Carga y valida los archivos de datos de /data en tiempo de build.
 *
 * Cada archivo YAML se importa con `?raw` para que Vite lo vigile en
 * desarrollo (al guardar un YAML la página se recarga sola). Después se
 * valida con zod: si falta un campo obligatorio o hay un valor no permitido,
 * el build falla con un mensaje que indica archivo, entrada y campo.
 */
import { load } from 'js-yaml';
import { z } from 'astro/zod';
import type { Idioma } from './i18n';

import sitioRaw from '../../data/sitio.yaml?raw';
import perfilRaw from '../../data/perfil.yaml?raw';
import publicacionesRaw from '../../data/publicaciones.yaml?raw';
import congresosRaw from '../../data/congresos.yaml?raw';
import premiosRaw from '../../data/premios.yaml?raw';
import docenciaRaw from '../../data/docencia.yaml?raw';
import experienciaRaw from '../../data/experiencia.yaml?raw';
import formacionRaw from '../../data/formacion.yaml?raw';
import cursosRaw from '../../data/cursos.yaml?raw';
import proyectosRaw from '../../data/proyectos.yaml?raw';
import galeriaRaw from '../../data/galeria.yaml?raw';
import prensaRaw from '../../data/prensa.yaml?raw';

/* ---------------------------------------------------------------- helpers */

/** Convierte números, fechas YAML, etc. a texto; vacío → undefined. */
function toText(v: unknown): string | undefined {
  if (v === null || v === undefined) return undefined;
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  const s = String(v).trim();
  return s === '' ? undefined : s;
}

const opt = z.preprocess(toText, z.string().optional());
const req = z.preprocess(toText, z.string({ error: 'es obligatorio' }));
const optNum = z.preprocess(
  (v) => (toText(v) === undefined ? undefined : Number(v)),
  z.number({ error: 'debe ser un número' }).optional(),
);
const optList = z.preprocess(
  (v) => (v == null ? [] : Array.isArray(v) ? v.map(toText).filter(Boolean) : [toText(v)].filter(Boolean)),
  z.array(z.string()),
);
const lower = (schema: z.ZodType) => z.preprocess((v) => toText(v)?.toLowerCase(), schema);

/* ---------------------------------------------------------------- esquemas */

const Sitio = z.object({
  titulo: req,
  descripcion: req,
  url: opt,
  imagen_og: opt,
  idioma: z.preprocess(toText, z.string().default('es')),
});

const Perfil = z.object({
  nombre: req,
  cargo: req,
  afiliacion: req,
  grupo: opt,
  grupo_url: opt,
  grupo_descripcion: opt,
  ubicacion: opt,
  foto: opt,
  foto_sobre_mi: opt,
  /** Una imagen o una lista: con varias, la portada las va alternando. */
  fondo: optList,
  fondo_segundos: optNum,
  autor_destacado: opt,
  destacado: z
    .object({ texto: opt, enlace: opt })
    .nullish()
    .transform((d) => (d?.texto ? d : undefined)),
  bio: opt,
  lineas_investigacion: z
    .array(z.object({ titulo: req, icono: opt, descripcion: opt }))
    .nullish()
    .transform((l) => l ?? []),
  idiomas: z
    .array(z.object({ idioma: req, nivel: opt }))
    .nullish()
    .transform((l) => l ?? []),
  email: opt,
  perfiles: z
    .array(z.object({ red: lower(z.string()), url: opt, nombre: opt }))
    .nullish()
    .transform((l) => (l ?? []).filter((p) => p.url)),
});

const Publicacion = z.object({
  titulo: req,
  autores: req,
  tipo: lower(z.enum(['revista', 'congreso', 'capitulo', 'preprint', 'tesis'])),
  publicacion: req,
  serie: opt,
  anio: req,
  estado: lower(z.enum(['publicado', 'aceptado', 'en revision', 'en revisión']).optional()),
  doi: opt,
  pdf: opt,
  url: opt,
  indicios: opt,
  premio: opt,
});

const Congreso = z.object({
  evento: req,
  titulo: opt,
  autores: opt,
  fecha: req,
  lugar: opt,
  tipo: opt,
  ambito: lower(z.enum(['internacional', 'nacional']).optional()),
  estado: lower(z.enum(['aceptado', 'presentado']).optional()),
  premio: opt,
  url: opt,
  foto: opt,
});

const Premio = z.object({
  nombre: req,
  tipo: lower(z.enum(['premio', 'beca'])),
  entidad: opt,
  anio: opt,
  descripcion: opt,
  url: opt,
  foto: opt,
});

const Docencia = z.object({
  asignatura: req,
  titulacion: req,
  curso: req,
  horas: optNum,
  tipo: opt,
  url: opt,
});

const Experiencia = z.object({
  puesto: req,
  entidad: req,
  inicio: opt,
  fin: opt,
  duracion: opt,
  lugar: opt,
  descripcion: opt,
  foto: opt,
});

const Formacion = z.object({
  titulo: req,
  institucion: req,
  inicio: opt,
  fin: opt,
  nota: opt,
  descripcion: opt,
  trabajo: z
    .object({ tipo: opt, titulo: opt, url: opt })
    .nullish()
    .transform((t) => (t?.titulo ? t : undefined)),
  foto: opt,
  distinciones: optList,
});

const Curso = z.object({
  nombre: req,
  tipo: opt,
  entidad: opt,
  anio: opt,
  horas: optNum,
  url: opt,
});

const Proyecto = z.object({
  nombre: req,
  descripcion: req,
  tecnologias: optList,
  anio: opt,
  rol: opt,
  url: opt,
  imagen: opt,
  /** Logo en lugar de foto (se muestra entero, sin recortar). */
  logo: opt,
  /** Versión del logo para el tema oscuro (p. ej. con letras blancas). */
  logo_oscuro: opt,
  principal: z.preprocess((v) => v === true || /^(s[ií]|yes|true)$/i.test(String(v ?? '')), z.boolean()),
});

const Foto = z.object({
  foto: req,
  pie: opt,
  alt: opt,
  fecha: opt,
  lugar: opt,
});

const Noticia = z.object({
  titulo: req,
  medio: req,
  fecha: opt,
  url: opt,
  resumen: opt,
  foto: opt,
});

/* --------------------------------------------------------------- parseo */

function parseYaml(raw: string, file: string): unknown {
  try {
    return load(raw);
  } catch (e) {
    throw new Error(`\n\n✖ data/${file}: el YAML no es válido (revisa sangrías y comillas).\n${(e as Error).message}\n`);
  }
}

function formatIssues(file: string, err: z.ZodError, item?: unknown, index?: number): string {
  const etiqueta =
    item && typeof item === 'object'
      ? Object.values(item as Record<string, unknown>).find((v) => typeof v === 'string')
      : undefined;
  const donde = index === undefined ? '' : ` · entrada nº ${index + 1}${etiqueta ? ` («${String(etiqueta).slice(0, 60)}»)` : ''}`;
  const lineas = err.issues.map((i) => `   - campo "${i.path.join('.') || '(raíz)'}": ${i.message}`);
  return `\n\n✖ Error en data/${file}${donde}\n${lineas.join('\n')}\n`;
}

/**
 * Versión de un dato en un idioma. En inglés, cualquier campo "x_en" sustituye
 * a "x" (si existe y no está vacío); en español los "_en" se ignoran.
 */
function localizar(v: unknown, lang: Idioma): unknown {
  if (Array.isArray(v)) return v.map((x) => localizar(x, lang));
  if (!v || typeof v !== 'object' || v instanceof Date) return v;
  const obj = v as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const [k, val] of Object.entries(obj)) {
    if (k.endsWith('_en')) {
      const base = k.slice(0, -3);
      if (lang === 'en' && !(base in obj) && val != null && val !== '') out[base] = localizar(val, lang);
      continue;
    }
    const en = obj[`${k}_en`];
    out[k] = localizar(lang === 'en' && en != null && en !== '' ? en : val, lang);
  }
  return out;
}

function parseObject<T extends z.ZodType>(raw: string, file: string, schema: T, lang: Idioma): z.output<T> {
  const data = localizar(parseYaml(raw, file), lang);
  const r = schema.safeParse(data ?? {});
  if (!r.success) throw new Error(formatIssues(file, r.error));
  return r.data;
}

function parseList<T extends z.ZodType>(raw: string, file: string, schema: T, lang: Idioma): z.output<T>[] {
  const data = localizar(parseYaml(raw, file) ?? [], lang);
  if (!Array.isArray(data)) {
    throw new Error(`\n\n✖ data/${file}: debe ser una lista (cada entrada empieza con "- ").\n`);
  }
  return data.map((item, i) => {
    const r = schema.safeParse(item);
    if (!r.success) throw new Error(formatIssues(file, r.error, item, i));
    return r.data;
  });
}

/* --------------------------------------------------------------- orden */

/** Clave ordenable a partir de "2025", "2025-11", "2025-11-26" o "2024/25". */
export function dateKey(v?: string): string {
  if (!v) return '';
  if (/^actual/i.test(v)) return '9999';
  // Curso académico ("2024/25", "2024-2025" o "2024-25"; "2026-10" es un mes).
  const curso = v.match(/^(\d{4})\s*([/-])\s*(\d{2}|\d{4})$/);
  if (curso && (curso[2] === '/' || curso[3].length === 4 || Number(curso[3]) > 12)) {
    return curso[1] + '-99'; // un curso 2024/25 va después de cualquier fecha de 2024
  }
  return v;
}

/**
 * Orden descendente estable. Una entrada sin fecha hereda la fecha de la
 * entrada anterior del archivo, así se queda donde el usuario la escribió.
 */
function sortDesc<T>(items: T[], key: (x: T) => string): T[] {
  let prev = '9999';
  return items
    .map((x, i) => {
      const k = key(x) || prev;
      prev = k;
      return { x, i, k };
    })
    .sort((a, b) => (a.k < b.k ? 1 : a.k > b.k ? -1 : a.i - b.i))
    .map((e) => e.x);
}

/* --------------------------------------------------------------- export */

function cargar(lang: Idioma) {
  const sitio = parseObject(sitioRaw, 'sitio.yaml', Sitio, lang);
  const perfil = parseObject(perfilRaw, 'perfil.yaml', Perfil, lang);
  return {
    sitio,
    perfil,
    publicaciones: sortDesc(parseList(publicacionesRaw, 'publicaciones.yaml', Publicacion, lang), (p) => dateKey(p.anio)),
    congresos: sortDesc(parseList(congresosRaw, 'congresos.yaml', Congreso, lang), (c) => dateKey(c.fecha)),
    premios: sortDesc(parseList(premiosRaw, 'premios.yaml', Premio, lang), (p) => dateKey(p.anio)),
    docencia: sortDesc(parseList(docenciaRaw, 'docencia.yaml', Docencia, lang), (d) => dateKey(d.curso)),
    experiencia: sortDesc(parseList(experienciaRaw, 'experiencia.yaml', Experiencia, lang), (e) => dateKey(e.fin ?? e.inicio)),
    formacion: sortDesc(parseList(formacionRaw, 'formacion.yaml', Formacion, lang), (f) => dateKey(f.fin ?? f.inicio)),
    cursos: sortDesc(parseList(cursosRaw, 'cursos.yaml', Curso, lang), (c) => dateKey(c.anio)),
    prensa: sortDesc(parseList(prensaRaw, 'prensa.yaml', Noticia, lang), (n) => dateKey(n.fecha)),
    galeria: sortDesc(parseList(galeriaRaw, 'galeria.yaml', Foto, lang), (g) => dateKey(g.fecha)),
    proyectos: sortDesc(parseList(proyectosRaw, 'proyectos.yaml', Proyecto, lang), (p) => dateKey(p.anio)),
  };
}

export type Datos = ReturnType<typeof cargar>;
const cache = new Map<Idioma, Datos>();

/** Todo el contenido de la web en un idioma (los YAML se leen una vez por idioma). */
export function datos(lang: Idioma = 'es'): Datos {
  if (!cache.has(lang)) cache.set(lang, cargar(lang));
  return cache.get(lang)!;
}

// Contenido en español (idioma por defecto), para quien no necesita idiomas.
export const { sitio, perfil } = datos('es');
