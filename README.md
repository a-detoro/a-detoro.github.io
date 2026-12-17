# Web personal · Antonio De Toro Castro

CV online de una sola página hecho con [Astro](https://astro.build). Todo el
contenido vive en archivos YAML dentro de [`data/`](data/); la plantilla los lee
al compilar, ordena las listas por fecha y oculta las secciones y campos
vacíos. No hace falta tocar código para actualizar la web.

## Cómo añadir o editar contenido

1. Abre el archivo de [`data/`](data/) que corresponda (tabla de abajo).
2. Copia un bloque existente (desde el `-` inicial) y cambia los valores.
   Cada archivo explica sus campos en los comentarios de la cabecera.
3. `git commit` + `git push` a `main`. GitHub compila y publica solo en
   1–2 minutos en https://a-detoro.github.io.

| Quiero añadir…               | Archivo                     | Campos mínimos                                   |
| ---------------------------- | --------------------------- | ------------------------------------------------ |
| Un paper                     | `data/publicaciones.yaml`   | `titulo`, `autores`, `tipo`, `publicacion`, `anio` |
| Un congreso o ponencia       | `data/congresos.yaml`       | `evento`, `fecha`                                |
| Un premio o beca             | `data/premios.yaml`         | `nombre`, `tipo` (`premio` / `beca`)             |
| Una asignatura impartida     | `data/docencia.yaml`        | `asignatura`, `titulacion`, `curso`              |
| Un puesto                    | `data/experiencia.yaml`     | `puesto`, `entidad`                              |
| Una titulación               | `data/formacion.yaml`       | `titulo`, `institucion`                          |
| Un curso o seminario         | `data/cursos.yaml`          | `nombre`                                         |
| Un proyecto                  | `data/proyectos.yaml`       | `nombre`, `descripcion`                          |
| Una foto en la galería       | `data/galeria.yaml`         | `foto`                                           |
| Una noticia de prensa        | `data/prensa.yaml`          | `titulo`, `medio`                                |
| Bio, líneas, email, perfiles | `data/perfil.yaml`          | —                                                |
| Título y descripción SEO     | `data/sitio.yaml`           | —                                                |

Ejemplo, un paper aceptado:

```yaml
- titulo: Título del artículo
  autores: A. De Toro-Castro, M. Lupión, P.M. Ortigosa
  tipo: revista
  publicacion: Nombre de la revista
  anio: 2026
  estado: aceptado
```

### Reglas rápidas de YAML

- La sangría es con **espacios** (2), nunca tabuladores.
- Si un texto contiene `:` o empieza por `#`, `[`, `*` o `"`, ponlo entre comillas.
- Las fechas van entre comillas: `"2025"`, `"2025-11"`, `"2025-11-26"`.
- Un campo opcional se puede borrar o dejar vacío (`""`): no se muestra.
- Las secciones vacías (`[]`) desaparecen de la página y del menú.

Si te equivocas en un campo, el build falla con un mensaje que dice archivo,
entrada y campo, por ejemplo:

```
✖ Error en data/premios.yaml · entrada nº 1 («Best Paper Award»)
   - campo "tipo": Invalid option: expected one of "premio"|"beca"
```

Si hay un error, la versión publicada no se toca hasta que se corrige (lo verás en rojo en la pestaña *Actions* del repositorio).

### Fotos

1. Copia la foto (jpg, png o webp) a la carpeta [`fotos/`](fotos/). No hace
   falta reducirla: al publicar se redimensiona y se convierte a WebP.
2. Escribe solo el nombre del archivo en el YAML que quieras:
   - **Galería** («Momentos»): un bloque en `data/galeria.yaml`.
   - **Dentro de una entrada**: el campo `foto` de un congreso, premio, puesto
     o titulación (`congresos.yaml`, `premios.yaml`, `experiencia.yaml`,
     `formacion.yaml`). Sale como miniatura en su tarjeta.
   - **Portada** (`data/perfil.yaml`): `foto` es tu foto principal, en redondo
     junto al nombre (mejor cuadrada); `fondo` es la imagen de fondo de la
     portada (horizontal, se oscurece sola).
   - **Sobre mí**: `foto_sobre_mi` en `data/perfil.yaml` (mejor vertical).
   - **Noticias** (`data/prensa.yaml`): no hace falta nada. Si una noticia no
     lleva `foto`, al publicar se descarga la imagen principal de la propia
     noticia desde su `url`. También puedes poner otra imagen (`foto:
     https://...jpg` o un archivo de `fotos/`) o ninguna (`foto: no`).

Todas las fotos se abren a pantalla completa al pulsarlas (flechas, teclado
y deslizar en móvil). Si el nombre no coincide con ningún archivo, el build
falla y te lista las fotos que hay.

### PDFs

- PDFs de papers: guárdalos en `public/papers/` y enlázalos con
  `pdf: /papers/nombre.pdf`.
- Los PDF sueltos en la raíz del proyecto están en `.gitignore` para no
  publicar documentación personal por error.

## Idiomas (español / inglés)

La web se publica en español en `/` y en inglés en `/en/`; el botón **EN / ES**
de la barra superior cambia de una a otra manteniendo la sección.

- **Contenido**: en cualquier YAML, añade junto a un campo su versión en
  inglés con el sufijo `_en`. Si no existe, la versión inglesa usa el español.

  ```yaml
  - nombre: Beca de colaboración
    nombre_en: Collaboration grant
    entidad: Ministerio de Educación
    entidad_en: Spanish Ministry of Education
  ```

  Sirve también para listas (`distinciones_en`) y textos largos (`bio_en`).
  Los títulos de papers y los titulares de prensa se dejan como se publicaron.
- **Textos fijos** (menú, títulos de sección, botones, meses...): están en
  [`src/lib/i18n.ts`](src/lib/i18n.ts). También traduce solos los valores
  habituales de campos libres, como `tipo: Prácticas` → "Lab sessions".

## Menú

El menú superior agrupa las secciones en cinco entradas: **Sobre mí**,
**Investigación** (líneas, publicaciones, congresos, proyectos), **Trayectoria**
(experiencia, formación, docencia), **Reconocimientos** (premios, prensa,
galería) y **Contacto**. Las secciones vacías no aparecen, y un grupo con una
sola sección se muestra como enlace directo. Los grupos se definen en
`GRUPOS`, al principio de [`src/components/Pagina.astro`](src/components/Pagina.astro).

## Tema claro / oscuro

El botón del sol/luna cambia de tema y el navegador lo recuerda. Por defecto
la web se abre en oscuro. Los colores de cada tema están en las variables del
principio de [`src/styles/global.css`](src/styles/global.css): `:root` es el
oscuro y `:root[data-theme='light']` el claro. Los fondos de la portada se
invierten solos en el tema claro.

## Desarrollo local (opcional)

Requiere Node.js 22.12 o superior.

```powershell
npm install
```

```powershell
npm run dev
```

Abre <http://localhost:4321>. Al guardar un YAML la página se recarga sola.
`npm run build` genera la web estática en `dist/`.

## Publicación (GitHub Pages)

La web está en **https://a-detoro.github.io**, servida por GitHub Pages desde
el repositorio `a-detoro/a-detoro.github.io`. El flujo
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) la compila y
publica en cada push a `main`. Para volver a publicar sin cambios (por ejemplo
para refrescar las fotos de las noticias): pestaña *Actions* → *Publicar web* →
*Run workflow*.

**Dominio propio (opcional):** compra el dominio, añade en
*Settings → Pages → Custom domain* y pon esa dirección en `url` de
`data/sitio.yaml`.

## Estructura

```
data/                 contenido (lo único que hay que editar)
fotos/                fotos que se usan en los YAML (se optimizan solas)
public/               archivos estáticos: PDFs, imagen para redes
src/lib/data.ts             lectura y validación de los YAML (por idioma)
src/lib/i18n.ts             textos fijos de la interfaz en español e inglés
src/components/Pagina.astro plantilla de la página (común a los dos idiomas)
src/pages/index.astro       portada en español · src/pages/en/ en inglés
src/styles/global.css estilos (color de acento --accent y demás variables en :root)
```
