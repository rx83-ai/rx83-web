import { textos, type Idioma } from "@/lib/i18n";
import { Nav } from "./Nav";
import { Rail } from "./Rail";
import { Cursor } from "./Cursor";
import { Hero } from "./Hero";
import { TechMarquee } from "./TechMarquee";
import { Services } from "./Services";
import { Demo } from "./Demo";
import { Why } from "./Why";
import { Steps } from "./Steps";
import { ConsolaSeccion } from "./ConsolaSeccion";
import { Team } from "./Team";
import { Faq } from "./Faq";
import { Closing } from "./Closing";
import { Fab } from "./Fab";
import { Footer } from "./Footer";
import { Motion } from "./Motion";

/** La portada entera, en el idioma que le toque. La sirven app/(es)/page.tsx
 *  en `/` y app/(en)/en/page.tsx en `/en`. El orden de las secciones es el
 *  del artefacto de la portada v2 (2026-11-30). */
export function Portada({ idioma }: { idioma: Idioma }) {
  const t = textos(idioma);
  return (
    <>
      <a className="skip" href="#main">{t.ui.saltar}</a>
      <Rail />
      <Cursor />
      <Nav idioma={idioma} />

      <main id="main">
        <Hero idioma={idioma} />
        <TechMarquee idioma={idioma} />
        <Services idioma={idioma} />
        <Demo idioma={idioma} />
        <Why idioma={idioma} />
        <Steps idioma={idioma} />
        <ConsolaSeccion idioma={idioma} />
        <Team idioma={idioma} />
        <Faq idioma={idioma} />
        <Closing idioma={idioma} />
      </main>
      <Fab mensaje={t.mensaje} etiqueta={t.ui.hablemos} />

      <Footer idioma={idioma} />
      <Motion />
    </>
  );
}
