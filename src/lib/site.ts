/** Configuración del sitio. El número de WhatsApp vive en una variable de
 *  entorno, no en el código: ver .env.example. El texto —nombre, descripción,
 *  el mensaje que abre el chat— va con cada idioma, en `content.ts` y
 *  `content.en.ts`. */

const phone = (process.env.NEXT_PUBLIC_WHATSAPP_PHONE ?? "").replace(/\D/g, "");

export const site = {
  shortName: "RX83",
  city: "Cartagena, Colombia",
  legal: "© 2026 RX83 S.A.S.",
} as const;

/** El enlace de los botones: abre el chat de WhatsApp con el mensaje del
 *  idioma ya escrito. Sin número configurado lo abre sin destinatario. La
 *  portada no nombra el canal (ver content.ts); el enlace sí tiene que ir a
 *  uno. */
export function chatHref(mensaje: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(mensaje)}`;
}
