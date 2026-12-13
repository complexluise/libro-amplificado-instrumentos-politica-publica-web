export interface Corriente {
  id: string;
  seccion: string;
  nombre: string;
  color: string;
  n_red: number;
  n_muestra: number;
}

export interface Trabajo {
  id: string;
  openalex: string | null;
  doi: string | null;
  title: string | null;
  year: number | null;
  abstract: string | null;
  language: string | null;
  authors: string[];
  venue: string | null;
  corriente: string | null;
  en_red: boolean;
  en_muestra: boolean;
  estrato: string | null;
  grado: number;
}

export interface Ficha {
  problema: string | null;
  claim: string | null;
  metodo: string | null;
  evidencia: string | null;
  constructos: string[];
  limitaciones: string | null;
  postura: string | null;
  unidad_analisis: string | null;
  aporta_a: string[];
  relevancia: number | null;
  idea_clave: string | null;
  inferencias: string[];
  es_ruido: boolean;
  nota_ruido: string | null;
  confianza: string | null;
}

export interface CitaSeccion {
  slug: string;
  titulo: string;
  n: number;
}

export interface Procedencia {
  id: string;
  bloque: string | null;
  ecuacion: string | null;
}

export interface Vecino {
  id: string;
  title: string | null;
  authors: string[];
  year: number | null;
  peso: number;
}

/** Sub-preguntas del proyecto. */
export const SUBPREGUNTAS: Record<string, string> = {
  P1: "Instrumento como unidad",
  P2: "Relaciones entre instrumentos",
  P3: "Cambio entre gobiernos",
  P4: "Herramientas formales",
  P5: "Extracción desde texto",
  P6: "Validación participativa",
  P7: "Capacidad estatal",
  P8: "Empalme y transición",
};

export const COLOR_SIN_CORRIENTE = "#b3b3b3";
