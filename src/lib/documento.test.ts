import { describe, expect, it } from "vitest";
import { envolverFiguras, reescribirFigura, renderizarMarkdown, seccionDe, sinCallouts } from "./documento.ts";

describe("documento", () => {
  it("reescribe rutas de figuras", () => {
    expect(reescribirFigura("figuras/f1.png")).toBe("data/figuras/f1.png");
    expect(reescribirFigura("https://x/y.png")).toBe("https://x/y.png");
  });
  it("pone id (slug) a los encabezados y respeta HTML de las citas", () => {
    const html = renderizarMarkdown(
      '### Dónde chocan\n\nTexto <a class="cita" data-ids="doi:a" href="#/documento?p=doi:a">(A, 2020)</a>.',
    );
    expect(html).toContain('<h3 id="donde-chocan">');
    expect(html).toContain('class="cita"');
  });
  it("renderiza mermaid como <pre class=mermaid> y callouts como cajas", () => {
    const html = renderizarMarkdown("```mermaid\nflowchart TB\n A-->B\n```\n\n> [!IMPORTANT]\n> **Idea** nuestra");
    expect(html).toContain('<pre class="mermaid">flowchart TB');
    expect(html).toContain("callout-conexion");
    expect(html).toContain("<strong>Idea</strong>");
  });
  it("une imagen y pie en una figura con alt = pie", () => {
    const html = renderizarMarkdown("![Figura 3](figuras/f5.png)\n\n*Figura 3. Un pie.*");
    expect(html).toContain("<figure>");
    expect(html).toContain('src="data/figuras/f5.png"');
    expect(html).toContain('alt="Figura 3. Un pie."');
    expect(html).toContain("<figcaption>Figura 3. Un pie.</figcaption>");
  });
  it("envolverFiguras no toca imágenes sin pie", () => {
    const h = '<p><img src="a.png" alt="x"></p><p>otro</p>';
    expect(envolverFiguras(h)).toBe(h);
  });
  it("extrae una sección y quita callouts", () => {
    const md = "## Resumen\n\nUno.\n\n> [!NOTE]\n> caja\n\nDos.\n\n## Otra\n\nfuera";
    const s = seccionDe(md, "Resumen");
    expect(s).toContain("Uno.");
    expect(s).not.toContain("fuera");
    const limpio = sinCallouts(s);
    expect(limpio).not.toContain("caja");
    expect(limpio).toContain("Dos.");
  });
});
