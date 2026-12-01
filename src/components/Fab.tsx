"use client";

import { useEffect, useRef } from "react";
import { chatHref } from "@/lib/site";
import { Simbolo } from "./Logo";

/** El botón flotante: la marca viva dentro de un globo de diálogo, abajo a la
 *  derecha. Aparece cuando el hero sale de la pantalla y se esconde mientras
 *  se ve el cierre, que ya tiene su botón. La primera vez que aparece dice su
 *  nombre un momento. */
export function Fab({ mensaje, etiqueta }: { mensaje: string; etiqueta: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fijo = ref.current;
    const hero = document.querySelector(".hero");
    const cierre = document.querySelector(".close");
    if (!fijo || !hero || !cierre || !("IntersectionObserver" in window)) return;
    let fueraHero = false, enCierre = false, saludo = false, hola = 0;
    const ver = () => {
      if (fueraHero && !enCierre) {
        fijo.setAttribute("data-show", "");
        if (!saludo) {
          saludo = true;
          fijo.setAttribute("data-hola", "");
          hola = window.setTimeout(() => fijo.removeAttribute("data-hola"), 3500);
        }
      } else fijo.removeAttribute("data-show");
    };
    const io1 = new IntersectionObserver((es) => { fueraHero = !es[0].isIntersecting; ver(); }, { threshold: 0.05 });
    const io2 = new IntersectionObserver((es) => { enCierre = es[0].isIntersecting; ver(); }, { threshold: 0.1 });
    io1.observe(hero);
    io2.observe(cierre);
    return () => { io1.disconnect(); io2.disconnect(); clearTimeout(hola); };
  }, []);

  return (
    <div className="fijo" ref={ref}>
      <a className="fab" href={chatHref(mensaje)} target="_blank" rel="noopener" aria-label={etiqueta}>
        <span className="fab-txt" aria-hidden="true">{etiqueta}</span>
        <svg className="fab-ico" viewBox="0 0 72 72" aria-hidden="true">
          <path className="fab-globo" d="M22 4 H50 A18 18 0 0 1 68 22 V40 A18 18 0 0 1 54 57.6 L60 69 L42 58 H22 A18 18 0 0 1 4 40 V22 A18 18 0 0 1 22 4 Z" />
          <Simbolo id="fab" x={15} y={10} size={42} />
        </svg>
      </a>
    </div>
  );
}
