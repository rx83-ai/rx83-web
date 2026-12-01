import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Instrument_Sans, Martian_Mono } from "next/font/google";
import { RUTA, textos, type Idioma } from "@/lib/i18n";
import "@/app/globals.css";

/* Cada idioma es su propio layout raíz —app/(es) y app/(en)— para que el
   <html lang> salga bien desde el servidor, sin JavaScript. Lo que comparten
   vive aquí: las fuentes, el <html>, los metadatos y el viewport. */

/* next/font descarga y autoaloja las familias: sin petición a Google en
   tiempo de ejecución y sin salto de texto al cargar. Cada una expone su
   propia variable; globals.css las mapea a --font-display / -body / -mono. */
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display-src",
  display: "swap",
});
const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body-src",
  display: "swap",
});
const martian = Martian_Mono({
  subsets: ["latin"],
  variable: "--font-mono-src",
  display: "swap",
});

/** Título, descripción y las dos versiones enlazadas entre sí (hreflang), para
 *  que un buscador sepa que /en es la misma página en inglés. */
export function metadatos(idioma: Idioma): Metadata {
  const t = textos(idioma);
  return {
    title: t.nombre,
    description: t.descripcion,
    alternates: {
      canonical: RUTA[idioma],
      languages: { es: RUTA.es, en: RUTA.en, "x-default": RUTA.es },
    },
    openGraph: {
      title: t.nombre,
      description: t.descripcion,
      locale: t.locale,
      alternateLocale: idioma === "es" ? textos("en").locale : textos("es").locale,
      type: "website",
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
    { media: "(prefers-color-scheme: light)", color: "#f2f1ed" },
  ],
};

export function Raiz({ idioma, children }: { idioma: Idioma; children: React.ReactNode }) {
  return (
    <html
      lang={idioma}
      className={`${display.variable} ${instrument.variable} ${martian.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
