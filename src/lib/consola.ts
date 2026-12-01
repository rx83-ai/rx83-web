/** Datos de la consola del hero: los agentes y el flujo de cada uno.
 *
 *  Es una muestra ilustrativa —ningún cliente ni agente real— armada sobre los
 *  servicios de `content.ts`. **No es copy aprobado**: los nombres, los tipos y
 *  las etiquetas de los nodos los propuso la sesión del 2026-11-09 y esperan el
 *  visto bueno de Fito. Por eso viven aquí y no en `content.ts`.
 *
 *  No hay nada de React: la consola lee estos datos y los recorre. */

import type { Idioma } from "./i18n";

export type Ojos = "redondos" | "capsula" | "cuadrados" | "ciclope";

/** Qué clase de paso es un nodo. Las tres últimas son los auxiliares del
 *  agente —modelo, memoria, herramienta— que cuelgan debajo de él. */
export type Clase =
  | "disparo"
  | "agente"
  | "decision"
  | "accion"
  | "humano"
  | "modelo"
  | "memoria"
  | "herramienta";

export const AUXILIARES: readonly Clase[] = ["modelo", "memoria", "herramienta"];

/** Los pasos llevan solo el título: el número de orden lo pone la consola.
 *  Los auxiliares llevan además qué son —modelo, memoria, herramienta—. */
export type Nodo = {
  id: string;
  clase: Clase;
  titulo: string;
  detalle?: string;
  x: number;
  y: number;
};

export type Arista = {
  id: string;
  de: string;
  a: string;
  /** Salida de un nodo de decisión. */
  rama?: "si" | "no";
  etiqueta?: string;
};

/** Un paso de una corrida: el nodo que se ejecuta, las aristas por las que le
 *  llega el dato y, si es un agente, los auxiliares que consulta mientras
 *  corre. `ms` es cuánto tarda; en un agente lo ponen sus auxiliares. */
export type Paso = {
  nodo: string;
  por?: string[];
  ms?: number;
  sub?: Paso[];
};

export type Flujo = {
  nodos: Nodo[];
  aristas: Arista[];
  /** Se ejecutan una tras otra antes de pasar al agente siguiente. */
  corridas: Paso[][];
};

export type Agente = {
  id: string;
  nombre: string;
  tipo: string;
  canal: string;
  estado: "activo" | "en pausa";
  ojos: Ojos;
  /** Sin flujo, el agente aparece en la lista pero la consola no lo abre. */
  flujo?: Flujo;
};

/* Rejilla de los flujos: columnas cada 172 —nodos de 132 y 40 de calle— y
   tres filas: arriba y abajo las dos salidas de una decisión, en medio el
   resto. Los auxiliares van en otra fila debajo, centrados bajo el agente y
   a 112 entre sí, que es lo que pide su rótulo más largo en la mono. Las
   medidas de las cajas están en Consola.tsx. */
const C = (n: number) => n * 172;
const ARRIBA = 0;
const MEDIO = 66;
const ABAJO = 132;
/** El auxiliar n (0, 1, 2) bajo el agente de la columna 1: cajas de 96. */
const X_AUX = (n: number) => C(1) + 66 - 48 + (n - 1) * 112;
const Y_AUX = 190;

const aristasAgente = (ag: string, aux: string[]): Arista[] =>
  aux.map((a) => ({ id: `${ag}-${a}`, de: ag, a }));

export const agentes: Agente[] = [
  {
    id: "recepcion",
    nombre: "Recepción",
    tipo: "Atención",
    canal: "Chat · voz",
    estado: "activo",
    ojos: "redondos",
    flujo: {
      nodos: [
        { id: "msg", clase: "disparo", titulo: "Mensaje", x: C(0), y: MEDIO },
        { id: "ag", clase: "agente", titulo: "Agente IA", x: C(1), y: MEDIO },
        { id: "esc", clase: "decision", titulo: "¿Escalar?", x: C(2), y: MEDIO },
        { id: "eq", clase: "accion", titulo: "Equipo", x: C(3), y: ARRIBA },
        { id: "resp", clase: "accion", titulo: "Responder", x: C(3), y: ABAJO },
        { id: "mod", clase: "modelo", titulo: "Claude", detalle: "modelo", x: X_AUX(0), y: Y_AUX },
        { id: "mem", clase: "memoria", titulo: "Supabase", detalle: "memoria", x: X_AUX(1), y: Y_AUX },
        { id: "kb", clase: "herramienta", titulo: "Base", detalle: "conocimiento", x: X_AUX(2), y: Y_AUX },
      ],
      aristas: [
        { id: "msg-ag", de: "msg", a: "ag" },
        { id: "ag-esc", de: "ag", a: "esc" },
        { id: "esc-eq", de: "esc", a: "eq", rama: "si", etiqueta: "sí" },
        { id: "esc-resp", de: "esc", a: "resp", rama: "no", etiqueta: "no" },
        ...aristasAgente("ag", ["mod", "mem", "kb"]),
      ],
      corridas: [
        [
          { nodo: "msg", ms: 450 },
          { nodo: "ag", por: ["msg-ag"], sub: [
            { nodo: "mem", por: ["ag-mem"], ms: 500 },
            { nodo: "kb", por: ["ag-kb"], ms: 550 },
            { nodo: "mod", por: ["ag-mod"], ms: 900 },
          ] },
          { nodo: "esc", por: ["ag-esc"], ms: 450 },
          { nodo: "resp", por: ["esc-resp"], ms: 700 },
        ],
        [
          { nodo: "msg", ms: 450 },
          { nodo: "ag", por: ["msg-ag"], sub: [
            { nodo: "mem", por: ["ag-mem"], ms: 500 },
            { nodo: "mod", por: ["ag-mod"], ms: 900 },
          ] },
          { nodo: "esc", por: ["ag-esc"], ms: 450 },
          { nodo: "eq", por: ["esc-eq"], ms: 700 },
        ],
      ],
    },
  },
  {
    id: "agenda",
    nombre: "Agenda",
    tipo: "Ventas",
    canal: "Web · chat",
    estado: "activo",
    ojos: "capsula",
    flujo: {
      nodos: [
        { id: "pro", clase: "disparo", titulo: "Prospecto", x: C(0), y: MEDIO },
        { id: "ag", clase: "agente", titulo: "Agente IA", x: C(1), y: MEDIO },
        { id: "cal", clase: "decision", titulo: "¿Califica?", x: C(2), y: MEDIO },
        { id: "cita", clase: "accion", titulo: "Agendar", x: C(3), y: ARRIBA },
        { id: "crm", clase: "accion", titulo: "Nutrir", x: C(3), y: ABAJO },
        { id: "mod", clase: "modelo", titulo: "Claude", detalle: "modelo", x: X_AUX(0), y: Y_AUX },
        { id: "hcrm", clase: "herramienta", titulo: "CRM", detalle: "consulta", x: X_AUX(1), y: Y_AUX },
        { id: "hcal", clase: "herramienta", titulo: "Agenda", detalle: "horarios", x: X_AUX(2), y: Y_AUX },
      ],
      aristas: [
        { id: "pro-ag", de: "pro", a: "ag" },
        { id: "ag-cal", de: "ag", a: "cal" },
        { id: "cal-cita", de: "cal", a: "cita", rama: "si", etiqueta: "sí" },
        { id: "cal-crm", de: "cal", a: "crm", rama: "no", etiqueta: "no" },
        ...aristasAgente("ag", ["mod", "hcrm", "hcal"]),
      ],
      corridas: [
        [
          { nodo: "pro", ms: 450 },
          { nodo: "ag", por: ["pro-ag"], sub: [
            { nodo: "hcrm", por: ["ag-hcrm"], ms: 500 },
            { nodo: "mod", por: ["ag-mod"], ms: 850 },
            { nodo: "hcal", por: ["ag-hcal"], ms: 500 },
          ] },
          { nodo: "cal", por: ["ag-cal"], ms: 450 },
          { nodo: "cita", por: ["cal-cita"], ms: 700 },
        ],
        [
          { nodo: "pro", ms: 450 },
          { nodo: "ag", por: ["pro-ag"], sub: [
            { nodo: "hcrm", por: ["ag-hcrm"], ms: 500 },
            { nodo: "mod", por: ["ag-mod"], ms: 850 },
          ] },
          { nodo: "cal", por: ["ag-cal"], ms: 450 },
          { nodo: "crm", por: ["cal-crm"], ms: 700 },
        ],
      ],
    },
  },
  {
    id: "pauta",
    nombre: "Pauta",
    tipo: "Marketing",
    canal: "Redes",
    estado: "activo",
    ojos: "cuadrados",
    flujo: {
      nodos: [
        { id: "lun", clase: "disparo", titulo: "Cada lunes", x: C(0), y: MEDIO },
        { id: "ag", clase: "agente", titulo: "Agente IA", x: C(1), y: MEDIO },
        { id: "ok", clase: "humano", titulo: "Aprobación", x: C(2), y: MEDIO },
        { id: "prog", clase: "accion", titulo: "Programar", x: C(3), y: MEDIO },
        { id: "mod", clase: "modelo", titulo: "Claude", detalle: "modelo", x: X_AUX(0), y: Y_AUX },
        { id: "web", clase: "herramienta", titulo: "Web", detalle: "tendencias", x: X_AUX(1), y: Y_AUX },
        { id: "img", clase: "herramienta", titulo: "Imagen", detalle: "genera", x: X_AUX(2), y: Y_AUX },
      ],
      aristas: [
        { id: "lun-ag", de: "lun", a: "ag" },
        { id: "ag-ok", de: "ag", a: "ok" },
        { id: "ok-prog", de: "ok", a: "prog" },
        ...aristasAgente("ag", ["mod", "web", "img"]),
      ],
      corridas: [
        [
          { nodo: "lun", ms: 450 },
          { nodo: "ag", por: ["lun-ag"], sub: [
            { nodo: "web", por: ["ag-web"], ms: 600 },
            { nodo: "mod", por: ["ag-mod"], ms: 900 },
            { nodo: "img", por: ["ag-img"], ms: 700 },
          ] },
          { nodo: "ok", por: ["ag-ok"], ms: 1600 },
          { nodo: "prog", por: ["ok-prog"], ms: 700 },
        ],
      ],
    },
  },
  {
    id: "bitacora",
    nombre: "Bitácora",
    tipo: "Facturas",
    canal: "Correo",
    estado: "activo",
    ojos: "ciclope",
    flujo: {
      nodos: [
        { id: "mail", clase: "disparo", titulo: "Factura", x: C(0), y: MEDIO },
        { id: "ag", clase: "agente", titulo: "Agente IA", x: C(1), y: MEDIO },
        { id: "cua", clase: "decision", titulo: "¿Cuadra?", x: C(2), y: MEDIO },
        { id: "reg", clase: "accion", titulo: "Registrar", x: C(3), y: ARRIBA },
        { id: "rev", clase: "humano", titulo: "Revisión", x: C(3), y: ABAJO },
        { id: "mod", clase: "modelo", titulo: "Claude", detalle: "modelo", x: X_AUX(0), y: Y_AUX },
        { id: "vis", clase: "herramienta", titulo: "Lectura", detalle: "pdf · foto", x: X_AUX(1), y: Y_AUX },
        { id: "db", clase: "memoria", titulo: "Supabase", detalle: "histórico", x: X_AUX(2), y: Y_AUX },
      ],
      aristas: [
        { id: "mail-ag", de: "mail", a: "ag" },
        { id: "ag-cua", de: "ag", a: "cua" },
        { id: "cua-reg", de: "cua", a: "reg", rama: "si", etiqueta: "sí" },
        { id: "cua-rev", de: "cua", a: "rev", rama: "no", etiqueta: "no" },
        ...aristasAgente("ag", ["mod", "vis", "db"]),
      ],
      corridas: [
        [
          { nodo: "mail", ms: 450 },
          { nodo: "ag", por: ["mail-ag"], sub: [
            { nodo: "vis", por: ["ag-vis"], ms: 650 },
            { nodo: "mod", por: ["ag-mod"], ms: 800 },
            { nodo: "db", por: ["ag-db"], ms: 500 },
          ] },
          { nodo: "cua", por: ["ag-cua"], ms: 450 },
          { nodo: "reg", por: ["cua-reg"], ms: 700 },
        ],
      ],
    },
  },
  {
    id: "cobranza",
    nombre: "Cobranza",
    tipo: "Cartera",
    canal: "Chat · correo",
    estado: "en pausa",
    ojos: "redondos",
  },
];

/* ---------------------------------------------------------------- inglés */

/** La misma muestra en inglés: los agentes y los flujos son los de arriba;
 *  cambian el nombre, el tipo, el canal y, por id de nodo, el título —y el
 *  detalle en los auxiliares—.
 *  Tampoco es copy aprobado. */
const EN: Record<string, { nombre: string; tipo: string; canal: string; nodos?: Record<string, [string, string?]> }> = {
  recepcion: {
    nombre: "Front Desk", tipo: "Support", canal: "Chat · voice",
    nodos: {
      msg: ["Message"], ag: ["AI Agent"], esc: ["Escalate?"],
      eq: ["Team"], resp: ["Reply"],
      mod: ["Claude", "model"], mem: ["Supabase", "memory"], kb: ["Knowledge", "base"],
    },
  },
  agenda: {
    nombre: "Bookings", tipo: "Sales", canal: "Web · chat",
    nodos: {
      pro: ["Lead"], ag: ["AI Agent"], cal: ["Qualified?"],
      cita: ["Book"], crm: ["Nurture"],
      mod: ["Claude", "model"], hcrm: ["CRM", "lookup"], hcal: ["Calendar", "slots"],
    },
  },
  pauta: {
    nombre: "Campaigns", tipo: "Marketing", canal: "Social",
    nodos: {
      lun: ["Every Monday"], ag: ["AI Agent"], ok: ["Approval"],
      prog: ["Schedule"],
      mod: ["Claude", "model"], web: ["Web", "trends"], img: ["Image", "generates"],
    },
  },
  bitacora: {
    nombre: "Ledger", tipo: "Invoices", canal: "Email",
    nodos: {
      mail: ["Invoice"], ag: ["AI Agent"], cua: ["Matches?"],
      reg: ["Record"], rev: ["Review"],
      mod: ["Claude", "model"], vis: ["Reader", "pdf · photo"], db: ["Supabase", "history"],
    },
  },
  cobranza: { nombre: "Collections", tipo: "Payments", canal: "Chat · email" },
};

const RAMA_EN: Record<string, string> = { "sí": "yes", no: "no" };

function enIngles(a: Agente): Agente {
  const t = EN[a.id];
  if (!t) return a;
  return {
    ...a,
    nombre: t.nombre,
    tipo: t.tipo,
    canal: t.canal,
    flujo: a.flujo && {
      ...a.flujo,
      nodos: a.flujo.nodos.map((n) => {
        const [titulo, detalle] = t.nodos?.[n.id] ?? [n.titulo, n.detalle];
        return { ...n, titulo, detalle };
      }),
      aristas: a.flujo.aristas.map((r) => (r.etiqueta ? { ...r, etiqueta: RAMA_EN[r.etiqueta] ?? r.etiqueta } : r)),
    },
  };
}

export const agentesPorIdioma: Record<Idioma, Agente[]> = {
  es: agentes,
  en: agentes.map(enIngles),
};

/** Los rótulos de la propia consola. */
export const UI: Record<Idioma, { titulo: string; activos: string; ejecutando: string; completado: string }> = {
  es: { titulo: "rx83 · consola", activos: "activos", ejecutando: "ejecutando", completado: "completado" },
  en: { titulo: "rx83 · console", activos: "active", ejecutando: "running", completado: "completed" },
};
