import { textos, type Idioma, type Necesidad } from "@/lib/i18n";
import { Cabecera } from "./Cabecera";
import { Cara } from "./Cara";
import { Cta } from "./Cta";

/** «Servicios», por necesidad. El que llega no busca ocho servicios sino
 *  resolver algo: cuatro necesidades, cada una con su dibujo y una línea. El
 *  detalle de cada servicio —el copy aprobado— queda dentro de «Qué incluye»
 *  para quien lo evalúa. */
function Texto({ n, incluye }: { n: Necesidad; incluye: string }) {
  return (
    <div className="bc-txt">
      <h3 className="nec-t">{n.titulo}</h3>
      <p className="nec-b">{n.cuerpo}</p>
      <details>
        <summary>{incluye}</summary>
        <ul className="nec-inc">
          {n.incluye.map((s) => (
            <li key={s.titulo}><b>{s.titulo}</b><p>{s.cuerpo}</p></li>
          ))}
        </ul>
      </details>
    </div>
  );
}

export function Services({ idioma }: { idioma: Idioma }) {
  const t = textos(idioma);
  const { servicios: s } = t;
  const [atienden, venden, repetitivo, sistema] = s.necesidades;
  return (
    <section className="sec wrap" id="servicios">
      <Cabecera datos={s.cabecera} ancla="#demo" />
      <ul className="nec bento">
        <li className="bc bc--w" data-reveal>
          <div className="bc-vis" aria-hidden="true">
            <div className="mn mn-chat">
              <span className="mn-av"><Cara ojos="redondos" /></span>
              <p><span>{s.maqueta.saludo}</span></p>
            </div>
          </div>
          <Texto n={atienden} incluye={s.incluye} />
        </li>
        <li className="bc" data-reveal>
          <div className="bc-vis" aria-hidden="true">
            <div className="mn mn-cal">
              <span className="mn-dia"><b className="mono"><span>{s.maqueta.dia}</span></b><strong>15</strong></span>
              <span className="mn-hora"><i /><span>{s.maqueta.hora}</span></span>
            </div>
          </div>
          <Texto n={venden} incluye={s.incluye} />
        </li>
        <li className="bc" data-reveal>
          <div className="bc-vis" aria-hidden="true">
            <div className="mn mn-flujo">
              <svg viewBox="0 0 120 40" aria-hidden="true">
                <rect x="4" y="6" width="22" height="28" rx="4" />
                <path d="M10 15h10M10 21h10M10 27h6" />
                <path className="fl" d="M36 20h40" />
                <path d="M70 14l6 6-6 6" />
                <circle className="ok" cx="100" cy="20" r="14" />
                <path className="okc" d="M93 20l5 5 9-10" />
              </svg>
            </div>
          </div>
          <Texto n={repetitivo} incluye={s.incluye} />
        </li>
        <li className="bc bc--w bc--inv" data-reveal>
          <div className="bc-vis" aria-hidden="true">
            <div className="mn mn-red">
              <span className="mn-orb" />
              <span className="mn-c"><Cara ojos="redondos" /></span>
              <i className="d1" /><i className="d2" /><i className="d3" /><i className="d4" />
            </div>
          </div>
          <Texto n={sistema} incluye={s.incluye} />
        </li>
      </ul>
      <div className="empieza" data-reveal>
        <div><b>{s.empieza.titulo}</b><p>{s.empieza.cuerpo}</p></div>
        <Cta mensaje={t.mensaje}>{t.hero.cta}</Cta>
      </div>
    </section>
  );
}
