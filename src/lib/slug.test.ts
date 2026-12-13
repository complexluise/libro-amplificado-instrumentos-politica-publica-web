import { describe, expect, it } from "vitest";
import { normalizar, slug } from "./slug.ts";

describe("slug", () => {
  it("quita números con punto, paréntesis y tildes", () => {
    expect(slug("4.1 Redes de política (centradas en actores)")).toBe("4-1-redes-de-politica-centradas-en-actores");
  });
  it("quita tildes", () => {
    expect(slug("Dónde chocan")).toBe("donde-chocan");
  });
  it("no deja guiones en los extremos", () => {
    expect(slug("  ¿Qué? ")).toBe("que");
  });
  it("coincide con los títulos de la tabla citas", () => {
    expect(slug("4.8 Transiciones de gobierno y continuidad de las políticas")).toBe(
      "4-8-transiciones-de-gobierno-y-continuidad-de-las-politicas",
    );
  });
});

describe("normalizar", () => {
  it("minúsculas y sin tildes", () => {
    expect(normalizar("  Política Pública ")).toBe("politica publica");
  });
});
