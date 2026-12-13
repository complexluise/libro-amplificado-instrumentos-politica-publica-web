<script lang="ts">
  import { cifras, type Base } from "$lib/db.ts";
  import { cargarDocumento, renderizarMarkdown, seccionDe, sinCallouts } from "$lib/documento.ts";
  import { hrefDe } from "$lib/rutas.ts";
  import { slug } from "$lib/slug.ts";
  import { COLOR_SIN_CORRIENTE } from "$lib/tipos.ts";

  interface Props {
    base: Base;
    abrirBusqueda: () => void;
  }
  let { base, abrirBusqueda }: Props = $props();

  let resumen = $state("");
  let numeros = $state<{ red: number; muestra: number; citados: number; busquedas: number } | null>(null);
  let error = $state<string | null>(null);

  $effect(() => {
    let vivo = true;
    Promise.all([cargarDocumento(), cifras(base)])
      .then(([md, c]) => {
        if (!vivo) return;
        resumen = renderizarMarkdown(sinCallouts(seccionDe(md, "Resumen")));
        numeros = c;
      })
      .catch((e) => (error = e instanceof Error ? e.message : String(e)));
    return () => (vivo = false);
  });

  const fmt = (n: number) => n.toLocaleString("es-CO");

  // Franja: trabajos de la red por corriente (parte de un todo), en el orden fijo de las secciones.
  const franja = $derived.by(() => {
    const filas = base.corrientes.map((c) => ({
      id: c.id,
      seccion: c.seccion,
      nombre: c.nombre,
      color: c.color,
      n: c.n_red,
      href: hrefDe("documento", { s: slug(c.seccion) }),
    }));
    const suma = filas.reduce((s, f) => s + f.n, 0);
    const total = numeros?.red ?? suma;
    const sin = Math.max(0, total - suma);
    return { filas, sin, total: Math.max(total, 1) };
  });
</script>

<div class="portada">
  <div class="interior">
    <div class="hero">
      <div class="hero-texto">
        <p class="rotulo">Estado del arte</p>
        <h1>El instrumento de política pública como&nbsp;nodo</h1>
        <section aria-labelledby="t-resumen" class="resumen-caja">
          <h2 id="t-resumen" class="solo-lectores">Resumen</h2>
          {#if error}
            <p class="estado estado-error" role="alert">No se pudo cargar el resumen: {error}</p>
          {:else if resumen}
            <div class="resumen">{@html resumen}</div>
          {:else}
            <p class="estado estado-carga" role="status">Cargando el resumen…</p>
          {/if}
        </section>
        {#if numeros}
          <dl class="cifras">
            <div><dt>Trabajos en la red</dt><dd class="cifra-dato">{fmt(numeros.red)}</dd></div>
            <div><dt>En la muestra</dt><dd class="cifra-dato">{fmt(numeros.muestra)}</dd></div>
            <div><dt>Citados en el documento</dt><dd class="cifra-dato">{fmt(numeros.citados)}</dd></div>
            <div><dt>Búsquedas</dt><dd class="cifra-dato">{fmt(numeros.busquedas)}</dd></div>
          </dl>
        {/if}
      </div>

      <div class="columna">
        <nav class="entradas" aria-label="Por dónde empezar">
          <a class="entrada principal" href={hrefDe("documento")}>
            <span class="entrada-titulo">Leer el estado del arte <span class="flecha" aria-hidden="true">→</span></span>
            <span class="entrada-texto">El documento completo. Cada cita se abre en un panel lateral con la ficha del trabajo.</span>
          </a>
          <a class="entrada" href={hrefDe("red")}>
            <span class="entrada-titulo">Explorar la red <span class="flecha" aria-hidden="true">→</span></span>
            <span class="entrada-texto">Qué trabajos comparten referencias: corrientes, vecindarios y filtros.</span>
          </a>
          <button type="button" class="entrada" onclick={abrirBusqueda}>
            <span class="entrada-titulo">Buscar un trabajo <span class="flecha" aria-hidden="true">→</span></span>
            <span class="entrada-texto">Por título, autor o resumen, en todo el catálogo.</span>
          </button>
        </nav>

        <section class="corrientes" aria-labelledby="t-corrientes">
          <h2 id="t-corrientes">Ocho corrientes en la red</h2>
          <p class="bajada">Trabajos de la red según su corriente. Cada una tiene su sección en el documento.</p>

          <div class="barra" aria-hidden="true">
            {#each franja.filas as f (f.id)}
              <span style:flex-grow={f.n} style:background={f.color} title="{f.seccion} {f.nombre}: {fmt(f.n)} trabajos"></span>
            {/each}
            {#if franja.sin}
              <span style:flex-grow={franja.sin} style:background={COLOR_SIN_CORRIENTE} title="Sin corriente: {fmt(franja.sin)} trabajos"></span>
            {/if}
          </div>

          <ol class="leyenda">
            {#each franja.filas as f (f.id)}
              <li style:--c={f.color}>
                <a href={f.href}>
                  <span class="punto-corriente" aria-hidden="true"></span>
                  <span class="ley-sec cifra-dato">{f.seccion}</span>
                  <span class="ley-nombre">{f.nombre}</span>
                  <span class="ley-n cifra-dato">{fmt(f.n)}<span class="solo-lectores"> trabajos</span></span>
                </a>
              </li>
            {/each}
            {#if franja.sin}
              <li style:--c={COLOR_SIN_CORRIENTE} class="sin">
                <span class="fila-sin">
                  <span class="punto-corriente" aria-hidden="true"></span>
                  <span class="ley-sec"></span>
                  <span class="ley-nombre">Sin corriente</span>
                  <span class="ley-n cifra-dato">{fmt(franja.sin)}<span class="solo-lectores"> trabajos</span></span>
                </span>
              </li>
            {/if}
          </ol>
        </section>
      </div>
    </div>

    <aside class="aviso" aria-label="Aviso sobre la autoría del texto">
      <span class="sello">Salida de un modelo</span>
      <p>
        <strong>El texto lo generó un modelo de lenguaje y está pendiente de revisión.</strong>
        El equipo definió la pregunta y las búsquedas; nadie ha cotejado todavía cada afirmación con los trabajos
        originales. Detalle en
        <a href={hrefDe("documento", { s: "autoria-y-uso-de-inteligencia-artificial" })}>Autoría y uso de inteligencia artificial</a>.
      </p>
    </aside>
  </div>
</div>

<style>
  .portada {
    height: 100%;
    overflow-y: auto;
    padding: var(--e-7) clamp(16px, 4vw, 48px) var(--e-8);
  }
  .interior {
    max-width: 1120px;
    margin: 0 auto;
  }

  /* ---------- Hero ---------- */
  .hero {
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) minmax(300px, 1fr);
    gap: var(--e-6) var(--e-7);
    align-items: start;
  }
  .columna {
    display: flex;
    flex-direction: column;
    gap: var(--e-4);
    padding-top: var(--e-6);
  }
  h1 {
    margin: var(--e-3) 0 var(--e-5);
    font-family: var(--fuente-display);
    font-size: clamp(2.25rem, 4.6vw, 3.5rem);
    font-weight: 700;
    line-height: 1.02;
    letter-spacing: -0.035em;
    text-wrap: balance;
  }
  .resumen {
    max-width: 62ch;
    font-family: var(--fuente-lectura);
    font-size: var(--t-lectura);
    line-height: 1.65;
  }
  .resumen :global(p) {
    margin: 0 0 1em;
  }
  .resumen :global(p:first-child) {
    font-size: 1.1875rem;
    line-height: 1.6;
  }
  .resumen :global(a) {
    overflow-wrap: anywhere;
  }

  .entradas {
    display: flex;
    flex-direction: column;
    gap: var(--e-3);
  }
  .entrada {
    display: flex;
    flex-direction: column;
    gap: var(--e-1);
    padding: var(--e-4) var(--e-5) var(--e-4);
    font: inherit;
    text-align: left;
    color: var(--tinta);
    text-decoration: none;
    background: var(--papel);
    border: 1px solid var(--borde);
    border-radius: var(--r-l);
    box-shadow: var(--sombra-1);
    cursor: pointer;
    transition:
      border-color var(--dur-rapida) var(--curva),
      box-shadow var(--dur-media) var(--curva),
      transform var(--dur-media) var(--curva);
  }
  .entrada:hover {
    color: var(--tinta);
    border-color: var(--acento);
    box-shadow: var(--sombra-2);
    transform: translateY(-1px);
  }
  .entrada-titulo {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--e-2);
    font-family: var(--fuente-display);
    font-size: var(--t-3);
    font-weight: 650;
    letter-spacing: -0.01em;
    color: var(--acento-fuerte);
  }
  .flecha {
    transition: transform var(--dur-media) var(--curva);
  }
  .entrada:hover .flecha {
    transform: translateX(3px);
  }
  .entrada-texto {
    font-size: var(--t-1);
    line-height: 1.45;
    color: var(--tinta-suave);
  }
  .entrada.principal {
    background: var(--acento);
    border-color: var(--acento);
  }
  .entrada.principal:hover {
    background: var(--acento-fuerte);
    border-color: var(--acento-fuerte);
  }
  .entrada.principal .entrada-titulo,
  .entrada.principal .entrada-texto {
    color: #fff;
  }
  .entrada.principal:focus-visible {
    outline-offset: 3px;
  }

  /* ---------- Corrientes (firma: la franja) ---------- */
  .corrientes {
    padding: var(--e-4) var(--e-5) var(--e-3);
    background: var(--papel);
    border: 1px solid var(--borde);
    border-radius: var(--r-l);
  }
  .corrientes h2 {
    margin: 0;
    font-family: var(--fuente-display);
    font-size: var(--t-3);
    font-weight: 700;
    letter-spacing: -0.01em;
  }
  .bajada {
    margin: var(--e-1) 0 0;
    font-size: var(--t-1);
    color: var(--tinta-suave);
  }
  .cifras {
    display: flex;
    flex-wrap: wrap;
    gap: var(--e-3) 0;
    margin: var(--e-5) 0 0;
    padding-top: var(--e-4);
    border-top: 1px solid var(--tinta);
  }
  .cifras div {
    padding: 0 var(--e-4);
    border-left: 1px solid var(--borde);
  }
  .cifras div:first-child {
    padding-left: 0;
    border-left: none;
  }
  dt {
    font-size: var(--t-0);
    color: var(--tinta-suave);
  }
  dd {
    margin: 0;
    font-size: var(--t-4);
    font-weight: 600;
    letter-spacing: -0.02em;
  }
  .barra {
    display: flex;
    gap: 2px;
    height: 14px;
    margin: var(--e-4) 0 var(--e-2);
  }
  .barra span {
    min-width: 3px;
    border-radius: 3px;
  }
  .barra span:first-child {
    border-radius: 6px 3px 3px 6px;
  }
  .barra span:last-child {
    border-radius: 3px 6px 6px 3px;
  }
  .leyenda {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }
  .leyenda li:last-child > * {
    border-bottom: none;
  }
  .leyenda a,
  .fila-sin {
    display: grid;
    grid-template-columns: 10px 2.4em minmax(0, 1fr) auto;
    align-items: center;
    gap: var(--e-2);
    min-height: 34px;
    padding: 0 var(--e-2);
    margin: 0 calc(-1 * var(--e-2));
    font-size: var(--t-1);
    color: var(--tinta);
    text-decoration: none;
    border-bottom: 1px solid var(--borde);
    border-radius: var(--r-s) var(--r-s) 0 0;
  }
  .leyenda a:hover {
    background: color-mix(in srgb, var(--c) 8%, var(--papel));
  }
  .leyenda a:hover .ley-nombre {
    text-decoration: underline;
    text-underline-offset: 0.18em;
  }
  .ley-sec {
    font-size: var(--t-0);
    color: var(--tinta-suave);
  }
  .ley-n {
    font-size: var(--t-0);
    color: var(--tinta-suave);
  }
  .sin .ley-nombre {
    color: var(--tinta-suave);
  }

  /* ---------- Aviso ---------- */
  .aviso {
    display: flex;
    gap: var(--e-3) var(--e-4);
    align-items: baseline;
    margin-top: var(--e-7);
    padding: var(--e-4) var(--e-5);
    font-size: var(--t-1);
    line-height: 1.55;
    background: var(--maquina);
    border: 1px dashed var(--borde-control);
    border-radius: var(--r-m);
  }
  .aviso p {
    margin: 0;
  }
  .sello {
    flex: none;
    padding: 1px 7px;
    font-family: var(--fuente-dato);
    font-size: var(--t-0);
    font-weight: 600;
    text-transform: uppercase;
    color: var(--papel);
    background: var(--tinta);
    border-radius: 4px;
  }

  /* Una columna: las entradas suben justo debajo del título para no esconderlas tras el resumen. */
  @media (max-width: 900px) {
    .hero {
      display: flex;
      flex-direction: column;
      gap: 0;
    }
    .hero-texto,
    .columna {
      display: contents;
    }
    .entradas {
      order: 1;
      margin-bottom: var(--e-6);
    }
    .resumen-caja {
      order: 2;
    }
    .cifras {
      order: 3;
    }
    .corrientes {
      order: 4;
      margin-top: var(--e-6);
    }
    .hero-texto > .rotulo,
    h1 {
      order: 0;
    }
  }
  @media (max-width: 640px) {
    .portada {
      padding-top: var(--e-5);
    }
    .corrientes {
      padding: var(--e-4);
    }
    .cifras div {
      flex: 1 1 45%;
      padding: 0 0 0 var(--e-3);
      border-left: 2px solid var(--borde);
    }
    .cifras div:first-child {
      padding-left: var(--e-3);
      border-left: 2px solid var(--borde);
    }
    .aviso {
      flex-direction: column;
    }
  }
</style>
