# RX83 — sistema de diseño del sitio

> Este documento es del **sitio** (`rx83-web`). `rx83-agents` no tiene interfaz: su
> documento equivalente es el contrato del webhook, en su propio README.

Todo el estilo vive en **`src/app/globals.css`** (CSS plano por clases, sin Tailwind ni
librería de componentes). Los componentes solo usan tokens (`var(--…)`): el sistema se cambia
en los tokens, no en las pantallas. **Si añades una sección, usa los tokens; no metas hex
sueltos ni familias sueltas.**

**Portada v2 (2026-11-30).** El sitio se rehízo desde el artefacto «RX83 Agencia de IA» con la
consigna de que se vea, diga y se comporte exactamente igual. Eso cambió el carácter del
sistema —esquinas suaves, sombras, el violeta como acento— y este documento se reescribió para
describir lo que hay, no lo que había. La hoja conserva el orden de reglas del artefacto: las
de abajo pisan a las de arriba, y reordenarla cambia lo que se ve. Lo que cambió respecto del
sistema anterior está marcado; lo que el port dejó a medias, en *Deudas conocidas*.

Los valores de las tablas están **medidos**, no leídos del código: los tokens se declaran en
OKLCH y lo que importa es a qué sRGB resuelven.

## Carácter

- **Oscuro por defecto.** `:root` declara `color-scheme: dark` y los valores oscuros. El claro
  es la variante, no al revés.
- **La interfaz es gris; el violeta es el acento.** Fondos, tintas y filetes son `oklch(L 0 0)`:
  la luminosidad es lo único que cambia, así que los saltos entre tonos son perceptualmente
  parejos. Sobre eso, desde la v2, el violeta de la marca marca lo importante: la segunda
  línea de cada título y el botón principal llevan un degradado violeta, y el violeta señala
  el momento en que **decide una persona** (la aprobación del demo, la tarjeta activa del
  carrusel, la pregunta abierta). *Antes de la v2 el violeta era solo del logo y del enjambre.*
- **Dos colores de marca, y son del logo.** `--brand-perla: #F4EFE6` y `--brand-violeta:
  #A48BFF` son la paleta perla del logo oficial (`wiki/concepts/marca-rx83.md`). Son color de
  **marca, no de tema**: se definen una sola vez y no se redefinen en los bloques claros, para
  que coincidan con los SVG de `output/marca/`. Son los **únicos literales de color** de la
  hoja: todo lo demás es un token en OKLCH.
- **El logo cambia de tinta con el tema, no de forma.** En oscuro lleva el degradado perla; en
  claro, el arranque perla desaparece sobre el fondo, así que el símbolo pasa a `--ink`, igual
  que la palabra. Eso lo hacen `--logo-a` y `--logo-b`, que sí se redefinen por tema.
- **El acento se invierte.** En oscuro `--accent` es casi blanco; en claro es grafito.
  `--accent-ink` es siempre su opuesto. Lo usan los cuadritos, el riel, las pestañas y las
  fichas marcadas. El botón principal ya no: lleva su degradado (ver `.cta`).
- **Esquinas suaves.** *Desde la v2.* Escala tomada de las esquinas del símbolo: paneles y
  tarjetas `--r-lg` (20px), globos y chips `--r-md` (14px), botones y campos `--r-sm` (10px),
  marcadores `--r-xs` (3px). Los cuadritos —la unidad gráfica de la casa— van al **30 %** de su
  lado, como el contorno del rostro (rx 32 sobre 108). *Antes el sistema era de esquinas vivas.*
- **Filetes, y algunas sombras.** Las secciones y las filas se siguen separando con
  `1px solid var(--line-soft)`. *Desde la v2* hay sombras, pocas y con nombre: el halo violeta
  del botón principal, el de la tarjeta activa del carrusel, el del botón flotante, el punto
  «en línea» y las maquetas del demo (globos, la hoja de papel).
- **Fondos por sección.** Alternan para marcar el ritmo: base, gris elevado (`--bg-2`), tinte
  violeta (`--tinte`), retícula técnica en «Tu consola». El fondo se pinta a sangre con un
  `::before` aunque la sección tenga ancho máximo.
- **Grano sobre todo el documento** (`body::after`, `mix-blend-mode: overlay`), a `--grain-op`:
  0.055 en oscuro, 0.04 en claro.

## Tokens de color

Medidos. La columna «hex» es a lo que resuelve el OKLCH en sRGB.

| Token | Oscuro | hex | Claro | hex | Uso |
|---|---|---|---|---|---|
| `--bg` | `oklch(.145 0 0)` | `#0a0a0a` | `oklch(.962 0 0)` | `#f2f2f2` | Fondo de página |
| `--bg-2` | `oklch(.185 0 0)` | `#131313` | `oklch(.985 0 0)` | `#fafafa` | Bandas, paneles, franja de tecnología |
| `--bg-3` | `oklch(.225 0 0)` | `#1c1c1c` | `oklch(.925 0 0)` | `#e6e6e6` | Globos del cliente, globo del botón flotante |
| `--ink` | `oklch(.965 0 0)` | `#f3f3f3` | `oklch(.185 0 0)` | `#131313` | Títulos y texto fuerte |
| `--ink-dim` | `oklch(.715 0 0)` | `#a3a3a3` | `oklch(.455 0 0)` | `#565757` | Texto corrido secundario |
| `--ink-faint` | `oklch(.600 0 0)` | `#808080` | `oklch(.500 0 0)` | `#636363` | Mono, índices, pistas |
| `--line` | `oklch(.300 0 0)` | `#2e2e2e` | `oklch(.845 0 0)` | `#cccccc` | Borde de tarjetas y controles |
| `--line-soft` | `oklch(.235 0 0)` | `#1e1e1e` | `oklch(.900 0 0)` | `#dedede` | Filete pasivo: secciones, filas, footer |
| `--accent` | `oklch(.985 0 0)` | `#fafafa` | `oklch(.255 0 0)` | `#232323` | Cuadritos, riel, pestaña elegida |
| `--accent-ink` | `oklch(.145 0 0)` | `#0a0a0a` | `oklch(.985 0 0)` | `#fafafa` | Texto sobre `--accent` |
| `--brand-perla` | `#F4EFE6` | — | *igual* | — | Arranque del degradado del logo y del botón |
| `--brand-violeta` | `#A48BFF` | — | *igual* | — | El acento: logo, aprobaciones, bordes activos |
| `--logo-a` / `--logo-b` | perla / violeta | — | `--ink` / `--ink` | — | Los dos extremos del degradado del símbolo |
| `--sh-a1` → `--sh-a2` | `oklch(.858 .078 294.53)` → `oklch(.646 .204 289.42)` | `#D3C7FF` → `#8F70FF` | `oklch(.491 .21 284.39)` → `oklch(.625 .19 290.27)` | `#5B3FD0` → `#8A6CF0` | Degradado de la segunda línea de los títulos |
| `--cta-g1` → `--cta-g2` | perla → violeta | — | `oklch(.491 .21 284.39)` → `oklch(.646 .204 289.42)` | `#5B3FD0` → `#8F70FF` | Degradado del botón principal |
| `--cta-ink` | `oklch(.16 .02 290)` | `#0d0c15` | `var(--blanco)` | `#ffffff` | Texto sobre el degradado del botón |
| `--tinte` | `color-mix(violeta 7 %, --bg)` | — | *se recalcula con `--bg`* | — | Fondo de «Míralo trabajar» |
| `--en-linea` | `oklch(.7968 .1636 159.689)` | `#3ddc97` | *igual* | — | El punto «en línea» del agente del hero |
| `--blanco` / `--negro` | `oklch(1 0 0)` / `oklch(0 0 0)` | — | *igual* | — | Lo que no depende del tema: cursor, máscaras, brillos, sombras |
| `--md-*` | 31 tokens | — | *igual* | — | Los colores de las maquetas del demo (fotos, video, archivos, comprobante, orden médica). No son del sistema: imitan objetos reales |

`--accent-text` existe y vale lo mismo que `--accent` en los dos temas. Está separado porque
marca intención (texto acentuado) y no relleno.

**Los degradados que en el artefacto iban entre hex se pintan `in srgb`.** Un degradado entre
colores hex interpola en sRGB; uno con algún color OKLCH interpola en OKLab, y los tonos del
medio cambian. Al pasar los hex a tokens OKLCH, cada uno de esos degradados ganó un
`linear-gradient(… in srgb, …)` para seguir siendo idéntico. Los que mezclan con
`color-mix()` ya interpolaban en OKLab y no lo llevan.

### Contraste, medido

Razones WCAG contra su fondo. Umbrales: **4.5** texto normal AA, **3.0** texto grande y
elementos gráficos.

| Par | Oscuro | Claro |
|---|---|---|
| `--ink` sobre `--bg` | 17.84 | 16.60 |
| `--ink-dim` sobre `--bg` | 7.85 | 6.48 |
| `--ink-faint` sobre `--bg` | 5.01 | 5.37 |
| `--ink-dim` sobre `--bg-2` | 7.37 | 6.95 |
| **`--ink-faint` sobre `--bg-2`** | **4.70** | 5.76 |
| `--accent-ink` sobre `--accent` | 18.97 | 15.06 |
| `--sh-a1` / `--sh-a2` sobre `--bg` (títulos, texto grande) | 12.62 / 5.59 | 6.12 / **3.42** |
| `--cta-ink` sobre `--cta-g1` / `--cta-g2` (botón) | 16.97 / 7.14 | 6.85 / **3.54** |
| `--brand-violeta` sobre `--bg-2` (cargo en «Equipo») | 6.83 | **2.61** |
| `--en-linea` sobre `--bg` (punto, elemento gráfico) | 11.20 | **1.58** |

**El suelo de los grises sigue en 4.70**: `--ink-faint` sobre `--bg-2` en oscuro. Cualquier
fondo nuevo más claro que `--bg-2` en oscuro rompe AA. Los cuatro valores en negrita del tema
claro vienen del artefacto tal cual; ver *Deudas conocidas*.

**`--line` y `--line-soft` están muy por debajo de 3.0** (1.46 y 1.19 sobre `--bg`). Es la
decisión estética de «contención por filete», y tiene una consecuencia: **un filete nunca
puede ser el único indicador de algo**. Si un borde comunica estado, hace falta algo más.

## Tipografía

Tres familias, todas por `next/font/google`, autoalojadas: sin petición a Google en runtime y
sin salto de texto al cargar. Cada una expone su variable y `globals.css` las mapea.

| Rol | Familia | Variable | Dónde |
|---|---|---|---|
| Display | **Space Grotesk** | `--font-display` | `h1,h2,h3`, el logotipo de marcas del marquee, la hora del chat |
| Texto | **Instrument Sans** | `--font-body` | `body`, títulos intermedios (`.nec-t`, `.why-t`, `.step-t`, `.eq-n`, preguntas) |
| Mono | **Martian Mono** | `--font-mono` | `.mono`: etiquetas, índices, rótulos de maquetas |

**Dos niveles a propósito.** La display hace eco del logotipo y se reserva para los momentos
monumentales —el `h1` del hero, los títulos de sección, el cierre—. Los títulos intermedios
van en la de texto a peso 600. No es un descuido: es la jerarquía.

### Escala, toda fluida

No hay tamaños fijos de rol. Cada uno es un `clamp(mínimo, preferido, máximo)`. Desde la v2 los
títulos de sección y del hero miden además contra el **alto** de la ventana
(`min(4vw, 6.6svh)` y parecidos), para que cada sección quepa en una pantalla de escritorio.

| Token / regla | Valor | Rol |
|---|---|---|
| `--t-h1` | `clamp(2.2rem, 5.9vw, 6.1rem)` | Base del hero; la v2 lo pisa con `clamp(2rem, min(3.7vw, 7.4svh), 4rem)` |
| `.sh-t` | `clamp(2.3rem, 5.4vw, 4.6rem)`; ≥1024: `clamp(2rem, min(3.6vw, 5.8svh), 3.4rem)` | Título de sección |
| `--t-h3` | `clamp(1.45rem, 2.7vw, 2.55rem)` | Títulos intermedios |
| `--t-lead` | `clamp(1.1rem, 1.75vw, 1.6rem)` | Entradilla |
| `--t-body` | `clamp(1rem, 1.05vw, 1.15rem)` | Cuerpo |
| `--t-mono` | `clamp(.64rem, .78vw, .72rem)` | Etiquetas en mono |

**Tracking negativo que crece con el tamaño:** −0.034em en el `h1`, −0.04em en títulos de
sección, −0.02em en los intermedios, normal en el cuerpo. La mono va al revés: **+0.14em y
versalitas**, que es lo que la hace leerse como etiqueta y no como texto.

**Peso por `font-variation-settings`.** El hero lo deja en una variable (`--h1w`) para que la
entrada lo interpole de 320 a 700; los títulos de sección van a 560.

## Medidas y ritmo

| Token | Valor | Qué es |
|---|---|---|
| `--maxw` | `1680px` | Ancho máximo del contenido |
| `--pad` | `clamp(1.5rem, 7vw, 8.5rem)` | Margen lateral del `.wrap`. *Hasta la v2: `clamp(1.25rem, 4.2vw, 4.75rem)`* |
| `--rail` | `clamp(1.25rem, 4.2vw, 4.75rem)` | Posición del riel, a `--rail / 2`. Se quedó con el valor viejo del margen, así que el riel ya no cae a la mitad del margen sino más cerca del borde |

El nav alinea su contenido con el de la página aunque esta tenga ancho máximo:
`padding-inline: max(var(--pad), calc((100vw - var(--maxw)) / 2 + var(--pad)))`.

El ritmo vertical es `clamp`, no una escala de pasos: `.sec` va `clamp(5rem, 11vw, 11rem)` y,
desde 1024, `clamp(2.5rem, 5.4svh, 4.5rem)` —menos aire, para que cada sección quepa en una
pantalla de ~844px de alto—.

## Movimiento

- **La curva del sitio: `--ease: cubic-bezier(0.22, 1, 0.36, 1)`.** Salida rápida y frenada
  larga; la usan las transiciones y las entradas. Lo que respira en bucle —el halo del hero,
  el núcleo del agente, su flotación— va en `ease-in-out`, y los cursores y puntos que
  titilan, en `steps` o lineal.
- **La excepción es el logo, y es de marca.** Su movimiento —la apertura del contorno que gira
  cada 9 s y la mirada de 14 s— es el del SVG oficial, `output/marca/rx83-simbolo.svg`,
  traducido a los `@keyframes rx83-*`. Si el SVG cambia, los keyframes se regeneran desde él;
  no se retocan a ojo. Lo usan el logo del nav y del pie, la cabeza del agente del hero y el
  botón flotante (`Logo` y `Simbolo`, en `components/Logo.tsx`).
- **La coreografía de scroll vive en `Motion.tsx`** (GSAP): la entrada del hero, los
  revelados, los párrafos línea por línea, la marquesina con inercia, los botones magnéticos y
  el fundido de los fondos. **Las piezas con guion propio se animan solas**: el agente del
  hero (`HeroChat`), el demo (`Demo`), el carrusel (`Carrusel`) y la consola (`Consola`).
- **`prefers-reduced-motion: reduce` apaga todo** (`.01ms !important`), esconde el cursor y
  deja en su estado final lo que lo necesita. Es la **última regla del archivo**, a propósito:
  gana por orden. Con movimiento reducido los guiones corren de una y quedan en su final: el
  agente del hero con su conversación completa, el demo con el primer negocio terminado, la
  consola con su primera corrida hecha.
- El cursor propio solo existe con puntero fino: `@media (hover: none), (pointer: coarse)` lo
  retira. Eso se decide por **capacidad del dispositivo, no por ancho**. Desde la v2 es blanco
  con `mix-blend-mode: difference`: invierte lo que tiene debajo en vez de taparlo.

## Componentes

- **`.cta`** — el botón que abre el chat. Relleno con el degradado `--cta-g1 → --cta-g2` (perla
  → violeta en oscuro; violeta profundo con texto blanco en claro), radio `--r-sm` y un halo
  violeta debajo. El hover **no cambia el color**: un `::before` con el degradado invertido
  sube desde abajo. Variante `.cta--lg`. Siempre con `.cta-sq`.
- **`Cabecera` (`.sh`)** — el encabezado de todas las secciones: título en dos tonos (la
  segunda parte, `.sh-acc`, con el degradado `--sh-a*`), subtítulo y un enlace con flecha que
  lleva a otra sección o abre el chat. Centrado; en «Míralo trabajar» y «Tu consola», desde
  1100, se pone al lado del contenido.
- **Hero** — titular, subtítulo y los dos caminos (el botón y «▶ Míralo trabajar») a la
  izquierda; el agente con su conversación a la derecha (`HeroChat`). Lado a lado mientras
  quepan (`flex-wrap`), sin corte. Detrás, `.hero-fondo`: una retícula de puntos que deriva y un
  halo violeta que respira. *Hasta la v2 ahí iban la consola y el enjambre.*
- **`.fondo` + `.hero-fondo`** — el fondo sutil del hero, de «Por qué RX83» (`.fondo-banda`) y
  del cierre (`.fondo-cierre`). Arranca transparente y `Motion` lo funde al entrar. El
  `.veil` encima protege el texto: degradado **lateral** en escritorio y **vertical** en ≤900,
  porque en vertical el texto ocupa casi todo el alto.
- **Servicios (`.nec.bento`)** — cuatro necesidades en tarjetas con una maqueta mínima (el
  globo, el día, el flujo, la red) y «Qué incluye», un `<details>` con los servicios del copy
  aprobado. 2 × 2 desde 1024; debajo, la franja «¿No sabes por dónde empezar?».
- **Demo (`.demo`)** — pestañas por negocio; el chat con forma de app de mensajería y el panel
  «Por dentro» con los eventos y la aprobación violeta. El guion vive en `lib/demo.ts`.
- **Carrusel (`.why--car`)** — las cuatro razones; la del centro con borde violeta y glifo
  animado, las de los lados al 86 % y tenues. Su alto se mide (`--car-h`).
- **Pasos (`.step--card`)** — cuatro tarjetas de igual alto con su escena arriba y
  «Recibes …» abajo.
- **`.consola`** — la pantalla del producto, ahora en su propia sección, «Tu consola»
  (`ConsolaSeccion`), sobre una retícula. La lista de agentes y el flujo del elegido corriendo
  nodo por nodo; nodos y aristas los dibuja **React Flow** (`@xyflow/react`, fijado en
  12.12.0), con sus variables `--xy-*` apuntadas a tokens. Habla el idioma de las secciones:
  filetes, aristas en ángulo recto, el número de orden en mono, y lo que corre se marca con el
  acento. Desde la v2 lleva las esquinas suaves del resto (`--r-lg` la caja, `--r-sm` los
  pasos). **La lista va en una sola fila o en una sola columna, nunca en dos filas**: desde
  `48.5rem` de consola pasa a una columna, por consulta de contenedor. Los datos están en
  `src/lib/consola.ts` y **no son copy aprobado**.
- **Equipo (`.eq--fotos`)** — una tarjeta por persona con su foto recortada sobre el degradado
  del botón; nombre, cargo, descripción y LinkedIn alineados fila por fila entre las dos
  tarjetas (subgrid). Las fotos están en `public/equipo/`.
- **Preguntas (`.fq`)** — acordeón de tarjetas con `<details>` nativo; la abierta, en violeta.
- **Armador (`.pk`)** — en el cierre: la persona marca lo que le pasa y aparece el agente que
  lo resuelve; lo marcado va escrito en el mensaje del botón.
- **Botón flotante (`.fijo` + `.fab`)** — el símbolo vivo dentro de un globo, abajo a la
  derecha. Aparece fuera del hero, se esconde sobre el cierre, y la primera vez dice su nombre.
- **`.theme-toggle` e `.idiomas`** — 40×40 en el nav compacto, borde `--line`, radio
  `--r-sm`. El toggle lleva el sol y la luna y el CSS muestra el del tema puesto. El idioma es
  un `<select>` nativo; elegir el otro carga su portada (`/` o `/en`).
- **`.rail`** — línea de 1px fija a la izquierda con un cuadrito que marca el avance del
  scroll por `--prog`. Desaparece en ≤900.
- **`Logo`** — el logo oficial inline: en `.nav-logo` (32px de alto) y `.foot-logo`. **En ≤760
  el nav lleva solo el símbolo**, a 32px: el SVG lleva `preserveAspectRatio="xMinYMid slice"`
  y basta con estrecharlo. Cada copia lleva su `id` (`nav`, `pie`, `hc`, `fab`) para que los
  degradados no se pisen. El favicon es `src/app/icon.svg`.

## Responsive

### Los cortes: nueve, y no son una escala

| Corte | Qué cambia |
|---|---|
| **560** (max) | El titular del hero pasa a 8.2vw; el equipo, a una columna. |
| **600** (max) | Las tarjetas del carrusel se estrechan a 78vw. |
| **700** (min) | Servicios y equipo pasan a dos columnas. |
| **760** (max) | Los enlaces del nav desaparecen; queda solo el símbolo. |
| **820** (min) | `.steps` pasa a cuatro columnas. |
| **900 / 901** | A **≤900** el riel desaparece, el CTA del nav se encoge, el velo pasa a vertical y el demo apila chat y panel. A **≥901**, el demo a dos columnas y las rejillas de escritorio. |
| **980** (min) | «Arma tu sistema» pasa a dos columnas. |
| **1024** (min) | Escritorio compacto: menos aire vertical, títulos medidos contra el alto, servicios 2 × 2. |
| **1100** (min) | Demo, consola y cierre a dos columnas. |

Hasta la v2 eran tres (760, 820, 900). Los seis nuevos llegaron con el artefacto y se portaron
tal cual; están en `src/lib/breakpoints.ts`, que es lo único que el test acepta.

### Barrido de desbordamiento, medido

`document.documentElement.scrollWidth - clientWidth`, medido el 2026-11-30 en la portada en
español y en inglés, en los dos temas:

| Ancho | 375 | 768 | 1024 | 1280 | 1440 | 1920 |
|---|---|---|---|---|---|---|
| Desbordamiento | **0** | **0** | **0** | **0** | **0** | **0** |

### Por qué los `min-width` van en +1

`max-width: 900px` y `min-width: 900px` **coinciden los dos a 900px exactos**, porque los
`max-width` son inclusivos. **Regla:** cuando un corte se usa en los dos sentidos, el
`min-width` va en el complemento **+1** (901), para que la pareja no se solape ni deje hueco.
`design.test.ts` falla si un número aparece en los dos sentidos. El artefacto de la v2 traía
el par 899/900; en el port pasó a 900/901, así que a 900px exactos el sitio es móvil donde el
artefacto ya era escritorio. Es el único píxel en que difieren.

### Regla: si manda el ancho disponible, no pongas un corte

Un corte habla del **dispositivo**. Si lo que manda es cuánto espacio hay, se resuelve con algo
que lo mida solo: `repeat(auto-fit, minmax(Npx, 1fr))`, `flex-wrap`, `clamp()`. El hero y el
equipo ya lo hacen así.

**Cuando el espacio cambia la orientación, va una consulta de contenedor.** La lista de la
consola pasa de fila a columna según lo ancha que sea la consola, no la pantalla: lo resuelve
`@container consola (width >= 48.5rem)`. No es un corte y no va en `CORTES`; se escribe en
`rem`, porque un `px` haría fallar el test de cortes.

Varios de los cortes nuevos (700, 980, 1024, 1100) hablan del espacio y no del dispositivo:
según esta regla no deberían ser cortes. Se portaron igual porque la consigna era la
fidelidad; ver *Deudas conocidas*.

## Cómo se comprueba, y las trampas

`npm test` hace cumplir por sí solo las reglas de color, tipografía y cortes de este
documento: lo que sigue es para lo que ningún test puede ver. `tsc` en verde **no prueba que
algo se vea bien**. Hay que medir.

- El dev server se levanta con `preview_start` (`.claude/launch.json`), **nunca con Bash**:
  `npm run build` y `next dev` comparten `.next` y se pisan. Para compilar mientras corre el dev
  server, hazlo en una copia aparte del repo.
- **Medir, no mirar:** `getBoundingClientRect()` y `getComputedStyle()`. El desbordamiento
  horizontal es objetivo: `scrollWidth > clientWidth`.
- Los colores se resuelven **pintando en un canvas de 1×1 y leyendo el píxel**.
  `getComputedStyle` puede devolver la función sin resolver.
- **Comparar contra el artefacto con movimiento reducido.** Con `reducedMotion: 'reduce'` cada
  guion queda en su estado final y dos fotos de página entera son comparables píxel a píxel.
  Así se verificó la v2 el 2026-11-30: 375, 768, 1024, 1280, 1440 y 1920, los dos temas, los dos
  idiomas; posiciones y altos de todas las secciones idénticos, y las únicas diferencias de
  píxel dentro de la consola (React Flow contra el dibujo a mano del artefacto, y su rótulo
  «React Flow»).

Trampas, las tres pagadas:

1. **Con el panel del navegador oculto las transiciones CSS se congelan** y `getComputedStyle`
   devuelve para siempre el valor de ANTES. Antes de medir hay que inyectar
   `*{transition:none!important;animation:none!important}`.
2. **`resize_window({colorScheme})` no cambia el tema de este sitio** cuando hay un
   `data-theme` puesto en el `<html>`: el atributo gana sobre `prefers-color-scheme`. Lo que
   funciona es `document.documentElement.setAttribute('data-theme','light')`.
3. **Que no desborde no quiere decir que se vea.** Una pista `minmax(0, 1fr)` se encoge a cero
   antes que desbordar. En layouts de varias columnas hay que medir **el ancho de cada
   columna**, no solo el de la página.

## Deudas conocidas

### Abiertas

1. **Contraste en el tema claro**, heredado del artefacto (ver la tabla):
   - el texto blanco del botón queda en **3.54** sobre el extremo `--cta-g2` del degradado,
     por debajo de 4.5 para texto de su tamaño;
   - el cargo del equipo va en `--brand-violeta` y queda en **2.61** sobre `--bg-2`;
   - el punto «en línea» queda en **1.58**: lo acompaña el texto «en línea», así que no es el
     único indicador, pero casi no se ve.
   Arreglarlo cambia colores que se ven: va con el visto bueno de Fito.
2. **Cortes que hablan del espacio** (700, 980, 1024, 1100). Ver *Responsive*. Pasarlos a
   `auto-fit` / `clamp` es posible pero cambia la composición en algunos anchos.
3. **Reglas que se pisan.** La hoja trae del artefacto varias capas sobre los mismos
   componentes (el bento de servicios llega a 2 × 2 después de pasar por 3, 5 y 10 columnas;
   los globos del agente pierden su degradado con `!important`). Se dejaron porque el orden es
   parte del resultado; limpiarlas exige comparar contra el artefacto otra vez.
4. **`themeColor` está separado de `--bg`.** `components/Raiz.tsx` declara `#121212` (oscuro) y
   `#f2f1ed` (claro); los fondos reales son **`#0a0a0a`** y **`#f2f2f2`**. Corregirlo cambia la
   barra del navegador en móvil: va con el visto bueno de Fito.
5. **El tema no se recuerda.** `ThemeToggle` escribe `data-theme` pero no persiste nada.
   Persistirlo cuesta un script bloqueante en el `<head>` para evitar el parpadeo.

### Cerradas

- **El violeta del enjambre casi no se veía en claro** (2.43): se fue con el enjambre en la v2.
- **`.tag` declaraba `font-family` a mano** y **el solape de 900**: corregidas el 2026-11-03;
  las detectó `design.test.ts` la primera vez que se corrió.

## Fuera de alcance

- `output/landing-rx83/` son los prototipos en HTML de la primera portada. No es código vivo y
  no sigue estos tokens.
- Los logotipos de terceros del marquee (`src/lib/brandMarks.ts`) son marcas ajenas: van
  monocromas por `currentColor` y no se les cambia el dibujo.
- Las maquetas del demo (`--md-*`) imitan objetos reales —una foto, un video, un archivo de
  Word— y llevan sus colores; no son del sistema.
