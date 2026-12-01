import { textos, type Idioma } from "@/lib/i18n";
import { Armador } from "./Armador";

/** El cierre: el título corto en dos líneas —la segunda con el degradado—, y
 *  «Arma tu sistema», que escribe en el mensaje del botón lo que la persona
 *  marcó. Detrás, el mismo fondo sutil del hero. */
export function Closing({ idioma }: { idioma: Idioma }) {
  const t = textos(idioma);
  const { cierre } = t;
  return (
    <section className="close">
      <div className="fondo hero-fondo fondo-cierre" aria-hidden="true" />
      <div className="veil" aria-hidden="true" />
      <div className="close-in wrap">
        <h2 className="close-h close-h--2" data-reveal>
          <span>{cierre.a}</span> <span className="sh-acc">{cierre.b}</span>
        </h2>
        <p className="close-p" data-lineas data-reveal>{cierre.cuerpo}</p>
        <Armador
          armador={cierre.armador}
          mensaje={t.mensaje}
          cta={t.hero.cta}
          nota={cierre.nota}
        />
      </div>
    </section>
  );
}
