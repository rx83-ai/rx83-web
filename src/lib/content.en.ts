/** El copy en inglés. **No es texto aprobado**: es una traducción propuesta
 *  por la sesión de Claude del 2026-11-09, hecha sobre `content.ts`, y espera
 *  el visto bueno de Fito. Sigue al español frase por frase; donde el español
 *  no se traduce literal, se buscó lo que diría una agencia en inglés.
 *
 *  Si cambia el español, este archivo se actualiza en el mismo cambio: el tipo
 *  `Contenido` obliga a que tengan las mismas claves, no las mismas frases. */

import type { Contenido } from "./i18n";

export const en: Contenido = {
  nombre: "RX83 AI Agency",
  descripcion:
    "AI agents that run your business. Owned by you. We design, build and operate AI agent systems for companies.",
  locale: "en_US",
  mensaje: "Hi RX83, I'd like to know which part of my business could run on AI agents.",

  ui: {
    saltar: "Skip to content",
    inicio: "RX83 AI Agency, home",
    navPrincipal: "Main",
    navPie: "Footer",
    servicios: "Services",
    como: "How we work",
    hablemos: "Let's talk",
    tema: "Switch between light and dark theme",
    idiomas: "Language",
    desliza: "Scroll",
    consola: "RX83 console: the list of agents and the workflow of one of them running, step by step.",
  },

  hero: {
    eyebrow: "AI agency · Cartagena, Colombia",
    lines: ["AI agents", "that run your business."],
    /* No «And they're yours.»: mide un 10% más que «Y que son tuyos.» y, en
       las 8em del titular, se partía en dos renglones a 1440. */
    accentLine: "Owned by you.",
    sub: "We design, build and operate AI agent systems for companies: customer service, sales, marketing and data management working as a single system.",
    note: "No commitment · same-day reply",
    cta: "Talk to an expert",
  },

  tech: {
    note: "We build with the same technology used by the most advanced AI teams in the world.",
    stack: ["Claude", "OpenAI", "AI SDK", "LangGraph", "LangChain", "MCP", "n8n", "Kapso", "Supabase", "Vercel", "Cloudflare"],
  },

  servicios: {
    label: "Services",
    title: "Eight ways to put AI to work in your operation.",
    items: [
      {
        idx: "01",
        title: "AI strategy and implementation",
        body: "We review how your company operates and hand you a phased plan: what to automate first, what results to expect and what isn't worth doing with AI.",
      },
      {
        idx: "02",
        title: "Customer service agents",
        tag: "Featured",
        body: "Conversational agents that serve your customers around the clock, over chat and voice. They remember every conversation, speak in your brand's voice and hand the case to your team when they don't have the answer.",
      },
      {
        idx: "03",
        title: "Sales and scheduling agents",
        body: "They answer quote requests, qualify leads, book appointments and follow up, connected to your calendar, your CRM and your payment methods.",
      },
      {
        idx: "04",
        title: "Custom agents",
        body: "Agents designed for a specific role in your operation and integrated with the systems you already use. For example: a marketing agent that researches, writes, generates images and video and schedules your posts for your approval; a prospecting agent that finds potential customers and keeps your CRM up to date; or agents for internal support, purchasing, inventory and collections.",
      },
      {
        idx: "05",
        title: "Process automation",
        body: "Invoices and documents that read themselves, reports that are generated and sent on time, information that moves from one system to another without copy and paste.",
      },
      {
        idx: "06",
        title: "Your knowledge, connected to AI",
        body: "We organize your company's information into a knowledge base and connect it to ChatGPT or Claude, so you can query your business from the tools you already use.",
      },
      {
        idx: "07",
        title: "AI-powered software",
        body: "Websites, apps, dashboards and platforms with AI built in from the design stage, from prototype to production.",
      },
      {
        idx: "08",
        title: "Agentic operating systems",
        body: "All of the above working as a single system: agents, data, metrics and reports running several areas of your company from one place.",
      },
    ],
  },

  razones: {
    label: "Why RX83",
    title: "What we build stays with you.",
    items: [
      {
        title: "Your code and your data are yours.",
        body: "We don't lock you into our platform. If you ever decide to run it yourself or with another team, you take everything with you.",
      },
      {
        title: "AI proposes, you decide.",
        body: "The agents work on their own, but the important decisions go through a person on your team.",
      },
      {
        title: "We don't deliver and disappear.",
        body: "We operate, measure and improve your system month after month, and we grow it with you.",
      },
      {
        /* Ver la nota PENDIENTE del mismo punto en content.ts. */
        title: "Personal data, handled right.",
        body: "We design in compliance with Colombia's Law 1581 on personal data protection from day one.",
      },
    ],
  },

  pasos: {
    label: "How we work",
    title: "From a message to a running system.",
    items: [
      {
        n: "Step 01",
        title: "We talk.",
        body: "You write to us and we understand what you need.",
      },
      {
        n: "Step 02",
        title: "We diagnose and propose.",
        body: "We identify where AI creates real value in your company and design a phased roadmap.",
      },
      {
        n: "Step 03",
        title: "We build the first phase.",
        body: "We get the first part of your system running, and you see it progress while we build it.",
      },
      {
        n: "Step 04",
        title: "We operate and scale.",
        body: "We maintain, measure and add new capabilities as your business needs them.",
      },
    ],
  },

  cierre: {
    title: "Which part of your business should be running on its own?",
    body: "Tell us and we'll get back to you today.",
    note: "No commitment · same-day reply",
  },
};
