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
- Para UI nueva, usa impeccable o frontend-design solo si no hay un sistema de diseño que respetar. En Daloop se respeta la paleta 'Mercado de barrio' y la tipografía de títulos (Bricolage Grotesque en `font-display`) definidas en `src/app/globals.css`: verde botella, fondo crema melocotón, lima como acento, contornos de tinta y los colores de tipo (Regalo magenta, Trueque naranja tostado, Préstamo violeta). No la reviertas a la paleta anterior.
- Cada componente o pantalla nueva debe cubrir estados de carga, error y vacío, doble envío de formularios, datos nulos o inesperados, foco y teclado, y responsive.
- Añade un test por cada uno de esos casos que aplique. Hoy no hay runner de tests en el proyecto; no inventes uno ni declares esos casos cubiertos.
- Prohibido usar `any`, `@ts-ignore` o `eslint-disable` sin justificarlo en el mismo cambio.

### Antes de dar por terminado

- Corre `npm run verify` y pega el resultado. Si falla, arréglalo. No declares éxito.
- `verify` corre, en este orden y deteniéndose al primer fallo: `typecheck` (`tsc --noEmit`), `lint` (`eslint`) y `build` (`next build`). No incluye tests porque Vitest no está instalado.
- Corre `/code-review` sobre el diff.
- Para cambios de UI relevantes, usa el subagente verifier.
