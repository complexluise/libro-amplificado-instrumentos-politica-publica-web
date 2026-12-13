# Sitio navegable del Estado del Arte — especificación

Sitio estático (SPA) para **leer el estado del arte** y **explorar la red de acoplamiento
bibliográfico**, con una base **DuckDB** en el navegador (DuckDB-WASM). Cada cita del texto se puede
abrir en un panel lateral con todo lo que se sabe del trabajo. Idioma de la interfaz: español.

## Base: la red del laboratorio de cocreación

Toma como base la app del laboratorio, en
`C:\Users\luise\Documents\Politica\laboratorio-cocreacion-trama\` (Svelte 5 + Vite + TypeScript, pnpm):

- **Identidad visual:** copia literal de los tokens de `web/src/app.css:3-16` (`--tinta`, `--papel`,
  `--fondo`, `--borde`, `--acento`, `--enlace`, fuentes; Space Grotesk Variable vía
  `@fontsource-variable/space-grotesk` para títulos). Mismo estilo de paneles, chips, botones.
- **Estructura de página:** copia el patrón de `web/src/lib/paginas/PaginaRed.svelte` (grilla
  `clamp(240px,22vw,300px) | 1fr | clamp(300px,28vw,380px)`, panel de filtros que se pliega < 1100px,
  panel de detalle a la derecha que en < 861px se vuelve hoja inferior con asa).
- **Componentes a adaptar:** `DetailPanel.svelte` (estructura y estilo del panel), `Buscador.svelte`,
  `ControlesZoom.svelte`, `Leyenda.svelte`, `MigaDePan.svelte`, `web/src/lib/graph/acciones.ts`
  (zoom/arrastre), `web/src/lib/graph/etiquetas.ts` (etiquetas sin solapamiento, tamaño constante en
  pantalla), `packages/red/src/vecindario.ts` (foco en vecindario), `packages/red/src/buscar.ts`
  (búsqueda sin tildes), `web/src/lib/rutas.ts` (rutas por hash).
- **Diferencia obligada:** la red del laboratorio tiene cientos de nodos y la dibuja en SVG con
  d3-force. Esta tiene **4.741 nodos y 83.129 aristas**: dibuja en **`<canvas>`** con el **layout
  precomputado** (`papers.x`, `papers.y`), sin simulación. Mantén las interacciones del laboratorio
  (hover con etiqueta, clic = foco en vecindario con el resto atenuado a ~0,12, clic en vacío = salir,
  Esc = salir, zoom +/−/encuadrar, búsqueda, filtros).

## Dónde vive y cómo se construye

- Carpeta: `C:\Users\luise\Documents\Proyectos\Investigación\instrumentos-politica-publica\web\`
  (ya existen `web/public/data/…`; NO los borres ni los regeneres: los produce un script de Python).
- Svelte 5 (runes) + Vite + TypeScript, con **npm** (pnpm de Volta está roto en esta máquina: no lo uses). `vite.config.ts` con `base: "./"`. **No** uses el
  build IIFE del laboratorio: DuckDB-WASM necesita servidor http y workers.
- Scripts: `npm run dev`, `npm run build` (a `web/dist`), `npm run preview`, `npm test` (vitest).
- Dependencias: `svelte@^5`, `vite`, `@sveltejs/vite-plugin-svelte`, `typescript`, `d3-zoom`,
  `d3-selection`, `d3-quadtree`, `@duckdb/duckdb-wasm` (fija una versión estable concreta),
  `marked`, `mermaid`, `@fontsource-variable/space-grotesk`, `vitest`.
- DuckDB-WASM: usa los bundles de jsDelivr (`duckdb.getJsDelivrBundles()` + `selectBundle`) para no
  empaquetar los workers. Crea el worker con un Blob URL (`importScripts`), patrón oficial.

## Datos (ya generados en `web/public/data/`)

- `parquet/*.parquet` — cargar al iniciar en DuckDB en memoria:
  `CREATE TABLE t AS SELECT * FROM read_parquet('<url absoluta>')` (registra cada archivo con
  `db.registerFileURL(nombre, url, DuckDBDataProtocol.HTTP, false)`). La URL absoluta se arma con
  `new URL('data/parquet/t.parquet', location.href)`.
- `documento.md` — el estado del arte en Markdown. Las citas ya vienen como HTML:
  `<a class="cita" data-ids="doi:abc;src:def" href="#/documento?p=doi:abc">(Autor, 2020)</a>`.
  Las imágenes usan rutas `figuras/f1_mapa_red.png` → reescribir a `data/figuras/…`.
  Contiene bloques ```` ```mermaid ```` y callouts estilo GitHub (`> [!NOTE]`, `> [!IMPORTANT]`,
  `> [!WARNING]`) que hay que estilizar como cajas (Nota / Conexión propuesta / Advertencia).
  Las referencias al final traen `<span class="ref" id="ref-doi-abc" data-ids="doi:abc"></span>`.
- `figuras/*.png` — copia de `reporte/v2/figuras/` (crea la carpeta copiando esos PNG en el build
  o en `public/data/figuras/`; si no existe, cópialos con un script `scripts/copiar-figuras.mjs`
  ejecutado en `predev`/`prebuild`).
- `etiquetas.json` — `{id: {autor, anio}}` para mostrar «Autor (año)».

### Esquema (tablas)

```
papers(id, openalex, doi, title, year, abstract, language, authors VARCHAR[], venue, cited_by,
       keywords VARCHAR[], comunidad INT, corriente VARCHAR|null, en_red BOOL, en_muestra BOOL,
       estrato, centralidad, grado INT, x DOUBLE|null, y DOUBLE|null)        -- 4.812 filas
fichas(paper_id, base, problema, claim, metodo, evidencia, constructos VARCHAR[], limitaciones,
       postura, unidad_analisis, aporta_a VARCHAR[], relevancia INT, idea_clave,
       inferencias VARCHAR[], es_ruido BOOL, nota_ruido, confianza)        -- 288 (salida de un modelo)
edges(source, target, weight INT)                                          -- 83.129
corrientes(id, seccion, nombre, color, n_red, n_muestra)                   -- 8, color fijo validado
comunidades(id, corriente, n, palabras_clave VARCHAR[])
ecuaciones(id, capa, bloque, ecuacion, filtro, total, desde_2016, desde_2022)
procedencia(paper_id, ecuacion)                                            -- qué búsqueda trajo el trabajo
citas(paper_id, seccion_slug, seccion_titulo, n)                           -- dónde lo cita el documento
```
`slug` de una sección = minúsculas, sin tildes (NFD y quitar marcas), todo lo no alfanumérico → `-`,
sin guiones en los extremos. Implementa `src/lib/slug.ts` con exactamente esa regla (la usa la tabla
`citas`) y úsala para los `id` de los encabezados del documento.

Sub-preguntas P1–P8 (para chips): P1 Instrumento como unidad · P2 Relaciones entre instrumentos ·
P3 Cambio entre gobiernos · P4 Herramientas formales · P5 Extracción desde texto · P6 Validación
participativa · P7 Capacidad estatal · P8 Empalme y transición.

## Vistas (rutas por hash)

1. **`#/` Portada.** Título «El instrumento de política pública como nodo», el resumen del documento
   (la sección «Resumen»), tres tarjetas: *Leer el estado del arte* → `#/documento`, *Explorar la
   red* → `#/red`, *Buscar un trabajo* (abre la búsqueda). Cifras: trabajos en la red, en la muestra,
   citados en el documento, búsquedas. Nota breve: el texto lo generó un modelo de lenguaje y está
   pendiente de revisión (ver sección «Autoría y uso de inteligencia artificial»).

2. **`#/documento` Estado del arte** (parámetros: `?p=<id>` abre el panel; `?s=<slug>` lleva a la sección).
   - Izquierda: índice (h2/h3) con resaltado de la sección visible (scrollspy). Plegable en móvil.
   - Centro: el documento renderizado (marked con HTML permitido; mermaid renderizado; imágenes
     centradas con pie; tablas con estilo del laboratorio; ancho de lectura ~70ch; tipografía cómoda).
   - Clic en una `a.cita`: `preventDefault`, abre el panel derecho con el/los trabajos (si son varios,
     pestañas o lista en el panel), marca la cita activa, actualiza `?p=` sin saltar el scroll.
     Teclado: las citas son focusables y se abren con Enter.
   - Derecha: **Panel del trabajo** (ver abajo). Sin selección: una guía corta «Cómo leer este
     documento» (las citas se abren aquí; las cajas «Conexión propuesta» son ideas del documento,
     no de los autores; las fichas son salidas de un modelo).

3. **`#/red` Red de acoplamiento** (parámetro `?p=<id>` enfoca el nodo).
   - Izquierda, **filtros:** corrientes (casillas con muestra de color y conteo; «sin corriente» en
     gris), «solo trabajos de la muestra», «solo citados en el documento», idioma (los más frecuentes),
     rango de años, **peso mínimo de acople** (deslizador 2–10, default 3; filtra qué aristas se dibujan).
   - Centro, **canvas:** nodos = círculos (radio en pantalla 1,5–6 px según `sqrt(grado)`), relleno con
     el color de la corriente (null → `#b3b3b3`); los citados en el documento llevan anillo de
     `--tinta`. Aristas finas, color `--enlace`, opacidad según peso. Etiquetas de corriente (nombre y
     sección, con halo blanco) en el centroide cuando el zoom es bajo; etiquetas de los trabajos más
     conectados del área visible cuando el zoom es alto (algoritmo de `etiquetas.ts`). Hover con
     `d3-quadtree`: tooltip «Autor (año) — título». Clic: foco en el vecindario (vecinos con
     aristas ≥ peso mínimo), resto atenuado, aristas del foco en `--acento`, encuadre animado.
     Controles de zoom (+, −, encuadrar) como en el laboratorio. HiDPI (`devicePixelRatio`).
     Redibujo con `requestAnimationFrame`; precomputa arrays tipados (`Float32Array`) para aristas.
   - Derecha: **Panel del trabajo**. Sin selección: «Cómo leer la red»: qué es el acople (dos
     trabajos se unen si citan al menos dos referencias en común), la leyenda de corrientes con
     nombre, color y enlace a su sección del documento, y cifras.

4. **Búsqueda global** (en la cabecera, en todas las vistas): consulta DuckDB por título, autores y
   abstract (`ILIKE` sin tildes: usa `strip_accents(lower(...))`), muestra 20 resultados con
   «Autor (año) — título» y chip de corriente; al elegir, abre el Panel del trabajo en la vista actual.

## Panel del trabajo (componente compartido)

Consulta DuckDB por id y muestra, en este orden:
1. Chip de corriente (color + «4.x Nombre», enlace a `#/documento?s=<slug de la sección>`), insignias:
   «En la red» / «Fuera de la red», «En la muestra (estrato)», «Citado en el documento».
2. Título, autores (máx. 6 + «et al.»), año, revista, idioma, enlace DOI u OpenAlex (nueva pestaña).
3. **Resumen (abstract)** — plegable si es largo; si no hay: «Sin resumen en el catálogo».
4. **Ficha generada por un modelo de lenguaje** (solo si existe; rótulo visible «Salida de un modelo
   de lenguaje, no revisada por el equipo»): idea clave, problema, tesis (`claim`), método, evidencia,
   constructos (chips), unidad de análisis, sub-preguntas (chips P1–P8 con nombre), inferencias
   (lista, rotulada «Inferencias del modelo»), y si `es_ruido`: aviso «Marcado como ajeno a la pregunta».
5. **Dónde lo cita el estado del arte:** lista de secciones (`citas`) con enlace a `#/documento?s=slug&p=id`.
6. **Búsquedas que lo trajeron:** `procedencia` ⨝ `ecuaciones` — id, bloque y la ecuación (plegable).
7. **Vecinos en la red:** los 10 con más peso de acople (unir `edges` en ambos sentidos), con
   «Autor (año) — título» y peso; clic abre ese trabajo en el panel.
8. Botones: «Ver en la red» (`#/red?p=id`, si `en_red`) y «Ver en el documento» (primera sección donde se cita).
Botón cerrar (Esc también). `aria-live="polite"` en el contenido; el foco va al título al abrir.

## Accesibilidad y calidad

- WCAG 2.2 AA: contraste de texto ≥ 4,5:1, controles con foco visible, todo operable con teclado,
  `prefers-reduced-motion` desactiva animaciones de encuadre, textos alternativos en figuras (el pie).
- La red: además del canvas, ofrece en el panel izquierdo una lista accesible de los resultados del
  filtro (por ejemplo, los 50 más conectados) para quien no use puntero.
- Estado de carga: «Cargando la base de datos…» mientras DuckDB inicializa; errores visibles.
- Tests (vitest): `slug` (incluye «4.1 Redes de política (centradas en actores)» →
  `4-1-redes-de-politica-centradas-en-actores` y «Dónde chocan» → `donde-chocan`), el preprocesador de
  callouts, y el cálculo de vecindario/filtro de aristas por peso (funciones puras en `src/lib/`).
- `npm run build` debe pasar sin errores de tipos. Deja un `web/README.md` breve: cómo correr
  (`npm install`, `npm run dev`), de dónde salen los datos (`uv run … ecuaciones/render_v2.py` y
  `ecuaciones/construir_db_web.py`) y cómo desplegar `dist/` en un servidor estático.
