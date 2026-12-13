import { describe, expect, it } from "vitest";
import { aristasVisibles, construirRed, radioPantalla, vecindario } from "./red.ts";

const red = construirRed(
  [
    { id: "a", x: 0, y: 0, grado: 4 },
    { id: "b", x: 1, y: 0, grado: 2 },
    { id: "c", x: 0, y: 1, grado: 1 },
    { id: "d", x: 1, y: 1, grado: 1 },
  ],
  [
    { source: "a", target: "b", weight: 5 },
    { source: "c", target: "a", weight: 2 },
    { source: "a", target: "d", weight: 3 },
    { source: "b", target: "d", weight: 9 },
    { source: "a", target: "zzz", weight: 9 }, // sin layout: se descarta
    { source: "a", target: "a", weight: 9 }, // bucle: se descarta
  ],
);

describe("construirRed", () => {
  it("descarta aristas sin extremos y bucles", () => {
    expect(red.peso.length).toBe(4);
    expect(red.indice.get("c")).toBe(2);
  });
});

describe("aristasVisibles", () => {
  it("filtra por peso mínimo", () => {
    expect([...aristasVisibles(red, 3)]).toEqual([0, 2, 3]);
    expect([...aristasVisibles(red, 2)]).toEqual([0, 1, 2, 3]);
    expect([...aristasVisibles(red, 10)]).toEqual([]);
  });
  it("respeta los nodos visibles", () => {
    const visible = Uint8Array.from([1, 1, 1, 0]);
    expect([...aristasVisibles(red, 2, visible)]).toEqual([0, 1]);
  });
});

describe("vecindario", () => {
  it("incluye el foco y sus vecinos con arista >= peso mínimo", () => {
    const v = vecindario(red, red.indice.get("a")!, 3);
    expect([...v.nodos].sort()).toEqual([0, 1, 3]);
    expect(v.aristas).toEqual([0, 2]);
  });
  it("con peso bajo suma más vecinos; con visibles excluye ocultos", () => {
    expect(vecindario(red, 0, 2).nodos.size).toBe(4);
    expect(vecindario(red, 0, 2, Uint8Array.from([1, 1, 0, 1])).nodos.has(2)).toBe(false);
  });
  it("un nodo aislado solo se tiene a sí mismo", () => {
    expect(vecindario(red, 2, 3).nodos.size).toBe(1);
  });
});

describe("radioPantalla", () => {
  it("va de 1,5 a 6 px", () => {
    expect(radioPantalla(0, 10)).toBe(1.5);
    expect(radioPantalla(10, 10)).toBe(6);
    expect(radioPantalla(2.5, 10)).toBeCloseTo(3.75);
  });
});
