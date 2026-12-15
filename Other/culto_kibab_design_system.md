---
name: "Culto Kibab"
description: "Warm, appetizing, Uber Eats-inspired home-kitchen ordering system built around the Culto Kibab crest palette."
---

## Overview

Culto Kibab is a playful, hyper-local food ordering experience for ordering homemade kebabs from a friend's kitchen. Inspired by modern delivery apps like Uber Eats, it pairs a warm pita-cream canvas with bold crimson, herb green, and golden-mustard accents drawn directly from the Culto Kibab emblem. The interface feels immediate, tactile, and friendly—prioritizing live ingredient stock transparency and effortless kebab customization.

## Colors

The palette is anchored by the Culto Kibab emblem: **Crimson Spit** (`#A00021` / `#C81A32`) for primary actions and brand energy, **Herb Green** (`#306B00` / `#A2F56B`) for in-stock availability badges, and **Golden Mustard** (`#684900` / `#F4B400`) for highlights and warm accents, all resting on a warm **Pita Cream** (`#FAF5EA`) surface.

```yaml
colors:
  light:
    primary: "#A00021"
    on-primary: "#FFFFFF"
    primary-container: "#C81A32"
    on-primary-container: "#FFFFFF"
    secondary: "#306B00"
    on-secondary: "#FFFFFF"
    secondary-container: "#D8F6C0"
    on-secondary-container: "#163800"
    tertiary: "#684900"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFE8B3"
    on-tertiary-container: "#422C00"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF5EA"
    on-background: "#1D1812"
    surface: "#FAF5EA"
    surface-dim: "#EAE1CE"
    surface-bright: "#FFFDF8"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F6EFE0"
    surface-container: "#EFE6D2"
    surface-container-high: "#E7DEC8"
    surface-container-highest: "#DFD4BC"
    on-surface: "#1D1812"
    surface-variant: "#E7DEC8"
    on-surface-variant: "#544A3C"
    outline: "#857A6A"
    outline-variant: "#D6CBB6"
    inverse-surface: "#2C261E"
    inverse-on-surface: "#FAF5EA"
    inverse-primary: "#FFB3B1"
  dark:
    primary: "#FFB3B1"
    on-primary: "#680012"
    primary-container: "#C81A32"
    on-primary-container: "#FFFFFF"
    secondary: "#8ADB55"
    on-secondary: "#163800"
    secondary-container: "#235100"
    on-secondary-container: "#D8F6C0"
    tertiary: "#FEBB30"
    on-tertiary: "#422C00"
    tertiary-container: "#5E4100"
    on-tertiary-container: "#FFE8B3"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#17130E"
    on-background: "#EFE6D2"
    surface: "#17130E"
    surface-dim: "#120E0A"
    surface-bright: "#3D352B"
    surface-container-lowest: "#0F0C08"
    surface-container-low: "#1F1A14"
    surface-container: "#262019"
    surface-container-high: "#312A21"
    surface-container-highest: "#3C3429"
    on-surface: "#EFE6D2"
    surface-variant: "#494034"
    on-surface-variant: "#D0C5B2"
    outline: "#9B907E"
    outline-variant: "#494034"
    inverse-surface: "#EFE6D2"
    inverse-on-surface: "#1D1812"
    inverse-primary: "#A00021"
```

## Typography

**Instrument Sans** drives both display headings and functional UI copy for a crisp, modern delivery-app feel with tabular numerals for prices and stock counts. **Source Code Pro** is reserved for order codes and kitchen status tags.

```yaml
typography:
  display-lg:
    fontFamily: "Instrument Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Instrument Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Instrument Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Instrument Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Mobile-first single-column layout (`390px` viewport) with generous breathing room and a sticky bottom checkout dock. Built on a strict 4px/8px grid so ingredient rows, extra checkboxes, and price summaries align cleanly.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 28px
  page-margin: 16px
```

## Elevation & Depth

Hierarchy relies on tonal surface stepping (`surface` → `surface-container-low` → `surface-container-lowest`) paired with crisp `1px` `outline-variant` hairlines. Cards sit cleanly on the warm cream canvas without heavy drop shadows; only the sticky bottom order dock uses a subtle upward shadow to separate from scrolling content.

## Shapes

Generous, friendly pill and card radii inspired by food delivery apps: `16px` (`lg`) for section cards, `12px` (`md`) for ingredient rows and extra options, and `9999px` (`full`) for status pills, quantity steppers, and the primary `PEDIR` button.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Tactile, snappy feedback on ingredient toggles, extra checkboxes, and quantity steppers. State changes settle in `120ms` so price updates feel instantaneous.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Friendly, casual, and direct—written in natural Spanish just like a friend's kitchen menu (`¿Se puede pedir kebab?`, `¿Pedir Kibab?`, `Stock: Sí / No`).
- **Capitalisation:** Sentence case for headings and labels; bold uppercase for the final `PEDIR` CTA.
- **Numbers:** European euro formatting with comma or dot decimal (`4,50 €`, `+1,50 €`, `6,00 €`) and `tabular-nums` on all prices so totals never jitter when extras are toggled.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Checkbox** → `@components/checkbox.html` — `checkbox-standard`, `checkbox-group`
