<script lang="ts">
  import { quadtree } from "d3-quadtree";
  import type { ZoomTransform } from "d3-zoom";
  import { untrack } from "svelte";
  import { zoomable, type ControlesVista, type ControlZoom } from "$lib/acciones.ts";
  import { colocarEtiquetas, type Obstaculo, type PedidoEtiqueta } from "$lib/etiquetas.ts";
  import { aristasVisibles, radioPantalla, vecindario, type RedDatos } from "$lib/red.ts";

  /**
   * Red dibujada en <canvas> con el layout precomputado (x, y). Sin simulación: el costo es
   * solo pintar. Aristas en arrays tipados agrupados por peso (un trazo por grupo).
   */
  interface Props {
    datos: RedDatos;
    /** Color de relleno de cada nodo (hex). */
    colores: string[];
    /** Id de corriente de cada nodo (o null) y rótulos de corriente para el zoom bajo. */
    corrienteDe: (string | null)[];
    rotulosCorriente: { id: string; texto: string; color: string }[];
    citado: Uint8Array;
    /** 1 = pasa los filtros. */
    visible: Uint8Array;
    minPeso: number;
    foco: number | null;
    /** «Autor (año)» de un nodo, para etiquetas. */
    etiqueta: (i: number) => string;
    /** «Autor (año) — título», para el tooltip. */
    tooltip: (i: number) => string;
    onseleccionar: (i: number | null) => void;
    oncontroles: (c: ControlesVista) => void;
  }
  let { datos, colores, corrienteDe, rotulosCorriente, citado, visible, minPeso, foco, etiqueta, tooltip, onseleccionar, oncontroles }: Props = $props();

  // Colores del sistema de diseño (tokens de app.css); valores de respaldo por si no hay CSS.
  let TINTA = "#23262e";
  let ACENTO = "#4f46e5";
  let ENLACE = "#b9bdc7";
  let PAPEL = "#ffffff";
  if (typeof document !== "undefined") {
    const css = getComputedStyle(document.documentElement);
    const token = (n: string, d: string) => css.getPropertyValue(n).trim() || d;
    TINTA = token("--tinta", TINTA);
    ACENTO = token("--acento", ACENTO);
    ENLACE = token("--arista", ENLACE);
    PAPEL = token("--papel", PAPEL);
  }
  const FUENTE_ROTULO = '600 12.5px "Space Grotesk Variable", system-ui, sans-serif';
  const FUENTE_ETIQUETA = '600 11.5px system-ui, -apple-system, "Segoe UI", sans-serif';
  const ALFA_PESO = [0.4, 0.5, 0.62, 0.75, 0.9];
  const ATENUADO = 0.12;

  let contenedor: HTMLDivElement | undefined = $state();
  let canvas: HTMLCanvasElement | undefined = $state();
  let ancho = $state(0);
  let alto = $state(0);
  let dpr = 1;
  let ctx: CanvasRenderingContext2D | null = null;
  let t = { k: 1, x: 0, y: 0 };
  let control: ControlZoom | null = null;
  let raf = 0;

  let hover = $state<number | null>(null);
  let mx = $state(0);
  let my = $state(0);

  // ---------------------------------------------------------------- geometría base
  const caja = $derived.by(() => {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (let i = 0; i < datos.n; i++) {
      x0 = Math.min(x0, datos.x[i]!);
      x1 = Math.max(x1, datos.x[i]!);
      y0 = Math.min(y0, datos.y[i]!);
      y1 = Math.max(y1, datos.y[i]!);
    }
    return { x: x0, y: y0, ancho: x1 - x0, alto: y1 - y0 };
  });
  /** Zoom (px por unidad del mundo) que encuadra toda la red en un lienzo nominal. */
  const kBase = $derived(Math.min(960 / Math.max(caja.ancho, 1e-9), 660 / Math.max(caja.alto, 1e-9)));

  const gradoMax = $derived.by(() => {
    let m = 0;
    for (let i = 0; i < datos.n; i++) m = Math.max(m, datos.grado[i]!);
    return m;
  });
  const radios = $derived.by(() => {
    const r = new Float32Array(datos.n);
    for (let i = 0; i < datos.n; i++) r[i] = radioPantalla(datos.grado[i]!, gradoMax);
    return r;
  });

  /** El nodo enfocado se ve aunque un filtro lo oculte. */
  const visibleEf = $derived.by(() => {
    if (foco === null || visible[foco]) return visible;
    const v = Uint8Array.from(visible);
    v[foco] = 1;
    return v;
  });

  const vec = $derived(foco === null ? null : vecindario(datos, foco, minPeso, visibleEf));

  // Aristas por grupo de peso: segmentos (x1,y1,x2,y2) en el mundo.
  const grupos = $derived.by(() => {
    const idx = aristasVisibles(datos, minPeso, visibleEf);
    const cuenta = [0, 0, 0, 0, 0];
    const cubo = (w: number) => Math.min(4, Math.max(0, Math.floor((w - 2) / 2)));
    for (const e of idx) cuenta[cubo(datos.peso[e]!)]!++;
    const arr = cuenta.map((n) => new Float32Array(n * 4));
    const pos = [0, 0, 0, 0, 0];
    for (const e of idx) {
      const b = cubo(datos.peso[e]!);
      const s = datos.src[e]!, d = datos.dst[e]!;
      const a = arr[b]!;
      const p = pos[b]!;
      a[p] = datos.x[s]!; a[p + 1] = datos.y[s]!; a[p + 2] = datos.x[d]!; a[p + 3] = datos.y[d]!;
      pos[b] = p + 4;
    }
    return arr;
  });

  const porColor = $derived.by(() => {
    const m = new Map<string, number[]>();
    for (let i = 0; i < datos.n; i++) {
      const c = colores[i]!;
      let l = m.get(c);
      if (!l) m.set(c, (l = []));
      l.push(i);
    }
    return [...m.entries()].map(([color, idx]) => ({ color, idx: Int32Array.from(idx) }));
  });

  const centroides = $derived.by(() => {
    const porC = new Map<string, { xs: number[]; ys: number[] }>();
    for (let i = 0; i < datos.n; i++) {
      const c = corrienteDe[i];
      if (!c || !visibleEf[i]) continue;
      let l = porC.get(c);
      if (!l) porC.set(c, (l = { xs: [], ys: [] }));
      l.xs.push(datos.x[i]!);
      l.ys.push(datos.y[i]!);
    }
    const mediana = (a: number[]) => [...a].sort((p, q) => p - q)[Math.floor(a.length / 2)]!;
    return rotulosCorriente
      .filter((r) => porC.has(r.id))
      .map((r) => ({ ...r, x: mediana(porC.get(r.id)!.xs), y: mediana(porC.get(r.id)!.ys), n: porC.get(r.id)!.xs.length }))
      .sort((a, b) => b.n - a.n);
  });

  const arbol = $derived.by(() => {
    const idx: number[] = [];
    for (let i = 0; i < datos.n; i++) if (visibleEf[i]) idx.push(i);
    return quadtree<number>().x((i) => datos.x[i]!).y((i) => datos.y[i]!).addAll(idx);
  });

  // ---------------------------------------------------------------- dibujo
  function pedir() {
    if (!raf) raf = requestAnimationFrame(dibujar);
  }

  function dibujar() {
    raf = 0;
    if (!ctx || ancho <= 0 || alto <= 0) return;
    const { k, x: tx, y: ty } = t;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, ancho, alto);
    const dim = vec !== null;
    const enVec = (i: number) => vec!.nodos.has(i);

    // Aristas.
    ctx.lineWidth = 1;
    ctx.strokeStyle = ENLACE;
    grupos.forEach((seg, b) => {
      if (!seg.length) return;
      ctx!.globalAlpha = ALFA_PESO[b]! * (dim ? ATENUADO : 1);
      ctx!.beginPath();
      for (let j = 0; j < seg.length; j += 4) {
        const a = seg[j]! * k + tx, c = seg[j + 1]! * k + ty, d = seg[j + 2]! * k + tx, e = seg[j + 3]! * k + ty;
        if ((a < 0 && d < 0) || (a > ancho && d > ancho) || (c < 0 && e < 0) || (c > alto && e > alto)) continue;
        ctx!.moveTo(a, c);
        ctx!.lineTo(d, e);
      }
      ctx!.stroke();
    });

    const nodos = (permitido: (i: number) => boolean, alfa: number) => {
      ctx!.globalAlpha = alfa;
      for (const g of porColor) {
        ctx!.fillStyle = g.color;
        ctx!.beginPath();
        for (const i of g.idx) {
          if (!visibleEf[i] || !permitido(i)) continue;
          const px = datos.x[i]! * k + tx, py = datos.y[i]! * k + ty;
          if (px < -8 || py < -8 || px > ancho + 8 || py > alto + 8) continue;
          const r = radios[i]!;
          ctx!.moveTo(px + r, py);
          ctx!.arc(px, py, r, 0, 6.2832);
        }
        ctx!.fill();
      }
      // Anillo de los citados en el documento.
      ctx!.strokeStyle = TINTA;
      ctx!.lineWidth = 1.4;
      ctx!.beginPath();
      for (let i = 0; i < datos.n; i++) {
        if (!citado[i] || !visibleEf[i] || !permitido(i)) continue;
        const px = datos.x[i]! * k + tx, py = datos.y[i]! * k + ty;
        if (px < -8 || py < -8 || px > ancho + 8 || py > alto + 8) continue;
        const r = radios[i]! + 1.3;
        ctx!.moveTo(px + r, py);
        ctx!.arc(px, py, r, 0, 6.2832);
      }
      ctx!.stroke();
    };

    if (!dim) {
      nodos(() => true, 1);
    } else {
      nodos((i) => !enVec(i), ATENUADO);
      // Aristas del foco.
      ctx.globalAlpha = 0.8;
      ctx.strokeStyle = ACENTO;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (const e of vec!.aristas) {
        const s = datos.src[e]!, d = datos.dst[e]!;
        ctx.moveTo(datos.x[s]! * k + tx, datos.y[s]! * k + ty);
        ctx.lineTo(datos.x[d]! * k + tx, datos.y[d]! * k + ty);
      }
      ctx.stroke();
      nodos(enVec, 1);
    }
    ctx.globalAlpha = 1;

    // Anillos de foco y hover: halo de papel + anillo de acento, para que se lean sobre cualquier color.
    for (const [i, ancho2] of [[foco, 2.5], [hover, 2]] as const) {
      if (i === null) continue;
      const r = radios[i]! + 3.5;
      const px = datos.x[i]! * k + tx, py = datos.y[i]! * k + ty;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, 6.2832);
      ctx.strokeStyle = PAPEL;
      ctx.lineWidth = ancho2 + 3;
      ctx.stroke();
      ctx.strokeStyle = ACENTO;
      ctx.lineWidth = ancho2;
      ctx.stroke();
    }

    dibujarEtiquetas();
  }

  function texto(s: string, x: number, y: number, ancla: CanvasTextAlign) {
    ctx!.textAlign = ancla;
    ctx!.lineJoin = "round";
    ctx!.lineWidth = 4;
    ctx!.strokeStyle = PAPEL;
    ctx!.strokeText(s, x, y);
    ctx!.fillStyle = TINTA;
    ctx!.fillText(s, x, y);
  }

  function pastilla(s: string, color: string, caja: { x0: number; y0: number; x1: number; y1: number }) {
    const c = ctx!;
    const h = caja.y1 - caja.y0;
    c.globalAlpha = 0.92;
    c.fillStyle = PAPEL;
    c.beginPath();
    c.roundRect(caja.x0, caja.y0, caja.x1 - caja.x0, h, h / 2);
    c.fill();
    c.globalAlpha = 1;
    c.strokeStyle = color;
    c.lineWidth = 1.25;
    c.stroke();
    c.fillStyle = color;
    c.beginPath();
    c.arc(caja.x0 + 8 + 4, caja.y0 + h / 2, 4, 0, 6.2832);
    c.fill();
    c.fillStyle = TINTA;
    c.textAlign = "left";
    c.fillText(s, caja.x0 + 8 + 8 + 6, caja.y0 + h / 2 + 0.5);
  }

  function dibujarEtiquetas() {
    const { k, x: tx, y: ty } = t;
    const zoomRel = k / kBase;
    // Dos regímenes: rótulos de corriente con zoom bajo; trabajos más conectados con zoom alto.
    const porCorriente = zoomRel < 2.2 && vec === null;
    if (porCorriente) {
      ctx!.font = FUENTE_ROTULO;
      ctx!.textBaseline = "middle";
      // Rótulos en pastilla (punto de color + nombre), de la corriente más grande a la más pequeña, sin solaparse.
      const puestas: { x0: number; y0: number; x1: number; y1: number }[] = [];
      const ALTO = 22, PAD = 8, PUNTO = 8;
      for (const c of centroides) {
        const w = ctx!.measureText(c.texto).width + PAD * 2 + PUNTO + 6;
        const px = Math.min(Math.max(c.x * k + tx, w / 2 + 4), ancho - w / 2 - 4);
        for (const dy of [0, -26, 26, -52, 52, -78, 78]) {
          const py = c.y * k + ty + dy;
          const caja = { x0: px - w / 2, y0: py - ALTO / 2, x1: px + w / 2, y1: py + ALTO / 2 };
          if (puestas.some((o) => caja.x0 < o.x1 + 4 && o.x0 - 4 < caja.x1 && caja.y0 < o.y1 + 2 && o.y0 - 2 < caja.y1)) continue;
          puestas.push(caja);
          pastilla(c.texto, c.color, caja);
          break;
        }
      }
      ctx!.textBaseline = "alphabetic";
      if (hover !== null) etiquetaDe(hover);
      return;
    }
    const x0 = -tx / k, y0 = -ty / k, x1 = (ancho - tx) / k, y1 = (alto - ty) / k;
    const cand: number[] = [];
    if (vec !== null) {
      for (const i of vec.nodos) cand.push(i);
    } else {
      for (let i = 0; i < datos.n; i++) {
        if (visibleEf[i] && datos.x[i]! >= x0 && datos.x[i]! <= x1 && datos.y[i]! >= y0 && datos.y[i]! <= y1) cand.push(i);
      }
    }
    cand.sort((a, b) => datos.grado[b]! - datos.grado[a]!);
    const peticiones: PedidoEtiqueta[] = cand.slice(0, vec ? 25 : 45).map((i) => ({
      id: String(i),
      x: datos.x[i]!,
      y: datos.y[i]!,
      radio: radios[i]! / k,
      texto: etiqueta(i),
      prioridad: datos.grado[i]!,
      forzada: i === foco || i === hover,
    }));
    if (hover !== null && !peticiones.some((p) => p.id === String(hover))) {
      peticiones.push({ id: String(hover), x: datos.x[hover]!, y: datos.y[hover]!, radio: radios[hover]! / k, texto: etiqueta(hover), prioridad: 1e9, forzada: true });
    }
    const obst: Obstaculo[] = [];
    for (const i of cand.slice(0, 600)) obst.push({ id: String(i), x: datos.x[i]!, y: datos.y[i]!, radio: radios[i]! / k });
    const fuente = 11 / k;
    const colocadas = colocarEtiquetas(peticiones, obst, fuente);
    ctx!.font = FUENTE_ETIQUETA;
    ctx!.textBaseline = "alphabetic";
    for (const e of colocadas) texto(e.texto, e.x * k + tx, e.y * k + ty, e.ancla === "middle" ? "center" : e.ancla === "start" ? "left" : "right");
  }

  function etiquetaDe(i: number) {
    const { k, x: tx, y: ty } = t;
    ctx!.font = FUENTE_ETIQUETA;
    texto(etiqueta(i), datos.x[i]! * k + tx, datos.y[i]! * k + ty - radios[i]! - 6, "center");
  }

  // ---------------------------------------------------------------- interacción
  function nodoEn(px: number, py: number): number | null {
    const wx = (px - t.x) / t.k, wy = (py - t.y) / t.k;
    const i = arbol.find(wx, wy, 12 / t.k);
    if (i === undefined) return null;
    const d = Math.hypot(datos.x[i]! * t.k + t.x - px, datos.y[i]! * t.k + t.y - py);
    return d <= Math.max(radios[i]! + 4, 7) ? i : null;
  }

  function alMover(ev: PointerEvent) {
    if (ev.buttons) {
      if (hover !== null) hover = null;
      return;
    }
    const r = canvas!.getBoundingClientRect();
    mx = ev.clientX - r.left;
    my = ev.clientY - r.top;
    const n = nodoEn(mx, my);
    if (n !== hover) hover = n;
  }

  function alClic(ev: MouseEvent) {
    const r = canvas!.getBoundingClientRect();
    onseleccionar(nodoEn(ev.clientX - r.left, ev.clientY - r.top));
  }

  function alTeclear(ev: KeyboardEvent) {
    const lienzo = { ancho, alto };
    if (ev.key === "+" || ev.key === "=") control?.escalar(1.5, lienzo);
    else if (ev.key === "-") control?.escalar(1 / 1.5, lienzo);
    else if (ev.key === "0") encuadrar();
    else if (ev.key === "Escape" && foco !== null) onseleccionar(null);
  }

  function encuadrar() {
    control?.ajustar(caja, { ancho, alto }, true);
  }

  function alZoom(tr: ZoomTransform) {
    t = { k: tr.k, x: tr.x, y: tr.y };
    pedir();
  }

  function alListo(c: ControlZoom) {
    control = c;
  }

  // ---------------------------------------------------------------- ciclo de vida
  $effect(() => {
    if (!contenedor || !canvas) return;
    const ro = new ResizeObserver(() => {
      const r = contenedor!.getBoundingClientRect();
      const primera = ancho === 0;
      const anchoAnt = ancho;
      const altoAnt = alto;
      ancho = r.width;
      alto = r.height;
      dpr = window.devicePixelRatio || 1;
      canvas!.width = Math.max(1, Math.round(ancho * dpr));
      canvas!.height = Math.max(1, Math.round(alto * dpr));
      ctx = canvas!.getContext("2d");
      if (primera && ancho > 0) {
        control?.ajustar(caja, { ancho, alto }, false);
      } else if (control && anchoAnt > 0 && ancho > 0) {
        // Mantiene el punto del mundo que estaba en el centro al cambiar el tamaño.
        const cur = control.actual();
        const cx = (anchoAnt / 2 - cur.x) / cur.k;
        const cy = (altoAnt / 2 - cur.y) / cur.k;
        control.ajustar({ x: cx, y: cy, ancho: 0, alto: 0 }, { ancho, alto }, false, cur.k);
      }
      pedir();
    });
    ro.observe(contenedor);
    oncontroles({
      ajustar: encuadrar,
      acercar: () => control?.escalar(1.5, { ancho, alto }),
      alejar: () => control?.escalar(1 / 1.5, { ancho, alto }),
    });
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  });

  // Cualquier cambio de datos/filtros/foco/hover vuelve a pintar.
  $effect(() => {
    void [grupos, porColor, centroides, vec, hover, citado, colores, radios];
    pedir();
  });

  // Encuadre animado al enfocar un nodo (su vecindario).
  $effect(() => {
    const f = foco;
    if (f === null || ancho === 0) return;
    untrack(() => {
      const v = vec;
      if (!v || !control) return;
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const i of v.nodos) {
        x0 = Math.min(x0, datos.x[i]!);
        x1 = Math.max(x1, datos.x[i]!);
        y0 = Math.min(y0, datos.y[i]!);
        y1 = Math.max(y1, datos.y[i]!);
      }
      control.ajustar({ x: x0, y: y0, ancho: x1 - x0, alto: y1 - y0 }, { ancho, alto }, true, kBase * 12);
    });
  });
</script>

<div class="lienzo" bind:this={contenedor}>
  <canvas
    bind:this={canvas}
    tabindex="0"
    aria-label="Red de acoplamiento bibliográfico: {datos.n} trabajos. Usa la lista de trabajos del panel de filtros para explorarla con teclado. Con el lienzo enfocado: más y menos para el zoom, 0 para encuadrar, Esc para salir del foco."
    style:width="{ancho}px"
    style:height="{alto}px"
    use:zoomable={{
      onzoom: alZoom,
      onlisto: alListo,
      extension: [kBase * 0.3, kBase * 120],
    }}
    onpointermove={alMover}
    onpointerleave={() => (hover = null)}
    onclick={alClic}
    onkeydown={alTeclear}
  ></canvas>
  {#if hover !== null}
    <div class="tooltip" style:left="{Math.min(mx + 14, Math.max(0, ancho - 280))}px" style:top="{my + 16}px" role="tooltip">
      {tooltip(hover)}
    </div>
  {/if}
</div>

<style>
  .lienzo {
    position: absolute;
    inset: 0;
    overflow: hidden;
    background:
      radial-gradient(circle at 50% 50%, var(--papel) 0%, var(--lienzo) 70%);
  }
  canvas {
    display: block;
    touch-action: none;
    cursor: grab;
  }
  canvas:active {
    cursor: grabbing;
  }
  canvas:focus-visible {
    outline: 2px solid var(--acento);
    outline-offset: -2px;
  }
  .tooltip {
    position: absolute;
    max-width: 280px;
    padding: var(--e-2) var(--e-3);
    font-size: var(--t-0);
    line-height: 1.4;
    color: var(--papel);
    background: var(--tinta);
    border-radius: var(--r-s);
    box-shadow: var(--sombra-2);
    pointer-events: none;
    z-index: 4;
  }
</style>
