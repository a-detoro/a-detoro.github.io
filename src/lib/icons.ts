/**
 * Iconos SVG monocromos (24x24). Los de interfaz son de trazo fino; los de
 * perfiles académicos vienen de simple-icons (solo se usan al compilar, no
 * añaden JavaScript al cliente).
 */
import {
  siGooglescholar,
  siResearchgate,
  siOrcid,
  siGithub,
  siDblp,
  siScopus,
  siArxiv,
  siHuggingface,
  siX,
  siBluesky,
  siYoutube,
  siInstagram,
} from 'simple-icons';

type Icono = { kind: 'stroke' | 'fill'; body: string };

const s = (body: string): Icono => ({ kind: 'stroke', body });
const f = (path: string): Icono => ({ kind: 'fill', body: `<path d="${path}"/>` });

export const ICONOS: Record<string, Icono> = {
  mail: s('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
  pin: s('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  edificio: s('<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-5h6v5M9 11h.01M15 11h.01"/>'),
  grupo: s('<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2a5 5 0 0 1 5 5"/>'),
  premio: s('<circle cx="12" cy="9" r="6"/><path d="M8.5 13.9L7 22l5-3 5 3-1.5-8.1"/>'),
  documento: s('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>'),
  externo: s('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
  enlace: s('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
  abajo: s('<path d="M12 5v14M6 13l6 6 6-6"/>'),
  chevron: s('<path d="M6 9l6 6 6-6"/>'),
  arriba: s('<path d="M12 19V5M6 11l6-6 6 6"/>'),
  menu: s('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  cerrar: s('<path d="M6 6l12 12M18 6L6 18"/>'),
  punto: s('<path d="M9 6l6 6-6 6"/>'),
  izquierda: s('<path d="M15 6l-6 6 6 6"/>'),
  sol: s('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  luna: s('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'),

  /* Perfiles y redes */
  google_scholar: f(siGooglescholar.path),
  researchgate: f(siResearchgate.path),
  orcid: f(siOrcid.path),
  github: f(siGithub.path),
  dblp: f(siDblp.path),
  scopus: f(siScopus.path),
  arxiv: f(siArxiv.path),
  huggingface: f(siHuggingface.path),
  x: f(siX.path),
  bluesky: f(siBluesky.path),
  youtube: f(siYoutube.path),
  instagram: f(siInstagram.path),
  linkedin: s('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.5v.01M12 17v-6.5M12 13.5a2.5 2.5 0 0 1 5 0V17"/>'),
  institucional: s('<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-5h6v5M9 11h.01M15 11h.01"/>'),
  web: s('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
};

export const NOMBRES_RED: Record<string, string> = {
  google_scholar: 'Google Scholar',
  researchgate: 'ResearchGate',
  orcid: 'ORCID',
  github: 'GitHub',
  linkedin: 'LinkedIn',
  institucional: 'Perfil institucional',
  dblp: 'dblp',
  scopus: 'Scopus',
  arxiv: 'arXiv',
  huggingface: 'Hugging Face',
  x: 'X',
  bluesky: 'Bluesky',
  youtube: 'YouTube',
  instagram: 'Instagram',
  web: 'Web',
};
