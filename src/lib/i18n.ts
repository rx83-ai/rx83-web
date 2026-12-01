/** Los dos idiomas del sitio.
 *
 *  El español va en la raíz (`/`) y el inglés en `/en`. Nadie es redirigido:
 *  cada URL muestra siempre su idioma, y el selector del nav pasa de una a
 *  otra. Lo decidió Fito el 2026-11-09, y se mantuvo en la portada v2 aunque el
 *  artefacto cambiaba el texto en el sitio: así cada idioma lleva su propio
 *  <html lang> y sus hreflang desde el servidor.
 *
 *  El texto vive en `content.ts` (español, aprobado) y `content.en.ts` (inglés,
 *  traducción propuesta). Los dos cumplen el mismo tipo, `Contenido`: si a uno
 *  le falta una clave, `tsc` falla. Los guiones del demo y del agente del hero
 *  son muestras ilustrativas y viven aparte, en `demo.ts`. */

import { es } from "./content";
import { en } from "./content.en";

export const IDIOMAS = ["es", "en"] as const;
export type Idioma = (typeof IDIOMAS)[number];

/** La portada de cada idioma. */
export const RUTA: Record<Idioma, string> = { es: "/", en: "/en" };

/** El encabezado de cada sección: el título en dos tonos —`b` lleva el
 *  degradado—, un subtítulo corto y el texto del enlace con flecha. A dónde
 *  lleva el enlace lo decide la sección. */
export type Cabecera = { a: string; b: string; sub: string; enlace: string };

export type Servicio = { titulo: string; cuerpo: string };
/** Una necesidad agrupa servicios del copy aprobado bajo «Qué incluye». */
export type Necesidad = { titulo: string; cuerpo: string; incluye: Servicio[] };
export type Razon = { titulo: string; cuerpo: string };
export type Paso = { n: string; titulo: string; cuerpo: string; recibe: string };
export type Persona = {
  nombre: string;
  rol: string;
  bio: string;
  /** La foto, en public/: recorte sobre fondo transparente. */
  foto: string;
  linkedin: string;
  linkedinAria: string;
};
export type Pregunta = { q: string; a: string };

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
    /** «Míralo trabajar»: el enlace al demo, resaltado en el nav. */
    demo: string;
    como: string;
    /** El botón corto: nav, pie y botón flotante. */
    hablemos: string;
    tema: string;
    idiomas: string;
    desliza: string;
  };
  hero: {
    /** El titular, un renglón por idea; `acc` lleva el degradado. */
    l0: string;
    acc: string;
    sub: string;
    /** El botón grande: hero, «Servicios» y cierre. */
    cta: string;
    /** El segundo camino: el enlace al demo. */
    demo: string;
    note: string;
    /** La ilustración del agente, para lectores de pantalla. */
    figura: string;
  };
  tech: { note: string; stack: readonly string[] };
  servicios: {
    cabecera: Cabecera;
    incluye: string;
    necesidades: Necesidad[];
    /** Los rótulos de las maquetas de las tarjetas. */
    maqueta: { saludo: string; dia: string; hora: string };
    empieza: { titulo: string; cuerpo: string };
  };
  demo: {
    cabecera: Cabecera;
    tabsAria: string;
    tabs: readonly string[];
    dentro: string;
    escribe: string;
    repetir: string;
    nota: string;
  };
  razones: {
    cabecera: Cabecera;
    /** El carrusel, para lectores de pantalla: qué es y cómo se llama. */
    rol: string;
    aria: string;
    anterior: string;
    siguiente: string;
    items: Razon[];
  };
  pasos: {
    cabecera: Cabecera;
    recibes: string;
    items: Paso[];
    maqueta: { mensaje: string; activo: string };
  };
  consola: { cabecera: Cabecera; aria: string };
  equipo: { cabecera: Cabecera; personas: Persona[] };
  preguntas: { cabecera: Cabecera; items: Pregunta[] };
  cierre: {
    a: string;
    b: string;
    cuerpo: string;
    nota: string;
    /** «Arma tu sistema»: lo que marca la persona va escrito en el mensaje. */
    armador: {
      titulo: string;
      opciones: readonly string[];
      /** El agente que resuelve cada opción, en el mismo orden. */
      agentes: readonly string[];
      sistema: string;
      vacio: string;
      /** El arranque del mensaje; debajo va una línea por opción marcada. */
      mensaje: string;
    };
  };
};

export function textos(idioma: Idioma): Contenido {
  return idioma === "en" ? en : es;
}
