import type { Ojos } from "@/lib/consola";

/** El rostro de la marca, a escala de avatar. Cada agente de la consola lleva
 *  otros ojos; parpadean con el mismo ciclo del logo, desfasados. Las tarjetas,
 *  el demo y el cierre usan el de ojos redondos. */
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
