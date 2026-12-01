import { textos, type Idioma } from "@/lib/i18n";
import { Nav } from "./Nav";
import { Rail } from "./Rail";
import { Cursor } from "./Cursor";
import { Hero } from "./Hero";
import { TechMarquee } from "./TechMarquee";
import { Services } from "./Services";
import { Why } from "./Why";
import { Steps } from "./Steps";
import { Closing } from "./Closing";
import { Footer } from "./Footer";
import { Motion } from "./Motion";

/** La portada entera, en el idioma que le toque. La sirven app/(es)/page.tsx
 *  en `/` y app/(en)/en/page.tsx en `/en`. */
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
        <Why idioma={idioma} />
        <Steps idioma={idioma} />
        <Closing idioma={idioma} />
      </main>

      <Footer idioma={idioma} />
      <Motion />
    </>
  );
}
