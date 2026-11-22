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
  ubicacion: opt,
  foto: opt,
  foto_sobre_mi: opt,
  fondo: opt,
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
    .array(z.object({ red: lower(z.string()), url: opt }))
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

function parseObject<T extends z.ZodType>(raw: string, file: string, schema: T): z.output<T> {
  const data = parseYaml(raw, file);
  const r = schema.safeParse(data ?? {});
  if (!r.success) throw new Error(formatIssues(file, r.error));
  return r.data;
}

function parseList<T extends z.ZodType>(raw: string, file: string, schema: T): z.output<T>[] {
  const data = parseYaml(raw, file) ?? [];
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

export const sitio = parseObject(sitioRaw, 'sitio.yaml', Sitio);
export const perfil = parseObject(perfilRaw, 'perfil.yaml', Perfil);

export const publicaciones = sortDesc(parseList(publicacionesRaw, 'publicaciones.yaml', Publicacion), (p) => dateKey(p.anio));
export const congresos = sortDesc(parseList(congresosRaw, 'congresos.yaml', Congreso), (c) => dateKey(c.fecha));
export const premios = sortDesc(parseList(premiosRaw, 'premios.yaml', Premio), (p) => dateKey(p.anio));
export const docencia = sortDesc(parseList(docenciaRaw, 'docencia.yaml', Docencia), (d) => dateKey(d.curso));
export const experiencia = sortDesc(parseList(experienciaRaw, 'experiencia.yaml', Experiencia), (e) =>
  dateKey(e.fin ?? e.inicio),
);
export const formacion = sortDesc(parseList(formacionRaw, 'formacion.yaml', Formacion), (f) => dateKey(f.fin ?? f.inicio));
export const cursos = sortDesc(parseList(cursosRaw, 'cursos.yaml', Curso), (c) => dateKey(c.anio));
export const prensa = sortDesc(parseList(prensaRaw, 'prensa.yaml', Noticia), (n) => dateKey(n.fecha));
export const galeria = sortDesc(parseList(galeriaRaw, 'galeria.yaml', Foto), (g) => dateKey(g.fecha));
export const proyectos = sortDesc(parseList(proyectosRaw, 'proyectos.yaml', Proyecto), (p) => dateKey(p.anio));

export type PublicacionT = (typeof publicaciones)[number];
export type CongresoT = (typeof congresos)[number];
