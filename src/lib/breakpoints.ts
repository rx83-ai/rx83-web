/** Los cortes del sistema, en un solo sitio.
 *
 *  Un ancho escrito a mano en un `@media` o en un `matchMedia` no lo encuentra
 *  ninguna búsqueda el día que haya que moverlo. Estos son los únicos
 *  permitidos, y `design.test.ts` falla si aparece otro.
 *
 *  Hasta la portada v2 eran tres. Los otros seis llegaron con el artefacto del
 *  2026-11-30, que se portó tal cual: varios hablan del espacio disponible y no
 *  del dispositivo, y la regla de DESIGN.md diría que no son cortes. Quedan
 *  anotados ahí como deuda, no como modelo.
 *
 *  Ver DESIGN.md, sección «Responsive», para qué cambia en cada uno. */
export const CORTES = {
  /** El titular del hero pasa a 8.2vw y el equipo a una columna (max-width). */
  movil: 560,
  /** Las tarjetas del carrusel de «Por qué» se estrechan a 78vw (max-width). */
  carrusel: 600,
  /** Servicios y equipo pasan a dos columnas (min-width). */
  dosColumnas: 700,
  /** Los enlaces del nav desaparecen (max-width). */
  navEnlaces: 760,
  /** `.steps` pasa a cuatro columnas (min-width). */
  pasos: 820,
  /** Riel, velo vertical, demo y rejillas de escritorio (max 900 / min 901). */
  escritorio: 900,
  /** «Arma tu sistema» pasa a dos columnas (min-width). */
  armador: 980,
  /** Escritorio compacto: cada sección cabe en una pantalla (min-width). */
  ancho: 1024,
  /** Demo, consola y cierre a dos columnas (min-width). */
  amplio: 1100,
} as const;

export const CORTES_PERMITIDOS: readonly number[] = Object.values(CORTES);

/** Los `max-width` son inclusivos, así que un `min-width` del MISMO número se
 *  solapa con su pareja en ese píxel exacto. El complemento va en +1. */
export function complemento(corte: number): number {
  return corte + 1;
}
