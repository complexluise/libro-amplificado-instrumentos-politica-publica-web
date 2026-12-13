import { Marked, type Tokens } from "marked";
import { preprocesarCallouts } from "./callouts.ts";
import { slug } from "./slug.ts";

/** Render del estado del arte: Markdown (con HTML permitido) → HTML. */

const ENTIDADES: Record<string, string> = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'" };

function textoPlano(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&(amp|lt|gt|quot|#39);/g, (m) => ENTIDADES[m] ?? m)
    .trim();
}

function escapar(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** `figuras/x.png` → `data/figuras/x.png` (las demás rutas no se tocan). */
export function reescribirFigura(href: string): string {
  return /^figuras\//.test(href) ? `data/${href}` : href;
}

/**
 * Une cada imagen con el párrafo en cursiva que le sigue («*Figura N. …*») en un <figure>,
 * y usa ese pie como texto alternativo.
 */
export function envolverFiguras(html: string): string {
  return html.replace(
    /<p>\s*<img ([^>]*?)\s*\/?>\s*<\/p>\s*<p><em>([\s\S]*?)<\/em><\/p>/g,
    (_m, attrs: string, pie: string) => {
      const alt = escapar(textoPlano(pie));
      const sinAlt = attrs.replace(/\s*alt="[^"]*"/, "");
      return `<figure><img ${sinAlt} alt="${alt}" loading="lazy"><figcaption>${pie}</figcaption></figure>`;
    },
  );
}

function crearMarked(): Marked {
  const m = new Marked({ gfm: true });
  m.use({
    renderer: {
      heading(this: any, { tokens, depth }: Tokens.Heading) {
        const html: string = this.parser.parseInline(tokens);
        return `<h${depth} id="${slug(textoPlano(html))}">${html}</h${depth}>\n`;
      },
      code({ text, lang }: Tokens.Code) {
        if ((lang ?? "").trim() === "mermaid") return `<pre class="mermaid">${escapar(text)}</pre>\n`;
        return false;
      },
      image({ href, title, text }: Tokens.Image) {
        const t = title ? ` title="${escapar(title)}"` : "";
        return `<img src="${escapar(reescribirFigura(href))}" alt="${escapar(text)}"${t}>`;
      },
    },
  });
  return m;
}

export function renderizarMarkdown(md: string): string {
  const html = crearMarked().parse(preprocesarCallouts(md), { async: false }) as string;
  return envolverFiguras(html);
}

/** Extrae el cuerpo de una sección `## Título` (hasta el siguiente `## `). */
export function seccionDe(md: string, titulo: string): string {
  const lineas = md.split(/\r?\n/);
  const ini = lineas.findIndex((l) => l.trim() === `## ${titulo}`);
  if (ini < 0) return "";
  let fin = lineas.findIndex((l, i) => i > ini && /^## /.test(l));
  if (fin < 0) fin = lineas.length;
  return lineas.slice(ini + 1, fin).join("\n").trim();
}

/** Quita los callouts (`> [!NOTE]` + su cuerpo) de un fragmento de Markdown. */
export function sinCallouts(md: string): string {
  const salida: string[] = [];
  let dentro = false;
  for (const l of md.split(/\r?\n/)) {
    if (/^\s{0,3}>\s*\[!\w+\]\s*$/.test(l)) {
      dentro = true;
      continue;
    }
    if (dentro && /^\s{0,3}>/.test(l)) continue;
    dentro = false;
    salida.push(l);
  }
  return salida.join("\n").replace(/\n{3,}/g, "\n\n");
}

/** slug de cada encabezado (h2-h4) → posición en el documento. */
export function ordenDeSecciones(md: string): Map<string, number> {
  const orden = new Map<string, number>();
  let enCodigo = false;
  for (const l of md.split(/\r?\n/)) {
    if (/^\s{0,3}(```|~~~)/.test(l)) enCodigo = !enCodigo;
    if (enCodigo) continue;
    const m = /^#{2,4}\s+(.+?)\s*#*\s*$/.exec(l);
    if (m) {
      const s = slug(textoPlano(m[1]!));
      if (!orden.has(s)) orden.set(s, orden.size);
    }
  }
  return orden;
}

let memo: Promise<string> | null = null;
export function cargarDocumento(): Promise<string> {
  memo ??= fetch(new URL("data/documento.md", location.href)).then((r) => {
    if (!r.ok) throw new Error(`No se pudo cargar documento.md (${r.status})`);
    return r.text();
  });
  return memo;
}
