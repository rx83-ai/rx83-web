import { textos, type Idioma } from "@/lib/i18n";
import { Cabecera } from "./Cabecera";
import { Consola } from "./Consola";

/** «Tu consola»: la pantalla del producto en su propia sección, sobre una
 *  retícula técnica. Hasta la portada v2 vivía en el hero. En escritorio
 *  amplio la consola va a la izquierda y el texto a la derecha. */
export function ConsolaSeccion({ idioma }: { idioma: Idioma }) {
  const t = textos(idioma);
  const { consola } = t;
  return (
    <section className="sec wrap" id="consola">
      <Cabecera datos={consola.cabecera} mensaje={t.mensaje} />
      <div className="consola-solo" data-reveal>
        <figure className="consola-fig" role="img" aria-label={consola.aria}>
          <Consola idioma={idioma} />
        </figure>
      </div>
    </section>
  );
}
