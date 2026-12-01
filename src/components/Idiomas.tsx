"use client";

import { useEffect, useRef } from "react";
import { IDIOMAS, RUTA, type Idioma } from "@/lib/i18n";

/** El idioma, en un <select> nativo: ES · EN. Elegir el otro carga su
 *  portada; es una recarga entera porque cada idioma tiene su propio
 *  <html lang>. Los buscadores no dependen de esto: encuentran /en por los
 *  hreflang del <head>. */
export function Idiomas({ idioma, etiqueta }: { idioma: Idioma; etiqueta: string }) {
  const sel = useRef<HTMLSelectElement>(null);

  /* Al volver con «atrás», el navegador puede restaurar la página con el
     select todavía en el idioma que se eligió al salir. */
  useEffect(() => {
    const volver = (e: PageTransitionEvent) => {
      if (e.persisted && sel.current) sel.current.value = idioma;
    };
    addEventListener("pageshow", volver);
    return () => removeEventListener("pageshow", volver);
  }, [idioma]);

  return (
    <span className="idiomas">
      <select
        ref={sel}
        className="idiomas-sel mono"
        aria-label={etiqueta}
        defaultValue={idioma}
        onChange={(e) => location.assign(RUTA[e.target.value as Idioma])}
      >
        {IDIOMAS.map((l) => (
          <option key={l} value={l} lang={l}>{l.toUpperCase()}</option>
        ))}
      </select>
    </span>
  );
}
