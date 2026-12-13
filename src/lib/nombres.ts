export type Etiquetas = Record<string, { autor: string; anio: string }>;

function apellido(nombre: string): string {
  const n = nombre.trim();
  if (n.includes(",")) return n.split(",")[0]!.trim();
  const partes = n.split(/\s+/);
  return partes[partes.length - 1] ?? n;
}

/** «Autor (año)»: usa etiquetas.json si existe el id; si no, lo deriva de los autores. */
export function autorAnio(
  id: string,
  etiquetas: Etiquetas,
  fallback?: { authors?: string[] | null; year?: number | null },
): string {
  const e = etiquetas[id];
  if (e) return `${e.autor} (${e.anio})`;
  const autores = fallback?.authors ?? [];
  const anio = fallback?.year ?? "s. f.";
  if (autores.length === 0) return `Sin autor (${anio})`;
  const a = autores.map(apellido);
  const quien = a.length === 1 ? a[0]! : a.length === 2 ? `${a[0]} y ${a[1]}` : `${a[0]} et al.`;
  return `${quien} (${anio})`;
}

/** «Autor (año) — título». */
export function autorAnioTitulo(
  id: string,
  etiquetas: Etiquetas,
  t: { authors?: string[] | null; year?: number | null; title?: string | null },
): string {
  return `${autorAnio(id, etiquetas, t)} — ${t.title ?? "(sin título)"}`;
}

/** Autores para el panel: máx. 6 + «et al.». */
export function listaAutores(autores: string[], max = 6): string {
  if (autores.length <= max) return autores.join(", ");
  return `${autores.slice(0, max).join(", ")} et al.`;
}
