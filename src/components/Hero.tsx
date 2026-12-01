import { textos, type Idioma } from "@/lib/i18n";
import { Cta } from "./Cta";
import { HeroChat } from "./HeroChat";

/** El banner: titular, subtítulo y los dos caminos —hablar o ver el demo— a la
 *  izquierda; el agente con su conversación a la derecha. Detrás, el fondo
 *  sutil (.hero-fondo), que la coreografía funde al entrar. */
export function Hero({ idioma }: { idioma: Idioma }) {
  const t = textos(idioma);
  const { hero } = t;
  return (
    <section className="hero">
      <div className="fondo hero-fondo" aria-hidden="true" />
      <div className="veil" aria-hidden="true" />
      <div className="hero-inner wrap">
        <div className="hero-top">
          <div className="hero-copy">
            <h1 className="hero-h1 hero-h1--2">
              <span className="line"><span>{hero.l0}</span></span>
              <span className="line h1-accent"><span>{hero.acc}</span></span>
            </h1>

            <div className="hero-foot">
              <p className="hero-sub" data-lineas data-reveal>{hero.sub}</p>
              <div className="hero-cta" data-reveal>
                <Cta large mensaje={t.mensaje}>{hero.cta}</Cta>
                <a className="hero-demo" href="#demo">
                  <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 0 L12 6 L1 12 Z" /></svg>
                  <span>{hero.demo}</span>
                </a>
                <span className="mono">{hero.note}</span>
              </div>
            </div>
          </div>

          <figure className="hero-visual" role="img" aria-label={hero.figura}>
            <HeroChat idioma={idioma} />
          </figure>
        </div>

        <p className="scroll-hint mono" data-reveal><i />{t.ui.desliza}</p>
      </div>
    </section>
  );
}
