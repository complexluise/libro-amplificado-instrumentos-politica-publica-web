/**
 * Funciones puras de la red: datos en arrays tipados, filtro de aristas por peso y vecindario.
 * Los nodos se identifican por índice (0..n-1); las aristas son tres arrays paralelos.
 */

export interface RedDatos {
  n: number;
  ids: string[];
  indice: Map<string, number>;
  x: Float32Array;
  y: Float32Array;
  grado: Int32Array;
  /** Aristas (índices de nodo) y su peso. */
  src: Int32Array;
  dst: Int32Array;
  peso: Int32Array;
}

export interface AristaEntrada {
  source: string;
  target: string;
  weight: number;
}

/** Arma los arrays; descarta aristas cuyos extremos no están (sin layout) o son bucles. */
export function construirRed(
  nodos: { id: string; x: number; y: number; grado: number }[],
  aristas: AristaEntrada[],
): RedDatos {
  const n = nodos.length;
  const indice = new Map<string, number>();
  const ids: string[] = [];
  const x = new Float32Array(n);
  const y = new Float32Array(n);
  const grado = new Int32Array(n);
  nodos.forEach((p, i) => {
    indice.set(p.id, i);
    ids.push(p.id);
    x[i] = p.x;
    y[i] = p.y;
    grado[i] = p.grado;
  });
  const validas: [number, number, number][] = [];
  for (const a of aristas) {
    const s = indice.get(a.source);
    const t = indice.get(a.target);
    if (s === undefined || t === undefined || s === t) continue;
    validas.push([s, t, a.weight]);
  }
  const src = new Int32Array(validas.length);
  const dst = new Int32Array(validas.length);
  const peso = new Int32Array(validas.length);
  validas.forEach(([s, t, w], i) => {
    src[i] = s;
    dst[i] = t;
    peso[i] = w;
  });
  return { n, ids, indice, x, y, grado, src, dst, peso };
}

/**
 * Índices de las aristas que se dibujan: peso >= minPeso y ambos extremos visibles
 * (`visible` opcional: 1 = visible).
 */
export function aristasVisibles(red: RedDatos, minPeso: number, visible?: Uint8Array): Int32Array {
  const out: number[] = [];
  for (let e = 0; e < red.peso.length; e++) {
    if (red.peso[e]! < minPeso) continue;
    if (visible && (!visible[red.src[e]!] || !visible[red.dst[e]!])) continue;
    out.push(e);
  }
  return Int32Array.from(out);
}

export interface Vecindario {
  /** Nodo enfocado + sus vecinos (aristas >= minPeso, extremos visibles). */
  nodos: Set<number>;
  /** Índices de las aristas del foco (incidentes al nodo enfocado). */
  aristas: number[];
}

export function vecindario(red: RedDatos, foco: number, minPeso: number, visible?: Uint8Array): Vecindario {
  const nodos = new Set<number>([foco]);
  const aristas: number[] = [];
  for (let e = 0; e < red.peso.length; e++) {
    if (red.peso[e]! < minPeso) continue;
    const s = red.src[e]!;
    const t = red.dst[e]!;
    if (s !== foco && t !== foco) continue;
    const otro = s === foco ? t : s;
    if (visible && !visible[otro]) continue;
    nodos.add(otro);
    aristas.push(e);
  }
  return { nodos, aristas };
}

/** Radio en pantalla (px) de un nodo según sqrt(grado): 1,5–6 px. */
export function radioPantalla(grado: number, gradoMax: number): number {
  if (gradoMax <= 0) return 1.5;
  return 1.5 + 4.5 * Math.sqrt(Math.max(0, grado) / gradoMax);
}
