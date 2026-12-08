# Even Hub APP Guidelines (Even OS 2.0 design language)

The Even Hub APP Guideline defines the UIUX design system for experiences on the Even G2 APP (phone companion app). It covers six areas: Color, Typography, Iconography, Layout, Components, Templates.

## Color palette (light mode tokens)

The source publishes light-mode tokens only. Any dark-mode palette is derived;
label it as an assumption.

Naming: `TC` = Text Color, `BC` = Background Color, `SC` = Shaded Color.

### TC (Text Colors)

| Token | Hex | Usage |
|---|---|---|
| TC - Highlight | #FFFFFF | Text on black or BC - Highlight fills, e.g. highlighted buttons |
| TC - 1st | #232323 | Majority of primary body text |
| TC - 2nd | #7B7B7B | Secondary information |
| TC - Accent | #232323 | Accent text |
| TC - Red | #FF453A | Warning messages; use for errors, failures, and destructive actions |
| TC - Green | #4BB956 | Device connection status (e.g. "Connected") |

### BC (Background Colors)

| Token | Hex | Usage |
|---|---|---|
| BC - Highlight | #232323 | Fill color for buttons that need to be highlighted (dark filled button) |
| BC - 1st | #FFFFFF | Background color for standard buttons |
| BC - 2nd | #F6F6F6 | Supporting color on top of BC-3rd (e.g. chat bubbles) |
| BC - 3rd (Main Background) | #EEEEEE | Background color for pages |
| BC - 4th | #E4E4E4 | Elements needing a deeper layer on top of a BC-3rd background (e.g. toggle track) |
| BC - Accent | #FEF991 | Sections indicating an ongoing action, or toast messages that require a warning (e.g. yellow "Translate" active card) |

### SC (Shaded Colors)

| Token | Value | Usage |
|---|---|---|
| SC - 1st | 50% #000000 | Overlay color when a popup appears |
| SC - 2nd | 8% #232323 | Background color for text input fields (e.g. search field) |

### Tokens as CSS custom properties

```css
:root {
  --tc-highlight: #ffffff;
  --tc-1st: #232323;
  --tc-2nd: #7b7b7b;
  --tc-accent: #232323;
  --tc-red: #ff453a;
  --tc-green: #4bb956;
  --bc-highlight: #232323;
  --bc-1st: #ffffff;
  --bc-2nd: #f6f6f6;
  --bc-3rd: #eeeeee;
  --bc-4th: #e4e4e4;
  --bc-accent: #fef991;
  --sc-1st: rgb(0 0 0 / 0.5);
  --sc-2nd: rgb(35 35 35 / 0.08);
}
```

### Contrast

TC - 2nd is about 4.2:1 on white and 3.7:1 on BC - 3rd. TC - Red is about
3.4:1 and TC - Green about 2.5:1 on white. None of these reach WCAG AA for
small text. Never rely on red, green, or gray alone for critical information;
pair the color with an icon or a label.

## Typography (Companion App) — "Common Rule - English"

Font family: **FK Grotesk Neue** ("FK"). Weights: Regular = 400, Light = 300.

| Style | Font & size | weight | line-height | letter-spacing |
|---|---|---|---|---|
| Very Large Title | FK 24 Regular | 400 | normal | -0.72px |
| Large Title | FK 20 Regular | 400 | normal | -0.6px |
| Medium Title | FK 17 Regular | 400 | normal | -0.17px |
| Medium Body | FK 17 Light | 300 | normal | -0.17px |
| Normal Title | FK 15 Regular | 400 | normal | -0.15px |
| Normal Body | FK 15 Light | 300 | normal | -0.15px |
| Normal Subtitle | FK 13 Regular | 400 | normal | -0.13px |
| Normal Detail | FK 11 Regular | 400 | normal | -0.11px |

Letter-spacing is -3% of the font size for 24 and 20 px (`-0.03em`) and -1%
for 17 px and below (`-0.01em`). Line-height is `normal` in the source; if a
numeric value is required, state the one chosen.

FK Grotesk Neue is a commercial font. When it is unavailable, use
`"FK Grotesk Neue", "Helvetica Neue", Arial, sans-serif` and say so. Weight
300 may be missing from fallbacks.

## Layout — margins

- **Screen margin:** use **12px** on the left and right of the screen.
- **Card inset:** use **16px** on the left and right inside cards. This is separate from the outer screen margin.

## Layout — spacing

- **Same-element spacing:** use **0px / 6px** spacing between items when segmented inside the same frame (segmented lists, tags, chat bubbles, carousels, buttons). 0px between contiguous list rows; 6px between separated rows (e.g. rows with checkboxes).
- **Cross-element spacing:** use **12px** spacing between cards of the same subject (without titles). Use **24px** between cards or sections of different subjects.

## Layout — padding (inside cards)

- **Same-element padding:** 0px between segmented rows inside the same frame (e.g. a spec table: Prescription / Lens / Index / Sphere / Cylinder / Axis / Add / PD rows all at 0px).
- Detail-card vertical rhythm example: Title → 4px → meta line ("Today") → 12px → timestamp → 4px → body text → 12px → "Last updated" → 12px → "Keypoints" section → 12px → list items.

## Layout — border radius

- **Default card radius: 6px**, with **corner smoothing set to 60%** (iOS-style squircle).
- **Offset radius:** when a graphic outline is offset from the standard block, adjust the radius by the offset amount — e.g. offset corner radius 4px = 6px − 2px offset.

## Layout — HeadUp display adjustment (in-app control)

The app exposes a HeadUp Display angle control: 0–60° arc, **default 25°**, with a "Reset to default" action.

## Components & templates (inventory)

The Template page groups the reusable APP components into these families (use them as the component vocabulary):

- Buttons, tabs, tags & sliders
- Elements
- Toasts & modals (components: Normal-toasts, Toast-actions)
- Lists & content cards (components: Default-list-item, List-layout)
- Misc
- Sheets
- Forms (incl. Short Text Input Field Template)
- Empty Page / empty states

Recurring component patterns seen in the guidelines:

- Standard button: full-width white (BC-1st) bar with a "Button Text" label, radius 6px. The source sample shows a leading `Guide System/Go.svg` icon; it does not say whether the icon is required. Highlighted variant: BC-Highlight (#232323) fill with TC-Highlight text and icon. Warning variant: TC-Red text and icon on white.
- List item: leading icon, Title + Subtitle (TC-1st / TC-2nd), trailing chevron; 0px between rows.
- Device card: thumbnail, "Device name" (TC-1st), "Connected" (TC-Green), info icon.
- Toast/ongoing action: BC-Accent (#FEF991) card.
- Header bar: 60px tall, horizontal, space-between, 20px top/bottom padding as documented. That leaves 20px for content, less than a 24px icon, so treat the vertical padding as approximate and center the content.
- Toggle: use the paired `Toggle On.svg` and `Toggle Off.svg` assets at their native 36×24 size. The off track uses BC-4th (`#E4E4E4`); the on track uses BC-Highlight (`#232323`). The source places the BC-4th track on BC-3rd, where it is about 1.1:1. Placing toggles in BC-1st cards (about 1.3:1) is an interpretation; state it. Every off-state placement stays below 3:1, so always pair the toggle with a visible label.

## Not specified in the source

The source does not define these. Choose from the documented tokens and
rhythm, and state the choice as an assumption:

- dark mode;
- a disabled state (TC - 2nd text or BC - 4th fill are the closest tokens);
- the card surface color (BC - 1st on a BC - 3rd page is the common choice);
- button, list-row, and tab-bar heights, and card vertical padding;
- tab-bar layout and labels;
- shadows, borders, and minimum touch-target size.

The source calls both TC - Red text and the BC - Accent toast a "warning".
Treat red as errors and destructive actions, and yellow as ongoing actions and
cautionary toasts. That split is an interpretation.
