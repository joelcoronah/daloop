<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Flujo obligatorio

### Antes de codear

- Si la tarea es una funcionalidad nueva o el plan todavía está vago, no escribas código. Pide que se invoque `/grill-with-docs`. Haz una pregunta a la vez, con tu respuesta recomendada. No implementes hasta que yo confirme que hay un entendimiento compartido.
- Si hay varias formas de hacerlo, preséntalas y di cuál recomiendas. No elijas en silencio.
- Prefiere la solución más simple que resuelva el problema. Nada especulativo.

### Al escribir código

- Cambios quirúrgicos: no reformatees ni reescribas código que no forma parte de la tarea.
- Sigue las convenciones del repo.
- Para React y Next.js, aplica vercel-react-best-practices y vercel-composition-patterns.
- Para UI nueva, usa impeccable o frontend-design solo si no hay un sistema de diseño que respetar. En Daloop se respeta la dirección **"Cielo": super limpia y minimalista**, definida en `src/app/globals.css`. No la reviertas a "Mercado de barrio" ni a otra paleta anterior.
  - Tokens: `paper #f4f7fb`, `surface #ffffff`, `ink #0f1f33`, `muted #4a5a6e`, `line #e1e7ef`, `line-strong #8796a8`, `primary #1f62d6` (`primary-strong #174ea8`, `primary-soft #e8f0fd`, `on-primary #ffffff`), `accent #e8f0fd`, `danger #b42318`. Tipos: Regalo `#c0306b`, Trueque `#b25000`, Préstamo `#0f7a6e` (turquesa), cada uno con su `-soft`.
  - Tipografía: Source Sans 3 en el cuerpo (`--font-body`) y Schibsted Grotesk en títulos (`--font-heading`), cargadas en `layout.tsx`. Pesos: 400 en el cuerpo, 500 en controles y 600 en títulos; nada por encima de 600 salvo casos puntuales justificados. Titulares con tracking −0.025em.
  - Bordes de 1 px en `line` y como mucho la sombra suave (`shadow-soft`/`shadow-card`). Nada de contornos de tinta, `border-2`, `ring-2 ring-ink` ni sombras duras.
  - Controles: botones de 44 px (`min-h-11`), con radio `rounded-control`. La forma cápsula (`rounded-chip`) queda solo para los chips de filtro. En la barra de filtros de Explorar todo mide 40 px (`h-10`): buscador, chip de estado, selector de tipo (segmentos de `h-8`) y chips de categoría. En escritorio los filtros encabezan la columna de resultados, en tres filas: buscador y estado, tipo a todo el ancho, y franja de categorías. El mapa llega hasta arriba. Chip activo con la clase `chip-on`.
  - Una sola acción destacada (botón `primary`) por pantalla: Publicar en el header y "Me interesa" en el detalle.
  - El color de tipo va solo en el icono y en el pin. Los tipos se distinguen por icono (regalo, flechas, reloj) y por la forma del pin (círculo, rombo, cuadrado), nunca solo por color.
  - Contraste AA: 4.5:1 para texto y 3:1 para bordes de controles e iconos. Foco visible de 2 px en `primary` (o `on-color` sobre fondos de color).
- Cada componente o pantalla nueva debe cubrir estados de carga, error y vacío, doble envío de formularios, datos nulos o inesperados, foco y teclado, y responsive.
- Añade un test por cada uno de esos casos que aplique. Hoy no hay runner de tests en el proyecto; no inventes uno ni declares esos casos cubiertos.
- Prohibido usar `any`, `@ts-ignore` o `eslint-disable` sin justificarlo en el mismo cambio.

### Antes de dar por terminado

- Corre `npm run verify` y pega el resultado. Si falla, arréglalo. No declares éxito.
- `verify` corre, en este orden y deteniéndose al primer fallo: `typecheck` (`tsc --noEmit`), `lint` (`eslint`) y `build` (`next build`). No incluye tests porque Vitest no está instalado.
- Corre `/code-review` sobre el diff.
- Para cambios de UI relevantes, usa el subagente verifier.
