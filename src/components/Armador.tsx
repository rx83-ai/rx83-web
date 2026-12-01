"use client";

import { useState } from "react";
import type { Contenido } from "@/lib/i18n";
import { Cara } from "./Cara";
import { Cta } from "./Cta";

/** «Arma tu sistema»: la persona marca lo que le pasa hoy y aparece el agente
 *  que lo resuelve. Lo marcado va escrito en el mensaje del botón de abajo,
 *  una línea por opción, para que la conversación arranque con contexto.
 *
 *  Son dos piezas hermanas —el armador y el botón— porque la rejilla del
 *  cierre las coloca por separado; por eso este componente devuelve las dos.
 *
 *  Diferencia a propósito con el artefacto: allá, si se desmarcaba todo, el
 *  botón se quedaba con el último mensaje armado. Aquí vuelve al de siempre. */
export function Armador({
  armador,
  mensaje,
  cta,
  nota,
}: {
  armador: Contenido["cierre"]["armador"];
  mensaje: string;
  cta: string;
  nota: string;
}) {
  const [marcadas, setMarcadas] = useState<boolean[]>(() => armador.opciones.map(() => false));
  /* cada cambio vuelve a montar la lista, así que todas las fichas entran de
     nuevo, como en el artefacto, que la reescribía entera */
  const [vuelta, setVuelta] = useState(0);

  const elegidas = armador.opciones.map((o, i) => ({ o, i })).filter(({ i }) => marcadas[i]);
  const texto = elegidas.length
    ? `${armador.mensaje}\n${elegidas.map(({ o }) => `· ${o}`).join("\n")}`
    : mensaje;

  return (
    <>
      <div className="pk" data-reveal>
        <div>
          <p className="pk-t">{armador.titulo}</p>
          <div className="pk-ops">
            {armador.opciones.map((o, i) => (
              <button
                key={o}
                className="pk-op"
                type="button"
                aria-pressed={marcadas[i]}
                onClick={() => {
                  setMarcadas((m) => m.map((v, k) => (k === i ? !v : v)));
                  setVuelta((v) => v + 1);
                }}
              >
                <i />
                <span>{o}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="pk-res" aria-live="polite">
          <span className="mono">{armador.sistema}</span>
          <p className="pk-vacio" hidden={elegidas.length > 0}>{armador.vacio}</p>
          <div className="pk-ags">
            {elegidas.map(({ i }) => (
              <div className="pk-ag" key={`${vuelta}-${i}`}>
                <Cara ojos="redondos" />
                <span>{armador.agentes[i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div data-reveal>
        <Cta large mensaje={texto}>{cta}</Cta>
        <p className="close-note mono">{nota}</p>
      </div>
    </>
  );
}
