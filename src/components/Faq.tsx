import { textos, type Idioma } from "@/lib/i18n";
import { Cabecera } from "./Cabecera";

/** «Preguntas»: un acordeón de tarjetas con <details> nativo, la primera
 *  abierta. La abierta se marca con el violeta. */
export function Faq({ idioma }: { idioma: Idioma }) {
  const t = textos(idioma);
  const { preguntas } = t;
  return (
    <section className="sec wrap" id="preguntas">
      <Cabecera datos={preguntas.cabecera} mensaje={t.mensaje} />
      <div className="fq" data-reveal>
        {preguntas.items.map((p, i) => (
          <details key={p.q} open={i === 0}>
            <summary>{p.q}</summary>
            <p>{p.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
