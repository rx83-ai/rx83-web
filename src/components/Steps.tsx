import { textos, type Idioma } from "@/lib/i18n";
import { Cabecera } from "./Cabecera";
import { Cara } from "./Cara";

/** «Cómo trabajamos»: cuatro tarjetas de igual alto, cada una con su escena
 *  arriba —el mensaje, la hoja de ruta, el agente en vivo, la curva que
 *  sube— y, abajo, lo que recibes en ese paso. */
export function Steps({ idioma }: { idioma: Idioma }) {
  const t = textos(idioma);
  const { pasos } = t;
  const escenas = [
    <div key="0" className="mn mn-msg"><p><span>{pasos.maqueta.mensaje}</span></p></div>,
    <div key="1" className="mn mn-pasos"><i className="on" /><b /><i /><b /><i /></div>,
    <div key="2" className="mn mn-vivo">
      <span className="mn-c"><Cara ojos="redondos" /></span>
      <span className="mn-hora"><i /><span>{pasos.maqueta.activo}</span></span>
    </div>,
    <div key="3" className="mn mn-linea">
      <svg viewBox="0 0 120 50" aria-hidden="true">
        <path className="base" d="M2 48H118" />
        <path className="l" d="M4 42 L30 36 L52 38 L76 24 L100 16 L114 6" />
        <circle cx="114" cy="6" r="4" />
      </svg>
    </div>,
  ];
  return (
    <section className="sec wrap" id="como">
      <Cabecera datos={pasos.cabecera} mensaje={t.mensaje} />

      <ol className="steps">
        {pasos.items.map((s, i) => (
          <li className="step step--card" data-reveal key={s.n}>
            <div className="step-vis" aria-hidden="true">{escenas[i]}</div>
            <span className="step-n mono">{s.n}</span>
            <h3 className="step-t">{s.titulo}</h3>
            <p className="step-b" data-lineas>{s.cuerpo}</p>
            <p className="step-r"><span className="mono">{pasos.recibes}</span><span>{s.recibe}</span></p>
          </li>
        ))}
      </ol>
    </section>
  );
}
