import { textos, type Idioma } from "@/lib/i18n";
import { Cabecera } from "./Cabecera";
import { Carrusel } from "./Carrusel";

/** «Por qué RX83», en una banda de gris elevado con el fondo sutil del hero
 *  detrás y un velo que protege el texto. Las razones van en un carrusel. */
export function Why({ idioma }: { idioma: Idioma }) {
  const { razones } = textos(idioma);
  return (
    <div className="banda banda--alt">
      <div className="fondo hero-fondo fondo-banda" aria-hidden="true" />
      <div className="veil veil--banda" aria-hidden="true" />
      <section className="sec wrap" id="porque">
        <Cabecera datos={razones.cabecera} ancla="#como" />
        <Carrusel razones={razones} />
      </section>
    </div>
  );
}
