import { describe, expect, it } from "vitest";
import { transformacionPara } from "./acciones.ts";

describe("transformacionPara", () => {
  it("centra la caja en el lienzo y respeta el margen", () => {
    const t = transformacionPara({ x: -4, y: -2, ancho: 8, alto: 4 }, { ancho: 840, alto: 440 });
    expect(t.k).toBeCloseTo(100); // (840-40)/8 = 100, (440-40)/4 = 100
    expect(t.x).toBeCloseTo(420);
    expect(t.y).toBeCloseTo(220);
  });
  it("limita el zoom con kMax (caja de un punto)", () => {
    const t = transformacionPara({ x: 1, y: 1, ancho: 0, alto: 0 }, { ancho: 800, alto: 600 }, 50);
    expect(t.k).toBe(50);
    expect(t.x).toBeCloseTo(400 - 50);
  });
});
