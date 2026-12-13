<script lang="ts">
  import { buscarTrabajos, type Base, type ResultadoBusqueda } from "$lib/db.ts";
  import { autorAnioTitulo } from "$lib/nombres.ts";
  import { normalizar } from "$lib/slug.ts";
  import { COLOR_SIN_CORRIENTE } from "$lib/tipos.ts";

  interface Props {
    base: Base;
    onelegir: (id: string) => void;
    /** Permite a otros (tarjeta de portada) abrir la búsqueda. */
    entrada?: HTMLInputElement | undefined;
  }
  let { base, onelegir, entrada = $bindable() }: Props = $props();

  let consulta = $state("");
  let resultados = $state<ResultadoBusqueda[]>([]);
  let abierto = $state(false);
  let activo = $state(-1);
  let buscando = $state(false);
  let temporizador: ReturnType<typeof setTimeout> | undefined;
  let secuencia = 0;

  const corrientePorId = $derived(new Map(base.corrientes.map((c) => [c.id, c])));

  function alEscribir() {
    clearTimeout(temporizador);
    const q = normalizar(consulta);
    if (q.length < 2) {
      resultados = [];
      abierto = false;
      return;
    }
    temporizador = setTimeout(async () => {
      const mia = ++secuencia;
      buscando = true;
      try {
        const r = await buscarTrabajos(base, q, 20);
        if (mia !== secuencia) return;
        resultados = r;
        activo = r.length ? 0 : -1;
        abierto = true;
      } finally {
        if (mia === secuencia) buscando = false;
      }
    }, 200);
  }

  function elegir(r: ResultadoBusqueda) {
    abierto = false;
    consulta = "";
    resultados = [];
    onelegir(r.id);
  }

  function alTeclear(ev: KeyboardEvent) {
    if (ev.key === "ArrowDown" && resultados.length) {
      ev.preventDefault();
      abierto = true;
      activo = (activo + 1) % resultados.length;
    } else if (ev.key === "ArrowUp" && resultados.length) {
      ev.preventDefault();
      activo = (activo - 1 + resultados.length) % resultados.length;
    } else if (ev.key === "Enter" && abierto && resultados[activo]) {
      ev.preventDefault();
      elegir(resultados[activo]!);
    } else if (ev.key === "Escape" && abierto) {
      abierto = false;
    }
  }
</script>

<div class="buscador" role="search">
  <label class="solo-lectores" for="busqueda-global">Buscar un trabajo por título, autor o resumen</label>
  <input
    id="busqueda-global"
    bind:this={entrada}
    type="search"
    placeholder="Buscar un trabajo…"
    autocomplete="off"
    role="combobox"
    aria-expanded={abierto}
    aria-controls="resultados-busqueda"
    aria-autocomplete="list"
    aria-activedescendant={activo >= 0 ? `res-${activo}` : undefined}
    bind:value={consulta}
    oninput={alEscribir}
    onkeydown={alTeclear}
    onfocus={() => (abierto = resultados.length > 0)}
    onblur={() => setTimeout(() => (abierto = false), 150)}
  />
  <div class="solo-lectores" aria-live="polite">
    {#if buscando}Buscando…{:else if abierto}{resultados.length} resultados{/if}
  </div>
  {#if abierto}
    <ul id="resultados-busqueda" class="lista" role="listbox" aria-label="Resultados de la búsqueda">
      {#each resultados as r, i (r.id)}
        {@const c = r.corriente ? corrientePorId.get(r.corriente) : undefined}
        <li
          id="res-{i}"
          role="option"
          aria-selected={i === activo}
          class:activo={i === activo}
          onmousedown={(e) => {
            e.preventDefault();
            elegir(r);
          }}
        >
          <span class="punto" style:background={c?.color ?? COLOR_SIN_CORRIENTE} aria-hidden="true"></span>
          <span class="texto">{autorAnioTitulo(r.id, base.etiquetas, r)}</span>
          <span class="chip">{c ? c.seccion : "sin corriente"}</span>
        </li>
      {:else}
        <li class="vacio" role="presentation">Sin resultados</li>
      {/each}
    </ul>
  {/if}
</div>

<style>
  .buscador {
    position: relative;
    flex: 1;
    min-width: 0;
    max-width: 480px;
  }
  .buscador::before {
    content: "";
    position: absolute;
    left: 13px;
    top: 50%;
    width: 11px;
    height: 11px;
    margin-top: -8px;
    border: 2px solid var(--tinta-suave);
    border-radius: 50%;
    pointer-events: none;
  }
  .buscador::after {
    content: "";
    position: absolute;
    left: 24px;
    top: 50%;
    width: 2px;
    height: 6px;
    margin-top: 2px;
    background: var(--tinta-suave);
    border-radius: 1px;
    transform: rotate(-45deg);
    pointer-events: none;
  }
  input {
    width: 100%;
    min-height: var(--toque);
    padding: 0 var(--e-3) 0 38px;
    font: inherit;
    font-size: var(--t-1);
    color: var(--tinta);
    background: var(--hundido);
    border: 1px solid transparent;
    border-radius: var(--r-pastilla);
    transition: background var(--dur-rapida) var(--curva), border-color var(--dur-rapida) var(--curva);
  }
  input:hover {
    border-color: var(--borde-control);
  }
  input:focus,
  input:focus-visible {
    outline: 2px solid var(--acento);
    outline-offset: 1px;
    background: var(--papel);
    border-color: var(--acento);
  }
  input::placeholder {
    color: var(--tinta-suave);
    opacity: 1;
  }
  .lista {
    position: absolute;
    z-index: 30;
    top: calc(100% + 6px);
    left: 0;
    right: 0;
    min-width: min(420px, calc(100vw - 24px));
    max-height: min(60dvh, 480px);
    overflow-y: auto;
    margin: 0;
    padding: var(--e-1);
    list-style: none;
    background: var(--papel);
    border: 1px solid var(--borde);
    border-radius: var(--r-l);
    box-shadow: var(--sombra-3);
  }
  li {
    display: flex;
    align-items: baseline;
    gap: var(--e-2);
    min-height: var(--toque-min);
    padding: var(--e-2) 10px;
    border-radius: var(--r-s);
    font-size: var(--t-1);
    line-height: 1.4;
    cursor: pointer;
  }
  li.activo,
  li:hover {
    background: var(--acento-suave);
  }
  li.activo {
    box-shadow: inset 3px 0 0 var(--acento);
  }
  .texto {
    flex: 1;
    min-width: 0;
  }
  .punto {
    flex: none;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    align-self: center;
  }
  .chip {
    flex: none;
    font-family: var(--fuente-dato);
    font-size: var(--t-0);
    color: var(--tinta-suave);
  }
  .vacio {
    color: var(--tinta-suave);
    cursor: default;
  }
</style>
