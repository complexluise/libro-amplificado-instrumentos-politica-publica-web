import { describe, expect, it } from "vitest";
import { hrefDe, parsearHash } from "./rutas.ts";

describe("rutas", () => {
  it("parsea vista y parámetros", () => {
    expect(parsearHash("#/documento?p=doi:abc&s=donde-chocan")).toEqual({
      vista: "documento",
      params: { p: "doi:abc", s: "donde-chocan" },
    });
    expect(parsearHash("")).toEqual({ vista: "inicio", params: {} });
    expect(parsearHash("#/red").vista).toBe("red");
    expect(parsearHash("#/nada").vista).toBe("inicio");
  });
  it("arma hrefs legibles y omite vacíos", () => {
    expect(hrefDe("red", { p: "doi:abc" })).toBe("#/red?p=doi:abc");
    expect(hrefDe("documento", { s: "x", p: null })).toBe("#/documento?s=x");
    expect(hrefDe("inicio")).toBe("#/");
  });
});
