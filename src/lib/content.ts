/** El copy en español. Texto aprobado en el doc
 *  «RX83 Agencia de IA · Contenido del landing page», sin reescrituras.
 *
 *  Cambios que pidió Fito el 2026-11-09, y que el doc todavía no tiene:
 *  - la palabra WhatsApp sale de la portada: los agentes son conversacionales,
 *    por canales de chat y de voz;
 *  - sin la promesa de «cuatro semanas»: salió de «Por qué RX83» y del paso 03;
 *  - los botones invitan a hablar: «Habla con un experto» y, en el nav,
 *    «Hablemos». No dicen «agenda» ni «reserva» porque abren un chat, no un
 *    calendario.
 *
 *  La versión en inglés es `content.en.ts`; la forma de los dos, `Contenido`
 *  en `i18n.ts`. */

import type { Contenido } from "./i18n";

export const es: Contenido = {
  nombre: "RX83 Agencia de IA",
  descripcion:
    "Agentes de IA que operan tu empresa. Y que son tuyos. Diseñamos, construimos y operamos sistemas de agentes de IA para empresas.",
  locale: "es_CO",
  mensaje: "Hola RX83, quiero saber qué parte de mi negocio puede funcionar con agentes de IA.",

  ui: {
    saltar: "Saltar al contenido",
    inicio: "RX83 Agencia de IA, inicio",
    navPrincipal: "Principal",
    navPie: "Pie de página",
    servicios: "Servicios",
    como: "Cómo trabajamos",
    hablemos: "Hablemos",
    tema: "Cambiar entre tema claro y oscuro",
    idiomas: "Idioma",
    desliza: "Desliza",
    consola: "Consola de RX83: la lista de agentes y el flujo de uno de ellos ejecutándose, paso a paso.",
  },

  hero: {
    eyebrow: "Agencia de IA · Cartagena, Colombia",
    lines: ["Agentes de IA", "que operan tu empresa."],
    accentLine: "Y que son tuyos.",
    sub: "Diseñamos, construimos y operamos sistemas de agentes de IA para empresas: atención al cliente, ventas, marketing y gestión de datos trabajando como un solo sistema.",
    note: "Sin compromiso · respuesta el mismo día",
    cta: "Habla con un experto",
  },

  tech: {
    note: "Construimos con la misma tecnología que usan los equipos de IA más avanzados del mundo.",
    stack: ["Claude", "OpenAI", "AI SDK", "LangGraph", "LangChain", "MCP", "n8n", "Kapso", "Supabase", "Vercel", "Cloudflare"],
  },

  servicios: {
    label: "Servicios",
    title: "Ocho formas de poner la IA a trabajar en tu operación.",
    items: [
      {
        idx: "01",
        title: "Estrategia e implementación de IA",
        body: "Revisamos cómo opera tu empresa y te entregamos un plan por etapas: qué automatizar primero, qué resultados esperar y qué no vale la pena hacer con IA.",
      },
      {
        idx: "02",
        title: "Agentes de atención al cliente",
        tag: "Destacado",
        body: "Agentes conversacionales que atienden a tus clientes las 24 horas, por chat y por voz. Recuerdan cada conversación, hablan con la voz de tu marca y pasan el caso a tu equipo cuando no tienen la respuesta.",
      },
      {
        idx: "03",
        title: "Agentes de ventas y agendamiento",
        body: "Responden cotizaciones, califican prospectos, agendan citas y hacen seguimiento, conectados a tu calendario, tu CRM y tus medios de pago.",
      },
      {
        idx: "04",
        title: "Agentes a la medida",
        body: "Agentes diseñados para un rol específico de tu operación e integrados a los sistemas que ya usas. Por ejemplo: un agente de marketing que investiga, escribe, genera imágenes y video y programa tus publicaciones para que tú apruebes; un agente de prospección que busca clientes potenciales y mantiene tu CRM al día; o agentes de soporte interno, compras, inventario y cobranza.",
      },
      {
        idx: "05",
        title: "Automatización de procesos",
        body: "Facturas y documentos que se leen solos, reportes que se generan y se envían a tiempo, información que pasa de un sistema a otro sin copiar y pegar.",
      },
      {
        idx: "06",
        title: "Tu conocimiento, conectado a la IA",
        body: "Organizamos la información de tu empresa en una base de conocimiento y la conectamos a ChatGPT o Claude, para que consultes tu negocio desde las herramientas que ya usas.",
      },
      {
        idx: "07",
        title: "Software con IA",
        body: "Sitios web, aplicaciones, dashboards y plataformas con IA integrada desde el diseño, del prototipo a producción.",
      },
      {
        idx: "08",
        title: "Sistemas operativos agénticos",
        body: "Todo lo anterior funcionando como un solo sistema: agentes, datos, métricas y reportes que operan varias áreas de tu empresa desde un mismo lugar.",
      },
    ],
  },

  razones: {
    label: "Por qué RX83",
    title: "Lo que construimos se queda contigo.",
    items: [
      {
        title: "Tu código y tu data son tuyos.",
        body: "No te amarramos a nuestra plataforma. Si algún día decides operarlo tú mismo o con otro equipo, te llevas todo.",
      },
      {
        title: "La IA propone, tú decides.",
        body: "Los agentes trabajan solos, pero las decisiones importantes pasan por una persona de tu equipo.",
      },
      {
        title: "No entregamos y desaparecemos.",
        body: "Operamos, medimos y mejoramos tu sistema mes a mes, y lo hacemos crecer contigo.",
      },
      {
        /* PENDIENTE: el doc marca como «por confirmar» que se pueda prometer
           cumplimiento de la Ley 1581. Si no se sostiene, quitar o matizar. */
        title: "Datos personales bien tratados.",
        body: "Diseñamos cumpliendo la Ley 1581 de Habeas Data desde el primer día.",
      },
    ],
  },

  pasos: {
    label: "Cómo trabajamos",
    title: "De un mensaje a un sistema operando.",
    items: [
      {
        n: "Paso 01",
        title: "Conversamos.",
        body: "Nos escribes y entendemos qué necesitas.",
      },
      {
        n: "Paso 02",
        title: "Diagnosticamos y proponemos.",
        body: "Identificamos dónde la IA genera valor real en tu empresa y diseñamos una hoja de ruta por etapas.",
      },
      {
        n: "Paso 03",
        title: "Construimos la primera etapa.",
        body: "Dejamos funcionando la primera parte de tu sistema, y ves cómo avanza mientras la construimos.",
      },
      {
        n: "Paso 04",
        title: "Operamos y escalamos.",
        body: "Mantenemos, medimos y sumamos nuevas capacidades a medida que tu negocio lo pide.",
      },
    ],
  },

  cierre: {
    title: "¿Qué parte de tu negocio debería estar funcionando sola?",
    body: "Cuéntanos y te respondemos hoy.",
    note: "Sin compromiso · respuesta el mismo día",
  },
};
