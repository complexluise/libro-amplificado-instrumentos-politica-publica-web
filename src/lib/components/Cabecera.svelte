<script lang="ts">
  import { hrefDe, type Vista } from "$lib/rutas.ts";
  import type { Snippet } from "svelte";

  interface Props {
    vista: Vista;
    children?: Snippet;
  }
  let { vista, children }: Props = $props();

  const enlaces: { vista: Vista; texto: string }[] = [
    { vista: "inicio", texto: "Inicio" },
    { vista: "documento", texto: "Documento" },
    { vista: "red", texto: "Red" },
  ];
  // Marca: las ocho corrientes, en su orden fijo.
  const franja = ["4-1", "4-2", "4-3", "4-4", "4-5", "4-6", "4-7", "4-8"];
</script>

<header class="cabecera">
  <a class="marca" href={hrefDe("inicio")}>
    <span class="franja" aria-hidden="true">
      {#each franja as c (c)}<span style:background="var(--c-{c})"></span>{/each}
    </span>
    <span class="nombre">Estado del arte</span>
  </a>
  <nav aria-label="Secciones del sitio">
    {#each enlaces as e (e.vista)}
      <a href={hrefDe(e.vista)} aria-current={vista === e.vista ? "page" : undefined}>{e.texto}</a>
    {/each}
  </nav>
  <div class="busqueda">{@render children?.()}</div>
</header>

<style>
  .cabecera {
    position: relative;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: var(--e-2) var(--e-5);
    flex-wrap: wrap;
    padding: var(--e-2) var(--e-4);
    background: var(--papel);
    border-bottom: 1px solid var(--borde);
  }
  .marca {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: var(--toque);
    color: var(--tinta);
    text-decoration: none;
    white-space: nowrap;
  }
  .franja {
    display: grid;
    grid-template-columns: repeat(8, 3px);
    gap: 1.5px;
    height: 22px;
  }
  .franja span {
    border-radius: 1.5px;
  }
  .franja span:nth-child(odd) {
    margin-top: 5px;
  }
  .franja span:nth-child(even) {
    margin-bottom: 5px;
  }
  .nombre {
    font-family: var(--fuente-display);
    font-weight: 700;
    font-size: var(--t-3);
    letter-spacing: -0.01em;
  }
  nav {
    display: flex;
    gap: 2px;
  }
  nav a {
    position: relative;
    display: inline-flex;
    align-items: center;
    min-height: var(--toque);
    padding: 0 var(--e-3);
    border-radius: var(--r-m);
    color: var(--tinta-suave);
    text-decoration: none;
    font-size: var(--t-1);
    font-weight: 500;
  }
  nav a:hover {
    color: var(--tinta);
    background: var(--hundido);
  }
  nav a[aria-current="page"] {
    color: var(--tinta);
    font-weight: 650;
  }
  nav a[aria-current="page"]::after {
    content: "";
    position: absolute;
    left: var(--e-3);
    right: var(--e-3);
    bottom: 6px;
    height: 2px;
    border-radius: 1px;
    background: var(--acento);
  }
  .busqueda {
    flex: 1 1 260px;
    display: flex;
    justify-content: flex-end;
    min-width: 0;
  }
  @media (max-width: 640px) {
    .cabecera {
      padding: var(--e-1) var(--e-3) var(--e-2);
      gap: 0 var(--e-2);
    }
    .nombre {
      font-size: var(--t-2);
    }
    nav {
      margin-left: auto;
    }
    nav a {
      padding: 0 10px;
    }
    .busqueda {
      flex-basis: 100%;
    }
  }
</style>
