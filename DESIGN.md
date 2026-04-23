# Design Brief

## Direction

SOLVIRA — Sustainable textile upcycling e-commerce with earthy, purposeful aesthetic that conveys vitality, responsibility, and handcrafted quality through warm organic tones and editorial typography.

## Tone

Organic editorial warmth with mature sophistication — eschewing eco-cliché pastels in favor of deep forest green vitality, warm terracotta earth-tone transformation, and cream naturalism that evokes hand-processed textiles.

## Differentiation

Structural zones alternate between warm cream and subtle sage-green washes to create visual rhythm evoking textile layers and natural strata; hero uses serif display headline with terracotta accent underline for memorable entry point.

## Color Palette

| Token           | OKLCH           | Role                              |
| --------------- | --------------- | --------------------------------- |
| background      | 0.97 0.012 75   | Warm cream base for light mode    |
| foreground      | 0.18 0.025 40   | Deep warm charcoal text           |
| primary         | 0.38 0.16 155   | Forest green — vitality & growth  |
| secondary       | 0.48 0.14 30    | Rust terracotta — transformation  |
| accent          | 0.55 0.12 160   | Muted sage — eco-consciousness    |
| muted           | 0.92 0.015 160  | Soft sage wash for sections       |
| destructive     | 0.55 0.22 25    | Alert red (standard)              |

## Typography

- Display: Lora — Serif headlines for editorial warmth and hero moments; conveys handcrafted authenticity
- Body: Figtree — Clean sans-serif for accessibility and UI labels; neutral readability
- Mono: JetBrains Mono — Product codes and price ranges; technical clarity
- Scale: hero `text-hero` (5xl–7xl bold tight tracking), section heading `text-section-heading` (3xl–5xl bold), labels `text-label` (sm semibold uppercase), body `text-base/lg`

## Elevation & Depth

Soft shadow hierarchy with warm undertones: subtle (2–8px cards), elevated (8–16px floating elements), none on flat background divisions — depth via color alternation (cream + sage wash) rather than aggressive shadows.

## Structural Zones

| Zone    | Background           | Border                        | Notes                                          |
| ------- | -------------------- | ----------------------------- | ---------------------------------------------- |
| Header  | cream (bg-background) | forest-green bottom (2px)     | Persistent navigation with accent border      |
| Hero    | warm cream + sage overlay | —                           | Full-width dramatic entry with serif headline |
| Content | cream / sage-wash (alternating) | border-muted subtle (1px) | Section rhythm via background alternation    |
| Footer  | cream (bg-background) | forest-green top (2px)        | Dark text on warm base; mirrors header       |

## Spacing & Rhythm

Spacious density with large gaps between sections (3rem–4rem); micro-spacing uses Tailwind defaults (0.5rem, 1rem, 1.5rem); card padding 1.5rem–2rem; creates breathing room for editorial feel.

## Component Patterns

- Buttons: Rounded corners (md), primary forest-green with cream text, secondary terracotta outline, hover transitions smooth (0.3s cubic-bezier)
- Cards: Rounded lg (10px), background card with subtle shadow, muted text on warm cream base
- Badges: Rounded-full, small uppercase labels with muted sage background
- Price ranges: JetBrains Mono font-mono, secondary text color, displayed ₹min–₹max inline

## Motion

- Entrance: Fade-in on scroll (0.3s ease-out) for product cards and sections; hero headline slides up slightly on load
- Hover: Subtle shadow elevation (box-shadow transition 0.3s) on interactive elements; no bouncy animations
- Decorative: None — motion reserved for purposeful interaction; emphasizes handcrafted, grounded aesthetic

## Constraints

- No generic pastel eco-greens; forest green primary only
- No full-page gradients; depth via layered backgrounds and borders
- Avoid rainbow palettes; 4-color core system (cream, green, terracotta, sage)
- All shadows warm-tinted (never pure black rgba)
- Serif display for hero/section headings only; sans-serif for body

## Signature Detail

Serif display headlines with warm terracotta accent underlines (text decoration on primary headings) creating distinctive editorial identity that elevates above typical e-commerce while maintaining accessibility and handcrafted aesthetic authenticity.
