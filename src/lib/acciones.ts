import { select } from "d3-selection";
import { zoom, zoomIdentity, zoomTransform, type ZoomBehavior, type ZoomTransform } from "d3-zoom";

/** Controles de vista que el lienzo expone a los botones que lo acompañan. */
export interface ControlesVista {
  ajustar: () => void;
  acercar: () => void;
  alejar: () => void;
}

export const CONTROLES_NULOS: ControlesVista = { ajustar() {}, acercar() {}, alejar() {} };

export interface Caja {
  x: number;
  y: number;
  ancho: number;
  alto: number;
}

export interface ControlZoom {
  /** Encuadra una caja (coordenadas del mundo) en el lienzo. `animar` interpola la vista. */
  ajustar: (caja: Caja, lienzo: { ancho: number; alto: number }, animar?: boolean, kMax?: number) => void;
  escalar: (factor: number, lienzo: { ancho: number; alto: number }) => void;
  actual: () => ZoomTransform;
}

export function movimientoReducido(): boolean {
  return typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Transformación que encuadra `caja` en un lienzo (con margen). Pura, para pruebas. */
export function transformacionPara(
  caja: Caja,
  lienzo: { ancho: number; alto: number },
  kMax = Infinity,
  margen = 40,
): { k: number; x: number; y: number } {
  const ancho = Math.max(caja.ancho, 1e-9);
  const alto = Math.max(caja.alto, 1e-9);
  const k = Math.min(kMax, Math.min((lienzo.ancho - margen) / ancho, (lienzo.alto - margen) / alto));
  const cx = caja.x + caja.ancho / 2;
  const cy = caja.y + caja.alto / 2;
  return { k, x: lienzo.ancho / 2 - cx * k, y: lienzo.alto / 2 - cy * k };
}

/**
 * Acción `use:` de zoom/arrastre sobre el <canvas> con d3-zoom (también táctil).
 * El encuadre animado se interpola a mano (sin d3-transition) y respeta prefers-reduced-motion.
 */
export function zoomable(
  el: HTMLElement,
  params: {
    onzoom: (t: ZoomTransform) => void;
    onlisto?: (c: ControlZoom) => void;
    /** Zoom/pan hecho por la persona (rueda, pinch, arrastre), no por el programa. */
    ongesto?: () => void;
    extension?: [number, number];
  },
) {
  let { onzoom, ongesto } = params;
  const comportamiento: ZoomBehavior<HTMLElement, unknown> = zoom<HTMLElement, unknown>()
    .scaleExtent(params.extension ?? [0.05, 2000])
    .on("zoom", (ev: { transform: ZoomTransform; sourceEvent: unknown }) => {
      if (ev.sourceEvent) ongesto?.();
      onzoom(ev.transform);
    });
  const sel = select(el).call(comportamiento).on("dblclick.zoom", null);
  let anim = 0;

  function irA(destino: ZoomTransform, animar: boolean) {
    cancelAnimationFrame(anim);
    const origen = zoomTransform(el);
    if (!animar || movimientoReducido()) {
      sel.call(comportamiento.transform, destino);
      return;
    }
    const t0 = performance.now();
    const dur = 450;
    const paso = (ahora: number) => {
      const u = Math.min(1, (ahora - t0) / dur);
      const e = u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2;
      const k = origen.k * (destino.k / origen.k) ** e;
      const x = origen.x + (destino.x - origen.x) * e;
      const y = origen.y + (destino.y - origen.y) * e;
      sel.call(comportamiento.transform, zoomIdentity.translate(x, y).scale(k));
      if (u < 1) anim = requestAnimationFrame(paso);
    };
    anim = requestAnimationFrame(paso);
  }

  params.onlisto?.({
    ajustar(caja, lienzo, animar = true, kMax = Infinity) {
      if (lienzo.ancho <= 0 || lienzo.alto <= 0) return;
      const d = transformacionPara(caja, lienzo, kMax);
      irA(zoomIdentity.translate(d.x, d.y).scale(d.k), animar);
    },
    escalar(factor, lienzo) {
      const t = zoomTransform(el);
      const k = Math.min(2000, Math.max(0.05, t.k * factor));
      const cx = lienzo.ancho / 2;
      const cy = lienzo.alto / 2;
      const x = cx - ((cx - t.x) / t.k) * k;
      const y = cy - ((cy - t.y) / t.k) * k;
      irA(zoomIdentity.translate(x, y).scale(k), true);
    },
    actual: () => zoomTransform(el),
  });

  return {
    update(p: typeof params) {
      onzoom = p.onzoom;
      ongesto = p.ongesto;
    },
    destroy() {
      cancelAnimationFrame(anim);
      sel.on(".zoom", null);
    },
  };
}
