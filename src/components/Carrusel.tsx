"use client";

import { useEffect, useRef } from "react";
import type { Contenido } from "@/lib/i18n";

/** El carrusel de «Por qué RX83». La tarjeta del centro se resalta —borde
 *  violeta, glifo animado, opacidad plena—; las de los lados quedan más
 *  pequeñas y tenues. Avanza solo mientras se ve, se pausa al pasar el cursor
 *  o al enfocarlo, y responde a flechas, puntos, teclado y deslizar.
 *
 *  La posición de cada tarjeta la escribe el efecto en el DOM: es una
 *  coreografía de transforms, y React solo monta las tarjetas. El alto del
 *  carrusel es el de la tarjeta más alta, medido. */

/* un glifo por razón, en el trazo de la marca */
const GLIFOS = [
  <svg key="0" className="why-g" viewBox="0 0 48 48" aria-hidden="true">
    <rect className="ilu-l" x="1" y="14" width="20" height="20" opacity=".55" />
    <rect className="ilu-l" x="27" y="14" width="20" height="20" />
    <rect className="ilu-f g-sale" x="7" y="20" width="8" height="8" />
  </svg>,
  <svg key="1" className="why-g" viewBox="0 0 48 48" aria-hidden="true">
    <rect className="ilu-l" x="5" y="5" width="38" height="38" />
    <path className="g-chk" d="M14 24 l7 7 l13 -14" fill="none" stroke="var(--brand-violeta)" strokeWidth="3.2" />
  </svg>,
  <svg key="2" className="why-g" viewBox="0 0 48 48" aria-hidden="true">
    <path className="ilu-l" d="M2 2 V46 H46" opacity=".55" />
    <polyline className="g-sube" points="6,40 15,33 23,36 33,23 45,9" fill="none" stroke="currentColor" strokeWidth="2.2" />
  </svg>,
  <svg key="3" className="why-g" viewBox="0 0 48 48" aria-hidden="true">
    <path className="ilu-l" d="M24 3 L42 9.5 V23 C42 33.5 34.5 41 24 45 C13.5 41 6 33.5 6 23 V9.5 Z" />
    <path className="g-cand" d="M19.5 24 v-4.5 a4.5 4.5 0 0 1 9 0 v4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <rect className="ilu-f" x="16.5" y="24" width="15" height="11" />
  </svg>,
];

export function Carrusel({ razones }: { razones: Contenido["razones"] }) {
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const car = raiz.current;
    const ul = car?.querySelector<HTMLElement>(".why--car");
    if (!car || !ul) return;
    const items = Array.from(ul.querySelectorAll<HTMLElement>(".why-item"));
    const dots = Array.from(car.querySelectorAll<HTMLElement>(".car-dots button"));
    const flechas = Array.from(car.querySelectorAll<HTMLElement>(".car-bt"));
    const n = items.length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let act = 0, timer = 0, pausa = false, visible = false;

    function pintar() {
      items.forEach((it, i) => {
        const off = (((i - act) % n) + n + Math.floor(n / 2)) % n - Math.floor(n / 2);
        it.setAttribute("data-off", String(off));
        it.style.transform = `translateX(calc(var(--paso) * ${off})) scale(${off === 0 ? 1 : 0.86})`;
        it.setAttribute("aria-hidden", off === 0 ? "false" : "true");
      });
      dots.forEach((d, i) => d.setAttribute("aria-selected", i === act ? "true" : "false"));
    }
    const ir = (i: number) => { act = (i + n) % n; pintar(); };
    function auto() {
      clearInterval(timer);
      if (reduce) return;
      timer = window.setInterval(() => { if (!pausa && visible && !document.hidden) ir(act + 1); }, 4200);
    }

    const off: Array<() => void> = [];
    const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, ev: K, fn: (e: HTMLElementEventMap[K]) => void) => {
      el.addEventListener(ev, fn);
      off.push(() => el.removeEventListener(ev, fn));
    };
    items.forEach((it, i) => on(it, "click", () => { if (i !== act) { ir(i); auto(); } }));
    dots.forEach((d, i) => on(d, "click", () => { ir(i); auto(); }));
    flechas.forEach((b) => on(b, "click", () => { ir(act + Number(b.getAttribute("data-dir"))); auto(); }));
    on(ul, "keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); ir(act + 1); auto(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); ir(act - 1); auto(); }
    });
    on(car, "mouseenter", () => { pausa = true; });
    on(car, "mouseleave", () => { pausa = false; });
    on(car, "focusin", () => { pausa = true; });
    on(car, "focusout", () => { pausa = false; });
    let x0: number | null = null;
    on(ul, "pointerdown", (e) => { x0 = e.clientX; });
    on(ul, "pointerup", (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 40) { ir(act + (dx < 0 ? 1 : -1)); auto(); }
    });

    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; }, { threshold: 0.3 });
      io.observe(ul);
    } else visible = true;

    /* alto del carrusel = el de la tarjeta más alta, según su contenido */
    function medir() {
      let max = 0;
      items.forEach((it) => {
        const h0 = it.style.height;
        it.style.height = "auto";
        max = Math.max(max, it.scrollHeight);
        it.style.height = h0;
      });
      if (max) ul!.style.setProperty("--car-h", `${Math.ceil(max + 24)}px`);
    }
    medir();
    addEventListener("resize", medir);
    let vivo = true;
    document.fonts?.ready.then(() => { if (vivo) medir(); });

    ir(0);
    auto();

    return () => {
      vivo = false;
      clearInterval(timer);
      io?.disconnect();
      removeEventListener("resize", medir);
      off.forEach((f) => f());
    };
  }, []);

  return (
    <div className="car" data-reveal ref={raiz}>
      <ul className="why why--car" aria-roledescription={razones.rol} aria-label={razones.aria} tabIndex={0}>
        {razones.items.map((r, i) => (
          <li className="why-item" key={r.titulo}>
            {GLIFOS[i]}
            <h3 className="why-t"><span>{r.titulo}</span></h3>
            <p className="why-b">{r.cuerpo}</p>
          </li>
        ))}
      </ul>
      <div className="car-ctrl">
        <button className="car-bt" type="button" data-dir="-1" aria-label={razones.anterior}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
        </button>
        <div className="car-dots" role="tablist">
          {razones.items.map((_, i) => (
            <button key={i} type="button" aria-label={String(i + 1)} />
          ))}
        </div>
        <button className="car-bt" type="button" data-dir="1" aria-label={razones.siguiente}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" /></svg>
        </button>
      </div>
    </div>
  );
}
