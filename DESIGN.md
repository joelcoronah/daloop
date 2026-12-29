---
name: Daloop
description: Regala, presta o cambia lo que ya no usas, con gente de tu zona.
colors:
  paper: "#f4f7fb"
  surface: "#ffffff"
  ink: "#0f1f33"
  muted: "#3f536b"
  line: "#e1e7ef"
  line-strong: "#8796a8"
  primary: "#1f62d6"
  primary-strong: "#174ea8"
  primary-soft: "#e8f0fd"
  on-primary: "#ffffff"
  accent: "#e8f0fd"
  accent-soft: "#f2f6fd"
  regalo: "#c0306b"
  regalo-soft: "#fcf0f5"
  trueque: "#b25000"
  trueque-soft: "#fdf3ea"
  prestamo: "#0f7a6e"
  prestamo-soft: "#ebf6f4"
  danger: "#b42318"
  danger-soft: "#fdf0ef"
typography:
  display:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  display-desktop:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.375
  body:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
  caption:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1
rounded:
  thumb: "4px"
  card: "16px"
  control: "8px"
  chip: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.primary-strong}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.primary-soft}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    rounded: "{rounded.control}"
    height: "44px"
  button-danger:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.control}"
    height: "44px"
  button-disabled:
    backgroundColor: "{colors.line}"
    textColor: "{colors.muted}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "40px"
  chip-selected:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.primary-strong}"
  chip-on:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  segment-track:
    backgroundColor: "{colors.line}"
    rounded: "{rounded.control}"
    padding: "4px"
    height: "40px"
  segment-selected:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "32px"
  search-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 16px 0 44px"
    height: "40px"
  badge-type:
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.control}"
    padding: "0 10px 0 6px"
    height: "24px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "10px"
  nav-bottom:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    height: "64px"
  nav-link-active:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.primary-strong}"
    rounded: "{rounded.control}"
    height: "44px"
---

# Design System: Daloop

## Overview

**Creative North Star: "Cielo despejado"**

Daloop should feel like a clear sky over the neighbourhood: open, quiet and easy to read at a glance. A cool paper background, white surfaces with 1 px hairline edges, and a single blue that appears only where there is something to tap. Nothing competes with the two things people came for: the map and the neighbours' items. The interface is a calm, well-ordered layer on top. It is never a marketplace shouting for attention.

Restraint is the point. A clean tool is how the app earns trust in a no-money, hyperlocal exchange. Colour carries meaning, not decoration. Blue means "act here". Each of the three listing types gets its own colour, always paired with an icon and a pin shape. Everything else stays in ink, grey and white. Depth comes from hairlines and one soft ambient shadow, never from outlines or hard drop shadows.

This system explicitly rejects three earlier or neighbouring looks. **"Mercado de barrio"**, the warm, busy palette Daloop moved away from. **Classifieds clutter**: dense grids, price-forward cards, banners and badges on everything. **Neo-brutalism**: ink outlines, thick borders, hard offset shadows.

**Key Characteristics:**
- One cool paper background (#f4f7fb), white surfaces, 1 px `line` hairlines.
- A single action blue, Azul Señal, reserved for the primary action, active states and focus.
- Three type colours used only on icons, pins and soft badge fills, never alone.
- Schibsted Grotesk for headings and Source Sans 3 for body, at weights 400, 500 and 600, with tight-tracked headings.
- Controls at fixed heights with an 8 px radius: 44 px buttons; the explore filter bar (search, state chip, type selector, category chips) shares one 40 px height. Capsule shape is reserved for filter chips.
- Mobile first, with a bottom nav; desktop gets a sticky top header.

## Colors

A near-monochrome cool palette in ink and grey, with one action blue and three semantic type hues that are rationed tightly.

### Primary
- **Azul Señal** (#1f62d6): the "tap here" colour. Fill of the single primary button per screen, the selected-pin halo, map clusters, the focus outline and the active nav link text. On white it passes AA for text.
- **Azul Señal profundo** (#174ea8, `primary-strong`): primary hover and the text colour on `primary-soft` selections.
- **Azul Señal suave** (#e8f0fd, `primary-soft`, also exposed as `accent`): tinted backgrounds for selected chips, the active desktop nav link, the empty-state icon disc and secondary-button hover.

### Type hues (semantic, not decorative)
- **Regalo** (#c0306b) / soft #fcf0f5: gift listings. Circle pin, gift icon.
- **Trueque** (#b25000) / soft #fdf3ea: trade listings. Diamond pin, arrows icon.
- **Préstamo** (#0f7a6e, turquoise) / soft #ebf6f4: loan listings. Rounded-square pin, clock icon.
- **Danger** (#b42318) / soft #fdf0ef: destructive buttons, error states and error headings only.

### Neutral
- **Paper** (#f4f7fb): page background and the desktop header. Also the theme colour.
- **Surface** (#ffffff): cards, sheets, inputs, the bottom nav and secondary buttons.
- **Ink** (#0f1f33): body text, headings, active bottom-nav label.
- **Muted** (#3f536b): secondary text, eyebrows, idle nav, placeholders, icons inside inputs. Tinted toward the ink/blue of the Cielo palette.
- **Line** (#e1e7ef): hairline borders, dividers, the segmented-control track, disabled fills, image placeholders and the map background.
- **Line strong** (#8796a8): borders that must reach 3:1, such as the search input ring, the empty-state dashed border and the selected segment ring.

### Named Rules
**The One Blue Rule.** Azul Señal marks what can be acted on and nothing else. If an element is blue and not interactive (or not the focus ring), it's wrong.

**The Never-Colour-Alone Rule.** A type colour always travels with its icon (and on the map, its pin shape). Test it by greyscaling the screen: Regalo, Trueque and Préstamo must still be distinguishable.

**The Ink-on-Tint Rule.** Type badges use the `-soft` fill with **ink** text; only the icon takes the type colour. Type hues are never used for body text.

## Typography

**Two families:** Schibsted Grotesk for headings (`--font-heading`, `font-display`) and Source Sans 3 for body and controls (`--font-body`, `font-sans`), both loaded via `next/font` in `layout.tsx`. Headings get a distinct grotesque; body stays highly readable.

### Hierarchy
- **Display** (600, 1.75rem → 2.25rem from `md`, line-height 1.1, tracking −0.025em): the screen `h1` in `ScreenIntro` and detail titles.
- **Headline** (600, 1.125rem, tracking −0.025em): `h2` in empty and error states and section headings.
- **Title** (600, 1.0625rem, line-height 1.375, clamped to 2 lines): listing titles in cards.
- **Body** (400, 1rem, line-height 1.5): descriptions and running text. Keep the measure at `max-w-xl` (36rem) or narrower.
- **Label** (500, 0.875rem): buttons (at 1rem), chips, nav links and eyebrows. 500 is the weight for controls.
- **Caption** (600, 0.75rem): type badges, category tags and bottom-nav labels (500).

### Named Rules
**The 600 Ceiling Rule.** Use weights 400 for body, 500 for controls and 600 for titles. Nothing heavier without a written justification. 700 is loaded but reserved.

**The Tight Heading Rule.** Every `h1`, `h2` and `.font-display` gets −0.025em tracking (set globally). Don't override it per component.

## Layout

- **Mobile first.** The single breakpoint that changes the chrome is `md` (768px). Below it there is a fixed bottom nav (64px items plus the safe-area inset), and nothing else floats over it. From `md` up there is a sticky 64px header on paper with a hairline bottom border.
- **Containers.** Header and wide layouts use `max-w-6xl` (72rem) with 24px gutters. Reading and intro columns use `max-w-lg` (32rem), growing to `max-w-xl` (36rem) at `md`, with 16px gutters on mobile and 32px on desktop. Forms and auth use `max-w-md`.
- **Spacing rhythm** on a 4px base. 8px between chips, 12px between stacked cards and inside cards, 16px for page gutters, 24px for section padding, 40px for generous vertical padding on intros and empty states.
- **Map + list.** Exploring is map-led. On mobile the filters float over the top of the map; on desktop they head the results column, and the map runs full height beside it. Either way the filters come first in tab order. The results list scrolls in batches of 6 through an intersection observer.
- **Horizontal chip strips** scroll with the scrollbar hidden and keep 8px of padding so focus rings aren't clipped.

## Elevation & Depth

The surfaces are nearly flat: hairlines plus one soft ambient shadow. Tone does most of the layering (paper, then surface); shadow only says "this lifts slightly".

**Shadow Vocabulary:**
- **card / soft** (`0 1px 2px rgb(15 31 51 / 0.04), 0 6px 20px rgb(15 31 51 / 0.06)`): resting cards (`frame`), the region chip and floating sheets. It is always paired with a `0 0 0 1px line` ring.
- **pop** (`0 10px 30px rgb(15 31 51 / 0.1)`): overlays that sit above the map, such as the listing peek and the `frame-pop` popovers.
- **press**: `none`. Pressing moves things (translate or scale); it never adds shadow.
- **pin** (`0 1px 2px rgb(15 31 51 / 0.12)`): map pins and clusters, with a 2px white keyline so they read on any tile.

### Named Rules
**The Hairline-First Rule.** Every raised surface is defined first by a 1px `line` edge and only then by the soft shadow. No `border-2`, no `ring-2 ring-ink`, no hard offset shadows.

## Shapes

- **Controls** (8px, `rounded-control`): buttons, the search field, the segmented control, badges and the skip link.
- **Filter chips** (999px, `rounded-chip`): the only capsule shape, used for category, type and state chips.
- **Soft cards** (16px, `rounded-card`): cards, dialogs, empty and error panels.
- **Bottom sheets** (28px, top corners only): the results sheet and the option sheet on mobile.
- **Thumbnails** (4px, `rounded-thumb`): photos inside cards are inset and squarer than their card.
- **Pins carry meaning through shape.** A circle (Regalo), a 45° diamond (Trueque) and a rounded square (Préstamo), 30px with a 2px white keyline. The selected pin scales to 1.3× and gets a 2px Azul Señal halo.
- **Map tiles** are desaturated (`saturate(0.35) hue-rotate(-8deg)`) so pins and blue stay the only colour on the map.

## Components

### Buttons
Calm, compact and decisive. There is one primary per screen.
- **Shape:** 8px radius, at least 44px tall, 20px horizontal padding, 1rem/500 label, 8px gap for an icon or spinner.
- **Primary:** Azul Señal fill, white text; hover goes to `primary-strong`. Reserved for **Publicar** (header) and **Me interesa** (detail).
- **Secondary:** white fill with a 1px `line` ring and ink text; hover gives `primary-soft`. Use it for "Entrar", "Reintentar" and "Publicar algo" in empty states.
- **Ghost:** transparent with blue text; hover gives `primary-soft`. Use it for tertiary links.
- **Quiet:** transparent with muted text; hover gives `primary-soft`. Use it for the secondary steps next to the recommended action, as in Mis publicaciones.
- **Danger:** `danger` fill, white text; hover darkens slightly (`brightness-95`).
- **Loading:** a spinner before the label, `aria-busy` and `aria-disabled`. Clicks are swallowed, but the button doesn't take the disabled style and keeps focus. This prevents double submits.
- **Disabled:** `line` fill, muted text, no ring, `not-allowed` cursor.
- The `accent` variant is a legacy alias of primary; don't use it in new code.

### Explore filter bar
Every control in the bar shares one 40px height, so the search, state chip, type selector and category chips line up wherever they sit next to each other. On desktop (`md`+) the filters head the results column (`min(36rem, 55%)` wide): the filters narrow the list, so they sit with it, and the map runs to the top of the screen. Under the title there are three rows: the search (filling the width) with the state chip, then the type selector across the full width with equal segments, then the categories in a swipeable strip. On mobile it is the search above one row that never scrolls: the state chip (fills the space left, truncates), the type and the category. Type and category each open an option sheet (`OptionSheet`): a white panel from the bottom with a title, a close button and rows of at least 48px. The chosen row has a `primary-soft` fill and a check, and tapping a row applies it and closes. The Ranking uses the same chip and sheet for the city; from `md` up the sheet becomes a centred dialog. The category chip is a 40px funnel icon, filled when a category is chosen, and the results sheet takes the category name as its title. A chip with a filter on uses the selected chip style. The desktop strip fades (40px) on whichever edge has more content, so it reads as scrollable, and scroll padding keeps a focused chip clear of the fade.

### Chips (filters)
Light and quiet until chosen.
- **Shape:** 40px pill, 14px padding, 0.875rem/500. In the desktop category row they're 4px apart (idle chips have no border); elsewhere 8px.
- **Idle:** transparent with ink text; hover gives `line` at 60%.
- **Selected (category):** `primary-soft` fill, `primary-strong` 600 text and a 1px Azul Señal ring, with `aria-pressed`.
- **Region chip:** white with the soft shadow, a blue map-pin icon, the state name and a muted chevron. It opens the state picker.
- **`chip-on`** (a global class) is a solid Azul Señal chip with white text, for active chips on coloured contexts. Use `on-color` for its focus ring.

### Segmented control (type filter)
A 40px track in `line` with 4px padding holds 32px segments. Idle segments are muted and turn ink on hover. The selected segment is white with 600 ink text, a 1px `line-strong` ring and a small lift (`0 1px 3px rgb(15 31 51 / 0.18)`). Each type segment leads with its icon in its type colour; "Todos" has no icon.

### Search input
A 40px white field with 8px radius and a 1px `line-strong` ring, a muted 20px magnifier at 14px from the left, 1rem/500 text, a muted placeholder ("Buscar en tu zona") and a screen-reader-only label.

### Badges
- **Type badge:** 24px with 8px radius, `-soft` fill, ink caption text, a 14px icon in the type colour.
- **Neutral badge:** paper fill, muted text, 1px `line` ring. Use it for status and meta.

### Listing card (signature)
A white `frame` (16px radius, hairline and soft shadow) with 10px padding. A 112px square photo (4px radius, `line` placeholder) sits next to a 2-line title, then the type badge and a muted category caption, then one line with the deal terms when there are any ("Busca: …" for a Trueque, "Plazo: …" for a Préstamo), then a sentence such as "En El Trigal, Valencia. Publicado el 28 nov" in muted 0.875rem. The whole card is one link. Hover lifts it 2px; pressing returns it.

### Map pins and clusters (signature)
Type is shown by fill colour, white icon and **shape** together (see Shapes). Clusters are 38px Azul Señal circles with a white keyline and a 600 count. Pins and clusters on a coloured fill use the `on-color` focus treatment.

### Navigation
- **Bottom nav (mobile):** white with a hairline top border and 4 equal items (Explorar, Publicar, Mensajes, Perfil). Each is a 24px icon above a 0.75rem/500 label. Active items are ink with a `paper` pill behind the icon; idle items are muted. **Publicar** is a 36px Azul Señal circle with a white plus that scales to 0.95 when pressed.
- **Top header (desktop):** 64px, on paper, hairline bottom border, logo, then text links (0.875rem/500) with a 2px primary underline on the active page. Entrar is a text link; Publicar is the primary button on the right.

### Empty and error states
- **Empty:** a white panel (14px radius) with a dashed 1px `line-strong` border, centred. A 48px `primary-soft` disc holds a blue icon, followed by the headline, a muted 0.875rem description capped at `max-w-sm`, and an optional secondary action.
- **Error:** a `danger-soft` panel with a hairline, `role="alert"`, a danger icon and headline, ink description and a secondary "Reintentar" button.
- **Loading:** a `skeleton` shimmer (`line` to a lighter tint, 1.4s). With reduced motion, animation collapses to almost nothing.

### Focus
A 2px Azul Señal outline at a 2px offset everywhere (in `@layer base`). On coloured fills (`.on-color`), use a white outline plus a 2px white halo. A skip link appears at the top-left on focus.

## Do's and Don'ts

### Do:
- **Do** use exactly one `primary` button per screen: Publicar in the header, Me interesa on the detail.
- **Do** define raised surfaces with a 1px `line` hairline plus at most `shadow-soft` or `shadow-card` (`pop` only above the map).
- **Do** keep controls at fixed heights: buttons 44px (`min-h-11`); every control in the explore filter bar 40px (`h-10`, type segments `h-8`). Capsule shape (`rounded-chip`) is only for filter chips.
- **Do** pair every type colour with its icon (gift, arrows, clock) and, on the map, its pin shape (circle, diamond, square).
- **Do** meet AA contrast: 4.5:1 for text, 3:1 for control borders and icons. Use `line-strong` (#8796a8) when a border must be seen.
- **Do** keep focus visible: a 2px Azul Señal outline, or the `on-color` treatment on coloured fills.
- **Do** cap weights at 600 and keep the −0.025em heading tracking.
- **Do** cover loading (skeleton), empty (dashed panel) and error (danger-soft panel with Reintentar) states on every data view.

### Don't:
- **Don't** revert to the "Mercado de barrio" palette or any earlier warm, busy direction.
- **Don't** drift into classifieds clutter: no dense multi-column grids, prices, promo banners or badges on every card.
- **Don't** use neo-brutalist devices: no ink outlines, no `border-2`, no `ring-2 ring-ink`, no hard offset shadows.
- **Don't** use Azul Señal for decoration, illustrations or non-interactive text.
- **Don't** use a type hue for text, large fills or to tell types apart without the icon or shape.
- **Don't** go above weight 600 without a written justification. Heading and body faces are Schibsted Grotesk and Source Sans 3.
- **Don't** add press shadows. Pressed states move (translate or scale) instead.
- **Don't** saturate the map. Keep the tile filter so pins and blue stay the only colour.
