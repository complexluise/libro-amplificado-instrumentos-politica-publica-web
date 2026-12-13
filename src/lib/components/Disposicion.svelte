<script lang="ts">
  import type { Snippet } from "svelte";

  /**
   * Patrón de página del laboratorio (PaginaRed): grilla izquierda | centro | derecha.
   * Escritorio (> 860 px): paneles laterales fijos; el izquierdo se pliega (arranca plegado < 1100 px)
   * y, plegado, deja un riel angosto con el botón para desplegarlo. El botón solo existe cuando el
   * panel no se ve.
   * El derecho también se pliega a un riel (pestaña en su borde); se despliega solo al seleccionar
   * un trabajo nuevo (el padre pone `derAbierta = true`).
   * Móvil: una sola hoja inferior; su asa tiene dos botones (panel izquierdo y panel derecho).
   */
  interface Props {
    tituloIzq: string;
    tituloDer: string;
    /** El panel derecho está abierto en móvil (en escritorio siempre se ve). */
    derAbierta?: boolean;
    izq: Snippet;
    centro: Snippet;
    der: Snippet;
  }
  let { tituloIzq, tituloDer, derAbierta = $bindable(false), izq, centro, der }: Props = $props();

  const mq = typeof window === "undefined" ? null : window.matchMedia("(min-width: 861px)");
  let escritorio = $state(mq?.matches ?? false);
  $effect(() => {
    if (!mq) return;
    const alCambiar = (e: MediaQueryListEvent) => (escritorio = e.matches);
    mq.addEventListener("change", alCambiar);
    return () => mq.removeEventListener("change", alCambiar);
  });

  let plegado = $state(typeof window !== "undefined" && window.innerWidth < 1100);
  let hoja = $state<"izq" | "der">("der");
  let izqAbierta = $state(false);

  $effect(() => {
    if (derAbierta) {
      hoja = "der";
      izqAbierta = false;
    }
  });

  // ---- panel derecho plegable (escritorio)
  let plegadoDer = $state(false);
  $effect(() => {
    // una selección nueva (derAbierta pasa a true) despliega el panel
    if (derAbierta && escritorio) plegadoDer = false;
  });
  let botonRielDer: HTMLButtonElement | undefined = $state();
  let botonPlegarDer: HTMLButtonElement | undefined = $state();
  async function alternarDerEscritorio() {
    plegadoDer = !plegadoDer;
    if (plegadoDer) derAbierta = false; // así la próxima selección vuelve a desplegarlo
    await Promise.resolve();
    requestAnimationFrame(() => (plegadoDer ? botonRielDer : botonPlegarDer)?.focus());
  }

  const abierta = $derived(hoja === "der" ? derAbierta : izqAbierta);
  const tituloHoja = $derived(hoja === "izq" ? tituloIzq : tituloDer);

  function alternarIzq() {
    if (escritorio) {
      plegado = !plegado;
      return;
    }
    if (hoja === "izq" && izqAbierta) {
      izqAbierta = false;
    } else {
      hoja = "izq";
      izqAbierta = true;
      derAbierta = false;
    }
  }

  function alternarDer() {
    if (hoja === "der" && derAbierta) {
      derAbierta = false;
    } else {
      hoja = "der";
      izqAbierta = false;
      derAbierta = true;
    }
  }

  let botonRiel: HTMLButtonElement | undefined = $state();
  let botonPlegar: HTMLButtonElement | undefined = $state();
  /** Al plegar/desplegar, el foco pasa al botón que queda en pantalla. */
  async function plegarConFoco() {
    alternarIzq();
    await Promise.resolve();
    requestAnimationFrame(() => (plegado ? botonRiel : botonPlegar)?.focus());
  }

  const izqVisible = $derived(escritorio ? !plegado : hoja === "izq" && izqAbierta);
</script>

<main class="cuerpo" class:escritorio class:plegado class:plegado-der={plegadoDer}>
  {#if escritorio}
    {#if plegado}
      <div class="riel">
        <button
          type="button"
          class="riel-btn"
          bind:this={botonRiel}
          aria-expanded="false"
          aria-controls="panel-izq"
          onclick={plegarConFoco}
        >
          <span class="flecha" aria-hidden="true">»</span>
          <span class="riel-texto">{tituloIzq}</span>
        </button>
      </div>
    {:else}
      <aside id="panel-izq" class="izq-envoltura" aria-label={tituloIzq}>
        <button
          type="button"
          class="pestana pestana-izq"
          bind:this={botonPlegar}
          aria-expanded="true"
          aria-controls="panel-izq"
          aria-label="Ocultar el panel {tituloIzq.toLowerCase()}"
          title="Ocultar el panel"
          onclick={plegarConFoco}>«</button
        >
        <div class="panel panel-izq">
          <div class="panel-cab">
            <h2 class="rotulo">{tituloIzq}</h2>
          </div>
          {@render izq()}
        </div>
      </aside>
    {/if}
  {/if}

  <section class="centro" aria-label="Contenido principal">
    {@render centro()}
  </section>

  {#if escritorio}
    {#if plegadoDer}
      <div class="riel riel-der">
        <button
          type="button"
          class="riel-btn"
          bind:this={botonRielDer}
          aria-expanded="false"
          aria-controls="panel-der"
          onclick={alternarDerEscritorio}
        >
          <span class="flecha" aria-hidden="true">«</span>
          <span class="riel-texto">{tituloDer}</span>
        </button>
      </div>
    {:else}
      <aside id="panel-der" class="der-envoltura" aria-label={tituloDer}>
        <button
          type="button"
          class="pestana"
          bind:this={botonPlegarDer}
          aria-expanded="true"
          aria-controls="panel-der"
          aria-label="Ocultar el panel {tituloDer.toLowerCase()}"
          title="Ocultar el panel"
          onclick={alternarDerEscritorio}>»</button
        >
        <div class="panel panel-der">
          {@render der()}
        </div>
      </aside>
    {/if}
  {:else}
    <aside id="hoja" class="hoja" class:abierta aria-label={tituloHoja}>
      <div class="asa">
        <span class="tirador" aria-hidden="true"></span>
        <button
          type="button"
          class="asa-izq"
          aria-expanded={izqVisible}
          aria-controls="hoja"
          onclick={alternarIzq}
        >
          <span class="icono-lista" aria-hidden="true"><span></span><span></span><span></span></span>
          {tituloIzq}
        </button>
        <button type="button" class="asa-btn" aria-expanded={hoja === "der" && derAbierta} aria-controls="hoja" onclick={alternarDer}>
          <span class="asa-titulo">{tituloDer}</span>
          <span class="chevron" class:arriba={!(hoja === "der" && derAbierta)} aria-hidden="true"></span>
        </button>
      </div>
      {#if abierta}
        <div class="contenido">
          {#if hoja === "izq"}{@render izq()}{:else}{@render der()}{/if}
        </div>
      {/if}
    </aside>
  {/if}
</main>

<style>
  .cuerpo {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr) auto;
    height: 100%;
    min-height: 0;
    min-width: 0;
  }
  .centro {
    position: relative;
    min-width: 0;
    min-height: 0;
  }

  /* ---------- Móvil: hoja inferior ---------- */
  .hoja {
    position: relative;
    z-index: 10;
    display: flex;
    flex-direction: column;
    min-height: 0;
    max-height: 60px;
    background: var(--papel);
    border-top: 1px solid var(--borde);
    border-radius: var(--r-l) var(--r-l) 0 0;
    box-shadow: 0 -8px 24px rgb(20 22 30 / 0.08);
    padding-bottom: env(safe-area-inset-bottom);
  }
  .hoja.abierta {
    max-height: 62dvh;
  }
  .asa {
    position: relative;
    flex: none;
    display: flex;
    align-items: center;
    gap: var(--e-2);
    padding: 10px var(--e-3) 6px;
  }
  .tirador {
    position: absolute;
    top: 5px;
    left: 50%;
    width: 36px;
    height: 4px;
    margin-left: -18px;
    border-radius: 2px;
    background: var(--borde);
  }
  .asa-izq,
  .asa-btn {
    display: inline-flex;
    align-items: center;
    gap: var(--e-2);
    min-height: var(--toque);
    font: inherit;
    font-size: var(--t-1);
    font-weight: 600;
    color: var(--tinta);
    background: none;
    border: 1px solid var(--borde);
    border-radius: var(--r-m);
    cursor: pointer;
  }
  .asa-izq {
    flex: none;
    padding: 0 var(--e-3);
  }
  .asa-btn {
    flex: 1;
    min-width: 0;
    padding: 0 var(--e-3);
  }
  .asa-izq[aria-expanded="true"],
  .asa-btn[aria-expanded="true"] {
    color: var(--acento-fuerte);
    background: var(--acento-suave);
    border-color: var(--acento);
  }
  .asa-titulo {
    flex: 1;
    text-align: left;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .icono-lista {
    display: grid;
    gap: 3px;
    width: 14px;
  }
  .icono-lista span {
    height: 2px;
    border-radius: 1px;
    background: currentColor;
  }
  .icono-lista span:nth-child(2) {
    width: 70%;
  }
  .chevron {
    width: 8px;
    height: 8px;
    margin: 0 4px;
    border-right: 2px solid currentColor;
    border-bottom: 2px solid currentColor;
    transform: translateY(-2px) rotate(45deg);
    transition: transform var(--dur-media) var(--curva);
  }
  .chevron.arriba {
    transform: translateY(2px) rotate(-135deg);
  }
  .contenido {
    min-height: 0;
    overflow-y: auto;
    padding: var(--e-2) var(--e-4) var(--e-5);
  }

  /* ---------- Escritorio (> 860 px) ---------- */
  .cuerpo.escritorio {
    grid-template-columns: clamp(240px, 22vw, 300px) minmax(0, 1fr) clamp(300px, 28vw, 380px);
    grid-template-rows: minmax(0, 1fr);
  }
  .cuerpo.escritorio.plegado {
    grid-template-columns: 52px minmax(0, 1fr) clamp(300px, 28vw, 380px);
  }
  .cuerpo.escritorio.plegado-der {
    grid-template-columns: clamp(240px, 22vw, 300px) minmax(0, 1fr) 52px;
  }
  .cuerpo.escritorio.plegado.plegado-der {
    grid-template-columns: 52px minmax(0, 1fr) 52px;
  }
  .izq-envoltura {
    position: relative;
    min-height: 0;
    display: flex;
  }
  .izq-envoltura .panel-izq {
    flex: 1;
    min-width: 0;
  }
  .pestana.pestana-izq {
    left: auto;
    right: -14px;
  }
  .der-envoltura {
    position: relative;
    min-height: 0;
    display: flex;
  }
  .der-envoltura .panel-der {
    flex: 1;
    min-width: 0;
  }
  /* pestaña sobre el borde izquierdo del panel derecho */
  .pestana {
    position: absolute;
    z-index: 5;
    top: var(--e-3);
    left: -14px;
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    padding: 0;
    font: inherit;
    font-size: var(--t-2);
    line-height: 1;
    color: var(--tinta-suave);
    background: var(--papel);
    border: 1px solid var(--borde-control);
    border-radius: 50%;
    box-shadow: 0 1px 3px rgb(20 22 30 / 0.12);
    cursor: pointer;
  }
  .pestana:hover {
    color: var(--acento-fuerte);
    border-color: var(--acento);
    background: var(--acento-suave);
  }
  .riel-der {
    border-right: none;
    border-left: 1px solid var(--borde);
  }
  .panel {
    min-height: 0;
    overflow-y: auto;
    background: var(--papel);
    padding: var(--e-3) var(--e-5) var(--e-6);
    scrollbar-width: thin;
    scrollbar-color: #c9ccd3 transparent;
  }
  .panel-izq {
    border-right: 1px solid var(--borde);
    background: var(--fondo);
  }
  .panel-der {
    border-left: 1px solid var(--borde);
  }
  .panel-cab {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 0 -10px var(--e-2) 0;
  }
  .plegar {
    min-height: 36px;
    width: 36px;
    color: var(--tinta-suave);
  }
  .riel {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding-top: var(--e-3);
    background: var(--fondo);
    border-right: 1px solid var(--borde);
  }
  .riel-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--e-2);
    width: 40px;
    padding: 10px 0 14px;
    font: inherit;
    font-size: var(--t-1);
    font-weight: 600;
    color: var(--tinta);
    background: var(--papel);
    border: 1px solid var(--borde-control);
    border-radius: var(--r-m);
    cursor: pointer;
  }
  .riel-btn:hover {
    color: var(--acento-fuerte);
    border-color: var(--acento);
    background: var(--acento-suave);
  }
  .riel-texto {
    writing-mode: vertical-rl;
    transform: rotate(180deg);
  }
  .flecha {
    font-size: var(--t-3);
    line-height: 1;
  }
</style>
