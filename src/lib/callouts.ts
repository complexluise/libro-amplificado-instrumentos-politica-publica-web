/**
 * Preprocesador de callouts estilo GitHub (`> [!NOTE]`) → cajas HTML con Markdown adentro.
 * El cuerpo queda separado por líneas en blanco para que `marked` lo siga interpretando.
 */

export type TipoCallout = "nota" | "conexion" | "advertencia";

const TIPOS: Record<string, { clase: TipoCallout; titulo: string }> = {
  NOTE: { clase: "nota", titulo: "Nota" },
  TIP: { clase: "nota", titulo: "Nota" },
  IMPORTANT: { clase: "conexion", titulo: "Conexión propuesta" },
  WARNING: { clase: "advertencia", titulo: "Advertencia" },
  CAUTION: { clase: "advertencia", titulo: "Advertencia" },
};

const CABECERA = /^\s{0,3}>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/i;

export function preprocesarCallouts(md: string): string {
  const lineas = md.split(/\r?\n/);
  const salida: string[] = [];
  let enCodigo = false;
  for (let i = 0; i < lineas.length; i++) {
    const l = lineas[i]!;
    if (/^\s{0,3}(```|~~~)/.test(l)) enCodigo = !enCodigo;
    const m = enCodigo ? null : CABECERA.exec(l);
    if (!m) {
      salida.push(l);
      continue;
    }
    const t = TIPOS[m[1]!.toUpperCase()]!;
    const cuerpo: string[] = [];
    while (i + 1 < lineas.length && /^\s{0,3}>/.test(lineas[i + 1]!)) {
      i++;
      cuerpo.push(lineas[i]!.replace(/^\s{0,3}>\s?/, ""));
    }
    salida.push(
      `<div class="callout callout-${t.clase}" role="note">`,
      `<p class="callout-titulo">${t.titulo}</p>`,
      "",
      ...cuerpo,
      "",
      "</div>",
    );
  }
  return salida.join("\n");
}
