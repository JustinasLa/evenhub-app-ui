# evenhub-app-ui

Agent skills for designing the Even Realities G2 companion app. They work in
Claude Code and Codex. They apply the official Even Hub design system, so your
agent stops guessing hex values and inventing icons.

## Skills

| Skill | Say | What it does |
|---|---|---|
| `evenhub-app-ui` | (automatic) | Applies the official color tokens, type scale, layout rhythm, and components to Even Hub phone-app work, and picks icons from the 193 bundled official SVGs. |
| `evenhub-pixel-icons` | (automatic) | Draws a new icon in the official pixel style when the bundled set has none that fits. |

`evenhub-pixel-icons` uses the icon set in `evenhub-app-ui`. Install both.

These skills cover the phone app only. For the glasses HUD (Even OS), use
[everything-evenhub](https://github.com/even-realities/everything-evenhub).

## Install

```bash
git clone https://github.com/JustinasLa/evenhub-app-ui
cp -R evenhub-app-ui/skills/* ~/.claude/skills/   # Claude Code
cp -R evenhub-app-ui/skills/* ~/.codex/skills/    # Codex
```

## Requirements

- `node` for `evenhub-pixel-icons`'s `grid2svg.mjs` script.

## Sources

The guidelines and icons come from the APP section of the public Figma file
[Even Realities – Software Design Guidelines](https://www.figma.com/design/X82y5uJvqMH95jgOfmV34j/Even-Realities---Software-Design-Guidelines--Public-?node-id=2922-80782).
Design guidelines and icon artwork are © [Even Realities](https://www.evenrealities.com).
This repo is not affiliated with or endorsed by Even Realities.

## License

[MIT](LICENSE)
