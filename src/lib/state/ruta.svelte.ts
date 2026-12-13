import { hrefDe, parsearHash, type Ruta, type Vista } from "../rutas.ts";

/** Ruta actual (reactiva), sincronizada con el hash. */
export const ruta = $state<Ruta>(parsearHash(typeof location === "undefined" ? "" : location.hash));

function aplicar(r: Ruta) {
  ruta.vista = r.vista;
  ruta.params = r.params;
}

if (typeof window !== "undefined") {
  window.addEventListener("hashchange", () => aplicar(parsearHash(location.hash)));
}

/** Cambia parámetros de la vista actual SIN saltar el scroll ni crear historial (replaceState). */
export function actualizarParams(params: Record<string, string | null | undefined>, vista: Vista = ruta.vista) {
  const href = hrefDe(vista, params);
  history.replaceState(null, "", href);
  aplicar(parsearHash(href));
}

/** Navega (con historial) a una vista. */
export function irA(vista: Vista, params: Record<string, string | null | undefined> = {}) {
  location.hash = hrefDe(vista, params);
}
