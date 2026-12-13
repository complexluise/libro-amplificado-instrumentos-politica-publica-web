<script lang="ts">
  import { aristasRed, nodosRed, type Base, type NodoRed } from "$lib/db.ts";
  import type { ControlesVista } from "$lib/acciones.ts";
  import { CONTROLES_NULOS } from "$lib/acciones.ts";
  import ControlesZoom from "$lib/components/ControlesZoom.svelte";
  import Disposicion from "$lib/components/Disposicion.svelte";
  import PanelTrabajo from "$lib/components/PanelTrabajo.svelte";
  import RedCanvas from "$lib/graph/RedCanvas.svelte";
  import { autorAnio, autorAnioTitulo } from "$lib/nombres.ts";
  import { aristasVisibles, construirRed, type RedDatos } from "$lib/red.ts";
  import { hrefDe } from "$lib/rutas.ts";
  import { slug } from "$lib/slug.ts";
  import { actualizarParams, ruta } from "$lib/state/ruta.svelte.ts";
  import { COLOR_SIN_CORRIENTE } from "$lib/tipos.ts";

  interface Props {
    base: Base;
  }
  let { base }: Props = $props();

  const IDIOMAS: Record<string, string> = { en: "Inglés", es: "Español", pt: "Portugués", fr: "Francés" };
  const SIN = "__sin__";
  const OTROS = "__otros__";

  let nodos = $state<NodoRed[]>([]);
  let datos = $state<RedDatos | null>(null);
  let error = $state<string | null>(null);

  $effect(() => {
    let vivo = true;
    Promise.all([nodosRed(base), aristasRed(base)])
      .then(([n, a]) => {
        if (!vivo) return;
        nodos = n;
        datos = construirRed(n, a);
      })
      .catch((e) => (error = e instanceof Error ? e.message : String(e)));
    return () => (vivo = false);
  });

  // ------------------------------------------------------------ filtros
  const corrientePorId = $derived(new Map(base.corrientes.map((c) => [c.id, c])));
  let corrientesOff = $state<Set<string>>(new Set());
  let soloMuestra = $state(false);
  let soloCitados = $state(false);
  let idiomasOff = $state<Set<string>>(new Set());
  let minPeso = $state(3);
  let anioMin = $state<number | null>(null);
  let anioMax = $state<number | null>(null);

  const idiomasTop = $derived.by(() => {
    const cuenta = new Map<string, number>();
    for (const n of nodos) if (n.language) cuenta.set(n.language, (cuenta.get(n.language) ?? 0) + 1);
    return [...cuenta.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
  });
  const claveIdioma = (n: NodoRed) => (n.language && idiomasTop.some(([l]) => l === n.language) ? n.language : OTROS);

  const rangoAnios = $derived.by(() => {
    let a = Infinity, b = -Infinity;
    for (const n of nodos) if (n.year) { a = Math.min(a, n.year); b = Math.max(b, n.year); }
    return a === Infinity ? { min: 1990, max: 2026 } : { min: a, max: b };
  });
  const desde = $derived(anioMin ?? rangoAnios.min);
  const hasta = $derived(anioMax ?? rangoAnios.max);

  const conteoCorriente = $derived.by(() => {
    const m = new Map<string, number>();
    for (const n of nodos) m.set(n.corriente ?? SIN, (m.get(n.corriente ?? SIN) ?? 0) + 1);
    return m;
  });

  const visible = $derived.by(() => {
    const v = new Uint8Array(nodos.length);
    nodos.forEach((n, i) => {
      if (corrientesOff.has(n.corriente ?? SIN)) return;
      if (soloMuestra && !n.en_muestra) return;
      if (soloCitados && !n.citado) return;
      if (idiomasOff.has(claveIdioma(n))) return;
      if (n.year !== null && (n.year < desde || n.year > hasta)) return;
      v[i] = 1;
    });
    return v;
  });
  const nVisibles = $derived(visible.reduce((s, x) => s + x, 0));
  const nAristas = $derived(datos ? aristasVisibles(datos, minPeso, visible).length : 0);

  const colores = $derived(nodos.map((n) => (n.corriente ? corrientePorId.get(n.corriente)?.color : undefined) ?? COLOR_SIN_CORRIENTE));
  const corrienteDe = $derived(nodos.map((n) => n.corriente));
  const citado = $derived(Uint8Array.from(nodos, (n) => (n.citado ? 1 : 0)));
  const rotulos = $derived(base.corrientes.map((c) => ({ id: c.id, texto: `${c.seccion} ${c.nombre}`, color: c.color })));

  const masConectados = $derived.by(() => {
    const idx: number[] = [];
    nodos.forEach((_, i) => visible[i] && idx.push(i));
    return idx.sort((a, b) => nodos[b]!.grado - nodos[a]!.grado).slice(0, 50);
  });

  function alternar(conjunto: Set<string>, clave: string): Set<string> {
    const s = new Set(conjunto);
    if (s.has(clave)) s.delete(clave);
    else s.add(clave);
    return s;
  }

  // ------------------------------------------------------------ selección
  const p = $derived(ruta.params.p ?? null);
  const foco = $derived(datos && p ? (datos.indice.get(p) ?? null) : null);
  let derAbierta = $state(false);
  $effect(() => {
    derAbierta = p !== null;
  });

  const etiq = (i: number) => autorAnio(nodos[i]!.id, base.etiquetas, nodos[i]);
  const tip = (i: number) => autorAnioTitulo(nodos[i]!.id, base.etiquetas, nodos[i]!);

  let controles = $state<ControlesVista>(CONTROLES_NULOS);
  const fmt = (n: number) => n.toLocaleString("es-CO");
  // La leyenda flotante arranca plegada: en escritorio los filtros ya muestran los colores.
  const leyendaAbierta = false;

  function seleccionar(i: number | null) {
    actualizarParams({ p: i === null ? null : nodos[i]!.id });
  }
</script>

{#snippet filtros()}
  <div class="filtros">
    <fieldset>
      <legend class="rotulo">Corrientes</legend>
      {#each base.corrientes as c (c.id)}
        <label class="casilla">
          <input type="checkbox" checked={!corrientesOff.has(c.id)} onchange={() => (corrientesOff = alternar(corrientesOff, c.id))} />
          <span class="muestra" style:background={c.color} aria-hidden="true"></span>
          <span class="et"><span class="sec">{c.seccion}</span> {c.nombre}</span>
          <span class="n cifra-dato">{conteoCorriente.get(c.id) ?? 0}</span>
        </label>
      {/each}
      <label class="casilla">
        <input type="checkbox" checked={!corrientesOff.has(SIN)} onchange={() => (corrientesOff = alternar(corrientesOff, SIN))} />
        <span class="muestra" style:background={COLOR_SIN_CORRIENTE} aria-hidden="true"></span>
        <span class="et"><span class="sec"></span> Sin corriente</span>
        <span class="n cifra-dato">{conteoCorriente.get(SIN) ?? 0}</span>
      </label>
    </fieldset>

    <fieldset>
      <legend class="rotulo">Trabajos</legend>
      <label class="casilla"><input type="checkbox" bind:checked={soloMuestra} /><span class="et">Solo trabajos de la muestra</span></label>
      <label class="casilla"><input type="checkbox" bind:checked={soloCitados} /><span class="et">Solo citados en el documento</span></label>
    </fieldset>

    <fieldset>
      <legend class="rotulo">Idioma</legend>
      {#each idiomasTop as [l, n] (l)}
        <label class="casilla">
          <input type="checkbox" checked={!idiomasOff.has(l)} onchange={() => (idiomasOff = alternar(idiomasOff, l))} />
          <span class="et">{IDIOMAS[l] ?? l}</span><span class="n cifra-dato">{n}</span>
        </label>
      {/each}
      <label class="casilla">
        <input type="checkbox" checked={!idiomasOff.has(OTROS)} onchange={() => (idiomasOff = alternar(idiomasOff, OTROS))} />
        <span class="et">Otros</span>
      </label>
    </fieldset>

    <fieldset>
      <legend class="rotulo">Años</legend>
      <div class="anios">
        <label>Desde
          <input class="campo cifra-dato" type="number" min={rangoAnios.min} max={hasta} value={desde}
            onchange={(e) => (anioMin = Math.max(rangoAnios.min, Math.min(hasta, +e.currentTarget.value || rangoAnios.min)))} />
        </label>
        <label>Hasta
          <input class="campo cifra-dato" type="number" min={desde} max={rangoAnios.max} value={hasta}
            onchange={(e) => (anioMax = Math.min(rangoAnios.max, Math.max(desde, +e.currentTarget.value || rangoAnios.max)))} />
        </label>
      </div>
    </fieldset>

    <fieldset>
      <legend class="rotulo">Peso mínimo de acople</legend>
      <div class="deslizador-fila">
        <input class="deslizador" type="range" min="2" max="10" step="1" bind:value={minPeso} aria-label="Peso mínimo de acople" />
        <output class="valor cifra-dato">{minPeso}</output>
      </div>
      <p class="nota">Solo se dibujan aristas entre trabajos que comparten al menos {minPeso} referencias.</p>
    </fieldset>

    <p class="cifra" aria-live="polite">
      <span class="cifra-dato">{fmt(nVisibles)}</span> trabajos y <span class="cifra-dato">{fmt(nAristas)}</span> aristas visibles.
    </p>

    <h3 class="rotulo">Trabajos más conectados</h3>
    <ol class="lista-accesible" aria-label="Los 50 trabajos más conectados que pasan los filtros">
      {#each masConectados as i (i)}
        <li>
          <button type="button" class="enlace-btn" onclick={() => seleccionar(i)}>{tip(i)}</button>
        </li>
      {/each}
    </ol>
  </div>
{/snippet}

{#snippet guia()}
  <div class="guia">
    <p class="rotulo">Guía</p>
    <h2>Cómo leer la red</h2>
    <p>
      Cada punto es un trabajo. Dos trabajos se unen cuando <strong>citan al menos dos referencias en común</strong>
      (acople bibliográfico): cuantas más comparten, más fuerte la arista. El tamaño del punto crece con sus conexiones.
      La posición viene de un cálculo previo: los trabajos cercanos comparten referencias.
    </p>
    <p>
      Un anillo oscuro marca los trabajos que cita el estado del arte. Haz clic en un punto para ver su vecindario;
      clic en el vacío o Esc para salir.
    </p>
    <h3 class="rotulo">Corrientes</h3>
    <ul class="leyenda">
      {#each base.corrientes as c (c.id)}
        <li>
          <span class="muestra" style:background={c.color} aria-hidden="true"></span>
          <a href={hrefDe("documento", { s: slug(c.seccion) })}><span class="sec">{c.seccion}</span> {c.nombre}</a>
        </li>
      {/each}
      <li><span class="muestra" style:background={COLOR_SIN_CORRIENTE} aria-hidden="true"></span><span class="sec"></span> Sin corriente</li>
      <li><span class="muestra anillo" aria-hidden="true"></span><span class="sec"></span> Citado en el documento</li>
    </ul>
    <h3 class="rotulo">Cifras</h3>
    <dl class="cifras">
      <div><dt>Trabajos con posición en la red</dt><dd class="cifra-dato">{datos ? fmt(datos.n) : "…"}</dd></div>
      <div><dt>Aristas en total</dt><dd class="cifra-dato">{datos ? fmt(datos.peso.length) : "…"}</dd></div>
      <div><dt>Visibles con los filtros</dt><dd class="cifra-dato">{fmt(nVisibles)} · {fmt(nAristas)}</dd></div>
    </dl>
  </div>
{/snippet}

{#snippet centro()}
  {#if error}
    <p class="estado estado-error" role="alert">No se pudo cargar la red: {error}</p>
  {:else if !datos}
    <p class="estado estado-carga" role="status">Cargando la red…</p>
  {:else}
    <RedCanvas
      {datos}
      {colores}
      {corrienteDe}
      rotulosCorriente={rotulos}
      {citado}
      {visible}
      {minPeso}
      {foco}
      etiqueta={etiq}
      tooltip={tip}
      onseleccionar={seleccionar}
      oncontroles={(c) => (controles = c)}
    />
    <details class="leyenda-flotante" open={leyendaAbierta}>
      <summary>Leyenda</summary>
      <ul>
        {#each base.corrientes as c (c.id)}
          <li><span class="muestra" style:background={c.color} aria-hidden="true"></span><span class="sec">{c.seccion}</span> {c.nombre}</li>
        {/each}
        <li><span class="muestra" style:background={COLOR_SIN_CORRIENTE} aria-hidden="true"></span><span class="sec"></span> Sin corriente</li>
        <li><span class="muestra anillo" aria-hidden="true"></span><span class="sec"></span> Citado en el documento</li>
      </ul>
    </details>
    <div class="zoom"><ControlesZoom {controles} /></div>
  {/if}
{/snippet}

{#snippet der()}
  <PanelTrabajo
    {base}
    activo={p}
    onabrir={(id) => actualizarParams({ p: id })}
    oncerrar={() => actualizarParams({ p: null })}
    vacio={guia}
  />
{/snippet}

<Disposicion tituloIzq="Filtros" tituloDer={p ? "Trabajo" : "Cómo leer la red"} bind:derAbierta izq={filtros} {centro} {der} />

<style>
  .zoom {
    position: absolute;
    right: var(--e-3);
    bottom: var(--e-3);
    z-index: 5;
  }

  /* ---------- Leyenda flotante sobre el lienzo ---------- */
  .leyenda-flotante {
    position: absolute;
    left: var(--e-3);
    top: var(--e-3);
    z-index: 5;
    max-width: min(300px, calc(100% - 24px));
    font-size: var(--t-0);
    background: rgb(255 255 255 / 0.94);
    border: 1px solid var(--borde);
    border-radius: var(--r-m);
    box-shadow: var(--sombra-2);
    backdrop-filter: blur(6px);
  }
  .leyenda-flotante summary {
    display: flex;
    align-items: center;
    gap: var(--e-2);
    min-height: 36px;
    padding: 0 var(--e-3);
    font-family: var(--fuente-display);
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--tinta-suave);
    cursor: pointer;
    list-style: none;
  }
  .leyenda-flotante summary::-webkit-details-marker {
    display: none;
  }
  .leyenda-flotante summary::before {
    content: "";
    width: 6px;
    height: 6px;
    border-right: 1.5px solid currentColor;
    border-bottom: 1.5px solid currentColor;
    transform: rotate(-45deg);
    transition: transform var(--dur-rapida) var(--curva);
  }
  .leyenda-flotante[open] summary::before {
    transform: rotate(45deg);
  }
  .leyenda-flotante ul {
    list-style: none;
    margin: 0;
    padding: 0 var(--e-3) var(--e-3);
    display: grid;
    gap: 3px;
  }
  .leyenda-flotante li {
    display: flex;
    align-items: center;
    gap: 6px;
    line-height: 1.3;
  }

  /* ---------- Filtros ---------- */
  .filtros {
    font-size: var(--t-1);
  }
  fieldset {
    margin: 0 0 var(--e-5);
    padding: 0;
    border: none;
    min-width: 0;
  }
  legend {
    padding: 0;
    margin-bottom: var(--e-2);
  }
  .casilla {
    display: flex;
    align-items: center;
    gap: var(--e-2);
    min-height: var(--toque-min);
    margin: 0 calc(-1 * var(--e-2));
    padding: 2px var(--e-2);
    border-radius: var(--r-s);
    line-height: 1.3;
    cursor: pointer;
  }
  .casilla:hover {
    background: var(--hundido);
  }
  .casilla input {
    flex: none;
    width: 18px;
    height: 18px;
    margin: 0;
    accent-color: var(--acento);
    cursor: pointer;
  }
  .muestra {
    flex: none;
    width: 11px;
    height: 11px;
    border-radius: 50%;
  }
  .muestra.anillo {
    background: var(--papel);
    border: 2px solid var(--tinta);
  }
  .sec {
    display: inline-block;
    min-width: 2.1em;
    font-family: var(--fuente-dato);
    font-size: var(--t-0);
    color: var(--tinta-suave);
  }
  .et {
    flex: 1;
    min-width: 0;
  }
  .n {
    font-size: var(--t-0);
    color: var(--tinta-suave);
  }
  .anios {
    display: flex;
    gap: var(--e-3);
  }
  .anios label {
    display: flex;
    flex-direction: column;
    gap: var(--e-1);
    flex: 1;
    font-size: var(--t-0);
    color: var(--tinta-suave);
  }
  .deslizador-fila {
    display: flex;
    align-items: center;
    gap: var(--e-3);
  }
  .deslizador {
    flex: 1;
    min-height: var(--toque-min);
    margin: 0;
    accent-color: var(--acento);
  }
  .valor {
    display: grid;
    place-items: center;
    min-width: 32px;
    height: 28px;
    font-weight: 600;
    color: var(--acento-fuerte);
    background: var(--acento-suave);
    border-radius: var(--r-s);
  }
  .nota {
    margin: var(--e-1) 0 0;
    font-size: var(--t-0);
    line-height: 1.45;
    color: var(--tinta-suave);
  }
  .cifra {
    margin: 0 0 var(--e-5);
    padding: var(--e-3);
    font-size: var(--t-0);
    color: var(--tinta-suave);
    background: var(--papel);
    border: 1px solid var(--borde);
    border-radius: var(--r-m);
  }
  .cifra .cifra-dato {
    font-size: var(--t-1);
    font-weight: 600;
    color: var(--tinta);
  }
  .filtros h3 {
    margin: 0 0 var(--e-2);
  }
  .lista-accesible {
    margin: 0;
    padding-left: 26px;
    font-size: var(--t-0);
    line-height: 1.4;
  }
  .lista-accesible li {
    margin-bottom: 2px;
  }
  .lista-accesible li::marker {
    font-family: var(--fuente-dato);
    color: var(--tinta-suave);
  }
  .lista-accesible .enlace-btn {
    min-height: 24px;
  }

  /* ---------- Guía ---------- */
  .guia {
    font-size: var(--t-1);
    line-height: 1.55;
    padding-top: var(--e-3);
  }
  .guia h2 {
    margin: var(--e-1) 0 var(--e-3);
    font-family: var(--fuente-display);
    font-size: var(--t-4);
    line-height: 1.2;
    letter-spacing: -0.01em;
  }
  .guia p {
    margin: 0 0 var(--e-3);
  }
  .guia h3 {
    margin: var(--e-5) 0 var(--e-2);
    padding-top: var(--e-4);
    border-top: 1px solid var(--borde);
  }
  .leyenda {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .leyenda li {
    display: flex;
    align-items: center;
    gap: var(--e-2);
    min-height: 28px;
  }
  .cifras {
    margin: 0;
    display: grid;
    gap: var(--e-2);
  }
  .cifras div {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: var(--e-3);
    padding-bottom: var(--e-2);
    border-bottom: 1px solid var(--borde);
  }
  .cifras dt {
    color: var(--tinta-suave);
  }
  .cifras dd {
    margin: 0;
    font-weight: 600;
  }
</style>
