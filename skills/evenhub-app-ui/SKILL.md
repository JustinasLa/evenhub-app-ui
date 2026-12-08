---
name: evenhub-app-ui
description: >-
  Design, implement, or review mobile companion-app UI using the official Even
  Hub design system for Even Realities G2. Trigger this if the user says
  'use evenhub ui'. Use for Even Hub, EvenHub, or G2
  phone-app screens, settings, components, colors, typography, spacing, cards,
  toggles, toasts, the tab bar, navigation, or when selecting official Even
  Realities pixel-icon SVGs. Apply only to the phone app, not the 576x288
  glasses HUD; use everything-evenhub for Even OS display experiences. Use
  evenhub-pixel-icons only when no bundled icon fits.
---

# Apply the Even Hub app design system

Use this skill for the mobile companion app only. Do not apply its layout,
typography, or components to the Even OS glasses display.

The guidance is distilled from the public Figma file “Even Realities – Software
Design Guidelines” (UIUX Design Guidelines 2025), APP Guidelines page.

## Route the task

Load only the reference needed:

- Read `references/app-guidelines.md` before designing, implementing, or
  reviewing screens and components. It defines colors, type, spacing, radii,
  component patterns, and what the source leaves unspecified.
- Read `references/iconography.md` before selecting or placing icons. It lists
  every bundled filename, maps common UI symbols and states, and explains how
  to recolor.
- Use both references for complete screen work.
- Use the sibling `evenhub-pixel-icons` skill only after confirming that no
  bundled icon expresses the requested metaphor.
- Defer glasses-HUD work to the `everything-evenhub` skills.

## Implement in this order

1. Establish the screen hierarchy and choose patterns from the component
   inventory; do not invent a new component when an official pattern fits.
2. Apply semantic color tokens instead of choosing approximate grays or accent
   colors.
3. Apply the FK Grotesk Neue type role that matches each element.
4. Set the 12 px screen margin, 16 px card inset, and 6 px card radius. Space
   items 0 or 6 px apart within a frame, 12 px between same-subject cards,
   24 px between subjects, and 4 px between tightly coupled text lines.
5. Select official SVGs from `assets/icons/` and preserve their geometry.
6. Verify hierarchy, state contrast, spacing, and icon usage at the target
   mobile viewport.

When the source does not specify something, such as dark mode, a disabled
state, or a component height, choose a value from the documented tokens and
rhythm and say it is an assumption. When FK Grotesk Neue is unavailable, name
the fallback rather than presenting another font as exact.

## Core constraints

- Use a near-monochrome interface with yellow only for the documented accent
  and ongoing/warning states; reserve red and green for semantic status.
- Keep cards at 6 px radius with 60% corner smoothing where the platform
  supports it. Use a 6 px radius fallback where it does not.
- Display icons at 24×24, the official size; slight softness there is
  expected. For other sizes, use 16, 32, 48, or 64 px; never 20 or 28 px.
- Use bundled SVGs verbatim. To recolor, inline the SVG and replace only
  `#232323`; keep other fills, which carry status meaning. Never recolor the
  toggle assets.
- For boolean controls, use `Feature & Function Icons/Toggle On.svg` and
  `Toggle Off.svg` at their native 36×24 size, not
  `Edit & Settings Icons/Switch.svg`.
- Do not use Unicode glyphs as icons. Use the mapped SVG for arrows, chevrons,
  dots, checks, close, more, and add actions.
- Keep custom icons outside `assets/icons/`; that directory mirrors the
  official source. Preserve source filenames, including their typos.

## Review checklist

Before delivery, verify:

- the result is mobile-app UI rather than glasses-HUD UI;
- all colors map to documented semantic tokens;
- typography roles and weights match the reference;
- margins, card insets, spacing, and radii follow the defined rhythm;
- active, warning, connected, and overlay states remain distinguishable, and
  status color is never the only signal;
- every icon path exists in `assets/icons/` or is clearly identified as custom;
- official icons keep their exported geometry (only the documented `#232323`
  recolor and clipPath handling) and are shown at 24×24 unless a documented
  alternative applies (16 px inline, or 32/48/64), with toggles at 36×24
  and `Selected.svg` at height 24, width auto;
- custom icons are recognizable at 24×24;
- assumptions, unavailable fonts, and unsupported corner smoothing are stated.
