import { textos, type Idioma } from "@/lib/i18n";

export function Services({ idioma }: { idioma: Idioma }) {
  const { servicios } = textos(idioma);
  return (
    <section className="sec wrap" id="servicios">
      <div className="sec-head">
        <p className="sec-label mono" data-reveal>[ 01 ] {servicios.label}</p>
        <h2 className="sec-title" data-split>{servicios.title}</h2>
      </div>

      <ol className="svc-list">
        {servicios.items.map((s) => (
          <li className="svc" data-reveal key={s.idx}>
            <div className="svc-in">
              <span className="svc-idx mono">{s.idx}</span>
              <h3 className="svc-title">
                {s.title}
                {s.tag ? <span className="tag">{s.tag}</span> : null}
              </h3>
              <p className="svc-body" data-lineas>{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
