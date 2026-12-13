/**
 * Slug de una sección: minúsculas, sin tildes (NFD y quitar marcas), todo lo no alfanumérico → `-`,
 * sin guiones en los extremos. Es la misma regla que usa la tabla `citas` (Python).
 */
export function slug(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Minúsculas y sin tildes, para búsquedas. */
export function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}
