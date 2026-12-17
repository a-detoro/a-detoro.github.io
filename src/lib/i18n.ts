/**
 * Textos fijos de la interfaz en cada idioma (títulos de sección, botones,
 * etiquetas...). El contenido (bio, premios, etc.) no va aquí: sale de los
 * YAML, donde cada campo puede tener su versión en inglés con el sufijo _en.
 */
export type Idioma = 'es' | 'en';
export const IDIOMAS: Idioma[] = ['es', 'en'];

/** Ruta de la portada en cada idioma. */
export const RUTA: Record<Idioma, string> = { es: '/', en: '/en/' };

const es = {
  nombreIdioma: 'Español',
  locale: 'es-ES',
  og: 'es_ES',
  nav: {
    'sobre-mi': 'Sobre mí',
    investigacion: 'Investigación',
    publicaciones: 'Publicaciones',
    congresos: 'Congresos',
    premios: 'Premios',
    prensa: 'Prensa',
    docencia: 'Docencia',
    experiencia: 'Experiencia',
    formacion: 'Formación',
    proyectos: 'Proyectos',
    galeria: 'Galería',
    contacto: 'Contacto',
  },
  /** Menú agrupado: nombre de cada grupo y textos de sus entradas. */
  grupos: { investigacion: 'Investigación', trayectoria: 'Trayectoria', reconocimientos: 'Reconocimientos' },
  sub: {
    investigacion: 'Líneas de investigación',
    publicaciones: 'Publicaciones',
    congresos: 'Congresos',
    proyectos: 'Proyectos',
    experiencia: 'Experiencia',
    formacion: 'Formación',
    docencia: 'Docencia',
    premios: 'Premios y becas',
    prensa: 'Prensa',
    galeria: 'Galería',
  } as Record<string, string>,
  sec: {
    conociendo: (n: string) => `Conociendo a ${n}`,
    lineas: 'Líneas de investigación',
    produccion: 'Producción científica',
    congresos: 'Congresos y ponencias',
    reconocimientos: 'Reconocimientos',
    premios: 'Premios y becas',
    medios: 'En los medios',
    docente: 'Actividad docente',
    experiencia: 'Experiencia profesional',
    trayectoria: 'Trayectoria académica',
    cursos: 'Cursos y seminarios',
    momentos: 'Momentos',
    hablemos: 'Hablemos',
    hablemosIntro: 'Para colaboraciones, dudas sobre mis trabajos o cualquier consulta.',
  },
  btn: {
    descubreme: 'Descúbreme',
    contacto: 'Contacto',
    leerNoticia: 'Leer noticia',
    verProyecto: 'Ver proyecto',
  },
  cifras: {
    publicaciones: ['Publicación', 'Publicaciones'],
    comunicaciones: ['Comunicación', 'Comunicaciones'],
    premios: ['Premio', 'Premios'],
  },
  tipoPub: { revista: 'Revista', congreso: 'Congreso', capitulo: 'Capítulo', preprint: 'Preprint', tesis: 'Tesis' } as Record<string, string>,
  estado: { aceptado: 'Aceptado', 'en revision': 'En revisión', 'en revisión': 'En revisión' } as Record<string, string>,
  ambito: { internacional: 'Internacional', nacional: 'Nacional' } as Record<string, string>,
  aceptado: 'Aceptado',
  premio: 'Premio',
  beca: 'Beca',
  enCurso: 'En curso',
  trabajoFin: 'Trabajo fin',
  proyectoPrincipal: 'Proyecto principal',
  grupo: 'Grupo de investigación',
  webGrupo: 'Web del grupo',
  hora: ['hora', 'horas'],
  actualidad: 'Actualidad',
  desde: 'Desde',
  meses: ['ene.', 'feb.', 'mar.', 'abr.', 'may.', 'jun.', 'jul.', 'ago.', 'sept.', 'oct.', 'nov.', 'dic.'],
  /** Traducción de valores de texto libre habituales (tipo de congreso, de docencia...). */
  valores: {} as Record<string, string>,
  ui: {
    saltar: 'Saltar al contenido',
    abrirMenu: 'Abrir menú',
    cerrarMenu: 'Cerrar menú',
    secciones: 'Secciones',
    arriba: 'Volver arriba',
    visor: 'Visor de fotos',
    cerrar: 'Cerrar',
    anterior: 'Foto anterior',
    siguiente: 'Foto siguiente',
    ampliar: 'Ampliar foto',
    fotoDe: (n: string) => `Foto de ${n}`,
    temaClaro: 'Cambiar a tema claro',
    temaOscuro: 'Cambiar a tema oscuro',
    cambiarIdioma: 'Read in English',
    actualizado: 'Actualizado el',
  },
  redes: {
    institucional: 'Perfil institucional',
    web: 'Web',
  } as Record<string, string>,
};

type Textos = typeof es;

const en: Textos = {
  nombreIdioma: 'English',
  locale: 'en-GB',
  og: 'en_GB',
  nav: {
    'sobre-mi': 'About',
    investigacion: 'Research',
    publicaciones: 'Publications',
    congresos: 'Conferences',
    premios: 'Awards',
    prensa: 'Press',
    docencia: 'Teaching',
    experiencia: 'Experience',
    formacion: 'Education',
    proyectos: 'Projects',
    galeria: 'Gallery',
    contacto: 'Contact',
  },
  grupos: { investigacion: 'Research', trayectoria: 'Career', reconocimientos: 'Recognition' },
  sub: {
    investigacion: 'Research lines',
    publicaciones: 'Publications',
    congresos: 'Conferences',
    proyectos: 'Projects',
    experiencia: 'Experience',
    formacion: 'Education',
    docencia: 'Teaching',
    premios: 'Awards and grants',
    prensa: 'Press',
    galeria: 'Gallery',
  },
  sec: {
    conociendo: (n: string) => `Getting to know ${n}`,
    lineas: 'Research lines',
    produccion: 'Scientific output',
    congresos: 'Conferences and talks',
    reconocimientos: 'Recognition',
    premios: 'Awards and grants',
    medios: 'In the media',
    docente: 'Teaching activity',
    experiencia: 'Professional experience',
    trayectoria: 'Academic background',
    cursos: 'Courses and seminars',
    momentos: 'Moments',
    hablemos: "Let's talk",
    hablemosIntro: 'For collaborations, questions about my work or any other enquiry.',
  },
  btn: {
    descubreme: 'Discover more',
    contacto: 'Contact',
    leerNoticia: 'Read article',
    verProyecto: 'View project',
  },
  cifras: {
    publicaciones: ['Publication', 'Publications'],
    comunicaciones: ['Conference paper', 'Conference papers'],
    premios: ['Award', 'Awards'],
  },
  tipoPub: { revista: 'Journal', congreso: 'Conference', capitulo: 'Book chapter', preprint: 'Preprint', tesis: 'Thesis' },
  estado: { aceptado: 'Accepted', 'en revision': 'Under review', 'en revisión': 'Under review' },
  ambito: { internacional: 'International', nacional: 'National' },
  aceptado: 'Accepted',
  premio: 'Award',
  beca: 'Grant',
  enCurso: 'In progress',
  trabajoFin: 'Final project',
  proyectoPrincipal: 'Main project',
  grupo: 'Research group',
  webGrupo: 'Group website',
  hora: ['hour', 'hours'],
  actualidad: 'Present',
  desde: 'Since',
  meses: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  valores: {
    // congresos.yaml · tipo
    comunicación: 'Conference paper',
    ponencia: 'Talk',
    póster: 'Poster',
    poster: 'Poster',
    'charla invitada': 'Invited talk',
    // docencia.yaml · tipo
    prácticas: 'Lab sessions',
    teoría: 'Lectures',
    'teoría y prácticas': 'Lectures and lab sessions',
    tutorización: 'Supervision',
    // cursos.yaml · tipo
    curso: 'Course',
    seminario: 'Seminar',
    certificación: 'Certification',
    // formacion.yaml · trabajo.tipo
    tfg: "Bachelor's thesis",
    tfm: "Master's thesis",
    'tesis doctoral': 'PhD thesis',
  },
  ui: {
    saltar: 'Skip to content',
    abrirMenu: 'Open menu',
    cerrarMenu: 'Close menu',
    secciones: 'Sections',
    arriba: 'Back to top',
    visor: 'Photo viewer',
    cerrar: 'Close',
    anterior: 'Previous photo',
    siguiente: 'Next photo',
    ampliar: 'Enlarge photo',
    fotoDe: (n: string) => `Photo of ${n}`,
    temaClaro: 'Switch to light theme',
    temaOscuro: 'Switch to dark theme',
    cambiarIdioma: 'Leer en español',
    actualizado: 'Updated',
  },
  redes: {
    institucional: 'Institutional profile',
    web: 'Website',
  },
};

export const TEXTOS: Record<Idioma, Textos> = { es, en };

export function t(lang: Idioma): Textos {
  return TEXTOS[lang];
}

/** Traduce un valor de texto libre conocido ("Prácticas" → "Lab sessions"); si no, lo deja igual. */
export function traducirValor(lang: Idioma, valor?: string): string | undefined {
  if (!valor) return valor;
  return TEXTOS[lang].valores[valor.trim().toLowerCase()] ?? valor;
}

/** Idioma de la página actual a partir de la URL (/en/... → inglés). */
export function idiomaDeUrl(url: URL): Idioma {
  return /^\/en(\/|$)/.test(url.pathname) ? 'en' : 'es';
}
