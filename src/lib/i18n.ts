/** Los dos idiomas del sitio.
 *
 *  El español va en la raíz (`/`) y el inglés en `/en`. Nadie es redirigido:
 *  cada URL muestra siempre su idioma, y el selector del nav pasa de una a
 *  otra. Lo decidió Fito el 2026-11-09.
 *
 *  El texto vive en `content.ts` (español, aprobado) y `content.en.ts` (inglés,
 *  traducción propuesta). Los dos cumplen el mismo tipo, `Contenido`: si a uno
 *  le falta una clave, `tsc` falla. */

import { es } from "./content";
import { en } from "./content.en";

export const IDIOMAS = ["es", "en"] as const;
export type Idioma = (typeof IDIOMAS)[number];

/** La portada de cada idioma. */
export const RUTA: Record<Idioma, string> = { es: "/", en: "/en" };

export type Servicio = { idx: string; title: string; body: string; tag?: string };
export type Razon = { title: string; body: string };
export type Paso = { n: string; title: string; body: string };
type Seccion<T> = { label: string; title: string; items: T[] };

export type Contenido = {
  /** El nombre de la agencia en este idioma: título de la pestaña y pie. */
  nombre: string;
  descripcion: string;
  /** Para Open Graph: es_CO, en_US. */
  locale: string;
  /** Lo que se escribe solo en el chat al tocar un botón. */
  mensaje: string;
  ui: {
    saltar: string;
    inicio: string;
    navPrincipal: string;
    navPie: string;
    servicios: string;
    como: string;
    /** El botón corto: nav y pie. */
    hablemos: string;
    tema: string;
    idiomas: string;
    desliza: string;
    consola: string;
  };
  hero: {
    eyebrow: string;
    /** Un elemento por renglón; el último lleva el acento. */
    lines: readonly string[];
    accentLine: string;
    sub: string;
    note: string;
    /** El botón grande: hero y cierre. */
    cta: string;
  };
  tech: { note: string; stack: readonly string[] };
  servicios: Seccion<Servicio>;
  razones: Seccion<Razon>;
  pasos: Seccion<Paso>;
  cierre: { title: string; body: string; note: string };
};

export function textos(idioma: Idioma): Contenido {
  return idioma === "en" ? en : es;
}
