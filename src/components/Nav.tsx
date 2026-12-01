import { textos, type Idioma } from "@/lib/i18n";
import { Logo } from "./Logo";
import { Cta } from "./Cta";
import { Idiomas } from "./Idiomas";
import { ThemeToggle } from "./ThemeToggle";

export function Nav({ idioma }: { idioma: Idioma }) {
  const t = textos(idioma);
  return (
    <header className="nav" data-stuck="false">
      <a className="nav-logo" href="#main" aria-label={t.ui.inicio}>
        <Logo id="nav" />
      </a>
      <nav className="nav-links" aria-label={t.ui.navPrincipal}>
        <a className="nav-link" href="#servicios">{t.ui.servicios}</a>
        <a className="nav-link nav-link--demo" href="#demo">{t.ui.demo}</a>
        <a className="nav-link" href="#como">{t.ui.como}</a>
        <ThemeToggle etiqueta={t.ui.tema} />
        <Idiomas idioma={idioma} etiqueta={t.ui.idiomas} />
        <Cta mensaje={t.mensaje}>{t.ui.hablemos}</Cta>
      </nav>
    </header>
  );
}
