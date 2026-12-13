<script lang="ts">
  import {
    citasDe,
    fichaDe,
    procedenciaDe,
    trabajoPorId,
    vecinosDe,
    type Base,
  } from "$lib/db.ts";
  import { cargarDocumento, ordenDeSecciones } from "$lib/documento.ts";
  import { autorAnio, autorAnioTitulo, listaAutores } from "$lib/nombres.ts";
  import { hrefDe } from "$lib/rutas.ts";
  import { slug } from "$lib/slug.ts";
  import {
    COLOR_SIN_CORRIENTE,
    SUBPREGUNTAS,
    type CitaSeccion,
    type Ficha,
    type Procedencia,
    type Trabajo,
    type Vecino,
  } from "$lib/tipos.ts";
  import { tick, type Snippet } from "svelte";

  interface Props {
    base: Base;
    /** Trabajos del grupo (una cita puede traer varios). */
    ids?: string[];
    activo: string | null;
    onabrir: (id: string) => void;
    oncerrar: () => void;
    /** Contenido cuando no hay selección. */
    vacio: Snippet;
  }
  let { base, ids = [], activo, onabrir, oncerrar, vacio }: Props = $props();

  interface Datos {
    t: Trabajo;
    ficha: Ficha | null;
    citas: CitaSeccion[];
    procedencia: Procedencia[];
    vecinos: Vecino[];
  }

  let datos = $state<Datos | null>(null);
  let error = $state<string | null>(null);
  let cargando = $state(false);
  let resumenAbierto = $state(false);
  let titulo: HTMLElement | undefined = $state();
  let secuencia = 0;

  const corrientePorId = $derived(new Map(base.corrientes.map((c) => [c.id, c])));
  const etiquetaGrupo = $state<Record<string, string>>({});

  $effect(() => {
    const id = activo;
    const mia = ++secuencia;
    resumenAbierto = false;
    if (!id) {
      datos = null;
      error = null;
      return;
    }
    cargando = true;
    error = null;
    (async () => {
      try {
        const [t, ficha, citas, procedencia, vecinos, md] = await Promise.all([
          trabajoPorId(base, id),
          fichaDe(base, id),
          citasDe(base, id),
          procedenciaDe(base, id),
          vecinosDe(base, id, 10),
          cargarDocumento(),
        ]);
        if (mia !== secuencia) return;
        if (!t) {
          datos = null;
          error = `No se encontró el trabajo «${id}» en el catálogo.`;
          return;
        }
        const orden = ordenDeSecciones(md);
        citas.sort((a, b) => (orden.get(a.slug) ?? 1e9) - (orden.get(b.slug) ?? 1e9));
        datos = { t, ficha, citas, procedencia, vecinos };
        await tick();
        titulo?.focus({ preventScroll: true });
      } catch (e) {
        if (mia === secuencia) error = e instanceof Error ? e.message : String(e);
      } finally {
        if (mia === secuencia) cargando = false;
      }
    })();
  });

  // Etiquetas «Autor (año)» de las pestañas del grupo.
  $effect(() => {
    for (const id of ids) {
      if (etiquetaGrupo[id]) continue;
      etiquetaGrupo[id] = autorAnio(id, base.etiquetas);
      if (!base.etiquetas[id]) {
        trabajoPorId(base, id).then((t) => {
          if (t) etiquetaGrupo[id] = autorAnio(id, base.etiquetas, t);
        });
      }
    }
  });

  const urlExterna = (t: Trabajo) =>
    t.doi ? (t.doi.startsWith("http") ? t.doi : `https://doi.org/${t.doi}`) : t.openalex ? (t.openalex.startsWith("http") ? t.openalex : `https://openalex.org/${t.openalex}`) : null;

  const LARGO_RESUMEN = 700;
</script>

<svelte:window onkeydown={(e) => e.key === "Escape" && activo && oncerrar()} />

<div class="panel">
  {#if !activo}
    {@render vacio()}
  {:else}
    <div class="cab">
      <span class="rotulo">Trabajo</span>
      <button type="button" class="btn btn-fantasma btn-icono cerrar" aria-label="Cerrar el panel del trabajo" title="Cerrar (Esc)" onclick={oncerrar}>
        <span class="x" aria-hidden="true"></span>
      </button>
    </div>

    {#if ids.length > 1}
      <div class="pestanas" role="group" aria-label="Trabajos de esta cita">
        {#each ids as id (id)}
          <button type="button" class="pestana" aria-pressed={id === activo} onclick={() => onabrir(id)}>
            {etiquetaGrupo[id] ?? id}
          </button>
        {/each}
      </div>
    {/if}

    <div aria-live="polite" class="contenido">
      {#if error}
        <p class="estado estado-error" role="alert">{error}</p>
      {:else if cargando && !datos}
        <p class="estado estado-carga" role="status">Cargando el trabajo…</p>
      {:else if datos}
        {@const t = datos.t}
        {@const c = t.corriente ? corrientePorId.get(t.corriente) : undefined}
        {@const url = urlExterna(t)}

        <div class="insignias">
          {#if c}
            <a class="chip-corriente" href={hrefDe("documento", { s: slug(c.seccion) })} style:--c={c.color}>
              <span class="punto-corriente" aria-hidden="true"></span>{c.seccion} {c.nombre}
            </a>
          {:else}
            <span class="chip-corriente" style:--c={COLOR_SIN_CORRIENTE}><span class="punto-corriente" aria-hidden="true"></span>Sin corriente</span>
          {/if}
          {#if datos.citas.length}<span class="insignia insignia-fuerte">Citado en el documento</span>{/if}
          <span class="insignia">{t.en_red ? "En la red" : "Fuera de la red"}</span>
          {#if t.en_muestra}<span class="insignia">En la muestra{t.estrato ? ` (${t.estrato})` : ""}</span>{/if}
        </div>

        <h2 tabindex="-1" bind:this={titulo}>{t.title ?? "(sin título)"}</h2>
        {#if t.authors.length}<p class="autores">{listaAutores(t.authors)}</p>{/if}
        <p class="meta">
          <span class="cifra-dato">{t.year ?? "s. f."}</span>
          {#if t.venue}<span class="sep" aria-hidden="true">·</span><span>{t.venue}</span>{/if}
          {#if t.language}<span class="sep" aria-hidden="true">·</span><span>idioma: <span class="cifra-dato">{t.language}</span></span>{/if}
        </p>
        {#if url}
          <p class="externo">
            <a href={url} target="_blank" rel="noopener noreferrer">{t.doi ? "Abrir DOI" : "Abrir en OpenAlex"}<span class="solo-lectores"> (nueva pestaña)</span><span aria-hidden="true"> ↗</span></a>
          </p>
        {/if}

        <section class="seccion">
          <h3 class="rotulo">Resumen</h3>
          {#if t.abstract}
            <p class="resumen" class:recortado={t.abstract.length > LARGO_RESUMEN && !resumenAbierto}>{t.abstract}</p>
            {#if t.abstract.length > LARGO_RESUMEN}
              <button type="button" class="enlace-btn" aria-expanded={resumenAbierto} onclick={() => (resumenAbierto = !resumenAbierto)}>
                {resumenAbierto ? "Mostrar menos" : "Mostrar todo el resumen"}
              </button>
            {/if}
          {:else}
            <p class="tenue">Sin resumen en el catálogo.</p>
          {/if}
        </section>

        {#if datos.ficha}
          {@const f = datos.ficha}
          <section class="ficha" aria-labelledby="ficha-t">
            <div class="ficha-cab">
              <span class="ficha-sello">Salida de un modelo</span>
              <h3 id="ficha-t">Ficha generada por un modelo de lenguaje</h3>
              <p class="aviso-ia">Salida de un modelo de lenguaje, no revisada por el equipo.</p>
            </div>
            {#if f.es_ruido}
              <p class="aviso-ruido" role="note">
                <strong>Marcado como ajeno a la pregunta.</strong>{f.nota_ruido ? ` ${f.nota_ruido}` : ""}
              </p>
            {/if}
            <dl>
              {#if f.idea_clave}<dt>Idea clave</dt><dd class="idea">{f.idea_clave}</dd>{/if}
              {#if f.problema}<dt>Problema</dt><dd>{f.problema}</dd>{/if}
              {#if f.claim}<dt>Tesis</dt><dd>{f.claim}</dd>{/if}
              {#if f.metodo}<dt>Método</dt><dd>{f.metodo}</dd>{/if}
              {#if f.evidencia}<dt>Evidencia</dt><dd>{f.evidencia}</dd>{/if}
              {#if f.constructos.length}
                <dt>Constructos</dt>
                <dd class="chips">{#each f.constructos as k, i (i)}<span class="chip">{k}</span>{/each}</dd>
              {/if}
              {#if f.unidad_analisis}<dt>Unidad de análisis</dt><dd>{f.unidad_analisis}</dd>{/if}
              {#if f.aporta_a.length}
                <dt>Sub-preguntas</dt>
                <dd class="chips">
                  {#each f.aporta_a as p (p)}<span class="chip chip-p"><b>{p}</b> {SUBPREGUNTAS[p] ?? ""}</span>{/each}
                </dd>
              {/if}
              {#if f.inferencias.length}
                <dt>Inferencias del modelo</dt>
                <dd>
                  <ul class="inferencias">{#each f.inferencias as inf, i (i)}<li>{inf}</li>{/each}</ul>
                </dd>
              {/if}
            </dl>
          </section>
        {/if}

        <section class="seccion">
          <h3 class="rotulo">Dónde lo cita el estado del arte</h3>
          {#if datos.citas.length}
            <ul class="lista">
              {#each datos.citas as cs (cs.slug)}
                <li class="fila">
                  <a href={hrefDe("documento", { s: cs.slug, p: t.id })}>{cs.titulo}</a>
                  <span class="cuenta cifra-dato">{cs.n} {cs.n === 1 ? "cita" : "citas"}</span>
                </li>
              {/each}
            </ul>
          {:else}
            <p class="tenue">El documento no cita este trabajo.</p>
          {/if}
        </section>

        <section class="seccion">
          <h3 class="rotulo">Búsquedas que lo trajeron</h3>
          {#if datos.procedencia.length}
            <ul class="lista">
              {#each datos.procedencia as pr (pr.id)}
                <li>
                  <details>
                    <summary><span class="cifra-dato id-busqueda">{pr.id}</span>{pr.bloque ? ` ${pr.bloque}` : ""}</summary>
                    <code>{pr.ecuacion}</code>
                  </details>
                </li>
              {/each}
            </ul>
          {:else}
            <p class="tenue">Sin registro de búsqueda.</p>
          {/if}
        </section>

        <section class="seccion">
          <h3 class="rotulo">Vecinos en la red</h3>
          {#if datos.vecinos.length}
            {@const maxPeso = Math.max(...datos.vecinos.map((v) => v.peso))}
            <p class="nota-lista">Referencias en común con este trabajo.</p>
            <ul class="lista vecinos">
              {#each datos.vecinos as v (v.id)}
                <li class="fila">
                  <button type="button" class="enlace-btn" onclick={() => onabrir(v.id)}>
                    {autorAnioTitulo(v.id, base.etiquetas, v)}
                  </button>
                  <span class="peso" title="Peso de acople: referencias en común">
                    <span class="barra" style:width="{(v.peso / maxPeso) * 100}%" aria-hidden="true"></span>
                    <span class="cifra-dato">{v.peso}</span>
                  </span>
                </li>
              {/each}
            </ul>
          {:else}
            <p class="tenue">Sin vecinos en la red.</p>
          {/if}
        </section>

        <div class="acciones">
          {#if t.en_red}<a class="btn btn-primario" href={hrefDe("red", { p: t.id })}>Ver en la red</a>{/if}
          {#if datos.citas.length}
            <a class="btn" href={hrefDe("documento", { s: datos.citas[0]!.slug, p: t.id })}>Ver en el documento</a>
          {/if}
        </div>
      {/if}
    </div>
  {/if}
</div>

<style>
  .panel {
    font-size: var(--t-1);
    line-height: 1.55;
    color: var(--tinta);
  }
  .cab {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 0 -10px var(--e-2) 0;
    padding-top: var(--e-1);
  }
  .cerrar {
    color: var(--tinta-suave);
  }
  .x {
    position: relative;
    width: 14px;
    height: 14px;
  }
  .x::before,
  .x::after {
    content: "";
    position: absolute;
    top: 6px;
    left: -1px;
    width: 16px;
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    transform: rotate(45deg);
  }
  .x::after {
    transform: rotate(-45deg);
  }
  .pestanas {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: var(--e-3);
    padding-bottom: var(--e-3);
    border-bottom: 1px solid var(--borde);
  }
  .pestana {
    min-height: var(--toque-min);
    padding: 0 var(--e-3);
    font: inherit;
    font-size: var(--t-1);
    color: var(--tinta);
    background: var(--papel);
    border: 1px solid var(--borde-control);
    border-radius: var(--r-pastilla);
    cursor: pointer;
  }
  .pestana:hover {
    background: var(--hundido);
  }
  .pestana[aria-pressed="true"] {
    color: var(--acento-fuerte);
    background: var(--acento-suave);
    border-color: var(--acento);
    font-weight: 600;
  }
  .insignias {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  h2 {
    margin: var(--e-4) 0 var(--e-2);
    font-family: var(--fuente-display);
    font-size: var(--t-3);
    font-weight: 650;
    line-height: 1.25;
    letter-spacing: -0.005em;
    text-wrap: pretty;
  }
  /* El título recibe el foco al abrir (para lectores de pantalla); no es un control, no lleva anillo. */
  h2:focus,
  h2:focus-visible {
    outline: none;
  }
  .autores {
    margin: 0 0 2px;
    color: var(--tinta);
  }
  .meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0 6px;
    margin: 0;
    color: var(--tinta-suave);
  }
  .sep {
    color: var(--borde-control);
  }
  .externo {
    margin: var(--e-2) 0 0;
  }
  .externo a {
    display: inline-flex;
    align-items: center;
    min-height: var(--toque-min);
    font-weight: 600;
  }
  .seccion {
    margin-top: var(--e-5);
    padding-top: var(--e-4);
    border-top: 1px solid var(--borde);
  }
  .seccion > :global(.rotulo) {
    margin-bottom: var(--e-2);
  }
  .tenue {
    margin: 0;
    color: var(--tinta-suave);
  }
  .resumen {
    margin: 0 0 var(--e-1);
    font-family: var(--fuente-lectura);
    font-size: 0.90625rem;
    line-height: 1.6;
  }
  .resumen.recortado {
    display: -webkit-box;
    -webkit-line-clamp: 8;
    line-clamp: 8;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* ---------- Ficha: salida de máquina ---------- */
  .ficha {
    margin-top: var(--e-5);
    background: var(--maquina);
    border: 1px dashed var(--borde-control);
    border-radius: var(--r-m);
    overflow: hidden;
  }
  .ficha-cab {
    padding: var(--e-3) var(--e-4) var(--e-3);
    background:
      repeating-linear-gradient(-45deg, transparent 0 6px, rgb(35 38 46 / 0.045) 6px 7px),
      var(--maquina);
    border-bottom: 1px dashed var(--borde-control);
  }
  .ficha-sello {
    display: inline-block;
    padding: 1px 7px;
    font-family: var(--fuente-dato);
    font-size: var(--t-0);
    font-weight: 600;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    color: var(--papel);
    background: var(--tinta);
    border-radius: 4px;
  }
  .ficha h3 {
    margin: var(--e-2) 0 2px;
    font-family: var(--fuente-display);
    font-size: var(--t-2);
    font-weight: 650;
    line-height: 1.3;
  }
  .aviso-ia {
    margin: 0;
    font-size: var(--t-0);
    color: var(--tinta-suave);
  }
  .aviso-ruido {
    margin: var(--e-3) var(--e-4) 0;
    padding: var(--e-2) var(--e-3);
    color: var(--advertencia-texto);
    background: var(--advertencia-fondo);
    border-left: 3px solid var(--advertencia);
    border-radius: 4px;
  }
  dl {
    margin: 0;
    padding: var(--e-1) var(--e-4) var(--e-4);
  }
  dt {
    margin-top: var(--e-3);
    font-family: var(--fuente-dato);
    font-size: var(--t-0);
    font-weight: 600;
    letter-spacing: 0.02em;
    color: var(--tinta-suave);
  }
  dd {
    margin: 2px 0 0;
  }
  dd.idea {
    font-weight: 600;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-top: 4px;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 1px 8px;
    font-size: var(--t-0);
    line-height: 1.4;
    color: var(--tinta);
    background: var(--papel);
    border: 1px solid var(--borde);
    border-radius: var(--r-pastilla);
  }
  .chip-p b {
    font-family: var(--fuente-dato);
    font-weight: 700;
  }
  .inferencias {
    margin: 2px 0 0;
    padding-left: 18px;
  }
  .inferencias li {
    margin-bottom: 4px;
  }

  /* ---------- Listas ---------- */
  .lista {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: var(--e-2);
  }
  .fila {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--e-3);
  }
  .cuenta {
    flex: none;
    font-size: var(--t-0);
    color: var(--tinta-suave);
  }
  .nota-lista {
    margin: -4px 0 var(--e-2);
    font-size: var(--t-0);
    color: var(--tinta-suave);
  }
  .vecinos .enlace-btn {
    flex: 1;
    min-width: 0;
  }
  .peso {
    position: relative;
    flex: none;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    width: 48px;
    height: 20px;
    font-size: var(--t-0);
    font-weight: 600;
    color: var(--tinta);
  }
  .barra {
    position: absolute;
    left: 0;
    top: 50%;
    height: 4px;
    max-width: calc(100% - 22px);
    margin-top: -2px;
    border-radius: 2px;
    background: var(--acento);
    opacity: 0.55;
  }
  details {
    border-radius: var(--r-s);
  }
  summary {
    min-height: var(--toque-min);
    padding: 4px 0;
    cursor: pointer;
  }
  .id-busqueda {
    font-weight: 600;
  }
  details code {
    display: block;
    margin-top: 4px;
    padding: var(--e-2) 10px;
    font-family: var(--fuente-dato);
    font-size: var(--t-0);
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    background: var(--hundido);
    border-radius: var(--r-s);
  }
  .acciones {
    display: flex;
    flex-wrap: wrap;
    gap: var(--e-2);
    margin-top: var(--e-5);
    padding-top: var(--e-4);
    border-top: 1px solid var(--borde);
  }
</style>
