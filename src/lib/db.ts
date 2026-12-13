import * as duckdb from "@duckdb/duckdb-wasm";
import type { Etiquetas } from "./nombres.ts";
import type { CitaSeccion, Corriente, Ficha, Procedencia, Trabajo, Vecino } from "./tipos.ts";

/**
 * DuckDB-WASM en el navegador. Los bundles (wasm + worker) se cargan de jsDelivr para no
 * empaquetarlos; el worker se crea con un Blob URL (importScripts), patrón oficial.
 */

const TABLAS = ["papers", "fichas", "edges", "corrientes", "comunidades", "ecuaciones", "procedencia", "citas"];

export interface Base {
  conn: duckdb.AsyncDuckDBConnection;
  etiquetas: Etiquetas;
  corrientes: Corriente[];
}

let promesa: Promise<Base> | null = null;

export function iniciarBase(): Promise<Base> {
  promesa ??= cargar();
  return promesa;
}

async function cargar(): Promise<Base> {
  const bundle = await duckdb.selectBundle(duckdb.getJsDelivrBundles());
  const urlWorker = URL.createObjectURL(
    new Blob([`importScripts("${bundle.mainWorker!}");`], { type: "text/javascript" }),
  );
  const worker = new Worker(urlWorker);
  const db = new duckdb.AsyncDuckDB(new duckdb.ConsoleLogger(duckdb.LogLevel.WARNING), worker);
  await db.instantiate(bundle.mainModule, bundle.pthreadWorker);
  URL.revokeObjectURL(urlWorker);

  const conn = await db.connect();
  for (const t of TABLAS) {
    const url = new URL(`data/parquet/${t}.parquet`, location.href).href;
    await db.registerFileURL(url, url, duckdb.DuckDBDataProtocol.HTTP, false);
    await conn.query(`CREATE TABLE ${t} AS SELECT * FROM read_parquet('${url}')`);
  }
  const resp = await fetch(new URL("data/etiquetas.json", location.href));
  if (!resp.ok) throw new Error(`No se pudo cargar etiquetas.json (${resp.status})`);
  const etiquetas = (await resp.json()) as Etiquetas;
  const base: Base = { conn, etiquetas, corrientes: [] };
  base.corrientes = await filas<Corriente>(base, "SELECT * FROM corrientes ORDER BY seccion");
  return base;
}

/** Convierte valores de Arrow (BigInt, Vector, struct) a valores planos de JS. */
export function aPlano(v: unknown): unknown {
  if (typeof v === "bigint") return Number(v);
  if (v === null || v === undefined || typeof v === "string" || typeof v === "number" || typeof v === "boolean") {
    return v ?? null;
  }
  if (typeof v === "object" && Symbol.iterator in (v as object)) return Array.from(v as Iterable<unknown>, aPlano);
  if (typeof v === "object" && "toJSON" in (v as object)) return aPlano((v as { toJSON(): unknown }).toJSON());
  return v;
}

export async function filas<T>(base: Base, sql: string, ...params: (string | number)[]): Promise<T[]> {
  const tabla =
    params.length === 0
      ? await base.conn.query(sql)
      : await (async () => {
          const stmt = await base.conn.prepare(sql);
          try {
            return await stmt.query(...params);
          } finally {
            await stmt.close();
          }
        })();
  return tabla.toArray().map((r) => {
    const o = r.toJSON() as Record<string, unknown>;
    for (const k of Object.keys(o)) o[k] = aPlano(o[k]);
    return o as T;
  });
}

// ---------------------------------------------------------------- consultas del panel

export async function trabajoPorId(base: Base, id: string): Promise<Trabajo | null> {
  const r = await filas<Trabajo>(
    base,
    `SELECT id, openalex, doi, title, year, abstract, language, authors, venue, corriente,
            en_red, en_muestra, estrato, COALESCE(grado, 0) AS grado
     FROM papers WHERE id = ?`,
    id,
  );
  return r[0] ?? null;
}

export async function fichaDe(base: Base, id: string): Promise<Ficha | null> {
  const r = await filas<Ficha>(
    base,
    `SELECT problema, claim, metodo, evidencia, constructos, limitaciones, postura, unidad_analisis,
            aporta_a, relevancia, idea_clave, inferencias, es_ruido, nota_ruido, confianza
     FROM fichas WHERE paper_id = ?`,
    id,
  );
  return r[0] ?? null;
}

export function citasDe(base: Base, id: string): Promise<CitaSeccion[]> {
  return filas<CitaSeccion>(
    base,
    `SELECT seccion_slug AS slug, seccion_titulo AS titulo, n FROM citas WHERE paper_id = ? ORDER BY seccion_titulo`,
    id,
  );
}

export function procedenciaDe(base: Base, id: string): Promise<Procedencia[]> {
  return filas<Procedencia>(
    base,
    `SELECT e.id, e.bloque, e.ecuacion FROM procedencia p JOIN ecuaciones e ON e.id = p.ecuacion
     WHERE p.paper_id = ? ORDER BY e.id`,
    id,
  );
}

export function vecinosDe(base: Base, id: string, limite = 10): Promise<Vecino[]> {
  return filas<Vecino>(
    base,
    `SELECT v.id, p.title, p.authors, p.year, v.peso FROM (
        SELECT target AS id, weight AS peso FROM edges WHERE source = ?
        UNION ALL
        SELECT source AS id, weight AS peso FROM edges WHERE target = ?
     ) v JOIN papers p ON p.id = v.id
     ORDER BY v.peso DESC, p.title LIMIT ${Math.floor(limite)}`,
    id,
    id,
  );
}

export interface ResultadoBusqueda {
  id: string;
  title: string | null;
  authors: string[];
  year: number | null;
  corriente: string | null;
}

export function buscarTrabajos(base: Base, consultaNormalizada: string, limite = 20): Promise<ResultadoBusqueda[]> {
  const patron = `%${consultaNormalizada.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
  return filas<ResultadoBusqueda>(
    base,
    `SELECT id, title, authors, year, corriente FROM papers
     WHERE strip_accents(lower(COALESCE(title, ''))) LIKE ? ESCAPE '\\'
        OR strip_accents(lower(array_to_string(authors, ' '))) LIKE ? ESCAPE '\\'
        OR strip_accents(lower(COALESCE(abstract, ''))) LIKE ? ESCAPE '\\'
     ORDER BY CASE WHEN strip_accents(lower(COALESCE(title, ''))) LIKE ? ESCAPE '\\' THEN 0 ELSE 1 END,
              COALESCE(grado, 0) DESC
     LIMIT ${Math.floor(limite)}`,
    patron,
    patron,
    patron,
    patron,
  );
}

export interface NodoRed {
  id: string;
  x: number;
  y: number;
  grado: number;
  corriente: string | null;
  year: number | null;
  language: string | null;
  en_muestra: boolean;
  citado: boolean;
  title: string | null;
  authors: string[];
}

export function nodosRed(base: Base): Promise<NodoRed[]> {
  return filas<NodoRed>(
    base,
    `SELECT p.id, p.x, p.y, COALESCE(p.grado, 0) AS grado, p.corriente, p.year, p.language, p.en_muestra,
            p.id IN (SELECT paper_id FROM citas) AS citado, p.title, p.authors
     FROM papers p WHERE p.x IS NOT NULL AND p.y IS NOT NULL`,
  );
}

export async function aristasRed(base: Base): Promise<{ source: string; target: string; weight: number }[]> {
  // Lectura por columnas: 83 mil filas, evita construir un objeto Arrow por fila.
  const t = await base.conn.query("SELECT source, target, weight FROM edges");
  const s = Array.from(t.getChild("source")!, String);
  const d = Array.from(t.getChild("target")!, String);
  const w = Array.from(t.getChild("weight")!, Number);
  return s.map((source, i) => ({ source, target: d[i]!, weight: w[i]! }));
}

export async function cifras(base: Base) {
  const r = await filas<{ red: number; muestra: number; citados: number; busquedas: number }>(
    base,
    `SELECT (SELECT count(*) FROM papers WHERE en_red) AS red,
            (SELECT count(*) FROM papers WHERE en_muestra) AS muestra,
            (SELECT count(DISTINCT paper_id) FROM citas) AS citados,
            (SELECT count(*) FROM ecuaciones) AS busquedas`,
  );
  return r[0]!;
}
