import { describe, expect, it } from "vitest";
import { preprocesarCallouts } from "./callouts.ts";

describe("preprocesarCallouts", () => {
  it("convierte NOTE en caja Nota con el cuerpo como Markdown", () => {
    const out = preprocesarCallouts("> [!NOTE]\n> **Hola.** Texto\n>\n> Otro párrafo\n\nSigue");
    expect(out).toContain('<div class="callout callout-nota" role="note">');
    expect(out).toContain('<p class="callout-titulo">Nota</p>');
    expect(out).toContain("**Hola.** Texto");
    expect(out).toContain("Otro párrafo");
    expect(out).toContain("</div>");
    expect(out).toMatch(/Sigue$/);
    expect(out).not.toContain("[!NOTE]");
  });
  it("IMPORTANT = Conexión propuesta, WARNING = Advertencia", () => {
    expect(preprocesarCallouts("> [!IMPORTANT]\n> x")).toContain("Conexión propuesta");
    expect(preprocesarCallouts("> [!IMPORTANT]\n> x")).toContain("callout-conexion");
    expect(preprocesarCallouts("> [!WARNING]\n> y")).toContain("Advertencia");
    expect(preprocesarCallouts("> [!WARNING]\n> y")).toContain("callout-advertencia");
  });
  it("no toca citas normales ni bloques de código", () => {
    const md = "> una cita\n\n```\n> [!NOTE]\n> dentro\n```";
    expect(preprocesarCallouts(md)).toBe(md);
  });
  it("separa dos callouts consecutivos", () => {
    const out = preprocesarCallouts("> [!NOTE]\n> a\n\n> [!WARNING]\n> b");
    expect(out.match(/<div class="callout/g)).toHaveLength(2);
  });
});
