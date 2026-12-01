/** Logo oficial de RX83: el símbolo «Línea» y la palabra, como los SVG de
 *  output/marca/ (wiki/concepts/marca-rx83.md). Aquí no se dibuja nada nuevo:
 *  la forma es la de esos archivos, el color sale de --logo-a / --logo-b (perla
 *  en oscuro, la tinta en claro) y el movimiento de los @keyframes rx83-* de
 *  globals.css, que el bloque de movimiento reducido apaga como a todo lo demás.
 *
 *  `id` separa el degradado de cada copia: el logo va dos veces en la página
 *  (nav y pie) y dos <linearGradient> con el mismo id se pisan.
 *
 *  `slice` no cambia nada mientras el SVG tenga su proporción. Sirve cuando el
 *  CSS lo estrecha: entonces recorta desde la izquierda y queda solo el
 *  símbolo, como en el nav del móvil. */
const WORD_D =
  "M615 0 406 -249H609L775 -53V0ZM56 0V-719H627Q668 -719 701.5 -699.0Q735 -679 755.5 -645.0Q776 -611 776 -571V-385Q776 -345 755.5 -311.0Q735 -277 701.5 -257.0Q668 -237 627 -237L211 -236V0ZM211 -393H619Q619 -393 619.0 -393.0Q619 -393 619 -393V-564Q619 -564 619.0 -564.0Q619 -564 619 -564H211Q211 -564 211.0 -564.0Q211 -564 211 -564V-393Q211 -393 211.0 -393.0Q211 -393 211 -393Z M891.0 0V-53L1148.0 -360L891.0 -667V-720H1052.0L1252.0 -483L1450.0 -720H1611.0V-667L1353.0 -360L1611.0 -54V0H1450.0L1250.0 -236L1052.0 0Z M1880.0 0Q1840.0 0 1807.0 -20.0Q1774.0 -40 1754.0 -73.0Q1734.0 -106 1734.0 -145V-297Q1734.0 -314 1739.0 -331.5Q1744.0 -349 1751.0 -365Q1744.0 -381 1739.0 -398.5Q1734.0 -416 1734.0 -434V-575Q1734.0 -615 1754.0 -648.0Q1774.0 -681 1807.0 -700.5Q1840.0 -720 1880.0 -720H2295.0Q2331.0 -720 2362.0 -704.5Q2393.0 -689 2414.0 -662.0Q2435.0 -635 2441.0 -601V-434Q2441.0 -399 2424.0 -365Q2441.0 -335 2441.0 -297V-145Q2441.0 -106 2421.0 -73.0Q2401.0 -40 2368.0 -20.0Q2335.0 0 2295.0 0H1880.0ZM1887.0 -153H2288.0Q2288.0 -153 2288.0 -153.0Q2288.0 -153 2288.0 -153V-288Q2288.0 -288 2288.0 -288.0Q2288.0 -288 2288.0 -288H1887.0Q1887.0 -288 1887.0 -288.0Q1887.0 -288 1887.0 -288V-153Q1887.0 -153 1887.0 -153.0Q1887.0 -153 1887.0 -153ZM1887.0 -432H2288.0Q2288.0 -432 2288.0 -432.0Q2288.0 -432 2288.0 -432V-566Q2288.0 -566 2288.0 -566.0Q2288.0 -566 2288.0 -566H1887.0Q1887.0 -566 1887.0 -566.0Q1887.0 -566 1887.0 -566V-432Q1887.0 -432 1887.0 -432.0Q1887.0 -432 1887.0 -432Z M2730.0 0Q2690.0 0 2657.0 -20.0Q2624.0 -40 2604.0 -73.0Q2584.0 -106 2584.0 -145V-201H2737.0V-153Q2737.0 -153 2737.0 -153.0Q2737.0 -153 2737.0 -153H3138.0Q3138.0 -153 3138.0 -153.0Q3138.0 -153 3138.0 -153V-286Q3138.0 -286 3138.0 -286.0Q3138.0 -286 3138.0 -286H2702.0V-439H3111.0Q3111.0 -439 3111.0 -439.0Q3111.0 -439 3111.0 -439V-567Q3111.0 -567 3111.0 -567.0Q3111.0 -567 3111.0 -567H2737.0Q2737.0 -567 2737.0 -567.0Q2737.0 -567 2737.0 -567V-511H2584.0V-575Q2584.0 -615 2604.0 -648.0Q2624.0 -681 2657.0 -700.5Q2690.0 -720 2730.0 -720H3119.0Q3159.0 -720 3192.0 -700.5Q3225.0 -681 3244.5 -648.0Q3264.0 -615 3264.0 -575V-431Q3264.0 -420 3262.5 -407.5Q3261.0 -395 3258.0 -385Q3273.0 -367 3282.0 -343.5Q3291.0 -320 3291.0 -294V-145Q3291.0 -106 3271.5 -73.0Q3252.0 -40 3219.0 -20.0Q3186.0 0 3146.0 0H2730.0Z";

/** Solo el símbolo, como un <svg> anidado dentro de otro dibujo: la cabeza del
 *  agente del hero y el rostro del botón flotante. Lleva las mismas clases que
 *  el logo, así que se mueve igual —el contorno que gira, la mirada inquieta—
 *  y el bloque de movimiento reducido lo deja quieto como al otro. */
export function Simbolo({ id, x, y, size }: { id: string; x: number; y: number; size: number }) {
  const grad = `rx83-g-${id}`;
  const tinta = `url(#${grad})`;
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="40 40 120 120" overflow="visible">
      <defs>
        <linearGradient id={grad} gradientUnits="userSpaceOnUse" x1="40" y1="40" x2="160" y2="160">
          <stop className="logo-a" offset="0" />
          <stop className="logo-b" offset="1" />
        </linearGradient>
      </defs>
      <rect className="logo-cara" x="46" y="46" width="108" height="108" rx="32" pathLength={100} stroke={tinta} />
      <g className="logo-mirada">
        <ellipse className="logo-ojo" cx="82" cy="100" rx="9" ry="9" fill={tinta} />
        <ellipse className="logo-ojo" cx="118" cy="100" rx="9" ry="9" fill={tinta} />
      </g>
    </svg>
  );
}

export function Logo({ id, className }: { id: string; className?: string }) {
  const grad = `rx83-g-${id}`;
  const tinta = `url(#${grad})`;
  return (
    <svg className={`logo ${className ?? ""}`} viewBox="36 36 605 128" preserveAspectRatio="xMinYMid slice" role="img" aria-label="RX83">
      <defs>
        <linearGradient id={grad} gradientUnits="userSpaceOnUse" x1="40" y1="40" x2="160" y2="160">
          <stop className="logo-a" offset="0" />
          <stop className="logo-b" offset="1" />
        </linearGradient>
      </defs>
      <rect className="logo-cara" x="46" y="46" width="108" height="108" rx="32" pathLength={100} stroke={tinta} />
      <g className="logo-mirada">
        <ellipse className="logo-ojo" cx="82" cy="100" rx="9" ry="9" fill={tinta} />
        <ellipse className="logo-ojo" cx="118" cy="100" rx="9" ry="9" fill={tinta} />
      </g>
      <g transform="translate(231 55) scale(0.125)">
        <path className="word" transform="translate(-56 720)" d={WORD_D} />
      </g>
    </svg>
  );
}
