"use client";

import { THEME_EVENT } from "@/lib/motionState";

/** El tema vive en data-theme sobre <html>. Sin atributo manda la
 *  preferencia del sistema, que la hoja resuelve sola por tokens.
 *
 *  El botón lleva el sol y la luna, y el CSS muestra el del tema que está
 *  puesto: la luna en oscuro, el sol en claro. Así el ícono sale bien desde el
 *  primer cuadro, sin esperar a JavaScript. */
export function ThemeToggle({ etiqueta }: { etiqueta: string }) {
  function current(): "dark" | "light" {
    const root = document.documentElement;
    const set = root.getAttribute("data-theme");
    if (set === "dark" || set === "light") return set;
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={etiqueta}
      onClick={() => {
        document.documentElement.setAttribute(
          "data-theme",
          current() === "dark" ? "light" : "dark",
        );
        dispatchEvent(new Event(THEME_EVENT));
      }}
    >
      <svg className="tema-ico tema-sol" viewBox="0 0 18 18" aria-hidden="true">
        <circle cx="9" cy="9" r="3.4" />
        <path d="M9 1.5v2M9 14.5v2M1.5 9h2M14.5 9h2M3.7 3.7l1.4 1.4M12.9 12.9l1.4 1.4M3.7 14.3l1.4-1.4M12.9 5.1l1.4-1.4" />
      </svg>
      <svg className="tema-ico tema-luna" viewBox="0 0 18 18" aria-hidden="true">
        <path d="M15 10.6A6.3 6.3 0 0 1 7.4 3a6.3 6.3 0 1 0 7.6 7.6Z" />
      </svg>
    </button>
  );
}
