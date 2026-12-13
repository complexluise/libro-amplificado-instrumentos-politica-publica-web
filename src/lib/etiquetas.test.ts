import { describe, expect, it } from "vitest";
import { colocarEtiquetas, type PedidoEtiqueta } from "./etiquetas.ts";

const p = (id: string, x: number, prioridad: number, extra: Partial<PedidoEtiqueta> = {}): PedidoEtiqueta => ({
  id,
  x,
  y: 0,
  radio: 1,
  texto: "Etiqueta",
  prioridad,
  ...extra,
});

describe("colocarEtiquetas", () => {
  it("no solapa y prioriza", () => {
    const r = colocarEtiquetas([p("a", 0, 2), p("b", 0.5, 1)], [], 10);
    expect(r.find((e) => e.id === "a")).toBeDefined();
    for (const e of r)
      for (const o of r) {
        if (e === o) continue;
        const choca = e.caja.x0 < o.caja.x1 && o.caja.x0 < e.caja.x1 && e.caja.y0 < o.caja.y1 && o.caja.y0 < e.caja.y1;
        expect(choca).toBe(false);
      }
  });
  it("omite lo que no cabe salvo forzada", () => {
    const obst = [{ id: "o", x: 0, y: 0, radio: 1000 }];
    expect(colocarEtiquetas([p("a", 0, 1)], obst, 10)).toHaveLength(0);
    expect(colocarEtiquetas([p("a", 0, 1, { forzada: true })], obst, 10)).toHaveLength(1);
  });
});
