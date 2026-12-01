"use client";

import { useEffect, useRef } from "react";
import { CORTES } from "@/lib/breakpoints";
import { DEMO, GRAF, type Aprobacion, type Escena, type Medio } from "@/lib/demo";
import { textos, type Idioma } from "@/lib/i18n";
import { Cabecera } from "./Cabecera";
import { Cara } from "./Cara";

/** «Míralo trabajar»: el producto explicado mostrándolo. Un negocio por
 *  pestaña. A la izquierda, el chat que ve el cliente, con la forma de una app
 *  de mensajería; a la derecha, lo que hace el agente por dentro, y las
 *  decisiones que esperan a una persona.
 *
 *  Arranca cuando el demo se ve y, si nadie lo ha tocado, pasa solo al negocio
 *  siguiente. Los mensajes se crean a mano, fuera de React: es una animación
 *  encadenada, y React solo monta el armazón. Con movimiento reducido cada
 *  guion corre de una. El guion vive en lib/demo. */

const GRAFICA =
  '<svg class="msg-graf" viewBox="0 0 140 44" aria-hidden="true">' +
  GRAF.map((h, i) => `<rect${i === GRAF.length - 1 ? ' class="hoy"' : ""} x="${i * 20}" y="${44 - h}" width="13" height="${h}"/>`).join("") +
  "</svg>";

/** El armazón de cada medio; el texto se pone después, con textContent. */
function medio(m: Medio): string {
  if (m.t === "audio") {
    let w = "";
    for (let k = 0; k < 26; k++) w += `<i style="--h:${20 + Math.round(Math.abs(Math.sin(k * 1.7)) * 80)}%"></i>`;
    return `<span class="md-audio"><span class="md-play"></span><span class="md-wave">${w}</span><span class="md-dur mono"></span></span><span class="md-tr"></span>`;
  }
  if (m.t === "fotos") return '<span class="md-fotos"><span class="md-foto f1"><i></i></span><span class="md-foto f2"><i></i></span></span>';
  if (m.t === "video")
    return `<span class="md-video"><span class="md-escena${m.esc ? ` md-escena--${m.esc}` : ""}"><i></i></span><span class="md-rec mono"></span><span class="md-barra"><i></i></span><span class="md-dur mono"></span></span>`;
  if (m.t === "doc") {
    const k = m.k ?? "docx";
    const letra = { docx: "W", pdf: "PDF", xlsx: "X" }[k];
    return `<span class="md-doc"><span class="md-w md-w--${k}">${letra}</span><span class="md-di"><b></b><span></span></span></span>`;
  }
  if (m.k === "comprobante")
    return '<span class="md-shot"><span class="md-sb"><i></i><i></i></span><span class="md-okc"></span><b class="md-st"></b><strong class="md-monto"></strong><span class="md-ref mono"></span></span>';
  return '<span class="md-papel"><b class="mono md-pt"></b><span class="md-pl"></span><i></i><i></i><i></i><span class="md-sello"></span></span>';
}

function rotular(b: HTMLElement, m: Medio) {
  const pon = (sel: string, txt: string) => { b.querySelector(sel)!.textContent = txt; };
  if (m.t === "audio") { pon(".md-dur", m.dur); pon(".md-tr", m.tr); }
  if (m.t === "video") { pon(".md-rec", `● ${m.lab}`); pon(".md-dur", m.dur); }
  if (m.t === "doc") { pon(".md-di b", m.nom); pon(".md-di span", m.info); }
  if (m.t === "img" && m.k === "comprobante") { pon(".md-st", m.tit); pon(".md-monto", m.monto); pon(".md-ref", m.ref); }
  if (m.t === "img" && m.k === "orden") { pon(".md-pt", m.tit); pon(".md-pl", m.l); }
}

export function Demo({ idioma }: { idioma: Idioma }) {
  const t = textos(idioma);
  const d = t.demo;
  const primera = DEMO[idioma][0];
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const demo = raiz.current;
    if (!demo) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const escenas = DEMO[idioma];
    const tabs = Array.from(demo.querySelectorAll<HTMLButtonElement>(".demo-tab"));
    const cuerpo = demo.querySelector<HTMLElement>(".chat-cuerpo")!;
    const lista = demo.querySelector<HTMLElement>(".sys-lista")!;
    const res = demo.querySelector<HTMLElement>(".demo-res")!;
    const pon = (sel: string, txt: string) => { demo.querySelector(sel)!.textContent = txt; };

    /* `run` cuenta las corridas: cada pausa contesta si la suya sigue siendo
       la vigente, así que cambiar de pestaña corta la anterior. */
    let run = 0, cur = 0, tocado = false, visto = false, siguiente = 0;
    const timers = new Set<number>();
    const pausa = (ms: number, id: number) =>
      new Promise<boolean>((ok) => {
        const tm = window.setTimeout(() => { timers.delete(tm); ok(id === run); }, reduce ? 0 : ms);
        timers.add(tm);
      });
    const entra = (el: HTMLElement) => {
      if (reduce) { el.classList.add("in"); return; }
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("in")));
    };
    const bajar = () => { cuerpo.scrollTop = cuerpo.scrollHeight; };

    function burbuja(quien: "c" | "a", txt: string, sc: Escena, graf?: boolean, m?: Medio) {
      const b = document.createElement("div");
      b.className = `msg msg--${quien}${m ? " msg--media" : ""}`;
      if (quien === "c" && sc.yo) {
        const y = document.createElement("span");
        y.className = "msg-yo";
        y.textContent = sc.yo;
        b.appendChild(y);
      }
      if (txt) b.appendChild(document.createTextNode(txt));
      const hm = document.createElement("span");
      hm.className = "msg-h";
      hm.textContent = sc.hora + (quien === "a" ? " ✓✓" : "");
      if (graf) b.insertAdjacentHTML("beforeend", GRAFICA);
      if (m) { b.insertAdjacentHTML("beforeend", medio(m)); rotular(b, m); }
      b.appendChild(hm);
      cuerpo.appendChild(b);
      entra(b);
      bajar();
    }

    function evento(txt: string, st: string) {
      const li = document.createElement("li");
      li.className = "ev";
      li.setAttribute("data-st", reduce ? st : "run");
      li.innerHTML = "<i></i><span></span>";
      li.lastChild!.textContent = txt;
      lista.appendChild(li);
      entra(li);
      lista.scrollTop = lista.scrollHeight;
      return li;
    }

    /* el momento en que decide una persona: se puede tocar, y si nadie lo
       toca se aprueba solo a los nueve segundos */
    function aprobacion(h: Aprobacion, id: number) {
      return new Promise<boolean>((fin) => {
        const box = document.createElement("li");
        box.className = "aprueba";
        box.innerHTML = '<p class="aprueba-t"></p><p></p><div class="aprueba-bts"><button type="button" class="si pulso"></button><button type="button" class="alt"></button></div>';
        const textoP = box.querySelectorAll("p")[1];
        box.querySelector(".aprueba-t")!.textContent = h.t;
        textoP.textContent = h.p;
        box.querySelector(".si")!.textContent = h.si;
        box.querySelector(".alt")!.textContent = h.no;
        lista.appendChild(box);
        entra(box);
        lista.scrollTop = lista.scrollHeight;
        if (innerWidth <= CORTES.escritorio) box.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
        let listo = false;
        const cerrar = () => {
          if (listo) return;
          listo = true;
          box.setAttribute("data-ok", "");
          textoP.textContent = `${h.p} ${h.ok}`;
          fin(id === run);
        };
        box.querySelector(".si")!.addEventListener("click", () => { tocado = true; cerrar(); });
        box.querySelector(".alt")!.addEventListener("click", () => { tocado = true; cerrar(); });
        if (reduce) cerrar();
        else { const tm = window.setTimeout(cerrar, 9000); timers.add(tm); }
      });
    }

    function marcar(sel: number) {
      tabs.forEach((tb, i) => {
        tb.setAttribute("aria-selected", i === sel ? "true" : "false");
        tb.setAttribute("tabindex", i === sel ? "0" : "-1");
      });
    }

    async function jugar(i: number) {
      const id = ++run;
      cur = i;
      clearTimeout(siguiente);
      const sc = escenas[i];
      marcar(i);
      cuerpo.innerHTML = "";
      lista.innerHTML = "";
      res.classList.remove("in");
      res.textContent = "";
      pon(".js-ag", sc.ag);
      pon(".js-estado", sc.est);
      pon(".js-hora", sc.hora);
      pon(".js-dia", sc.dia);
      if (!(await pausa(500, id))) return;
      for (const p of sc.pasos) {
        if ("c" in p) {
          burbuja("c", p.c, sc, false, p.m);
          if (!(await pausa(1100, id))) return;
        } else if ("a" in p) {
          let tip: HTMLElement | null = null;
          if (!reduce) {
            tip = document.createElement("div");
            tip.className = "msg msg--a msg--typing in";
            tip.innerHTML = "<i></i><i></i><i></i>";
            cuerpo.appendChild(tip);
            bajar();
          }
          if (!(await pausa(1150, id))) return;
          tip?.remove();
          burbuja("a", p.a, sc, p.graf, p.m);
          if (!(await pausa(1400, id))) return;
        } else if ("s" in p) {
          const ev = evento(p.s, "ok");
          if (!(await pausa(750, id))) return;
          ev.setAttribute("data-st", "ok");
          if (!(await pausa(350, id))) return;
        } else {
          if (!(await aprobacion(p.h, id))) return;
          if (!(await pausa(500, id))) return;
        }
      }
      res.textContent = sc.res;
      res.classList.add("in");
      if (!tocado && !reduce) {
        siguiente = window.setTimeout(() => {
          if (id === run && visto) jugar((cur + 1) % tabs.length);
        }, 6500);
      }
    }

    const alClic = tabs.map((tb, i) => () => { tocado = true; jugar(i); });
    const alTecla = tabs.map((_, i) => (e: KeyboardEvent) => {
      let n: number | null = null;
      if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
      if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      if (n !== null) { e.preventDefault(); tabs[n].focus(); tocado = true; jugar(n); }
    });
    tabs.forEach((tb, i) => { tb.addEventListener("click", alClic[i]); tb.addEventListener("keydown", alTecla[i]); });
    const repetir = demo.querySelector<HTMLButtonElement>(".demo-rep")!;
    const alRepetir = () => { tocado = true; jugar(cur); };
    repetir.addEventListener("click", alRepetir);
    marcar(0);

    /* arranca cuando se ve: antes el panel espera quieto, con la cabecera del
       primer negocio */
    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      let arrancado = false;
      io = new IntersectionObserver((es) => {
        es.forEach((e) => {
          visto = e.isIntersecting;
          if (visto && !arrancado) { arrancado = true; jugar(0); }
        });
      }, { threshold: 0.35 });
      io.observe(demo);
    } else {
      jugar(0);
    }

    return () => {
      run++;
      clearTimeout(siguiente);
      timers.forEach(clearTimeout);
      io?.disconnect();
      tabs.forEach((tb, i) => { tb.removeEventListener("click", alClic[i]); tb.removeEventListener("keydown", alTecla[i]); });
      repetir.removeEventListener("click", alRepetir);
    };
  }, [idioma]);

  return (
    <section className="sec wrap" id="demo">
      <Cabecera datos={d.cabecera} mensaje={t.mensaje} />

      <div className="demo" data-reveal ref={raiz}>
        <div className="demo-tabs" role="tablist" aria-label={d.tabsAria}>
          {d.tabs.map((nombre, i) => (
            <button
              key={nombre}
              className="demo-tab"
              role="tab"
              type="button"
              aria-selected={i === 0}
              aria-controls="demo-panel"
              tabIndex={i === 0 ? 0 : -1}
            >
              {nombre}
            </button>
          ))}
        </div>
        <div className="demo-stage" id="demo-panel" role="tabpanel">
          <div className="chat">
            <div className="chat-cab">
              <Cara ojos="redondos" />
              <span className="chat-quien"><b className="js-ag">{primera.ag}</b><span className="js-estado">{primera.est}</span></span>
              <span className="chat-hora"><b className="js-hora">{primera.hora}</b><span className="mono js-dia">{primera.dia}</span></span>
            </div>
            <div className="chat-cuerpo" aria-live="polite" />
            <div className="chat-input" aria-hidden="true">
              <svg className="ci-ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><circle className="f" cx="9" cy="10" r="1.2" /><circle className="f" cx="15" cy="10" r="1.2" /><path d="M8.5 14.5c1.8 2 5.2 2 7 0" /></svg>
              <span className="ci-campo">{d.escribe}</span>
              <svg className="ci-ico" viewBox="0 0 24 24"><path d="M16.5 6.5 8 15a2.5 2.5 0 0 0 3.5 3.5l8-8a4.5 4.5 0 0 0-6.4-6.4l-8 8a6.5 6.5 0 0 0 9.2 9.2L20 15.6" /></svg>
              <span className="ci-mic"><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" /></svg></span>
            </div>
          </div>
          <div className="sys">
            <p className="sys-cab mono">{d.dentro}</p>
            <ul className="sys-lista" />
          </div>
        </div>
        <div className="demo-pie">
          <p className="demo-res" aria-live="polite" />
          <div className="demo-acc">
            <button className="demo-rep" type="button">
              <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7a5 5 0 1 0 1.5-3.6M2 1.5V4h2.5" /></svg>
              <span>{d.repetir}</span>
            </button>
            <span className="mono">{d.nota}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
