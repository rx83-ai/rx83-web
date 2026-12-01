import type { Metadata, Viewport } from "next";
import { Raiz, metadatos, viewport as base } from "@/components/Raiz";

/* Layout raíz del inglés, en `/en`. El del español es app/(es)/layout.tsx. */
export const metadata: Metadata = metadatos("en");
export const viewport: Viewport = base;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Raiz idioma="en">{children}</Raiz>;
}
