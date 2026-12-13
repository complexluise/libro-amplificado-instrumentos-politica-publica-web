import { describe, expect, it } from "vitest";
import { autorAnio, listaAutores } from "./nombres.ts";

describe("nombres", () => {
  it("usa etiquetas.json si existe", () => {
    expect(autorAnio("x", { x: { autor: "Klijn y Koppenjan", anio: "2000" } })).toBe("Klijn y Koppenjan (2000)");
  });
  it("deriva Autor (año) de la lista de autores", () => {
    expect(autorAnio("y", {}, { authors: ["Eunjeong Jang"], year: 2024 })).toBe("Jang (2024)");
    expect(autorAnio("y", {}, { authors: ["A B", "C D"], year: 2020 })).toBe("B y D (2020)");
    expect(autorAnio("y", {}, { authors: ["A B", "C D", "E F"], year: 2020 })).toBe("B et al. (2020)");
  });
  it("máx. 6 autores + et al.", () => {
    expect(listaAutores(["1", "2", "3", "4", "5", "6", "7"])).toBe("1, 2, 3, 4, 5, 6 et al.");
    expect(listaAutores(["1", "2"])).toBe("1, 2");
  });
});
