"use client";

import { useEffect, useRef } from "react";
import { CHAT_HERO } from "@/lib/demo";
import type { Idioma } from "@/lib/i18n";
import { Simbolo } from "./Logo";

/** El agente del hero, como personaje: la cabeza es el símbolo oficial, el
 *  cuerpo una cápsula con un núcleo que late. Tú le pides algo, escribe, te
 *  responde con un chip de lo que hizo, y lo importante te lo pide aprobar.
 *  El guion vive en lib/demo; da la vuelta entera y vuelve a empezar.
 *
 *  Los globos se crean a mano, fuera de React: es una animación encadenada, y
 *  React solo monta el armazón. Quedan los últimos cinco; los de arriba se
 *  desvanecen con la máscara de .hc-hilo. Con movimiento reducido el guion
 *  corre de una y se queda quieto en su estado final. */

/* el rostro de los globos: sin clases, para que no parpadee */
const CARA =
  '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3.5" y="3.5" width="25" height="25" rx="8" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12.2" cy="17" r="2.5" fill="currentColor"/><circle cx="19.8" cy="17" r="2.5" fill="currentColor"/></svg>';

export function HeroChat({ idioma }: { idioma: Idioma }) {
  const t = CHAT_HERO[idioma];
  const refAg = useRef<HTMLDivElement>(null);
  const refHilo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ag = refAg.current;
    const hilo = refHilo.current;
    if (!ag || !hilo) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const guion = CHAT_HERO[idioma];

    /* cada pausa responde si la conversación sigue viva: al desmontar, todas
       contestan que no y el bucle se corta */
    let vivo = true;
    const pendientes = new Map<number, (v: boolean) => void>();
    const pausa = (ms: number) =>
      new Promise<boolean>((ok) => {
        const id = window.setTimeout(() => { pendientes.delete(id); ok(vivo); }, reduce ? 0 : ms);
        pendientes.set(id, ok);
      });

    const entra = (el: HTMLElement) => {
      hilo.appendChild(el);
      if (reduce) { el.classList.add("in"); return; }
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("in")));
    };
    const podar = () => { while (hilo.children.length > 5) hilo.removeChild(hilo.firstChild!); };

    const msgYo = (texto: string, hora: string) => {
      const d = document.createElement("div");
      d.className = "hcm hcm--yo";
      d.innerHTML = '<p></p><span class="hcm-meta mono"></span>';
      d.querySelector("p")!.textContent = texto;
      d.querySelector(".hcm-meta")!.textContent = `${guion.yo} · ${hora} ✓✓`;
      entra(d); podar();
      return d;
    };
    const msgAg = (texto: string, chip?: string, ap?: boolean) => {
      const d = document.createElement("div");
      d.className = "hcm hcm--ag";
      d.innerHTML = `<span class="hcm-av">${CARA}</span><div class="hcm-cuerpo"><p></p></div>`;
      d.querySelector("p")!.textContent = texto;
      const c = d.querySelector(".hcm-cuerpo")!;
      if (chip) {
        const ch = document.createElement("span");
        ch.className = "hcm-chip";
        ch.innerHTML = "<i></i><span></span>";
        ch.lastChild!.textContent = chip;
        c.appendChild(ch);
      }
      if (ap) {
        const bt = document.createElement("span");
        bt.className = "hcm-bt";
        bt.textContent = guion.aprobar;
        c.appendChild(bt);
      }
      entra(d); podar();
      return d;
    };
    const tecleando = () => {
      const d = document.createElement("div");
      d.className = "hcm hcm--ag hcm--tip";
      d.innerHTML = `<span class="hcm-av">${CARA}</span><div class="hcm-cuerpo"><span class="hcm-dots"><i></i><i></i><i></i></span></div>`;
      entra(d); podar();
      return d;
    };

    (async () => {
      for (;;) {
        hilo.innerHTML = "";
        for (const m of guion.guion) {
          if ("yo" in m) {
            msgYo(m.yo, m.hora);
            if (!(await pausa(900))) return;
            continue;
          }
          let tip: HTMLElement | null = null;
          if (!reduce) { tip = tecleando(); ag.classList.add("ag-pensando"); }
          if (!(await pausa(1200))) return;
          tip?.remove();
          ag.classList.remove("ag-pensando");
          const d = msgAg(m.ag, m.chip, m.ap);
          if (m.ap) {
            if (!(await pausa(1500))) return;
            const bt = d.querySelector(".hcm-bt")!;
            bt.classList.add("tap");
            if (!(await pausa(220))) return;
            bt.classList.remove("tap");
            bt.classList.add("ok");
            bt.textContent = guion.aprobado;
            if (!(await pausa(700))) return;
          } else if (!(await pausa(1700))) return;
        }
        if (reduce) return;
        if (!(await pausa(3200))) return;
      }
    })();

    return () => {
      vivo = false;
      pendientes.forEach((ok, id) => { clearTimeout(id); ok(false); });
      pendientes.clear();
      hilo.innerHTML = "";
      ag.classList.remove("ag-pensando");
    };
  }, [idioma]);

  return (
    <div className="hero-chat" aria-hidden="true">
      <div className="hc-ag" ref={refAg}>
        <svg className="hc-bot" viewBox="0 0 160 190">
          <circle className="hi-halo" cx="80" cy="58" r="54" />
          <Simbolo id="hc" x={30} y={8} size={100} />
          <path className="hc-cuello" d="M80 110 V122" />
          <rect className="hi-cuerpo" x="52" y="122" width="56" height="64" rx="28" />
          <circle className="hi-anillo" cx="80" cy="152" r="13" />
          <circle className="hi-core" cx="80" cy="152" r="7" />
        </svg>
        <p className="hc-nombre mono">
          <b>{t.nombre}</b>
          <span><i /><span>{t.estado}</span></span>
        </p>
      </div>
      <div className="hc-hilo" ref={refHilo} />
    </div>
  );
}
