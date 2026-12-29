# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Neighbours in Venezuelan cities, using their phone. They either have something they no longer use and want it to go to someone nearby, or they need something and want to find it close to home. Both sides matter equally: the same person offers one week and searches the next.

## Product Purpose

Daloop lets people give away, lend, or trade the things they no longer use with people in their area. Tagline: "Regala, presta o cambia lo que ya no usas, con gente de tu zona."

Success means an item changes hands: someone finds it nearby, they agree in the chat, and the handoff gets done.

## Positioning

- **No money involved.** Every listing is a Regalo (given for free), a Trueque (traded for something else) or a Préstamo (lent for a while and returned). Nothing is sold.
- **Map-first and hyperlocal.** You browse what is physically near you on a map, after choosing a Venezuelan state, and then by zone.
- **Private by default.** Phone and email are never public. They are shared only inside the chat, and only after an explicit confirmation.

## Operating Context

- Used on the phone and on the move, often with patchy connectivity. Mobile layout with a bottom nav comes first; desktop is supported.
- Core flow: choose a state, explore the map and list (filtered by type and category), open a listing, tap "Me interesa", chat, hand the item over, mark it completed, rate the other person.
- Listing lifecycle: disponible → reservada → completada / cerrada.
- Categories: Electrónica, Muebles, Hogar, Ropa, Herramientas, Escombros y materiales, Otros.

## Capabilities and Constraints

- **Stage: prototype / demo.** All data is mocked in `src/lib/mocks/` with a demo account (`DEMO_LOGIN` / `DEMO_PASSWORD` in `src/lib/constants.ts`). There is no real backend yet. The demo is deployed on Netlify.
- The stack is set: Next.js 16 App Router, React 19, TanStack Query, Leaflet with marker clustering, Tailwind 4.
- Built so far: exploring with the map, filters and the state picker; listing detail; sign-in and registration. Still placeholder screens: Publicar, Mensajes, Mis publicaciones, Ranking, Perfil.
- Reputation comes from completed handoffs and ratings, and there is a planned ranking by city. It is a feature, not a headline differentiator.
- The default map center is Valencia, Carabobo.
- Not decided yet: real backend, authentication provider, moderation, and launch scope beyond the demo.

## Brand Commitments

- The name is **Daloop**. It is defined once in `APP_NAME`; the repo folder is still called "trueques".
- The interface is in Spanish (`lang="es"`), with a neutral Venezuelan register that uses "tú". Copy is plain and direct and describes the action ("Me interesa", "Publicar").
- The three types are fixed product vocabulary: Regalo, Trueque, Préstamo.
- The visual direction ("Cielo") is binding and lives in `AGENTS.md` and `src/app/globals.css`.

## Evidence on Hand

- Seed users, listings, conversations and ratings in `src/lib/mocks/seed.ts`, with owned illustrated item photos in `public/listings/`.
- There are no real users, testimonials, usage metrics or press. Do not invent any.

## Product Principles

1. **An item changing hands is the goal.** Every screen should move someone toward a completed handoff.
2. **Near beats everything.** Distance and zone come before any other ranking signal.
3. **Trust without exposure.** People get to know each other through the chat and their track record, never through personal data made public.
4. **Never about money.** No prices, no "venta" and no transactional language.

## Accessibility & Inclusion

- WCAG AA contrast: 4.5:1 for text, 3:1 for control borders and icons. Focus is always visible.
- A listing's type is never shown by colour alone. Each type also has its own icon and pin shape.
- Assume mid-range phones, small screens and slow networks.
