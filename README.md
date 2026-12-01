# rx83-web

Landing de **RX83 Agencia de IA**, en Next.js 15 (App Router, TypeScript).

La portada actual es la **v2** (2026-11-30): se portó desde el artefacto
«RX83 Agencia de IA» para que se vea, diga y se comporte exactamente igual. El
artefacto fue la referencia del port; la fuente de verdad es este repo.

## Arrancar

```bash
npm install
cp .env.example .env.local   # y poné el número de WhatsApp
npm run dev
```

`npm run build && npm start` para el build de producción.

## Lo que hay que configurar

| Qué | Dónde |
| --- | --- |
| Número de WhatsApp | `NEXT_PUBLIC_WHATSAPP_PHONE` en `.env.local`. Solo dígitos con indicativo. Sin él, el botón abre WhatsApp con el mensaje pero sin destinatario. |
| El copy en español | `src/lib/content.ts` (aprobado) |
| El copy en inglés | `src/lib/content.en.ts` (traducción propuesta, sin aprobar) |
| Ciudad, razón social, enlace del chat | `src/lib/site.ts` |

## Estructura

```
src/
  app/
    (es)/          layout raíz y portada en español, en /
    (en)/en/       la portada en inglés, en /en; su layout raíz está en (en)/
    globals.css    tokens y estilos; manda la hoja, no los componentes
  components/      una sección por archivo; cliente solo donde hace falta
    Raiz.tsx       lo que comparten los dos layouts: fuentes, <html lang>, metadatos
    Portada.tsx    composición de las secciones, en el idioma que le pasen
  lib/
    i18n.ts        los idiomas, sus rutas y el tipo Contenido
    content.ts     el copy en español, como datos
    content.en.ts  el copy en inglés
    site.ts        configuración y el enlace del chat
    demo.ts        los guiones del demo y del agente del hero (muestras)
    consola.ts     los agentes y flujos de la consola (muestras)
    motionState.ts estado compartido del movimiento, sin dependencias
public/
  equipo/          las fotos del equipo
```

Componentes de cliente: `Motion`, `Cursor`, `ThemeToggle`, `Idiomas`, `HeroChat`,
`Demo`, `Carrusel`, `Consola`, `Armador`, `Fab`.
Todo lo demás se renderiza en el servidor.

## Decisiones que conviene conocer antes de tocar

**Los tokens mandan.** Ningún componente declara colores ni familias sueltas:
todo sale de las variables de `globals.css`. El tema claro está **duplicado en
dos bloques** —`@media (prefers-color-scheme: light)` y
`:root[data-theme="light"]`—; hay que tocar los dos o el toggle manual y el
automático se desincronizan.

**`--accent-ink` es la tinta que va encima del accent**, no un gris cualquiera:
se invierte junto con él. Si cambiás uno sin el otro, los botones quedan de un
color sobre sí mismo.

**Los colores de marca no siguen al tema.** `--brand-perla` y `--brand-violeta`
son la paleta del logo oficial y los únicos colores que no son gris; se definen
una sola vez, a propósito, y empatan con los SVG de `output/marca/`. Lo que sí
cambia por tema es el degradado del logo, `--logo-a` / `--logo-b`: perla en
oscuro, la tinta en claro. Cómo se usa el logo: `wiki/concepts/marca-rx83.md`.

**La familia display solo tiene el eje `wght`** (Space Grotesk, 300–700).
Cualquier `font-variation-settings` con `wdth` u `opsz` quedaría inerte sin
aviso, y un valor fuera de rango se recorta en silencio. Cambiar de familia es
una línea en `components/Raiz.tsx`: las variables se llaman `--font-display-src`,
`--font-body-src` y `--font-mono-src` justo para eso.

**El fondo ya no es un enjambre.** Hasta la v2 el hero, «Por qué RX83» y el
cierre llevaban una simulación de agentes en lienzo; el artefacto la cambió por
un fondo en CSS —una retícula de puntos que deriva y un halo violeta que
respira— y el motor salió del repo. Sigue en la historia de git (`lib/swarm.ts`)
por si vuelve.

**La coreografía vive en un solo componente** (`Motion`) y opera sobre el DOM
montado. Es deliberado: el movimiento cruza secciones y repartirlo por
componente obligaría a sincronizarlos. Incluye una red de seguridad: si el
reloj de animación no avanza —pestaña en segundo plano, equipo saturado, error
de script— descarta la coreografía y muestra el estado final. **El contenido no
puede quedar invisible.**

**Los párrafos se parten en líneas** para animarlos por partes. Dónde
cae cada salto solo lo sabe el navegador: el partidor mide `offsetTop` palabra
por palabra y después reconstruye. Es idempotente —el original vive en
`dataset`— y se vuelve a partir al cambiar el ancho, dejando las líneas
visibles sin reanimar. Si la coreografía no corre, el texto queda como párrafo
normal.

**Las piezas con guion se animan solas.** El agente del hero, el demo y el
carrusel recorren sus guiones en un efecto, creando y moviendo nodos a mano:
son animaciones encadenadas y React solo monta el armazón. Cada uno se corta al
desmontar y, con movimiento reducido, corre de una y queda en su estado final.
Los guiones del demo y del hero están en `lib/demo.ts` y no son copy aprobado.
**Los logotipos del stack llevan el nombre de cada marca**, en su propia
tipografía, en `src/lib/brandMarks.ts`; los archivos fuente quedaron en
`output/landing-rx83/assets/logos-texto/`. Van en línea sin atributo de color
para heredar `currentColor`, y cada uno lleva corrección óptica porque misma
altura de caja no es mismo peso visual. Kapso y AI SDK no tienen logotipo
público y van tipografiadas. **Nunca redibujar un logotipo a mano** — uno
aproximado es uno falso.

Al de Supabase hubo que recortarle el `viewBox` a su caja real y quitarle dos
gradientes con ids `a` y `b`, que en línea habrían chocado con la página.

## Pendientes de contenido

Vienen del doc original y siguen abiertos:

- El número de WhatsApp.
- **Ley 1581.** El doc marca como *por confirmar* que se pueda prometer
  cumplimiento, y la frase está publicada en «Por qué RX83», en «Preguntas» y en
  el guion del demo (`src/lib/content.ts`, `src/lib/demo.ts`). Si no se sostiene, hay que quitarla o matizarla antes
  de salir al aire.
- No hay testimonios, cifras ni casos: están pendientes y no se inventó
  ninguno. Su lugar natural es entre «Por qué RX83» y «Cómo trabajamos».
