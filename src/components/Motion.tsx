"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isStill, setScrollProgress } from "@/lib/motionState";

/* La coreografía se orquesta desde un solo sitio y opera sobre el DOM ya
   montado. Es deliberado: el movimiento cruza secciones (progreso del riel,
   marquesina con inercia, entrada encadenada) y repartirlo por componente
   obligaría a sincronizarlos entre sí.

   Las piezas que tienen su propio guion —el agente del hero, el demo, el
   carrusel, la consola— se animan solas en su componente. */
export function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const root = document.documentElement;
    const still = isStill();
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let rescued = false;
    const tickers: Array<(t: number, d: number) => void> = [];
    /* lo que no es de GSAP —oyentes de ventana— y hay que quitar al desmontar */
    const limpiar: Array<() => void> = [];

    /* Red de seguridad: nada puede dejar el contenido invisible. Si el reloj
       de animación no avanza —pestaña en segundo plano, equipo saturado,
       error de script— se descarta la coreografía y se muestra el final. */
    function rescue() {
      if (rescued) return;
      rescued = true;
      try {
        ScrollTrigger.getAll().forEach((st) => st.kill(false));
        gsap.globalTimeline.clear();
        gsap.set(
          ".hero-h1 .line > span, [data-reveal], .ln > span, .nav, .hero-visual, .scroll-hint, .cta, .step-n",
          { clearProps: "all" },
        );
      } catch {
        /* da igual por qué falló: lo importante es que el contenido se vea */
      }
      document.querySelectorAll<HTMLElement>(".fondo").forEach((el) => {
        el.style.opacity = "1";
      });
    }
    addEventListener("error", rescue);

    let watchTimer = 0;
    function watchdog() {
      if (rescued) return;
      const f0 = gsap.ticker.frame;
      watchTimer = window.setTimeout(() => {
        if (gsap.ticker.frame - f0 < 5) rescue();
      }, 1200);
    }
    const bootTimer = window.setTimeout(watchdog, 2000);
    const onVis = () => { if (!document.hidden) window.setTimeout(watchdog, 400); };
    document.addEventListener("visibilitychange", onVis);

    const ctx = gsap.context(() => {
      /* progreso global: el cuadrado que baja por el riel */
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          setScrollProgress(self.progress);
          root.style.setProperty("--prog", self.progress.toFixed(4));
        },
      });

      ScrollTrigger.create({
        start: 40,
        onToggle: (self) =>
          document.querySelector(".nav")?.setAttribute("data-stuck", self.isActive ? "true" : "false"),
      });

      if (still) {
        gsap.set(".fondo", { opacity: 1 });
        return;
      }

      /* --- entrada: una sola coreografía --- */
      const words = document.querySelectorAll<HTMLElement>(".hero-h1 .line > span");
      gsap.set(words, { yPercent: 115 });
      gsap.set(".hero-foot [data-reveal], .scroll-hint", { opacity: 0, y: 18 });
      gsap.set(".hero-visual", { opacity: 0, y: 28 });
      gsap.set(".nav", { opacity: 0, y: -14 });

      gsap
        .timeline({ delay: 0.15, defaults: { ease: "expo.out" } })
        .fromTo(".hero-h1", { "--h1w": 320 }, { "--h1w": 700, duration: 1.9, ease: "power3.out" }, 0)
        .to(words, { yPercent: 0, duration: 1.25, stagger: 0.075 }, 0.05)
        .to(".hero .fondo", { opacity: 1, duration: 2.8, ease: "power2.out" }, 0.1)
        .to(".nav", { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, 0.5)
        .to(".hero-visual", { opacity: 1, y: 0, duration: 1.3 }, 0.55)
        .to(".hero-foot [data-reveal]", { opacity: 1, y: 0, duration: 1, stagger: 0.12 }, 0.65)
        .to(".scroll-hint", { opacity: 1, y: 0, duration: 0.8 }, 1);

      /* ---------- partidor de líneas ----------
         Guarda el original en el dataset: volver a partir tras un cambio de
         ancho es idempotente y nunca duplica contenido. */
      const partirLineas = (el: HTMLElement) => {
        const orig = el.dataset.lineasTexto ?? el.textContent ?? "";
        el.dataset.lineasTexto = orig;
        el.textContent = "";
        /* primero palabra por palabra, solo para medir dónde cae cada salto */
        const sondas = orig.split(/\s+/).filter(Boolean).map((pal) => {
          const sp = document.createElement("span");
          sp.textContent = pal;
          sp.style.display = "inline-block";
          el.appendChild(sp);
          el.appendChild(document.createTextNode(" "));
          return sp;
        });
        const lineas: string[][] = [];
        let actual: string[] | null = null;
        let tope: number | null = null;
        for (const sp of sondas) {
          const t = sp.offsetTop;
          if (tope === null || Math.abs(t - tope) > 2) { tope = t; actual = []; lineas.push(actual); }
          actual!.push(sp.textContent ?? "");
        }
        el.textContent = "";
        for (const ls of lineas) {
          const caja = document.createElement("span");
          caja.className = "ln";
          const dentro = document.createElement("span");
          dentro.textContent = ls.join(" ");
          caja.appendChild(dentro);
          el.appendChild(caja);
        }
        return el.querySelectorAll(".ln > span");
      };

      /* --- párrafos: línea por línea --- */
      document.querySelectorAll<HTMLElement>("[data-lineas]").forEach((el) => {
        const lineas = partirLineas(el);
        if (!lineas.length) return;
        gsap.from(lineas, {
          yPercent: 108, duration: 1.0, ease: "expo.out", stagger: 0.065,
          scrollTrigger: { trigger: el, start: "top 92%" },
        });
      });

      /* Otro ancho cambia dónde caen los saltos: se vuelve a partir y se deja
         visible, sin reanimar — reanimar a media página marea. */
      let reparto = 0;
      const alCambiarAncho = () => {
        clearTimeout(reparto);
        reparto = window.setTimeout(() => {
          document.querySelectorAll<HTMLElement>("[data-lineas]").forEach((el) => {
            gsap.set(partirLineas(el), { clearProps: "all" });
          });
          ScrollTrigger.refresh();
        }, 220);
      };
      addEventListener("resize", alCambiarAncho);
      limpiar.push(() => { clearTimeout(reparto); removeEventListener("resize", alCambiarAncho); });

      /* --- revelados genéricos --- */
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (el.closest(".hero")) return;
        gsap.from(el, {
          opacity: 0,
          y: 26,
          filter: "blur(8px)",
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });

      /* --- el fondo de la banda aparece al entrar --- */
      const banda = document.querySelector(".banda");
      if (banda) {
        gsap.to(".banda .fondo", {
          opacity: 1,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: banda, start: "top 85%" },
        });
      }

      /* --- cierre: el fondo vuelve --- */
      gsap.to(".close .fondo", {
        opacity: 1,
        duration: 2.0,
        ease: "power2.out",
        scrollTrigger: { trigger: ".close", start: "top 82%" },
      });

      /* --- marquesina con inercia de scroll --- */
      const track = document.querySelector<HTMLElement>(".marquee-track");
      const item = document.querySelector<HTMLElement>(".marquee-item");
      if (track && item) {
        let x = 0, half = 0, vel = 0, skew = 0;
        const measure = () => {
          const hueco = parseFloat(getComputedStyle(track).gap) || 56;  // el hueco es clamp(), no fijo
          half = item.getBoundingClientRect().width + hueco;
        };
        measure();
        addEventListener("resize", measure);
        limpiar.push(() => removeEventListener("resize", measure));
        ScrollTrigger.create({ start: 0, end: "max", onUpdate: (self) => { vel = self.getVelocity(); } });
        const tick = () => {
          const boost = gsap.utils.clamp(-60, 60, vel / 120);
          x -= 0.9 + Math.abs(boost) * 0.35;
          if (half && x <= -half) x += half;
          skew += (gsap.utils.clamp(-9, 9, vel / 420) - skew) * 0.08;
          track.style.transform = `translate3d(${x.toFixed(2)}px,0,0) skewX(${skew.toFixed(2)}deg)`;
          vel *= 0.92;
        };
        gsap.ticker.add(tick);
        tickers.push(tick);
      }

      /* --- pasos: el número sube antes que el título --- */
      document.querySelectorAll<HTMLElement>(".step").forEach((st, i) => {
        gsap.from(st.querySelector(".step-n"), {
          opacity: 0, y: 14, duration: 0.65, ease: "expo.out", delay: i * 0.06,
          scrollTrigger: { trigger: st, start: "top 92%" },
        });
      });

      /* --- botones magnéticos --- */
      if (fine) {
        document.querySelectorAll<HTMLElement>(".cta").forEach((btn) => {
          const qx = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3" });
          const qy = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3" });
          btn.addEventListener("pointermove", (e) => {
            const b = btn.getBoundingClientRect();
            qx((e.clientX - b.left - b.width / 2) * 0.28);
            qy((e.clientY - b.top - b.height / 2) * 0.4);
          });
          btn.addEventListener("pointerleave", () => { qx(0); qy(0); });
        });
      }
    });

    return () => {
      clearTimeout(bootTimer);
      clearTimeout(watchTimer);
      removeEventListener("error", rescue);
      document.removeEventListener("visibilitychange", onVis);
      tickers.forEach((t) => gsap.ticker.remove(t));
      limpiar.forEach((f) => f());
      ctx.revert();
    };
  }, []);

  return null;
}
