---
name: evenhub-pixel-icons
description: >-
  Create custom pixel-style SVG icons matching the official Even Realities
  Even Hub visual language when the bundled icon set has no suitable metaphor.
  Trigger this if the user says 'evenhub icon style'.
  Use when asked to design, draw, generate, or refine an icon for an Even Hub
  app, Even Realities G2 companion app, or the Even pixel-icon aesthetic.
  First search the 193 bundled icons in the sibling evenhub-app-ui skill; use
  that skill instead when an existing icon, UI token, or layout is sufficient.
---

# Create Even Hub pixel icons

Create new icons that belong beside the official set without altering the
official assets.

## Workflow

### 1. Reuse before drawing

Paths in this skill are relative to this skill's directory, not the user's
project; `<skill-dir>` is usually `~/.claude/skills/evenhub-pixel-icons` or
`~/.codex/skills/evenhub-pixel-icons`. Search
`<skill-dir>/../evenhub-app-ui/references/iconography.md` and
`<skill-dir>/../evenhub-app-ui/assets/icons/` by name, alias, and related
concept. Use an existing icon verbatim when its metaphor is close enough.

When no icon fits:

1. Inspect two or three official icons with similar semantics or geometry.
2. Identify the shared silhouette, density, and outline/filled treatment.
3. Choose one unmistakable metaphor and remove decorative detail.

Do not combine several weak metaphors into one busy icon.

### 2. Design on the source grid

Sketch a 16×16 ASCII grid where each cell becomes a 2×2 px block:

- `#` = filled
- `.` = empty
- Keep the outermost row and column on every side empty; that one cell is the
  2 px padding. Use the rest of the 14×14 area.
- Use one-cell bars and one-cell stair steps as the default visual rhythm.
- Keep separate elements at least one cell apart.
- Prefer balanced optical weight over forced geometric symmetry.

Break the outer padding only when a closely related official icon does so and
the metaphor requires the extra span.

Review the result at its intended 24×24 display size, for example by
rendering the SVG at 24 px in a preview. If a detail is unclear there,
simplify it rather than adding pixels.

### 3. Generate the SVG

Save the grid as a file of exactly 16 rows of 16 `#`/`.` characters, with no
comments, then run the bundled generator:

```bash
node "<skill-dir>/scripts/grid2svg.mjs" "icons/custom/Icon Name.grid" -o "icons/custom/Icon Name.svg"
```

Replace `<skill-dir>` with the installed skill's path. The generator validates
grid dimensions, characters, padding, and empty input, ignores trailing
whitespace, and creates the output directory. It emits one `<path>`, so the
icon scales to 24×24 without seams. For a justified edge-to-edge design, pass
`--allow-edge`. The file is 32×32; set `width` and `height` to 24 where it is
used.

Do not hand-edit generated coordinates. Revise the grid and regenerate so the
source remains reviewable and every value stays on the 2 px grid.

### 4. Present and place

Show the ASCII grid with the resulting SVG or preview. State which official
icons informed the design. If the user requests revisions, edit the grid first.

Store new work in the consuming project, normally under `icons/custom/`, with
the `.grid` source beside the `.svg`. Never add custom icons to
`<skill-dir>/../evenhub-app-ui/assets/icons/`; that directory is the untouched
official Figma export.

## Style constraints

- Canvas: `32×32`, `viewBox="0 0 32 32"`, displayed at `24×24`.
- Geometry: axis-aligned 2 px blocks and stepped diagonals.
- Output: filled geometry only; no `stroke`, curves, arcs, masks, or filters.
- Coordinates and dimensions: even integers generated from the grid.
- Color: one fill, `#232323` (TC - 1st). The source defines no dark-mode
  palette. Recolor only as the evenhub-app-ui iconography reference describes,
  and label any dark-mode value as an assumption.
- Detail: use the fewest elements that remain recognizable.
- Filename: Title Case with spaces, for example `Coffee Cup.svg`.

These rules apply to new icons. The official set differs in ways the
generator does not reproduce:

- Most official icons shift their 2 px units by 1 px so a one-unit stroke can
  sit on the center line (for example `Cross`, the `Chevron - *` icons, and
  `Checkmark`). The generator uses an even lattice: center symmetric shapes
  with two-cell stems, or accept a 1 px offset. When reading an official path,
  map coordinate `v` to cell `floor(v / 2)`.
- About 40 official files contain fractional coordinates, many contain
  clipping groups, and `Status Icons/Selected.svg` has a 33×32 artboard. These
  are export artifacts.
- Some official icons add semantic fills (`#FEF991`, `#FF453A`, `#7B7B7B`).
  New icons stay single-color; the generator emits only `#232323`.

## Delivery checks

Before delivery, verify:

- the requested concept is not already bundled;
- the grid is retained or shown for review;
- standard padding is respected, or the exception is explained;
- the icon is recognizable at 24×24;
- the SVG contains no `stroke` or curved path commands;
- geometry stays on the 2 px grid and uses only `#232323`;
- the file is placed outside the official asset directory.

## Grid syntax example

This grid is traced from the bundled `Status Icons/Checkmark.svg` to show
single-cell stair steps. It illustrates the syntax only; reuse the bundled
icon instead of redrawing it.

```text
................
................
................
................
............#...
...........#....
..........#.....
.........#......
..#.....#.......
...#...#........
....#.#.........
.....#..........
................
................
................
................
```
