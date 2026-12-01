import { chatHref } from "@/lib/site";

/** El botón que abre el chat. El href sale de la variable de entorno; sin
 *  número configurado abre WhatsApp con el mensaje pero sin destinatario. */
export function Cta({
  children,
  mensaje,
  large = false,
  className = "",
}: {
  children: React.ReactNode;
  /** El texto que llega escrito al chat, en el idioma de la página. */
  mensaje: string;
  large?: boolean;
  className?: string;
}) {
  return (
    <a
      className={`cta ${large ? "cta--lg" : ""} ${className}`.trim()}
      href={chatHref(mensaje)}
      target="_blank"
      rel="noopener"
    >
      <span>{children}</span>
      <span className="cta-sq" />
    </a>
  );
}
