"use client";

import { memo, useEffect, useMemo, useRef, useState } from "react";
import {
  BaseEdge,
  EdgeLabelRenderer,
  Handle,
  Position,
  ReactFlow,
  getSmoothStepPath,
  type Edge,
  type EdgeProps,
  type Node,
  type NodeProps,
  type ReactFlowInstance,
} from "@xyflow/react";
import "@xyflow/react/dist/base.css";
import type { Idioma } from "@/lib/i18n";
import {
  AUXILIARES,
  UI,
  agentesPorIdioma,
  type Clase,
  type Flujo,
  type Ojos,
  type Paso as PasoFlujo,
} from "@/lib/consola";

/** La consola del hero: la lista de agentes y, debajo o al lado, el flujo del
 *  agente elegido corriendo nodo por nodo. Cada flujo hace sus corridas y la
 *  consola pasa al agente siguiente.
 *
 *  Habla el idioma del resto del sitio: filetes en vez de cajas con relleno,
 *  ángulos rectos, el número de orden en mono y el cuadrito como unidad. Lo que
 *  corre se dibuja como el hilo de «Cómo trabajamos»: una línea en el acento
 *  que avanza con un cuadrito en la punta.
 *
 *  Es una ilustración, no una herramienta: no se arrastra, no hace zoom y no
 *  se enfoca. Con movimiento reducido no corre: muestra la primera corrida ya
 *  terminada. Los datos viven en lib/consola; el estilo, en globals.css. */

type Estado = "quieto" | "corre" | "listo";
type DatosNodo = { clase: Clase; titulo: string; detalle?: string; orden: number; estado: Estado; ms: number; ojos: Ojos };
type DatosArista = { estado: Estado; etiqueta?: string };
type NodoRF = Node<DatosNodo, "paso">;
type AristaRF = Edge<DatosArista, "dato">;

/** Las mismas medidas que da el CSS a .paso y .aux: React Flow las necesita
 *  antes de medir para encuadrar el flujo desde el primer render. */
const ANCHO = 132;
const ALTO = 60;
const AUX_ANCHO = 96;
const AUX_ALTO = 46;

/** Por debajo de este ancho de lienzo el flujo entero no se lee: la cámara
 *  sigue al nodo que corre y abre el plano al terminar. */
const SEGUIR_BAJO = 560;
const ZOOM_SEGUIR = 0.8;
const MARGEN = 0.06;

/** Lo que tarda en dibujarse una arista. La de la curva del sitio: easeOutQuint
 *  es exactamente cubic-bezier(0.22, 1, 0.36, 1), el --ease de globals.css. */
const TRAZO_MS = 520;
const salida = (k: number) => 1 - (1 - k) ** 5;

const esAux = (c: Clase) => AUXILIARES.includes(c);

/** El número de orden de cada paso: su distancia al disparo. Las dos salidas
 *  de una decisión comparten número, porque solo corre una. */
function ordenar(flujo: Flujo): Record<string, number> {
  const pasos = flujo.nodos.filter((n) => !esAux(n.clase)).map((n) => n.id);
  const entra = new Set(flujo.aristas.map((a) => a.a));
  const orden: Record<string, number> = {};
  let frente = pasos.filter((id) => !entra.has(id));
  for (let n = 1; frente.length; n++) {
    for (const id of frente) orden[id] = n;
    frente = flujo.aristas
      .filter((a) => frente.includes(a.de) && pasos.includes(a.a) && !(a.a in orden))
      .map((a) => a.a);
  }
  return orden;
}

/* ---------------------------------------------------------------- caras */

/** El rostro de la marca, a escala de avatar. Cada agente lleva otros ojos;
 *  parpadean con el mismo ciclo del logo, desfasados. */
export function Cara({ ojos, retraso = 0 }: { ojos: Ojos; retraso?: number }) {
  return (
    <svg className="cara" viewBox="0 0 32 32" aria-hidden="true" style={{ ["--d" as string]: `${-retraso}s` }}>
      <rect className="cara-borde" x="3.5" y="3.5" width="25" height="25" rx="8" />
      {ojos === "ciclope" ? (
        <circle className="cara-ojo" cx="16" cy="17" r="3.3" />
      ) : ojos === "capsula" ? (
        <>
          <rect className="cara-ojo" x="10.6" y="13.5" width="3.2" height="7" rx="1.6" />
          <rect className="cara-ojo" x="18.2" y="13.5" width="3.2" height="7" rx="1.6" />
        </>
      ) : ojos === "cuadrados" ? (
        <>
          <rect className="cara-ojo" x="10" y="14.8" width="4.4" height="4.4" rx="0.8" />
          <rect className="cara-ojo" x="17.6" y="14.8" width="4.4" height="4.4" rx="0.8" />
        </>
      ) : (
        <>
          <circle className="cara-ojo" cx="12.2" cy="17" r="2.5" />
          <circle className="cara-ojo" cx="19.8" cy="17" r="2.5" />
        </>
      )}
    </svg>
  );
}

/* ---------------------------------------------------------------- nodos */

const PasoNodo = memo(function PasoNodo({ data }: NodeProps<NodoRF>) {
  const { clase, titulo, detalle, orden, estado, ms, ojos } = data;

  /* Los auxiliares del agente —modelo, memoria, herramienta— son un cuadrito
     con su rótulo debajo: lo consulta, no es un paso del flujo. */
  if (esAux(clase)) {
    return (
      <div className={`aux aux--${estado}`}>
        <Handle type="target" position={Position.Top} isConnectable={false} />
        <i className="aux-sq" />
        <span className="aux-t mono">{titulo}<em>{detalle}</em></span>
      </div>
    );
  }

  return (
    <div className={`paso paso--${clase} paso--${estado}`} style={{ ["--dur" as string]: `${ms}ms` }}>
      {clase !== "disparo" && <Handle type="target" position={Position.Left} isConnectable={false} />}
      {clase === "agente" && <Cara ojos={ojos} />}
      <span className="paso-txt">
        <span className="paso-n mono">{String(orden).padStart(2, "0")}</span>
        <b>{titulo}</b>
      </span>
      {clase === "decision" ? (
        <>
          <Handle id="si" className="h-si" type="source" position={Position.Right} isConnectable={false} />
          <Handle id="no" className="h-no" type="source" position={Position.Right} isConnectable={false} />
        </>
      ) : clase === "agente" ? (
        <>
          <Handle id="der" type="source" position={Position.Right} isConnectable={false} />
          <Handle id="aux" type="source" position={Position.Bottom} isConnectable={false} />
        </>
      ) : (
        <Handle type="source" position={Position.Right} isConnectable={false} />
      )}
    </div>
  );
});

/* ---------------------------------------------------------------- aristas */

/** El dato que viaja: la arista se dibuja en el acento de punta a punta, con
 *  un cuadrito en la punta, y el cuadrito se va al llegar. La línea va
 *  normalizada (pathLength 1), así que arranca oculta desde el primer cuadro. */
function Trazo({ d }: { d: string }) {
  const linea = useRef<SVGPathElement>(null);
  const punto = useRef<SVGRectElement>(null);

  useEffect(() => {
    const p = linea.current;
    const c = punto.current;
    if (!p || !c) return;
    const largo = p.getTotalLength();
    const t0 = performance.now();
    let raf = 0;
    const paso = (t: number) => {
      const k = Math.min(1, (t - t0) / TRAZO_MS);
      const e = salida(k);
      p.style.strokeDashoffset = String(1 - e);
      const { x, y } = p.getPointAtLength(e * largo);
      c.setAttribute("x", (x - 3).toFixed(1));
      c.setAttribute("y", (y - 3).toFixed(1));
      if (k < 1) raf = requestAnimationFrame(paso);
      else c.style.opacity = "0";
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [d]);

  return (
    <g className="trazo">
      <path ref={linea} d={d} pathLength={1} />
      <rect ref={punto} width="6" height="6" />
    </g>
  );
}

function DatoArista({ id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, data }: EdgeProps<AristaRF>) {
  /* En ángulo recto, como todo el sistema: sin curvas ni radios. */
  const [d, lx, ly] = getSmoothStepPath({ sourceX, sourceY, sourcePosition, targetX, targetY, targetPosition, borderRadius: 0 });
  const estado = data?.estado ?? "quieto";
  return (
    <>
      <BaseEdge id={id} path={d} interactionWidth={0} className={`dato dato--${estado}`} />
      {estado === "corre" && <Trazo d={d} />}
      {data?.etiqueta && (
        <EdgeLabelRenderer>
          <span
            className={`dato-etq mono dato-etq--${estado}`}
            style={{ transform: `translate(-50%, -50%) translate(${lx}px, ${ly}px)` }}
          >
            {data.etiqueta}
          </span>
        </EdgeLabelRenderer>
      )}
    </>
  );
}

const nodeTypes = { paso: PasoNodo };
const edgeTypes = { dato: DatoArista };

/* ---------------------------------------------------------------- motor */

const duracion = (pasos: PasoFlujo[]): number =>
  pasos.reduce((t, p) => t + (p.sub ? duracion(p.sub) : p.ms ?? 0), 0);

/** Todo lo que toca una corrida, ya terminado: el cuadro fijo de movimiento reducido. */
function terminada(pasos: PasoFlujo[], fin: Record<string, Estado> = {}) {
  for (const p of pasos) {
    fin[p.nodo] = "listo";
    p.por?.forEach((a) => { fin[a] = "listo"; });
    if (p.sub) terminada(p.sub, fin);
  }
  return fin;
}

export function Consola({ idioma }: { idioma: Idioma }) {
  const agentes = agentesPorIdioma[idioma];
  const ui = UI[idioma];
  const activos = useMemo(() => agentes.filter((a) => a.estado === "activo" && a.flujo), [agentes]);
  const [sel, setSel] = useState(0);
  const [estados, setEstados] = useState<Record<string, Estado>>({});
  /* Cuánto corre cada paso: la línea de arriba del nodo avanza en ese tiempo. */
  const [tiempos, setTiempos] = useState<Record<string, number>>({});
  const [corrida, setCorrida] = useState(1284);
  const [fase, setFase] = useState<"ejecutando" | "completado">("ejecutando");
  const [ms, setMs] = useState(0);

  const agente = activos[sel];
  const flujo = agente.flujo!;
  const orden = useMemo(() => ordenar(flujo), [flujo]);

  /* React Flow encuadra al montar, no cuando cambia el ancho: lo hace este
     observador, para que el flujo llene el lienzo en cualquier tamaño. */
  const lienzo = useRef<HTMLDivElement>(null);
  const rf = useRef<ReactFlowInstance<NodoRF, AristaRF> | null>(null);
  useEffect(() => {
    const el = lienzo.current;
    if (!el) return;
    const ro = new ResizeObserver(() => rf.current?.fitView({ padding: MARGEN }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* Si la fila de agentes no cabe —en el móvil—, se desliza hasta el que
     corre. Solo se mueve la lista: scrollIntoView arrastraría la página. */
  const lista = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const ul = lista.current;
    const li = ul?.children[agentes.indexOf(agente)];
    if (!ul || !li || ul.scrollWidth <= ul.clientWidth) return;
    const f = li.getBoundingClientRect();
    const l = ul.getBoundingClientRect();
    ul.scrollTo({ left: ul.scrollLeft + f.left - l.left - (l.width - f.width) / 2, behavior: "smooth" });
  }, [agente, agentes]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setEstados(terminada(flujo.corridas[0]));
      setMs(duracion(flujo.corridas[0]));
      setFase("completado");
      return;
    }

    /* Al cambiar de agente, la corrida vieja se queda colgada en una espera
       que nunca vence: sus temporizadores se cancelan y no vuelve a escribir. */
    const timers: number[] = [];
    const espera = (t: number) => new Promise<void>((ok) => { timers.push(window.setTimeout(ok, t)); });
    const poner = (ids: string[], e: Estado) =>
      setEstados((s) => {
        const t = { ...s };
        for (const i of ids) t[i] = e;
        return t;
      });
    const seguir = (lienzo.current?.clientWidth ?? Infinity) < SEGUIR_BAJO;
    const enfocar = (id: string) => {
      const n = flujo.nodos.find((m) => m.id === id);
      if (!seguir || !n || !rf.current) return;
      const [w, h] = esAux(n.clase) ? [AUX_ANCHO, AUX_ALTO] : [ANCHO, ALTO];
      rf.current.setCenter(n.x + w / 2, n.y + h / 2, { zoom: ZOOM_SEGUIR, duration: 500 });
    };
    const correr = async (p: PasoFlujo): Promise<void> => {
      const ids = [p.nodo, ...(p.por ?? [])];
      const t = p.sub ? duracion(p.sub) : p.ms ?? 500;
      enfocar(p.nodo);
      setTiempos((s) => ({ ...s, [p.nodo]: t }));
      poner(ids, "corre");
      if (p.sub) for (const s of p.sub) await correr(s);
      else await espera(t);
      poner(ids, "listo");
    };

    (async () => {
      for (const pasos of flujo.corridas) {
        setEstados({});
        setCorrida((n) => n + 1);
        setFase("ejecutando");
        await espera(700);
        for (const p of pasos) await correr(p);
        setMs(duracion(pasos));
        setFase("completado");
        if (seguir) rf.current?.fitView({ padding: MARGEN, duration: 700 });
        await espera(2600);
      }
      setSel((s) => (s + 1) % activos.length);
    })();

    return () => timers.forEach(clearTimeout);
  }, [flujo]);

  const nodes = useMemo<NodoRF[]>(
    () =>
      flujo.nodos.map((n) => ({
        id: n.id,
        type: "paso",
        position: { x: n.x, y: n.y },
        width: esAux(n.clase) ? AUX_ANCHO : ANCHO,
        height: esAux(n.clase) ? AUX_ALTO : ALTO,
        draggable: false,
        selectable: false,
        focusable: false,
        data: {
          clase: n.clase,
          titulo: n.titulo,
          detalle: n.detalle,
          orden: orden[n.id] ?? 0,
          estado: estados[n.id] ?? "quieto",
          ms: tiempos[n.id] ?? 0,
          ojos: agente.ojos,
        },
      })),
    [flujo, orden, estados, tiempos, agente.ojos],
  );

  const edges = useMemo<AristaRF[]>(
    () =>
      flujo.aristas.map((a) => {
        const origen = flujo.nodos.find((n) => n.id === a.de)!;
        const destino = flujo.nodos.find((n) => n.id === a.a)!;
        return {
          id: a.id,
          source: a.de,
          target: a.a,
          type: "dato",
          sourceHandle: a.rama ?? (origen.clase === "agente" ? (esAux(destino.clase) ? "aux" : "der") : undefined),
          selectable: false,
          focusable: false,
          data: { estado: estados[a.id] ?? "quieto", etiqueta: a.etiqueta },
        };
      }),
    [flujo, estados],
  );

  return (
    <div className="consola" aria-hidden="true">
      <div className="consola-barra mono">
        <i />
        <span>{ui.titulo}</span>
        <span className="consola-n">{activos.length} {ui.activos}</span>
      </div>

      <div className="consola-cuerpo">
        <ul className="consola-agentes" ref={lista}>
          {agentes.map((a, i) => (
            <li className="ag" key={a.id} data-sel={a.id === agente.id || undefined} data-estado={a.estado}>
              <Cara ojos={a.ojos} retraso={i * 3.3} />
              <span className="ag-txt">
                <b>{a.nombre}</b>
                <span className="mono">{a.tipo}</span>
              </span>
              <i className="ag-luz" />
            </li>
          ))}
        </ul>

        <div className="consola-flujo">
          <div className="flujo-cab">
            <span className="flujo-ag"><b>{agente.nombre}</b><span className="mono">{agente.canal}</span></span>
            <span className="mono" data-fase={fase}>
              #{corrida} · {fase === "ejecutando" ? ui.ejecutando : `${ui.completado} · ${(ms / 1000).toFixed(1)} s`}
            </span>
          </div>
          <div className="flujo-lienzo" ref={lienzo}>
            <ReactFlow<NodoRF, AristaRF>
              key={agente.id}
              nodes={nodes}
              edges={edges}
              nodeTypes={nodeTypes}
              edgeTypes={edgeTypes}
              fitView
              fitViewOptions={{ padding: MARGEN }}
              onInit={(inst) => { rf.current = inst; }}
              minZoom={0.3}
              maxZoom={1}
              nodesDraggable={false}
              nodesConnectable={false}
              nodesFocusable={false}
              edgesFocusable={false}
              elementsSelectable={false}
              panOnDrag={false}
              panOnScroll={false}
              zoomOnScroll={false}
              zoomOnPinch={false}
              zoomOnDoubleClick={false}
              preventScrolling={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
