/** Los guiones del demo («Míralo trabajar») y de la conversación del agente
 *  del hero, en los dos idiomas.
 *
 *  Como los datos de la consola (`consola.ts`), son muestras ilustrativas
 *  —ningún cliente real— y **no son copy aprobado**: vienen tal cual del
 *  artefacto de la portada v2 (2026-11-30). Por eso viven aquí y no en
 *  `content.ts`. No hay nada de React: Demo.tsx y HeroChat.tsx los recorren.
 *
 *  En el demo cada paso es una cosa: `c` escribe el cliente, `a` responde el
 *  agente, `s` es algo que pasa por dentro y `h` es una decisión que toma una
 *  persona. `m` adjunta un medio al mensaje. */

import type { Idioma } from "./i18n";

export type Medio =
  | { t: "img"; k: "orden"; tit: string; l: string }
  | { t: "img"; k: "comprobante"; tit: string; monto: string; ref: string }
  | { t: "doc"; k?: "pdf" | "xlsx" | "docx"; nom: string; info: string }
  | { t: "video"; esc?: "piscina"; dur: string; lab: string }
  | { t: "audio"; dur: string; tr: string }
  | { t: "fotos" };

export type Aprobacion = { t: string; p: string; si: string; no: string; ok: string };

export type PasoDemo =
  | { c: string; m?: Medio }
  | { a: string; m?: Medio; graf?: boolean }
  | { s: string }
  | { h: Aprobacion };

export type Escena = {
  /** el agente, su estado y la hora y el día que muestra la cabecera */
  ag: string;
  est: string;
  hora: string;
  dia: string;
  /** quién escribe, si no es un cliente (en «Tu equipo», el gerente) */
  yo?: string;
  pasos: PasoDemo[];
  /** la frase que queda debajo al terminar */
  res: string;
};

/** Las barras de la gráfica que manda el agente interno: la última es hoy. */
export const GRAF = [18, 24, 20, 30, 26, 22, 34];

export const DEMO: Record<Idioma, Escena[]> = {
  es: [
    { ag: "Agente de citas", est: "en línea", hora: "11:48 p. m.", dia: "Martes",
      pasos: [
        {c: "Hola, ¿tienen cita con dermatología esta semana? Te mando la orden."},
        {c: "", m: {t: "img", k: "orden", tit: "ORDEN MÉDICA", l: "Dermatología · 1 consulta"}},
        {s: "Leyó la orden médica"},
        {a: "¡Hola! Recibí tu orden. Tengo jueves 10:00 a. m. o viernes 3:30 p. m. ¿Cuál te sirve?"},
        {c: "El viernes"},
        {s: "Pidió autorización de datos (Ley 1581)"},
        {a: "Listo. Antes de agendar: ¿autorizas que guardemos tus datos para tu cita?"},
        {c: "Sí, autorizo"},
        {s: "Creó la cita y programó el recordatorio"},
        {a: "Quedaste el viernes a las 3:30 p. m. Te dejo las indicaciones para la consulta."},
        {a: "", m: {t: "doc", k: "pdf", nom: "Indicaciones_consulta.pdf", info: "PDF · 1 página"}}
      ],
      res: "Leyó la orden médica, agendó y envió las indicaciones en PDF a las 11:49\u00a0p.\u00a0m." },
    { ag: "Agente de reservas", est: "en línea", hora: "9:12 p. m.", dia: "Domingo",
      pasos: [
        {c: "¿Tienen habitación para dos del 20 al 23 de diciembre?"},
        {s: "Revisó la disponibilidad"},
        {a: "Sí: habitación doble con vista a la bahía, $480.000 la noche. Mira la piscina y la terraza."},
        {a: "", m: {t: "video", esc: "piscina", dur: "0:12", lab: "Piscina y terraza"}},
        {s: "Envió el video de las instalaciones"},
        {c: "¿Me hacen algún descuento por las tres noches?"},
        {a: "Déjame consultarlo con el equipo."},
        {h: {t: "Necesita tu aprobación", p: "Propone 10 % de descuento por 3 noches.", si: "Aprobar", no: "Ajustar", ok: "Aprobado por ti."}},
        {a: "¡Buenas noticias! Las tres noches quedan en $1.296.000. Aquí tienes el enlace de pago."},
        {c: "Listo, ya pagué"},
        {c: "", m: {t: "img", k: "comprobante", tit: "Transferencia exitosa", monto: "$1.296.000", ref: "Ref. 48213 · 9:21 p. m."}},
        {s: "Verificó el comprobante de pago"},
        {a: "Pago recibido. Tu reserva del 20 al 23 de diciembre está confirmada. ¡Te esperamos!"}
      ],
      res: "Mostró las instalaciones en video, tú aprobaste el descuento y verificó el comprobante de pago." },
    { ag: "Agente de ventas", est: "en línea", hora: "6:35 a. m.", dia: "Sábado",
      pasos: [
        {c: "", m: {t: "audio", dur: "0:07", tr: "«Hola, busco apartamento en arriendo en Manga, somos tres.»"}},
        {s: "Transcribió la nota de voz"},
        {a: "¡Con gusto! Tengo dos de tres alcobas en Manga. Mira las fotos y el recorrido en video."},
        {a: "", m: {t: "fotos"}},
        {a: "", m: {t: "video", dur: "0:14", lab: "Recorrido · Apto 402"}},
        {s: "Envió fotos y video del inmueble"},
        {c: "Me encanta. Te mando mi carta laboral."},
        {c: "", m: {t: "doc", nom: "Carta_laboral.docx", info: "Documento de Word · 2 páginas"}},
        {s: "Leyó el documento de Word"},
        {a: "Recibí tu carta laboral. ¿Agendamos la visita hoy a las 10:00 a. m.?"},
        {c: "Dale"},
        {s: "Agendó la visita y actualizó el CRM"},
        {a: "Agendado. Te envío la ubicación y el nombre del asesor que te recibe."}
      ],
      res: "Entendió una nota de voz y un Word, y respondió con fotos y video." },
    { ag: "Agente interno", est: "tu equipo", hora: "7:02 a. m.", dia: "Miércoles", yo: "Gerente",
      pasos: [
        {c: "", m: {t: "audio", dur: "0:04", tr: "«¿Cómo nos fue ayer?»"}},
        {s: "Transcribió la nota de voz"},
        {s: "Consultó las ventas de ayer"},
        {a: "Ayer: 38 pedidos, el mejor martes del mes.", graf: true},
        {c: "Mándame el reporte de la semana"},
        {s: "Armó el reporte en Excel"},
        {a: "", m: {t: "doc", k: "xlsx", nom: "Reporte_semana_47.xlsx", info: "Excel · 3 hojas"}},
        {c: "¿Algo que deba revisar hoy?"},
        {s: "Leyó 3 facturas de proveedores"},
        {h: {t: "Necesita tu aprobación", p: "3 pagos a proveedores que vencen hoy, ya preparados.", si: "Aprobar", no: "Revisar", ok: "Aprobado por ti."}},
        {a: "Hecho. Los tres pagos quedaron programados para esta mañana."}
      ],
      res: "Entendió una nota de voz, armó el reporte en Excel y esperó tu aprobación para pagar." }
  ],
  en: [
    { ag: "Booking agent", est: "online", hora: "11:48 p.m.", dia: "Tuesday",
      pasos: [
        {c: "Hi, any dermatology appointments this week? Sending my referral."},
        {c: "", m: {t: "img", k: "orden", tit: "MEDICAL REFERRAL", l: "Dermatology · 1 visit"}},
        {s: "Read the medical referral"},
        {a: "Hi! Got your referral. I have Thursday 10:00 a.m. or Friday 3:30 p.m. Which works for you?"},
        {c: "Friday"},
        {s: "Asked for data consent (Law 1581)"},
        {a: "Great. Before booking: do you authorize us to keep your details for the appointment?"},
        {c: "Yes, I do"},
        {s: "Booked the appointment and scheduled the reminder"},
        {a: "You’re booked for Friday at 3:30 p.m. Here are the instructions for your visit."},
        {a: "", m: {t: "doc", k: "pdf", nom: "Visit_instructions.pdf", info: "PDF · 1 page"}}
      ],
      res: "It read the referral, booked the visit and sent the PDF instructions at 11:49\u00a0p.m." },
    { ag: "Reservations agent", est: "online", hora: "9:12 p.m.", dia: "Sunday",
      pasos: [
        {c: "Do you have a room for two from December 20 to 23?"},
        {s: "Checked availability"},
        {a: "Yes: a double room with a bay view, COP 480,000 a night. Take a look at the pool and terrace."},
        {a: "", m: {t: "video", esc: "piscina", dur: "0:12", lab: "Pool & terrace"}},
        {s: "Sent the facilities video"},
        {c: "Any discount for the three nights?"},
        {a: "Let me check with the team."},
        {h: {t: "Needs your approval", p: "Proposes 10% off for 3 nights.", si: "Approve", no: "Adjust", ok: "Approved by you."}},
        {a: "Good news! The three nights come to COP 1,296,000. Here’s the payment link."},
        {c: "Done, I’ve paid"},
        {c: "", m: {t: "img", k: "comprobante", tit: "Transfer successful", monto: "COP 1,296,000", ref: "Ref. 48213 · 9:21 p.m."}},
        {s: "Verified the payment receipt"},
        {a: "Payment received. Your stay from December 20 to 23 is confirmed. See you soon!"}
      ],
      res: "It showed the facilities on video, you approved the discount and it verified the receipt." },
    { ag: "Sales agent", est: "online", hora: "6:35 a.m.", dia: "Saturday",
      pasos: [
        {c: "", m: {t: "audio", dur: "0:07", tr: "“Hi, I’m looking for an apartment to rent in Manga, there are three of us.”"}},
        {s: "Transcribed the voice note"},
        {a: "Happy to help! I have two 3-bedroom places in Manga. Here are photos and a video tour."},
        {a: "", m: {t: "fotos"}},
        {a: "", m: {t: "video", dur: "0:14", lab: "Tour · Apt 402"}},
        {s: "Sent photos and video of the listing"},
        {c: "Love it. Sending my employment letter."},
        {c: "", m: {t: "doc", nom: "Employment_letter.docx", info: "Word document · 2 pages"}},
        {s: "Read the Word document"},
        {a: "Got your employment letter. Shall we book the visit today at 10:00 a.m.?"},
        {c: "Sure"},
        {s: "Booked the visit and updated the CRM"},
        {a: "Booked. I’m sending you the location and the name of the agent who’ll meet you."}
      ],
      res: "It understood a voice note and a Word file, and answered with photos and video." },
    { ag: "Internal agent", est: "your team", hora: "7:02 a.m.", dia: "Wednesday", yo: "Manager",
      pasos: [
        {c: "", m: {t: "audio", dur: "0:04", tr: "“How did we do yesterday?”"}},
        {s: "Transcribed the voice note"},
        {s: "Looked up yesterday’s sales"},
        {a: "Yesterday: 38 orders, the best Tuesday of the month.", graf: true},
        {c: "Send me this week’s report"},
        {s: "Built the report in Excel"},
        {a: "", m: {t: "doc", k: "xlsx", nom: "Weekly_report_47.xlsx", info: "Excel · 3 sheets"}},
        {c: "Anything I should review today?"},
        {s: "Read 3 supplier invoices"},
        {h: {t: "Needs your approval", p: "3 supplier payments due today, ready to go.", si: "Approve", no: "Review", ok: "Approved by you."}},
        {a: "Done. The three payments are scheduled for this morning."}
      ],
      res: "It understood a voice note, built the Excel report and waited for your approval to pay." }
  ]
};

export type MensajeHero = { yo: string; hora: string } | { ag: string; chip?: string; ap?: boolean };

export type ChatHero = {
  nombre: string;
  estado: string;
  yo: string;
  agente: string;
  aprobar: string;
  aprobado: string;
  guion: MensajeHero[];
};

export const CHAT_HERO: Record<Idioma, ChatHero> = {
  es: {nombre: "AGENTE RX83", estado: "en línea", yo: "Tú", agente: "Agente", aprobar: "Aprobar", aprobado: "Aprobado ✓",
    guion: [
      {yo: "Agenda a María el viernes", hora: "8:02"},
      {ag: "Listo: María queda el viernes a las 3:30 p. m.", chip: "Cita en el calendario"},
      {yo: "¿Quién escribió anoche?", hora: "8:03"},
      {ag: "Escribieron 12 clientes. Ya les respondí a todos.", chip: "12 chats atendidos"},
      {yo: "Cobra las facturas vencidas", hora: "8:05"},
      {ag: "Preparé 3 cobros. ¿Los envío?", ap: true},
      {ag: "Enviados. Te aviso cuando paguen.", chip: "Aprobado por ti"}
    ]},
  en: {nombre: "RX83 AGENT", estado: "online", yo: "You", agente: "Agent", aprobar: "Approve", aprobado: "Approved ✓",
    guion: [
      {yo: "Book María on Friday", hora: "8:02"},
      {ag: "Done: María is booked Friday at 3:30 p.m.", chip: "Added to the calendar"},
      {yo: "Who wrote last night?", hora: "8:03"},
      {ag: "12 customers wrote. I answered them all.", chip: "12 chats handled"},
      {yo: "Collect overdue invoices", hora: "8:05"},
      {ag: "I prepared 3 charges. Send them?", ap: true},
      {ag: "Sent. I’ll let you know when they pay.", chip: "Approved by you"}
    ]}
};
