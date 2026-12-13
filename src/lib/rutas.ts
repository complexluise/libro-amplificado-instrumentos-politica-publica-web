/** Rutas por hash: `#/vista?clave=valor`. */

export type Vista = "inicio" | "documento" | "red";

export interface Ruta {
  vista: Vista;
  params: Record<string, string>;
}

const VISTAS: Record<string, Vista> = { "": "inicio", documento: "documento", red: "red" };

export function parsearHash(hash: string): Ruta {
  const limpio = hash.replace(/^#\/?/, "");
  const [camino = "", consulta = ""] = limpio.split("?", 2);
  const vista = VISTAS[camino.replace(/\/+$/, "")] ?? "inicio";
  const params: Record<string, string> = {};
  for (const [k, v] of new URLSearchParams(consulta)) params[k] = v;
  return { vista, params };
}

export function hrefDe(vista: Vista, params: Record<string, string | null | undefined> = {}): string {
  const base = vista === "inicio" ? "#/" : `#/${vista}`;
  const q = Object.entries(params)
    .filter((e): e is [string, string] => e[1] !== null && e[1] !== undefined && e[1] !== "")
    // Los ids llevan ":" (doi:abc); se dejan legibles.
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v).replace(/%3A/gi, ":")}`)
    .join("&");
  return q ? `${base}?${q}` : base;
}
