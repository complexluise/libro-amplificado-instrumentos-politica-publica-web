# Sitio navegable del Estado del Arte

SPA estática (Svelte 5 + Vite + TypeScript) para leer el estado del arte y explorar la red de acoplamiento
bibliográfico. La base de datos corre en el navegador con DuckDB-WASM. Especificación: `SPEC.md`.

## Cómo correr

```bash
npm install
npm run dev        # servidor de desarrollo (http://localhost:5173)
npm run build      # type-check (svelte-check) + build a dist/
npm run preview    # sirve dist/
npm test           # vitest
```

Requiere Node 22 y acceso a `cdn.jsdelivr.net` (de ahí salen el wasm y el worker de DuckDB). Se usa npm
(pnpm está roto en la máquina de desarrollo).

## De dónde salen los datos

`public/data/` lo generan scripts de Python y **no se edita a mano**:

- `ecuaciones/render_v2.py` (con `uv run …`): `documento.md`, `figuras/` y `etiquetas.json`.
- `ecuaciones/construir_db_web.py` (con `uv run …`): `parquet/*.parquet` (y `eas.duckdb`, que el sitio no usa).

Al iniciar, el sitio registra cada parquet por URL y crea las tablas en una DuckDB en memoria
(`src/lib/db.ts`).

## Cómo desplegar

`npm run build` deja todo en `dist/` (con `base: "./"`, rutas relativas): copiar `dist/` a cualquier servidor
estático, incluso en un subdirectorio. **Debe servirse por http(s)** (no por `file://`), y el servidor tiene que
aceptar peticiones `Range` para los parquet (la mayoría lo hace; GitHub Pages, nginx, `vite preview` sí).
`dist/data/eas.duckdb` no lo usa el sitio y puede borrarse del despliegue.

## Estructura

- `src/lib/db.ts`: DuckDB-WASM y consultas. `src/lib/slug.ts`, `callouts.ts`, `documento.ts`, `red.ts`,
  `etiquetas.ts`, `rutas.ts`, `nombres.ts`: lógica pura (con tests `*.test.ts`).
- `src/lib/paginas/`: Inicio, Documento, Red. `src/lib/components/`: Cabecera, Buscador, Disposicion (grilla de
  tres paneles / hoja inferior), PanelTrabajo, ControlesZoom. `src/lib/graph/RedCanvas.svelte`: red en `<canvas>`.

## Decisiones

- **DuckDB-WASM 1.32.0 fijada exacta.** Es la última versión estable publicada (las posteriores en npm son
  `-dev`). Los bundles se cargan de jsDelivr con `getJsDelivrBundles()` y el worker se crea con un Blob URL
  (`importScripts`), como pide la spec; el wasm y el worker no se empaquetan.
- **Figuras:** ya estaban en `public/data/figuras/`, así que no se agregó `scripts/copiar-figuras.mjs`.
- **Sin d3-transition:** el encuadre animado de la red interpola a mano con `requestAnimationFrame` sobre
  `d3-zoom` (y se desactiva con `prefers-reduced-motion`), para no sumar una dependencia fuera de la lista de la spec.
- **Enlace a la sección de una corriente:** el panel enlaza `#/documento?s=4-1` (slug del número de sección);
  la vista del documento resuelve `?s=` por id exacto o, si no existe, por prefijo `4-1-…`, porque los títulos de
  las secciones del documento no coinciden con los nombres de `corrientes`.
- **«Ver en el documento»:** usa la primera sección donde se cita según el orden del documento (se calcula
  de los encabezados de `documento.md`, porque `citas` no trae posición).
- **Búsqueda:** `strip_accents(lower(x)) LIKE` (equivalente a `ILIKE` sin tildes) sobre título, autores y resumen;
  si se elige un resultado desde la portada, se abre en `#/documento?p=…`.
- **Callouts:** `[!TIP]`/`[!CAUTION]` se mapean a Nota/Advertencia; `NOTE`→Nota, `IMPORTANT`→Conexión propuesta,
  `WARNING`→Advertencia.
- **Idiomas del filtro:** los 4 más frecuentes (en, es, pt, fr) más «Otros».
- **Diseño:** el sistema (tokens, tipografía, componentes, contrastes verificados) está en `DISEÑO.md`; los tokens
  viven en `src/app.css`. Fuentes autoalojadas con `@fontsource-variable`: Literata (lectura), Space Grotesk
  (títulos) y JetBrains Mono (datos).
- **Ir a una sección (`?s=`):** se desplaza solo el marco de lectura (no `scrollIntoView`, que movía la página y
  escondía la cabecera), espera a mermaid y a las imágenes anteriores al destino, y re-alinea mientras el texto
  cambie de alto, hasta que el lector mueva el scroll.
- **Build:** `chunkSizeWarningLimit` alto porque mermaid (carga diferida por diagrama) incluye chunks grandes
  (elk); solo se descargan si el documento tiene un diagrama de ese tipo.
