# Brand: Wayan Phantom Megaditha

_Status: active_

## Direction

Light, white, simple personal site. One sans family. Hairline borders, white surfaces, generous section spacing. Hero leads with the portrait and the name, not logo marks.

Identity:

- Name: **Wayan Phantom Megaditha**
- Title: **AI Automation Specialist**
- Short form **Wayan Phantom** only where space is tight (wordmark, PWA `short_name`, Apple web app title)

## Palette

| Token | Value | Use |
|-------|-------|-----|
| Background | `#FFFFFF` | Page |
| Wash | `#FAFAF9` | Footer, image wells |
| Elevated | `#FFFFFF` | Cards |
| Foreground | `#1D1D1F` | Primary text |
| Muted | `#3F3F42` | Secondary text |
| Subtle | `#5C5C60` | Meta |
| Border | `#E5E5E5` | Hairline dividers and cards |
| Accent | `#0F766E` | Text links only |

Buttons are black (`#1D1D1F`) or a white ghost with a hairline border. Accent is not used on buttons.

## Typography

- One family: Plus Jakarta Sans (`--font-plus-jakarta`)
- Display: `clamp(2rem, 4.6vw, 3.25rem)`
- Body: 17px / 1.5. Article text is `#1D1D1F`
- Nav: 14px. Nothing smaller than 12px

## Spacing & cards

Shared tokens in `app/globals.css` (use these everywhere; do not invent one-off paddings):

| Token | Mobile | ≥768px | ≥1100px | Use |
|-------|--------|--------|---------|-----|
| `--max` | 1120px | 1120px | 1120px | Content max-width |
| `--gutter` | 20px | 32px | 40px | Horizontal page inset |
| `--section-y` / `--section-gap` | 40–48px | 64px | 72px | Vertical section rhythm |
| `--section-head-gap` | 16–20px | 24px | 24px | Section title → content |
| `--card-pad` | 18–20px | 24px | 24px | Card inner padding |
| `--card-gap` | 14–16px | 20px | 20px | Card / grid gaps |

- Containers: `width: min(100% - 2 * gutter, max)`, no extra horizontal padding on the same node
- Radius: 16px on cards
- Cards: white, 1px `#E5E5E5` border, shadow `0 1px 2px rgba(0, 0, 0, 0.04)` at most
- Lists such as work and FAQ use hairline dividers instead of filled boxes

## Voice

Direct, founder-facing, process-first. No fake metrics. No blockchain language.
