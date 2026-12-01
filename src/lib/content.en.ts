/** El copy en inglés. **No es texto aprobado**: es la traducción propuesta
 *  que trae el artefacto de la portada v2 (2026-11-30), y espera el visto
 *  bueno de Fito. Sigue al español frase por frase.
 *
 *  Como en `content.ts`, no salen del artefacto `descripcion`, `hero.figura`
 *  ni las etiquetas del carrusel y de LinkedIn.
 *
 *  Si cambia el español, este archivo se actualiza en el mismo cambio: el tipo
 *  `Contenido` obliga a que tengan las mismas claves, no las mismas frases. */

import type { Contenido } from "./i18n";

export const en: Contenido = {
  nombre: "RX83 AI Agency",
  descripcion:
    "AI handles the repetitive. You decide what matters. AI agents that answer, sell and book for you at any hour, and check with you before every important decision.",
  locale: "en_US",
  mensaje: "Hi RX83, I'd like to know which part of my business could run on AI agents.",

  ui: {
    saltar: "Skip to content",
    inicio: "RX83 AI Agency, home",
    navPrincipal: "Main",
    navPie: "Footer",
    servicios: "Services",
    demo: "See it work",
    como: "How we work",
    hablemos: "Let's talk",
    tema: "Switch between light and dark theme",
    idiomas: "Language",
    desliza: "Scroll",
  },

  hero: {
    l0: "AI handles the repetitive.",
    acc: "You decide what matters.",
    sub: "AI agents that answer, sell and book for you at any hour, and check with you before every important decision.",
    cta: "Talk to an expert",
    demo: "See it work",
    note: "No commitment · same-day reply",
    figura: "Illustration: your RX83 agent answers you in a chat and asks you to approve what matters.",
  },

  tech: {
    note: "We build with the same technology used by the most advanced AI teams in the world.",
    stack: ["Claude", "OpenAI", "AI SDK", "LangGraph", "LangChain", "MCP", "n8n", "Kapso", "Supabase", "Vercel", "Cloudflare"],
  },

  servicios: {
    cabecera: { a: "Tell us what you want", b: "off your plate.", sub: "Four areas where an AI agent can work for your team. Open each one to see what’s included.", enlace: "See it work" },
    incluye: "What’s included",
    necesidades: [
      {
        titulo: "Customers answered for you",
        cuerpo: "Any time, by chat and voice, in your brand’s voice.",
        incluye: [
          { titulo: "Customer service agents", cuerpo: "Conversational agents that serve your customers around the clock, over chat and voice. They remember every conversation, speak in your brand's voice and hand the case to your team when they don't have the answer." },
        ],
      },
      {
        titulo: "Sales and bookings that keep moving",
        cuerpo: "They quote, qualify leads, book and follow up.",
        incluye: [
          { titulo: "Sales and scheduling agents", cuerpo: "They answer quote requests, qualify leads, book appointments and follow up, connected to your calendar, your CRM and your payment methods." },
          { titulo: "Custom agents", cuerpo: "Agents designed for a specific role in your operation and integrated with the systems you already use. For example: a marketing agent that researches, writes, generates images and video and schedules your posts for your approval; a prospecting agent that finds potential customers and keeps your CRM up to date; or agents for internal support, purchasing, inventory and collections." },
        ],
      },
      {
        titulo: "Repetitive work done on its own",
        cuerpo: "Invoices, reports and data that move between systems without copy and paste.",
        incluye: [
          { titulo: "Process automation", cuerpo: "Invoices and documents that read themselves, reports that are generated and sent on time, information that moves from one system to another without copy and paste." },
          { titulo: "Your knowledge, connected to AI", cuerpo: "We organize your company's information into a knowledge base and connect it to ChatGPT or Claude, so you can query your business from the tools you already use." },
        ],
      },
      {
        titulo: "Everything working as one system",
        cuerpo: "Agents, data and reports across your teams, run from one place.",
        incluye: [
          { titulo: "Agentic operating systems", cuerpo: "All of the above working as a single system: agents, data, metrics and reports running several areas of your company from one place." },
          { titulo: "AI-powered software", cuerpo: "Websites, apps, dashboards and platforms with AI built in from the design stage, from prototype to production." },
        ],
      },
    ],
    maqueta: { saludo: "Hi! How can I help?", dia: "FRI", hora: "3:30 p.m." },
    empieza: { titulo: "Not sure where to start?", cuerpo: "We start with strategy: what to automate first and what isn’t worth doing with AI." },
  },

  demo: {
    cabecera: { a: "This is how an agent works", b: "while your team rests.", sub: "Pick a business. On the left, what your customer sees; on the right, what the agent does behind it.", enlace: "I want one for my business" },
    tabsAria: "Business examples",
    tabs: ["Clinic", "Hotel", "Real estate", "Your team"],
    dentro: "Behind the scenes",
    escribe: "Type a message",
    repetir: "Replay",
    nota: "Illustrative example. Every agent is designed for your operation.",
  },

  razones: {
    cabecera: { a: "We don’t sell you a bot.", b: "We help you run it.", sub: "Built around how you operate, with decisions in your team’s hands and data handled with care.", enlace: "See how we work" },
    rol: "carousel",
    aria: "Why RX83",
    anterior: "Previous",
    siguiente: "Next",
    items: [
      { titulo: "Built around your operation.", cuerpo: "We start from how your business works today, not from a template: every agent is designed for your processes and tools." },
      { titulo: "AI proposes, you decide.", cuerpo: "The agents work on their own, but the important decisions go through a person on your team." },
      { titulo: "We don't deliver and disappear.", cuerpo: "We operate, measure and improve your system month after month, and we grow it with you." },
      { titulo: "Personal data, handled right.", cuerpo: "We design in compliance with Colombia's Law 1581 on personal data protection from day one." },
    ],
  },

  pasos: {
    cabecera: { a: "From a message", b: "to a running system.", sub: "Four steps, and at each one you know what you get.", enlace: "Start with a message" },
    recibes: "You get",
    items: [
      { n: "Step 01", titulo: "We talk.", cuerpo: "You write to us and we understand what you need.", recibe: "An answer the same day." },
      { n: "Step 02", titulo: "We diagnose and propose.", cuerpo: "We identify where AI creates real value in your company and design a phased roadmap.", recibe: "Your roadmap, in stages." },
      { n: "Step 03", titulo: "We build the first phase.", cuerpo: "We get the first part of your system running, and you see it progress while we build it.", recibe: "Your first agent, up and running." },
      { n: "Step 04", titulo: "We operate and scale.", cuerpo: "We maintain, measure and add new capabilities as your business needs them.", recibe: "Improvements and reports every month." },
    ],
    maqueta: { mensaje: "I want to automate my bookings.", activo: "Agent live" },
  },

  consola: {
    cabecera: { a: "Your whole system", b: "in one console.", sub: "Every agent, its flow and its status in one place. You see it progress while we build it, and how it works once it’s running.", enlace: "Talk to an expert" },
    aria: "RX83 console: the list of agents and one agent’s flow running, step by step.",
  },

  equipo: {
    cabecera: { a: "Real people", b: "behind every agent.", sub: "We design, build and run your system, and we stay with you month after month.", enlace: "Talk to the team" },
    personas: [
      {
        nombre: "Fito Segrera",
        rol: "CEO & founder",
        bio: "Leads the strategy and architecture of every agent system.",
        foto: "/equipo/fito-segrera.webp",
        linkedin: "https://co.linkedin.com/in/fitosegrera",
        linkedinAria: "Fito Segrera on LinkedIn",
      },
      {
        nombre: "Vi Meneses",
        rol: "Growth & Experience Lead",
        bio: "Guides every client and designs how their system looks and feels.",
        foto: "/equipo/vi-meneses.webp",
        linkedin: "https://co.linkedin.com/in/vi-meneses-975201310",
        linkedinAria: "Vi Meneses on LinkedIn",
      },
    ],
  },

  preguntas: {
    cabecera: { a: "What people ask", b: "before writing to us.", sub: "Short answers to the most common questions. If yours isn’t here, write to us.", enlace: "Ask another question" },
    items: [
      { q: "Do I need to know about AI?", a: "No. You tell us how your business works; we design, build and run the system." },
      { q: "What if the agent doesn’t know the answer?", a: "It hands the case to someone on your team. And you approve the important decisions." },
      { q: "What does it connect to?", a: "With what you already use: your calendar, your CRM, your payment methods, ChatGPT or Claude, and your internal systems." },
      { q: "What if I want to leave one day?", a: "We put it in writing from the start: what stays in your hands, what keeps running on our platform and how an orderly transition would work." },
      { q: "What about my customers’ data?", a: "We design to comply with Colombia’s Law 1581 on personal data from day one." },
      { q: "How much does it cost?", a: "It depends on what we automate and in what order. That’s why we start with an assessment and a staged proposal." },
    ],
  },

  cierre: {
    a: "Pick what to delegate.",
    b: "We’ll get it running.",
    cuerpo: "Tell us and we'll get back to you today.",
    nota: "No commitment · same-day reply",
    armador: {
      titulo: "Check what’s happening to you today:",
      opciones: ["I answer messages late into the night", "I lose customers by not answering in time", "Booking appointments eats my hours", "I copy data from one system to another", "My reports arrive late", "I never have time to post on social media"],
      agentes: ["Customer service agent", "Sales agent", "Booking agent", "Process automation", "Reporting agent", "Marketing agent"],
      sistema: "Your first system",
      vacio: "Check one or more and your system shows up here.",
      mensaje: "Hi RX83, I’d like to know which part of my business could run on AI agents. Here’s what’s happening:",
    },
  },
};
