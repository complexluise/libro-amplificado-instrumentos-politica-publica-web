<script lang="ts">
  import Buscador from "$lib/components/Buscador.svelte";
  import Cabecera from "$lib/components/Cabecera.svelte";
  import { iniciarBase, type Base } from "$lib/db.ts";
  import PaginaDocumento from "$lib/paginas/PaginaDocumento.svelte";
  import PaginaInicio from "$lib/paginas/PaginaInicio.svelte";
  import PaginaRed from "$lib/paginas/PaginaRed.svelte";
  import { actualizarParams, irA, ruta } from "$lib/state/ruta.svelte.ts";

  let base = $state<Base | null>(null);
  let error = $state<string | null>(null);
  let entrada = $state<HTMLInputElement | undefined>();

  $effect(() => {
    iniciarBase()
      .then((b) => (base = b))
      .catch((e) => (error = e instanceof Error ? e.message : String(e)));
  });

  /** Abre el trabajo en la vista actual (en la portada, en el documento). */
  function abrirTrabajo(id: string) {
    if (ruta.vista === "inicio") irA("documento", { p: id });
    else actualizarParams({ ...ruta.params, p: id });
  }
</script>

<div class="app">
  <Cabecera vista={ruta.vista}>
    {#if base}<Buscador {base} onelegir={abrirTrabajo} bind:entrada />{/if}
  </Cabecera>

  <div class="vista">
    {#if error}
      <p class="estado estado-error" role="alert">
        No se pudo iniciar la base de datos: {error}. DuckDB-WASM necesita servidor http (no abrir el archivo
        directamente) y acceso a cdn.jsdelivr.net.
      </p>
    {:else if !base}
      <p class="estado estado-carga" role="status">Cargando la base de datos…</p>
    {:else if ruta.vista === "documento"}
      <PaginaDocumento {base} />
    {:else if ruta.vista === "red"}
      <PaginaRed {base} />
    {:else}
      <PaginaInicio {base} abrirBusqueda={() => entrada?.focus()} />
    {/if}
  </div>
</div>

<style>
  .app {
    display: grid;
    grid-template-rows: auto minmax(0, 1fr);
    height: 100dvh;
    background: var(--fondo);
  }
  .vista {
    min-height: 0;
    min-width: 0;
  }
</style>
