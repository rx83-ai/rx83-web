import { textos, type Idioma } from "@/lib/i18n";

export function Steps({ idioma }: { idioma: Idioma }) {
  const { pasos } = textos(idioma);
  return (
    <section className="sec wrap" id="como">
      <div className="sec-head">
        <p className="sec-label mono" data-reveal>[ 03 ] {pasos.label}</p>
        <h2 className="sec-title" data-split>{pasos.title}</h2>
      </div>

      <ol className="steps">
        {pasos.items.map((s) => (
          <li className="step" data-reveal key={s.n}>
            <span className="step-n mono">{s.n}</span>
            <h3 className="step-t">{s.title}</h3>
            <p className="step-b" data-lineas>{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
