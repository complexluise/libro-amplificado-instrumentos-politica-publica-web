<script lang="ts" module>
  // Posición de lectura recordada al volver a la vista.
  let scrollGuardado = 0;
</script>

<script lang="ts">
  import Disposicion from "$lib/components/Disposicion.svelte";
  import PanelTrabajo from "$lib/components/PanelTrabajo.svelte";
  import type { Base } from "$lib/db.ts";
  import { cargarDocumento, renderizarMarkdown } from "$lib/documento.ts";
  import { hrefDe } from "$lib/rutas.ts";
  import { slug } from "$lib/slug.ts";
  import { actualizarParams, ruta } from "$lib/state/ruta.svelte.ts";
  import { onDestroy, tick } from "svelte";

  interface Props {
    base: Base;
  }
  let { base }: Props = $props();

  let html = $state("");
  let error = $state<string | null>(null);
  let lectura: HTMLElement | undefined = $state();
  let indice = $state<{ id: string; texto: string; nivel: number; color: string | null }[]>([]);
  let visibleId = $state<string | null>(null);
  let listo = $state(false);

  const s = $derived(ruta.params.s ?? null);
  const p = $derived(ruta.params.p ?? null);
  let grupo = $state<string[]>([]);
  let derAbierta = $state(false);

  // El grupo (pestañas) se mantiene mientras `p` pertenezca a él.
  $effect(() => {
    if (!p) {
      grupo = [];
    } else if (!grupo.includes(p)) {
      grupo = [p];
    }
    derAbierta = p !== null;
  });

  $effect(() => {
    let vivo = true;
    cargarDocumento()
      .then(async (md) => {
        if (!vivo) return;
        html = renderizarMarkdown(md);
        await tick();
        if (!vivo || !lectura) return;
        // Cada sección «4.x» lleva el color fijo de su corriente (encabezado e índice).
        const colorDe = (id: string) => base.corrientes.find((c) => id.startsWith(`${slug(c.seccion)}-`))?.color ?? null;
        for (const h of lectura.querySelectorAll<HTMLElement>("h3[id]")) {
          const color = colorDe(h.id);
          if (color) {
            h.classList.add("h-corriente");
            h.style.setProperty("--c", color);
          }
        }
        indice = [...lectura.querySelectorAll<HTMLElement>("h2[id], h3[id]")].map((h) => ({
          id: h.id,
          texto: h.textContent ?? "",
          nivel: h.tagName === "H2" ? 2 : 3,
          color: h.tagName === "H3" ? colorDe(h.id) : null,
        }));
        for (const a of lectura.querySelectorAll<HTMLAnchorElement>('a[href^="http"]')) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        listo = true;
        if (!ruta.params.s && scrollGuardado) lectura.scrollTop = scrollGuardado;
        mermaidListo = dibujarMermaid();
      })
      .catch((e) => (error = e instanceof Error ? e.message : String(e)));
    return () => (vivo = false);
  });

  /** Se resuelve cuando los diagramas ya ocupan su alto final (para desplazar con precisión). */
  let mermaidListo: Promise<void> = Promise.resolve();

  async function dibujarMermaid() {
    const nodos = lectura?.querySelectorAll<HTMLElement>("pre.mermaid");
    if (!nodos?.length) return;
    try {
      const mermaid = (await import("mermaid")).default;
      const css = getComputedStyle(document.documentElement);
      const token = (n: string) => css.getPropertyValue(n).trim();
      mermaid.initialize({
        startOnLoad: false,
        theme: "base",
        securityLevel: "strict",
        fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        themeVariables: {
          fontSize: "14px",
          primaryColor: token("--acento-tenue"),
          primaryBorderColor: token("--acento"),
          primaryTextColor: token("--tinta"),
          secondaryColor: token("--hundido"),
          tertiaryColor: token("--papel"),
          lineColor: token("--tinta-suave"),
          textColor: token("--tinta"),
          clusterBkg: token("--fondo"),
          clusterBorder: token("--borde-control"),
          edgeLabelBackground: token("--papel"),
        },
      });
      await mermaid.run({ nodes: [...nodos] });
    } catch (e) {
      console.warn("No se pudo dibujar un diagrama mermaid", e);
    }
  }

  function resolverSeccion(id: string): HTMLElement | null {
    if (!lectura) return null;
    const exacto = lectura.querySelector<HTMLElement>(`[id="${CSS.escape(id)}"]`);
    if (exacto) return exacto;
    // «4-1» lleva a la sección «4-1-redes-de-politica…».
    return [...lectura.querySelectorAll<HTMLElement>("h2[id], h3[id]")].find((h) => h.id.startsWith(`${id}-`)) ?? null;
  }

  // ------------------------------------------------------------ ir a la sección pedida por ?s=
  // Las figuras (carga diferida, sin alto declarado) y los diagramas cambian el alto del texto
  // DESPUÉS del primer salto, y el encabezado quedaba una sección antes. Por eso: salto inmediato,
  // espera a mermaid y a las imágenes que están antes del destino, y re-alineo mientras el
  // contenido siga cambiando de alto (hasta que el lector mueva el scroll por su cuenta).
  let secuenciaIr = 0;

  function alinear(el: HTMLElement) {
    // Se desplaza SOLO el marco de lectura (scrollIntoView movería también la página entera y
    // escondería la cabecera). `scroll-margin-top` del encabezado deja aire bajo el borde superior.
    if (!lectura) return;
    const margen = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    const delta = el.getBoundingClientRect().top - lectura.getBoundingClientRect().top - margen;
    if (Math.abs(delta) > 1) lectura.scrollTop += delta;
  }

  const esperar = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

  async function irASeccion(destino: string) {
    const el = resolverSeccion(destino);
    if (!el || !lectura) return;
    const mia = ++secuenciaIr;
    const marco = lectura;
    let tocado = false;
    const soltar = () => (tocado = true);
    const eventos = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    for (const e of eventos) marco.addEventListener(e, soltar, { passive: true, once: true });

    alinear(el);
    const ro = new ResizeObserver(() => {
      if (!tocado && mia === secuenciaIr) alinear(el);
    });
    const articulo = marco.querySelector("article");
    if (articulo) ro.observe(articulo);

    const previas = [...marco.querySelectorAll<HTMLImageElement>("img")].filter(
      (img) => img.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING,
    );
    for (const img of previas) img.loading = "eager";
    const cargas = previas.map((img) =>
      img.complete
        ? Promise.resolve()
        : new Promise<void>((r) => {
            img.addEventListener("load", () => r(), { once: true });
            img.addEventListener("error", () => r(), { once: true });
          }),
    );
    await Promise.race([Promise.all([mermaidListo, ...cargas]), esperar(6000)]);
    if (mia === secuenciaIr && !tocado) alinear(el);
    // Margen para el último reflujo (fuentes, decodificación de imágenes).
    await esperar(1500);
    ro.disconnect();
    for (const e of eventos) marco.removeEventListener(e, soltar);
  }

  $effect(() => {
    const destino = s;
    if (!listo || !destino) return;
    tick().then(() => irASeccion(destino));
  });

  // Marca la(s) cita(s) activa(s).
  $effect(() => {
    const activo = p;
    if (!listo || !lectura) return;
    for (const a of lectura.querySelectorAll<HTMLAnchorElement>("a.cita")) {
      const ids = (a.dataset.ids ?? "").split(";");
      const on = activo !== null && ids.includes(activo);
      a.classList.toggle("activa", on);
      if (on) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    }
  });

  function alClic(ev: MouseEvent) {
    const a = (ev.target as HTMLElement).closest<HTMLAnchorElement>("a.cita");
    if (!a) return;
    ev.preventDefault();
    const ids = (a.dataset.ids ?? "").split(";").filter(Boolean);
    if (!ids.length) return;
    grupo = ids;
    actualizarParams({ p: ids[0] });
  }

  // Resalte de la sección visible (scrollspy).
  let rafSpy = 0;
  function alScroll() {
    if (!lectura) return;
    scrollGuardado = lectura.scrollTop;
    if (rafSpy) return;
    rafSpy = requestAnimationFrame(() => {
      rafSpy = 0;
      if (!lectura) return;
      const tope = lectura.getBoundingClientRect().top + 90;
      let actual: string | null = indice[0]?.id ?? null;
      for (const it of indice) {
        const el = lectura.querySelector<HTMLElement>(`[id="${CSS.escape(it.id)}"]`);
        if (el && el.getBoundingClientRect().top <= tope) actual = it.id;
        else if (el) break;
      }
      visibleId = actual;
    });
  }
  onDestroy(() => cancelAnimationFrame(rafSpy));
</script>

{#snippet toc()}
  <nav aria-label="Índice del documento">
    <ul class="toc">
      {#each indice as it (it.id)}
        <li class:sub={it.nivel === 3}>
          <a href={hrefDe("documento", { s: it.id, p })} aria-current={visibleId === it.id ? "location" : undefined}>
            {#if it.color}<span class="toc-punto" style:background={it.color} aria-hidden="true"></span>{/if}
            <span>{it.texto}</span>
          </a>
        </li>
      {/each}
    </ul>
  </nav>
{/snippet}

{#snippet guia()}
  <div class="guia">
    <p class="rotulo">Guía</p>
    <h2>Cómo leer este documento</h2>
    <dl>
      <div>
        <dt><span class="muestra muestra-cita">(Autor, 2020)</span></dt>
        <dd>Las citas se abren en este panel con lo que se sabe del trabajo: resumen, búsquedas que lo trajeron y vecinos en la red.</dd>
      </div>
      <div>
        <dt><span class="muestra muestra-conexion">Conexión propuesta</span></dt>
        <dd>Ideas del documento para el proyecto, no de los autores citados.</dd>
      </div>
      <div>
        <dt><span class="muestra muestra-maquina">Salida de un modelo</span></dt>
        <dd>Las fichas de los trabajos las generó un modelo de lenguaje y el equipo no las ha revisado.</dd>
      </div>
    </dl>
    <p class="aviso-texto">
      El texto también lo generó un modelo de lenguaje y está pendiente de revisión. Detalle en
      <a href={hrefDe("documento", { s: "autoria-y-uso-de-inteligencia-artificial" })}>Autoría y uso de inteligencia artificial</a>.
    </p>
  </div>
{/snippet}

{#snippet centro()}
  <div class="lectura-marco" bind:this={lectura} onscroll={alScroll}>
    {#if error}
      <p class="estado estado-error" role="alert">No se pudo cargar el documento: {error}</p>
    {:else if !html}
      <p class="estado estado-carga" role="status">Cargando el documento…</p>
    {:else}
      <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
      <article class="lectura" onclick={alClic}>
        <header class="portadilla">
          <p class="rotulo">Estado del arte</p>
          <h1>El instrumento de política pública como nodo</h1>
        </header>
        {@html html}
      </article>
    {/if}
  </div>
{/snippet}

{#snippet der()}
  <PanelTrabajo
    {base}
    ids={grupo}
    activo={p}
    onabrir={(id) => actualizarParams({ p: id })}
    oncerrar={() => actualizarParams({ p: null })}
    vacio={guia}
  />
{/snippet}

<Disposicion tituloIzq="Índice" tituloDer={p ? "Trabajo" : "Cómo leer este documento"} bind:derAbierta izq={toc} {centro} {der} />

<style>
  .lectura-marco {
    position: absolute;
    inset: 0;
    overflow-y: auto;
    padding: var(--e-6) clamp(16px, 4vw, 48px) var(--e-8);
    background: var(--papel);
    scrollbar-width: thin;
    scrollbar-color: #c9ccd3 transparent;
  }

  /* ---------- Índice ---------- */
  .toc {
    list-style: none;
    margin: 0;
    padding: 0;
    font-size: var(--t-1);
  }
  .toc li {
    margin: 1px 0;
  }
  .toc li:not(.sub) {
    margin-top: var(--e-2);
  }
  .toc li:first-child {
    margin-top: 0;
  }
  .toc li.sub a {
    padding-left: 22px;
    font-weight: 400;
    color: var(--tinta-suave);
  }
  .toc a {
    position: relative;
    display: flex;
    align-items: baseline;
    gap: var(--e-2);
    min-height: var(--toque-min);
    padding: 6px var(--e-2) 6px 10px;
    border-radius: var(--r-s);
    color: var(--tinta);
    font-weight: 600;
    text-decoration: none;
    line-height: 1.35;
  }
  .toc a:hover {
    color: var(--tinta);
    background: var(--hundido);
  }
  .toc a[aria-current="location"] {
    color: var(--acento-fuerte);
    background: var(--acento-suave);
  }
  .toc a[aria-current="location"]::before {
    content: "";
    position: absolute;
    left: 0;
    top: 6px;
    bottom: 6px;
    width: 3px;
    border-radius: 2px;
    background: var(--acento);
  }
  .toc-punto {
    flex: none;
    width: 8px;
    height: 8px;
    margin-left: -14px;
    border-radius: 50%;
    transform: translateY(-1px);
  }

  /* ---------- Guía (panel sin selección) ---------- */
  .guia {
    font-size: var(--t-1);
    line-height: 1.55;
    padding-top: var(--e-3);
  }
  .guia h2 {
    margin: var(--e-1) 0 var(--e-4);
    font-family: var(--fuente-display);
    font-size: var(--t-4);
    line-height: 1.2;
    letter-spacing: -0.01em;
  }
  .guia dl {
    margin: 0;
    display: grid;
    gap: var(--e-4);
  }
  .guia dt {
    margin-bottom: var(--e-1);
  }
  .guia dd {
    margin: 0;
    color: var(--tinta-suave);
  }
  .muestra {
    display: inline-block;
    font-size: var(--t-1);
  }
  .muestra-cita {
    font-family: var(--fuente-lectura);
    font-size: var(--t-2);
    color: var(--acento);
    text-decoration: underline dotted;
    text-underline-offset: 0.22em;
  }
  .muestra-conexion {
    padding: 2px 10px;
    font-family: var(--fuente-display);
    font-size: var(--t-0);
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--conexion-texto);
    background: var(--conexion-fondo);
    border: 1px solid var(--conexion-borde);
    border-left: 4px solid var(--conexion);
    border-radius: var(--r-s);
  }
  .muestra-maquina {
    padding: 2px 10px;
    font-family: var(--fuente-dato);
    font-size: var(--t-0);
    color: var(--tinta);
    background: var(--maquina);
    border: 1px dashed var(--borde-control);
    border-radius: var(--r-s);
  }
  .aviso-texto {
    margin: var(--e-5) 0 0;
    padding-top: var(--e-4);
    border-top: 1px solid var(--borde);
    color: var(--tinta-suave);
  }

  /* =====================================================================
     Tipografía de lectura
     ===================================================================== */
  .lectura {
    max-width: var(--medida);
    margin: 0 auto;
    font-family: var(--fuente-lectura);
    font-size: var(--t-lectura);
    line-height: var(--interlineado-lectura);
    font-optical-sizing: auto;
    color: var(--tinta);
    hanging-punctuation: first;
    font-variant-numeric: oldstyle-nums proportional-nums;
  }
  .portadilla {
    padding-bottom: var(--e-5);
    margin-bottom: var(--e-2);
  }
  .lectura h1 {
    margin: var(--e-2) 0 0;
    font-family: var(--fuente-display);
    font-size: clamp(var(--t-6), 4.2vw, var(--t-8));
    font-weight: 700;
    line-height: 1.06;
    letter-spacing: -0.025em;
    text-wrap: balance;
  }
  .lectura :global(h2),
  .lectura :global(h3),
  .lectura :global(h4) {
    font-family: var(--fuente-display);
    color: var(--tinta);
    text-wrap: balance;
    scroll-margin-top: var(--e-5);
  }
  .lectura :global(h2) {
    margin: var(--e-8) 0 var(--e-4);
    padding-top: var(--e-5);
    border-top: 1px solid var(--tinta);
    font-size: var(--t-5);
    font-weight: 700;
    line-height: 1.15;
    letter-spacing: -0.015em;
  }
  .lectura :global(h3) {
    position: relative;
    margin: var(--e-7) 0 var(--e-3);
    font-size: var(--t-4);
    font-weight: 650;
    line-height: 1.22;
    letter-spacing: -0.01em;
  }
  /* Secciones de corriente: la barra lleva el color fijo de la corriente. */
  .lectura :global(h3.h-corriente) {
    margin-top: var(--e-8);
    padding-top: var(--e-4);
    border-top: 1px solid var(--borde);
  }
  .lectura :global(h3.h-corriente::before) {
    content: "";
    position: absolute;
    top: -3px;
    left: 0;
    width: 64px;
    height: 5px;
    border-radius: 3px;
    background: var(--c);
  }
  .lectura :global(h4) {
    margin: var(--e-6) 0 var(--e-2);
    font-size: var(--t-3);
    font-weight: 600;
    line-height: 1.3;
  }
  .lectura .portadilla + :global(h2) {
    margin-top: var(--e-3);
  }
  .lectura :global(h2 + h3) {
    margin-top: var(--e-5);
  }
  .lectura :global(h3 + h4) {
    margin-top: var(--e-4);
  }
  .lectura :global(p),
  .lectura :global(ul),
  .lectura :global(ol) {
    margin: 0 0 1.1em;
  }
  .lectura :global(li) {
    margin-bottom: 0.4em;
  }
  .lectura :global(li::marker) {
    color: var(--tinta-suave);
  }
  .lectura :global(strong) {
    font-weight: 650;
  }
  .lectura :global(a) {
    color: var(--acento);
    overflow-wrap: anywhere;
  }

  /* ---------- Citas ---------- */
  .lectura :global(a.cita) {
    color: var(--acento);
    text-decoration-line: underline;
    text-decoration-style: dotted;
    text-decoration-thickness: 1.5px;
    text-decoration-color: color-mix(in srgb, var(--acento) 60%, transparent);
    text-underline-offset: 0.24em;
    border-radius: 3px;
    box-decoration-break: clone;
    -webkit-box-decoration-break: clone;
    transition:
      background var(--dur-rapida) var(--curva),
      box-shadow var(--dur-rapida) var(--curva);
    cursor: pointer;
  }
  .lectura :global(a.cita:hover) {
    color: var(--acento-fuerte);
    text-decoration-style: solid;
    text-decoration-color: currentColor;
    background: var(--acento-tenue);
    box-shadow: 0 0 0 2px var(--acento-tenue);
  }
  .lectura :global(a.cita.activa) {
    color: var(--acento-fuerte);
    text-decoration-style: solid;
    text-decoration-thickness: 2px;
    text-decoration-color: var(--acento);
    background: var(--acento-suave);
    box-shadow: 0 0 0 3px var(--acento-suave);
  }

  /* ---------- Tablas ---------- */
  .lectura :global(table) {
    display: block;
    overflow-x: auto;
    max-width: 100%;
    margin: var(--e-5) 0 var(--e-6);
    border-collapse: collapse;
    font-family: var(--fuente-ui);
    font-size: var(--t-1);
    line-height: 1.45;
    font-variant-numeric: tabular-nums;
  }
  .lectura :global(th),
  .lectura :global(td) {
    padding: 10px 14px 10px 0;
    text-align: left;
    vertical-align: top;
    border-bottom: 1px solid var(--borde);
  }
  .lectura :global(th) {
    padding-top: 0;
    font-family: var(--fuente-display);
    font-size: var(--t-0);
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--tinta-suave);
    border-bottom: 2px solid var(--tinta);
  }
  .lectura :global(td:first-child) {
    font-weight: 600;
  }

  /* ---------- Figuras y diagramas ---------- */
  .lectura :global(figure) {
    margin: var(--e-6) 0;
  }
  .lectura :global(figure img) {
    display: block;
    max-width: 100%;
    height: auto;
    margin: 0 auto;
    padding: var(--e-2);
    background: var(--papel);
    border: 1px solid var(--borde);
    border-radius: var(--r-m);
  }
  .lectura :global(figcaption) {
    margin-top: var(--e-3);
    padding-left: var(--e-3);
    border-left: 2px solid var(--borde-control);
    font-family: var(--fuente-ui);
    font-size: var(--t-1);
    line-height: 1.5;
    color: var(--tinta-suave);
  }
  .lectura :global(pre.mermaid) {
    margin: var(--e-6) 0;
    padding: var(--e-4);
    overflow-x: auto;
    text-align: center;
    font-family: var(--fuente-ui);
    font-size: var(--t-1);
    background: var(--fondo);
    border-radius: var(--r-m);
  }
  .lectura :global(code) {
    padding: 1px 5px;
    font-family: var(--fuente-dato);
    font-size: 0.84em;
    background: var(--hundido);
    border-radius: 4px;
  }
  .lectura :global(blockquote) {
    margin: var(--e-5) 0;
    padding: 0 var(--e-4);
    border-left: 3px solid var(--borde-control);
    color: var(--tinta-suave);
  }
  .lectura :global(hr) {
    margin: var(--e-7) auto;
    width: 96px;
    border: none;
    border-top: 1px solid var(--borde-control);
  }

  /* ---------- Cajas (callouts) ---------- */
  .lectura :global(.callout) {
    --cc: var(--nota);
    --cc-texto: var(--nota-texto);
    --cc-fondo: var(--nota-fondo);
    --cc-borde: var(--nota-borde);
    margin: var(--e-6) 0;
    padding: var(--e-3) var(--e-5) var(--e-1);
    font-size: var(--t-2);
    line-height: 1.62;
    background: var(--cc-fondo);
    border: 1px solid var(--cc-borde);
    border-left: 4px solid var(--cc);
    border-radius: var(--r-s) var(--r-m) var(--r-m) var(--r-s);
  }
  .lectura :global(.callout-conexion) {
    --cc: var(--conexion);
    --cc-texto: var(--conexion-texto);
    --cc-fondo: var(--conexion-fondo);
    --cc-borde: var(--conexion-borde);
  }
  .lectura :global(.callout-advertencia) {
    --cc: var(--advertencia);
    --cc-texto: var(--advertencia-texto);
    --cc-fondo: var(--advertencia-fondo);
    --cc-borde: var(--advertencia-borde);
  }
  .lectura :global(.callout p) {
    margin-bottom: 0.8em;
  }
  .lectura :global(.callout-titulo) {
    display: flex;
    align-items: center;
    gap: var(--e-2);
    margin: 0 0 var(--e-2) !important;
    font-family: var(--fuente-display);
    font-size: var(--t-0);
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--cc-texto);
  }
  .lectura :global(.callout-titulo::before) {
    flex: none;
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    font-family: var(--fuente-ui);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0;
    color: #fff;
    background: var(--cc);
    border-radius: 50%;
  }
  .lectura :global(.callout-nota .callout-titulo::before) {
    content: "i";
    font-family: Georgia, serif;
    font-style: italic;
  }
  .lectura :global(.callout-conexion .callout-titulo::before) {
    content: "↔";
    font-size: 11px;
  }
  .lectura :global(.callout-advertencia .callout-titulo::before) {
    content: "!";
  }
  .lectura :global(.ref) {
    scroll-margin-top: var(--e-5);
  }

  @media (max-width: 640px) {
    .lectura-marco {
      padding-top: var(--e-5);
    }
    .lectura {
      font-size: 1.0625rem;
      line-height: 1.65;
    }
    .lectura :global(h2) {
      font-size: var(--t-4);
      margin-top: var(--e-7);
    }
    .lectura :global(h3) {
      font-size: var(--t-3);
    }
    .lectura :global(h4) {
      font-size: 1.0625rem;
    }
    .lectura :global(.callout) {
      padding: var(--e-3) var(--e-4) var(--e-1);
      margin-inline: -4px;
    }
  }
</style>
