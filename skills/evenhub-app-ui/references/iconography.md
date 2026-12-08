# Iconography — Even Hub APP icon set

Pixel-style icon system for the Even Hub APP.

## Construction rules (summary)

- Icons are drawn on a 32×32 px grid with a 2×2 px pixel unit.
- Padding is 2 px. Keep the icon inside it by default; extend into it only
  when the metaphor needs the space, never with most of the icon.
- Use a key shape that shows the metaphor's proportions, but don't force it.
- Keep icons simple, with stepped pixel corners instead of smooth curves, and
  keep elements from packing too closely together.

To draw a new icon, use the `evenhub-pixel-icons` skill.

## Size

Display icons at 24×24, the official size. The SVG files are 32×32, so set
`width` and `height` to 24 where they are used. At 24 px every official icon
has edges between device pixels on 1× and 3× screens, and all but 8 do on 2×
screens too, so slight softness is expected: do not resize, nudge geometry, or
add rendering attributes to sharpen them. If a size other than 24 is needed,
use 16, 32, 48, or 64 px; never 20 or 28 px.

The paired toggle assets are 36×24; render them at that native size.
`Status Icons/Selected.svg` has a 33×32 artboard; render it at height 24 with
width auto so it scales like the 32×32 icons, inside a fixed 24 px-wide slot
with `overflow: visible` so swapping it with `Clickbox` does not shift layout.

## Color

No bundled SVG uses `currentColor`; fills are hard-coded. Geometry stays
verbatim. To recolor, inline the SVG and replace only `fill="#232323"` with
`currentColor` or a TC token. Do not change other fills. Never recolor the
toggle assets. `Status Icons/Alert.svg` has `opacity="0.9"` on its group; keep
it.

90 icons wrap their path in a `<clipPath>` that covers the whole 32×32
artboard. When inlining, drop that wrapper or give its `id` a unique suffix
per instance. Repeated ids let a hidden copy of an icon clip the visible ones.

These icons carry semantic fills that must stay as exported:

| Fill | Icons |
|---|---|
| `#FEF991` (yellow) | Case Charging, Display Adj Off, Fav, Glasses Charging, Hint |
| `#FF453A` (red) | Battery_Dying, Bluetooth Disconnecte |
| `#7B7B7B` (gray) | Good, Good Pressed, Bad, Bad Pressed |
| `#E4E4E4` track, white knob | Toggle Off |
| `#232323` track, white knob | Toggle On |

## Bundled SVG inventory (`assets/icons/`)

193 SVGs in 7 categories, extracted from the Figma APP section. Names below
are exact filenames without `.svg`; the path is
`assets/icons/<Category>/<Name>.svg`. Source typos are preserved, so verify a
name against the directory before referencing it. Highlighted menu variants
use their source filled treatment.

### Menu Bar Icons (8)
Home Menu, Home Menu - Highlighted, Health Menu, Health Menu - Highlighted, Even hub Menu, Even hub Menu - Highlighted, Me-Account Menu, Me-Account Menu - Highlighted

### Feature & Function Icons (42)
3D Facial Scan, Access Control, Account, Calendar, Camera, Direct Push, EIS, Email, Even AI, Feedback, HeadUp Angle, InBox, Interface Settings, Languages, Learn and Explore, Menu, Message, Navigate, News, Notification, Personal Info, Phone Call, Phone Voice Input, Privacy, QR Code, QuickNote, Scan, Screen off, Services, Stocks, Study, Teleprompt, Theme, Time Counting, Toggle Off, Toggle On, Transcribe, Translate, Voice Print, Weat Detect, Weather, Wiki

### Edit & Settings Icons (32)
Add, Checklist, Copy, Cross, Cross_small, Cut, Display Adj On, Distance Adj, Dot List, Edit, Height Adj, Import, Layout Settings, Multi-selection, New, Numble List, Options, Paste, Pause, Pin, Play, Redo, Restore, Settings, Share, Sweep, Switch, Trash, Undo, Unpin, Upload to Cloud, Width

### Guide System (20) — navigation & gesture hints
Back, Go, Search, Chevron - Back, Chevron - Drill-down, Chevron - Drill-in, Chevron - Drill-up, Chevron_small - Back, Chevron_small - Drill-down, Chevron_small - Drill-in, Chevron_small - Drill-up, Single Tap, Double Tap, Long Press, Swipe, Maximize, Maximize Card, Minimize, Minimize Card, Shift to top

### Health Feature Icon (12)
Heart rate, HRV, Lift_1, Lift_2, Lift_3, Run, Sleep, Sp02, Stand, Steps, Temperature, Walk

### Navigate Feature Icon (23)
Bicycle, Bus, Business, Cloth Shop, Coffee shop, Compass, Crown, Direction, End Location, Flag, Gift, Groceries, Home Address, Hotel, Location, Office Address, Relocate, Restaurant, Shopping, Train, Walk, Zoom In, Zoom Out

### Status Icons (56)
1st Floor, 2nd Floor, Alert, Archived File, Bad, Bad Pressed, Battery_50, Battery_75, Battery_Dying, Battery_Full, Battery_Low, Bluetooth, Bluetooth Disconnecte, Brightness, Brightness_Auto, Case, Case Battery, Case Charging, Checkbox, Checkmark, Clickbox, Complete, Disconnected, Display Adj Off, Dot, Eye closed, Eye open, FAQs, Fast, Fav, File, Glasses, Glasses Battery, Glasses Charging, Good, Good Pressed, Grabber, HeadUp, Hint, Info, Log out, Login, More, Network error, Reset, Saved, Selected, Selected Box, Slow, Speaker Off, Speaker On, Text Sizing, Unbind, Undisturb, Unfav, Unselected Box

### Aliases for search

| Filename | Meaning |
|---|---|
| Weat Detect | wear detection (source typo) |
| Bluetooth Disconnecte | Bluetooth disconnected (source typo) |
| Numble List | numbered list (source typo) |
| Sp02 | SpO2, blood oxygen (written with a zero) |
| Undisturb | do not disturb |
| EIS | image stabilization |
| Case | charging case |
| Grabber | drag handle |
| Unbind | unpair device |
| Sweep | clear all |

`Walk` exists in both `Health Feature Icon/` and `Navigate Feature Icon/`, and
the two files differ. Use the Health one for activity data and the Navigate
one for walking directions.

## Usage guidance

- Use `Guide System` chevrons and gestures for wayfinding; use
  `Menu Bar Icons` only in the app tab bar (Highlighted variant = active tab).
- `Back` and `Go` are arrows with a shaft. The `Chevron - *` icons are bare
  chevrons; `Chevron_small - *` are smaller versions.
- Toggle controls: use `Feature & Function Icons/Toggle On.svg` and
  `Toggle Off.svg` verbatim at 36×24. Bind the asset to the boolean state and
  provide an accessible label. Do not substitute `Edit & Settings Icons/Switch.svg`,
  which is an action icon rather than a two-state control.

### State pairs

The source names no pairing; these are the closest matches:

| Control | Off | On |
|---|---|---|
| Checkbox | `Status Icons/Unselected Box` | `Status Icons/Selected Box` |
| Radio-style choice | `Status Icons/Clickbox` | `Status Icons/Selected` |
| Favorite | `Status Icons/Unfav` | `Status Icons/Fav` |
| Toggle | `Feature & Function Icons/Toggle Off` | `Feature & Function Icons/Toggle On` |

`Unselected Box` (22 px outline) and `Selected Box` (24 px, filled) differ in
size, so the outline shifts slightly when toggled. The other pairs
share outlines. `Status Icons/Checkbox` is a standalone empty box. `Checkmark` and `Complete`
mark done states, not form controls.

### No Unicode glyphs as iconography

Never use Unicode symbol characters (`→ ← · • ✓ × ⋯ ▸ ➜` etc.) as inline icons in UI copy or labels — font-rendered glyphs are smooth/anti-aliased and break the pixel-grid brand. Substitute the bundled SVG:

| Instead of | Use |
|---|---|
| `→` / `➜` (direction, "A to B") | `Guide System/Go.svg` |
| `←` (back) | `Guide System/Back.svg` |
| `‹` (back) | `Guide System/Chevron - Back.svg` |
| `›` / `▸` (drill in, trailing list chevron) | `Guide System/Chevron - Drill-in.svg` |
| `⌄` (expand) | `Guide System/Chevron - Drill-down.svg` |
| `⌃` (collapse) | `Guide System/Chevron - Drill-up.svg` |
| `·` / `•` (separator, bullet) | `Status Icons/Dot.svg` |
| `✓` | `Status Icons/Checkmark.svg` |
| `×` (close/remove) | `Edit & Settings Icons/Cross.svg` (or `Cross_small`) |
| `⋯` (more) | `Status Icons/More.svg` |
| `+` (add) | `Edit & Settings Icons/Add.svg` |

Inline icons in text lines (not specified in the source): render at 16px next to 13–15px text, vertically centered, with 4–6px gaps. Plain punctuation inside sentences (commas, parentheses, real ellipsis in prose) stays text — the rule targets symbols doing *icon work*.
