import type { Cabecera as Datos } from "@/lib/i18n";
import { chatHref } from "@/lib/site";

/** El encabezado de cada sección: el título en dos tonos —la segunda parte con
 *  el degradado de la marca—, un subtítulo corto y un enlace con flecha. El
 *  mismo patrón en todas las secciones.
 *
 *  Con `ancla`, el enlace lleva a otra sección de la página; sin ella, abre el
 *  chat con `mensaje` ya escrito. */
export function Cabecera({ datos, ancla, mensaje }: { datos: Datos; ancla?: string; mensaje?: string }) {
  const chat = ancla === undefined;
  return (
    <div className="sh">
      <h2 className="sh-t" data-reveal>
        <span>{datos.a}</span> <span className="sh-acc">{datos.b}</span>
      </h2>
      <div className="sh-der">
        <p className="sh-sub" data-reveal>{datos.sub}</p>
        <a
          className="sh-link"
          href={chat ? chatHref(mensaje ?? "") : ancla}
          {...(chat ? { target: "_blank", rel: "noopener" } : {})}
          data-reveal
        >
          <span>{datos.enlace}</span>
          <svg className="sh-flecha" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" /></svg>
        </a>
      </div>
    </div>
  );
}
