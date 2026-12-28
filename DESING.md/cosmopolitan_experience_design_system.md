---
name: "Cosmopolitan Experience"
description: "Bright, warm, festive editorial design system for mobile event makeup and biodegradable glitter stations."
---

## Overview

**Cosmopolitan Experience** is a bright, warm, festive, and structured editorial design system inspired by the brand's pearl-and-gold-accented plum coupe emblem. Designed for social and sporting event makeup services—parties, themed races, graduations, and an eco-friendly biodegradable glitter line—the system pairs generous breathing room on a soft blush canvas with crisp typographic hierarchy, 1px hairline borders, and high-contrast plum and forest-green accents.

The aesthetic is **Structured Editorial**: flat tonal surfaces separated by delicate 1px borders rather than heavy drop shadows, expressive transitional serif headlines, and clean humanist sans-serif body copy. Every component and section follows strict left-to-right, top-to-bottom reading order and WCAG AA/AAA accessibility standards.

## Colors

The palette is anchored in warm blush surfaces (`rosa-50`, `rosa-100`, `rosa-200`, `blanco`), deep plum interactive and heading roles (`ciruela-900`, `ciruela-700`, `ciruela-950`), warm gold accents (`oro-700`), and high-legibility ink tones (`tinta-900`, `tinta-700`). Specialized semantic roles support the biodegradable glitter eco line (`eco-100`, `eco-950`, `eco-900`) and quick WhatsApp contact (`whatsapp-700`).

- **Canvas & Surfaces:** `rosa-50` (`#FFF8F8`) is the primary page canvas; `rosa-100` (`#FFF0F3`) highlights informational chips and featured cards; `rosa-200` (`#FCE9EE`) provides soft contrast for alternating sections; `blanco` (`#FFFFFF`) is used for standard cards and text on primary buttons.
- **Brand & Actions:** `ciruela-900` (`#5C0034`) drives all headings, primary buttons, text links, and visible focus rings, transitioning to `ciruela-700` (`#7A1C4B`) on hover and `ciruela-950` (`#430026`) when pressed.
- **Accents & Borders:** `oro-700` (`#865300`) is reserved for eyebrows, top labels, and emphasis icons on light surfaces. `borde-suave` (`#D9C0C7`, 1px) outlines decorative dividers and non-interactive cards, while `borde-fuerte` (`#877278`, 1px) frames interactive controls at >= 3:1 contrast.
- **Eco Line & WhatsApp:** The biodegradable glitter card uses `eco-100` (`#C9FFBC`) with `eco-950` (`#002202`) primary text and `eco-900` (`#003504`) badges/links. The secondary WhatsApp link uses `whatsapp-700` (`#075E54`).

```yaml
colors:
  rosa-50: "#FFF8F8"
  rosa-100: "#FFF0F3"
  rosa-200: "#FCE9EE"
  blanco: "#FFFFFF"
  ciruela-900: "#5C0034"
  ciruela-700: "#7A1C4B"
  ciruela-950: "#430026"
  oro-700: "#865300"
  tinta-900: "#22191C"
  tinta-700: "#544248"
  borde-suave: "#D9C0C7"
  borde-fuerte: "#877278"
  eco-100: "#C9FFBC"
  eco-950: "#002202"
  eco-900: "#003504"
  whatsapp-700: "#075E54"
  inverso-900: "#382E31"
  error-50: "#FDECEA"
  error-700: "#B3261E"
  error-900: "#8C1D18"
```

## Typography

Typography pairs **Gelasio**—an expressive transitional serif with warm, editorial presence—for all display and card headings, with **Lato**—a clean, open humanist sans-serif—for body copy, eyebrows, chips, and interactive controls. **Source Code Pro** is included for technical or tabular metadata if needed.

- Eyebrows use `label-sm` in uppercase with wide letter spacing (`1.2px`) and bold weight (`700`).
- Headings use `Gelasio` at `700` weight with tight line-heights (`1.15`–`1.25`).
- Body copy uses `Lato` at `400` weight with comfortable `1.5` line-height.

```yaml
typography:
  display-lg:
    fontFamily: "Gelasio"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 60px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Gelasio"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Gelasio"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Gelasio"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Gelasio"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Gelasio"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Lato"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  label-md:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 1.2px
```

## Layout & Spacing

Desktop layouts target a **1440px** container with a **12-column grid**, **64px** side margins, and **24px** gutters. Reading order strictly follows left-to-right, top-to-bottom DOM order without forced visual reordering. On smaller viewports, multi-column grids collapse cleanly to 1 or 2 columns with 24px side margins.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 64px
```

## Elevation & Depth

This system uses **Low-Contrast Outlines & Tonal Layering** with **no heavy drop shadows** and no dark neon glows. Hierarchy is established through surface contrast (`rosa-50` canvas → `rosa-200` section → `blanco` / `rosa-100` / `eco-100` cards) and crisp 1px borders (`borde-suave` for non-interactive cards and photo frames; `borde-fuerte` for interactive controls). Text is never placed directly over photographs without a solid surface container.

## Shapes

Cards use soft **16px** (`lg`) rounded corners, while featured editorial photography uses **20px** (`xl`) rounded corners. Primary buttons and informational chips use pill or soft-rounded geometry (`12px` for buttons, `full` for chips), and nested image blocks inside 16px cards step down to `12px` (`md`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp, immediate, and restrained. Buttons and links transition color and border states smoothly without layout shifts. All motion respects `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, festive, direct, and polished. Copy celebrates real-world occasions without hype or buzzwords.
- **Capitalisation:** Sentence case for headings, descriptions, buttons, and chips; uppercase for short eyebrow labels.
- **Action labels:** Clear, outcome-driven verb phrases ("Book my date", "Message on WhatsApp", "View details →").
- **Touch targets & accessibility:** Every interactive button and link maintains a minimum `44×44px` touch target (`48px` height for primary hero actions) and a visible `ciruela-900` focus ring (`focus-visible:ring-2 focus-visible:ring-ciruela-900 focus-visible:ring-offset-2`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
