# Merit Creators design system

Merit sells one thing: a moment inside a YouTube video. So the site behaves like a video. The header is
a timeline with chapters, the hero is a player running a sponsored video, the booking section is the
page's own sponsor segment, and the footer is the end screen.

## Color

| Token | Value | Role |
| --- | --- | --- |
| `--ink` | `#000000` | Logo, text, primary buttons, dark panels |
| `--paper` | `#FFFFFF` | Page |
| `--stage` | `#F1F1EF` | Surface behind 3D objects and product scenes |
| `--rule` | `#DEDEDA` | Borders and dividers |
| `--mute` | `#5C5C58` | Secondary text (6.7:1 on paper) |
| `--sponsor` | `#FFC800` | The sponsored moment. Nothing else. |
| `--bone` | `#F5F4F2` | Text and logo on black |

Yellow comes from the ad marker on a video progress bar. It marks the sponsored thing: the segment, the
matching channel, the approved item, the booking section. It is a fill with black on top, never text on white.

## Type

One family, Mona Sans (variable, self-hosted in `/assets/fonts`), using its width axis for contrast.

- Headlines: width 112, weight 620, tracking -0.035em, line height 1. Sentence case.
- Body: width 100, weight 420, 17 to 18px, line height 1.5, under 65 characters per line.
- Labels and controls: width 104, weight 560, 14 to 15px.
- Scale: 14, 15, 17, 20, 26, 40, 56, 76.

## Shape

- The logo's stroke is a leaning bar, 31 degrees. Timeline segments and hover fills use that lean.
- Radii by role: 6 for small controls, 10 for buttons and inputs, 14 for cards in scenes, 20 for stages.
- No shadows, except the one that lifts a product card off its stage.
- Spacing is a 4px scale. Page gutter 16 to 32px, content width 1376px, 112 to 160px between sections.

## Motion

- The hero player is the one thing that plays by itself. It has a pause button.
- The dark panel opens as it scrolls in. Scenes change when the visitor acts.
- With reduced motion, the player starts paused on the sponsor segment and panels are already open.
- Content is never hidden waiting for a script.

## Imagery

Everything is rendered from one 3D set: a creator's desk, plus objects in matte white, black and sponsor
yellow. No stock photos, no icon grids. The only photograph is the founder.

## Honesty

Clients pay us to keep creators honest, so the site is too. No invented clients, quotes, prices or
results. Scenes that show made-up data carry the word "Example".
