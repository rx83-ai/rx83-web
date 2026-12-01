import type { Metadata, Viewport } from "next";
import { Raiz, metadatos, viewport as base } from "@/components/Raiz";

/* Layout raíz del español, en `/`. El del inglés es app/(en)/layout.tsx. */
export const metadata: Metadata = metadatos("es");
export const viewport: Viewport = base;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Raiz idioma="es">{children}</Raiz>;
}
