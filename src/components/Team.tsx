import { textos, type Idioma } from "@/lib/i18n";
import { Cabecera } from "./Cabecera";

/** «Equipo»: una tarjeta por persona, con su foto recortada sobre el degradado
 *  de la marca. Nombre, cargo, descripción y LinkedIn quedan alineados fila por
 *  fila entre las dos tarjetas (subgrid en globals.css). Las fotos están en
 *  public/equipo/, sacadas tal cual del artefacto. */
export function Team({ idioma }: { idioma: Idioma }) {
  const t = textos(idioma);
  const { equipo } = t;
  return (
    <section className="sec wrap" id="equipo">
      <Cabecera datos={equipo.cabecera} mensaje={t.mensaje} />
      <ul className="eq eq--fotos" data-reveal>
        {equipo.personas.map((p) => (
          <li className="eq-c eq-c--foto" key={p.nombre}>
            <div className="eq-marco">
              {/* eslint-disable-next-line @next/next/no-img-element -- el recorte lo hace el CSS: alto al 94 % del marco y ancho libre */}
              <img className="eq-img" src={p.foto} alt={p.nombre} loading="lazy" decoding="async" />
            </div>
            <h3 className="eq-n">{p.nombre}</h3>
            <p className="eq-r mono">{p.rol}</p>
            <p className="eq-b">{p.bio}</p>
            <a className="eq-in" href={p.linkedin} target="_blank" rel="noopener" aria-label={p.linkedinAria}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11Z" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
