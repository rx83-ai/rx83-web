import { textos, type Idioma } from "@/lib/i18n";
import { chatHref, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer({ idioma }: { idioma: Idioma }) {
  const t = textos(idioma);
  return (
    <footer className="foot wrap">
      <div className="foot-top">
        <div className="foot-logo"><Logo id="pie" /></div>
        <nav className="foot-nav mono" aria-label={t.ui.navPie}>
          <a className="nav-link" href="#servicios">{t.ui.servicios}</a>
          <a className="nav-link" href="#como">{t.ui.como}</a>
          <a className="nav-link" href={chatHref(t.mensaje)} target="_blank" rel="noopener">{t.ui.hablemos}</a>
        </nav>
      </div>
      <div className="foot-bot mono">
        <span>{t.nombre} · {site.city}</span>
        <span>{site.legal}</span>
      </div>
    </footer>
  );
}
