# Design Brief

## Direction

Gagan Kumar Portfolio — A bold, creative showcase blending 8+ years of frontend engineering precision with contemporary graphic design flair through vibrant gradient accents and polished dark surfaces.

## Tone

Bold and confident maximalism with technical restraint: deep dark backgrounds (charcoal) paired with vivid purple-to-cyan gradients, signaling both engineering rigor and creative talent.

## Differentiation

Animated gradient text overlay on hero section (purple-to-cyan) combined with layered semi-transparent surface cards creates a memorable first impression separating this portfolio from generic engineering showcases.

## Color Palette

| Token          | OKLCH             | Role                          |
|----------------|-------------------|-------------------------------|
| background     | 0.14 0.015 280    | Deep dark base (dark mode)    |
| foreground     | 0.94 0.01 280     | High-contrast text (dark)     |
| primary        | 0.72 0.24 280     | Vivid purple action/accents   |
| accent         | 0.65 0.22 200     | Electric cyan highlights      |
| card           | 0.185 0.018 280   | Elevated surface layer        |
| muted          | 0.22 0.02 280     | Secondary backgrounds         |
| destructive    | 0.65 0.19 22      | Error/warning states          |

## Typography

- Display: Space Grotesk — bold headings, hero text, portfolio titles (geometric, tech-forward)
- Body: DM Sans — clean, modern readability for descriptions and UI labels
- Scale: hero text-6xl md:text-7xl font-bold, h2 text-4xl md:text-5xl font-bold, body text-base md:text-lg

## Elevation & Depth

Multi-layer surface hierarchy: deep background (L 0.14) → muted sections (L 0.22) → elevated cards (L 0.185 with soft 0.28 borders) → floating interactive elements with 4–24px shadows creating clear visual stacking.

## Structural Zones

| Zone      | Background            | Border            | Notes                                     |
|-----------|------------------------|-------------------|-------------------------------------------|
| Header    | 0.185 0.018 280+blur  | 0.28 0.02 280     | Sticky nav, smooth scroll anchors         |
| Hero      | 0.14 0.015 280 grad   | —                 | Full viewport, animated purple-cyan       |
| Portfolio | 0.14 0.015 280        | —                 | Alternating 0.185 cards with 0.22 divs   |
| Contact   | 0.22 0.02 280         | 0.28 0.02 280     | Dark form, gradient submit button         |
| Footer    | 0.185 0.018 280       | 0.28 0.02 280 top | Social links, subtle branding             |

## Spacing & Rhythm

Generous negative space: 4rem hero padding, 3rem section gaps, 2rem card internal padding. Micro-spacing via 0.5rem–1rem gaps maintains hierarchy without visual clutter.

## Component Patterns

- Buttons: gradient background (purple-to-cyan), dark text, 12px corner radius, hover brightens 10%
- Cards: 0.185 L dark background, 1px border (0.28 L), soft shadow (0 4px 12px rgba 0.3), rounded-lg
- Badges: inline accent text with subtle 0.22 L background, uppercase tracking
- Gradients: primary (purple 280H) → secondary (blue 240H) → accent (cyan 200H)

## Motion

- Entrance: fade-in 0.6s ease-out on load, slide-up 0.6s on scroll into view
- Hover: brightness(1.1) on gradient buttons, text color shift to accent on interactive labels
- Decorative: gradient-shift 6s infinite (if used on hero background mesh patterns)

## Constraints

- No semi-transparent overlays beyond 0.9 alpha (maintain text legibility)
- All gradients use purple (280H) → blue (240H) → cyan (200H) hue range
- Dark mode only; no light mode toggle
- Typography scale must maintain 4.5:1 contrast on all text-on-background combinations

## Signature Detail

Animated gradient text overlay on hero heading — combining the purple-to-cyan palette into a single visual hook that signals creative design expertise while the dark, technical surfaces below reinforce engineering precision.
