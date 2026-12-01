/** El copy en español. Es el de la portada v2 —el artefacto «RX83 Agencia de
 *  IA»—, aprobado para el sitio el 2026-11-30 con la consigna de que diga
 *  exactamente lo mismo. Reemplaza al del doc «RX83 Agencia de IA · Contenido
 *  del landing page».
 *
 *  Los textos de los ocho servicios del doc siguen siendo los aprobados: ahora
 *  van dentro de «Qué incluye», agrupados en cuatro necesidades. El de
 *  «Estrategia e implementación de IA» se volvió la franja «¿No sabes por dónde
 *  empezar?».
 *
 *  Lo único que no sale del artefacto, porque allá estaba mal o faltaba:
 *  `descripcion` (los metadatos, armados con el titular y el subtítulo),
 *  `hero.figura` (la etiqueta de la ilustración hablaba de un portátil que ya
 *  no está) y las etiquetas del carrusel y de LinkedIn, que allá no se
 *  traducían.
 *
 *  Este archivo lo generó un script desde el diccionario del artefacto, para
 *  que cada frase sea idéntica; desde aquí se edita a mano. La versión en
 *  inglés es `content.en.ts`; la forma de los dos, `Contenido` en `i18n.ts`. */

import type { Contenido } from "./i18n";

export const es: Contenido = {
  nombre: "RX83 Agencia de IA",
  descripcion:
    "La IA hace lo repetitivo. Tú decides lo importante. Agentes de IA que atienden, venden y agendan por ti a cualquier hora, y te consultan antes de cada decisión importante.",
  locale: "es_CO",
  mensaje: "Hola RX83, quiero saber qué parte de mi negocio puede funcionar con agentes de IA.",

  ui: {
    saltar: "Saltar al contenido",
    inicio: "RX83 Agencia de IA, inicio",
    navPrincipal: "Principal",
    navPie: "Pie de página",
    servicios: "Servicios",
    demo: "Míralo trabajar",
    como: "Cómo trabajamos",
    hablemos: "Hablemos",
    tema: "Cambiar entre tema claro y oscuro",
    idiomas: "Idioma",
    desliza: "Desliza",
  },

  hero: {
    l0: "La IA hace lo repetitivo.",
    acc: "Tú decides lo importante.",
    sub: "Agentes de IA que atienden, venden y agendan por ti a cualquier hora, y te consultan antes de cada decisión importante.",
    cta: "Habla con un experto",
    demo: "Míralo trabajar",
    note: "Sin compromiso · respuesta el mismo día",
    figura: "Ilustración: tu agente de RX83 te responde en un chat y lo importante te lo pide aprobar.",
  },

  tech: {
    note: "Construimos con la misma tecnología que usan los equipos de IA más avanzados del mundo.",
    stack: ["Claude", "OpenAI", "AI SDK", "LangGraph", "LangChain", "MCP", "n8n", "Kapso", "Supabase", "Vercel", "Cloudflare"],
  },

  servicios: {
    cabecera: { a: "Dinos qué quieres", b: "quitarte de encima.", sub: "Cuatro frentes donde un agente de IA puede trabajar por tu equipo. Abre cada uno para ver qué incluye.", enlace: "Míralo trabajar" },
    incluye: "Qué incluye",
    necesidades: [
      {
        titulo: "Que atiendan por ti",
        cuerpo: "A cualquier hora, por chat y por voz, con la voz de tu marca.",
        incluye: [
          { titulo: "Agentes de atención al cliente", cuerpo: "Agentes conversacionales que atienden a tus clientes las 24 horas, por chat y por voz. Recuerdan cada conversación, hablan con la voz de tu marca y pasan el caso a tu equipo cuando no tienen la respuesta." },
        ],
      },
      {
        titulo: "Que vendan y agenden",
        cuerpo: "Cotizan, califican prospectos, agendan y hacen seguimiento.",
        incluye: [
          { titulo: "Agentes de ventas y agendamiento", cuerpo: "Responden cotizaciones, califican prospectos, agendan citas y hacen seguimiento, conectados a tu calendario, tu CRM y tus medios de pago." },
          { titulo: "Agentes a la medida", cuerpo: "Agentes diseñados para un rol específico de tu operación e integrados a los sistemas que ya usas. Por ejemplo: un agente de marketing que investiga, escribe, genera imágenes y video y programa tus publicaciones para que tú apruebes; un agente de prospección que busca clientes potenciales y mantiene tu CRM al día; o agentes de soporte interno, compras, inventario y cobranza." },
        ],
      },
      {
        titulo: "Que lo repetitivo se haga solo",
        cuerpo: "Facturas, reportes y datos que pasan de un sistema a otro sin copiar y pegar.",
        incluye: [
          { titulo: "Automatización de procesos", cuerpo: "Facturas y documentos que se leen solos, reportes que se generan y se envían a tiempo, información que pasa de un sistema a otro sin copiar y pegar." },
          { titulo: "Tu conocimiento, conectado a la IA", cuerpo: "Organizamos la información de tu empresa en una base de conocimiento y la conectamos a ChatGPT o Claude, para que consultes tu negocio desde las herramientas que ya usas." },
        ],
      },
      {
        titulo: "Que todo funcione como un sistema",
        cuerpo: "Agentes, datos y reportes de varias áreas, operando desde un mismo lugar.",
        incluye: [
          { titulo: "Sistemas operativos agénticos", cuerpo: "Todo lo anterior funcionando como un solo sistema: agentes, datos, métricas y reportes que operan varias áreas de tu empresa desde un mismo lugar." },
          { titulo: "Software con IA", cuerpo: "Sitios web, aplicaciones, dashboards y plataformas con IA integrada desde el diseño, del prototipo a producción." },
        ],
      },
    ],
    maqueta: { saludo: "¡Hola! ¿En qué te ayudo?", dia: "VIE", hora: "3:30 p. m." },
    empieza: { titulo: "¿No sabes por dónde empezar?", cuerpo: "Empezamos por la estrategia: qué automatizar primero y qué no vale la pena hacer con IA." },
  },

  demo: {
    cabecera: { a: "Así trabaja un agente", b: "mientras tu equipo descansa.", sub: "Elige un negocio. A la izquierda, lo que ve tu cliente; a la derecha, lo que hace el agente por dentro.", enlace: "Quiero uno para mi negocio" },
    tabsAria: "Ejemplos de negocio",
    tabs: ["Clínica", "Hotel", "Inmobiliaria", "Tu equipo"],
    dentro: "Por dentro",
    escribe: "Escribe un mensaje",
    repetir: "Repetir",
    nota: "Ejemplo ilustrativo. Cada agente se diseña para tu operación.",
  },

  razones: {
    cabecera: { a: "No te vendemos un bot.", b: "Te acompañamos a operarlo.", sub: "Diseñamos a la medida de tu operación, con las decisiones en manos de tu equipo y los datos tratados con cuidado.", enlace: "Ver cómo trabajamos" },
    rol: "carrusel",
    aria: "Por qué RX83",
    anterior: "Anterior",
    siguiente: "Siguiente",
    items: [
      { titulo: "Hecho a la medida de tu operación.", cuerpo: "Partimos de cómo funciona tu negocio hoy, no de una plantilla: cada agente se diseña para tus procesos y tus herramientas." },
      { titulo: "La IA propone, tú decides.", cuerpo: "Los agentes trabajan solos, pero las decisiones importantes pasan por una persona de tu equipo." },
      { titulo: "No entregamos y desaparecemos.", cuerpo: "Operamos, medimos y mejoramos tu sistema mes a mes, y lo hacemos crecer contigo." },
      { titulo: "Datos personales bien tratados.", cuerpo: "Diseñamos cumpliendo la Ley 1581 de Habeas Data desde el primer día." },
    ],
  },

  pasos: {
    cabecera: { a: "De un mensaje", b: "a un sistema operando.", sub: "Cuatro pasos, y en cada uno sabes qué recibes.", enlace: "Empezar con un mensaje" },
    recibes: "Recibes",
    items: [
      { n: "Paso 01", titulo: "Conversamos.", cuerpo: "Nos escribes y entendemos qué necesitas.", recibe: "Una respuesta el mismo día." },
      { n: "Paso 02", titulo: "Diagnosticamos y proponemos.", cuerpo: "Identificamos dónde la IA genera valor real en tu empresa y diseñamos una hoja de ruta por etapas.", recibe: "Tu hoja de ruta por etapas." },
      { n: "Paso 03", titulo: "Construimos la primera etapa.", cuerpo: "Dejamos funcionando la primera parte de tu sistema, y ves cómo avanza mientras la construimos.", recibe: "Tu primer agente funcionando." },
      { n: "Paso 04", titulo: "Operamos y escalamos.", cuerpo: "Mantenemos, medimos y sumamos nuevas capacidades a medida que tu negocio lo pide.", recibe: "Mejoras y reportes mes a mes." },
    ],
    maqueta: { mensaje: "Quiero automatizar mis citas.", activo: "Agente activo" },
  },

  consola: {
    cabecera: { a: "Todo tu sistema", b: "en una sola consola.", sub: "Cada agente, su flujo y su estado en un mismo lugar. Ves cómo avanza mientras lo construimos y cómo trabaja cuando ya opera.", enlace: "Habla con un experto" },
    aria: "Consola de RX83: la lista de agentes y el flujo de uno de ellos ejecutándose, paso a paso.",
  },

  equipo: {
    cabecera: { a: "Personas reales", b: "detrás de cada agente.", sub: "Diseñamos, construimos y operamos tu sistema, y seguimos contigo mes a mes.", enlace: "Habla con el equipo" },
    personas: [
      {
        nombre: "Fito Segrera",
        rol: "CEO y fundador",
        bio: "Lidera la estrategia y la arquitectura de cada sistema de agentes.",
        foto: "/equipo/fito-segrera.webp",
        linkedin: "https://co.linkedin.com/in/fitosegrera",
        linkedinAria: "LinkedIn de Fito Segrera",
      },
      {
        nombre: "Vi Meneses",
        rol: "Líder de Crecimiento y Experiencia",
        bio: "Acompaña a cada cliente y diseña cómo se ve y se siente su sistema.",
        foto: "/equipo/vi-meneses.webp",
        linkedin: "https://co.linkedin.com/in/vi-meneses-975201310",
        linkedinAria: "LinkedIn de Vi Meneses",
      },
    ],
  },

  preguntas: {
    cabecera: { a: "Lo que nos preguntan", b: "antes de escribirnos.", sub: "Respuestas cortas a las dudas más comunes. Si la tuya no está, escríbenos.", enlace: "Hacer otra pregunta" },
    items: [
      { q: "¿Necesito saber de IA?", a: "No. Tú nos cuentas cómo funciona tu negocio; nosotros diseñamos, construimos y operamos el sistema." },
      { q: "¿Qué pasa si el agente no sabe la respuesta?", a: "Pasa el caso a una persona de tu equipo. Y las decisiones importantes las apruebas tú." },
      { q: "¿Con qué se conecta?", a: "Con lo que ya usas: tu calendario, tu CRM, tus medios de pago, ChatGPT o Claude y tus sistemas internos." },
      { q: "¿Y si algún día quiero irme?", a: "Lo dejamos por escrito desde el inicio: qué queda en tus manos, qué sigue operando en nuestra plataforma y cómo sería una transición ordenada." },
      { q: "¿Qué pasa con los datos de mis clientes?", a: "Diseñamos cumpliendo la Ley 1581 de Habeas Data desde el primer día." },
      { q: "¿Cuánto cuesta?", a: "Depende de qué automaticemos y en qué orden. Por eso empezamos con un diagnóstico y una propuesta por etapas." },
    ],
  },

  cierre: {
    a: "Elige qué delegar.",
    b: "Nosotros lo ponemos a andar.",
    cuerpo: "Cuéntanos y te respondemos hoy.",
    nota: "Sin compromiso · respuesta el mismo día",
    armador: {
      titulo: "Marca lo que te pasa hoy:",
      opciones: ["Respondo mensajes hasta tarde", "Pierdo clientes por no responder a tiempo", "Agendar citas me quita horas", "Copio datos de un sistema a otro", "Mis reportes llegan tarde", "No me da el tiempo para publicar en redes"],
      agentes: ["Agente de atención", "Agente de ventas", "Agente de agendamiento", "Automatización de procesos", "Agente de reportes", "Agente de marketing"],
      sistema: "Tu primer sistema",
      vacio: "Marca una o más y tu sistema aparece aquí.",
      mensaje: "Hola RX83, quiero saber qué parte de mi negocio puede funcionar con agentes de IA. Esto es lo que me pasa:",
    },
  },
};
