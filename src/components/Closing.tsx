import { textos, type Idioma } from "@/lib/i18n";
import { Cta } from "./Cta";
import { Swarm } from "./Swarm";

export function Closing({ idioma }: { idioma: Idioma }) {
  const t = textos(idioma);
  const { cierre: closing } = t;
  return (
    <section className="close">
      <Swarm id="swarm2" opts={{ grupos: 18, densidad: 0.0042, max: 2400, tam: 2.2, sep: 8, ali: 26, coh: 36, tope: 18, vel: 70, fuerzaPtr: 520, radioPtr: 130 }} />
      <div className="veil" aria-hidden="true" />
      <div className="close-in wrap">
        <h2 className="close-h" data-split>{closing.title}</h2>
        <p className="close-p" data-reveal data-lineas>{closing.body}</p>
        <div data-reveal>
          <Cta large mensaje={t.mensaje}>{t.hero.cta}</Cta>
          <p className="close-note mono">{closing.note}</p>
        </div>
      </div>
    </section>
  );
}
