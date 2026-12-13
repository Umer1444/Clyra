---
name: reactbits
description: Animated React UI component recipes inspired by reactbits.dev, adapted to this repo's stack (Next.js 16 App Router, framer-motion 12, Tailwind v4, TypeScript). Use when building or polishing marketing/landing UI that needs motion — animated gradient/shiny text, cursor-spotlight cards, count-up numbers, aurora/beam backgrounds, magnetic buttons, scroll reveals, and marquees. Reach for this whenever a section feels flat and needs tasteful motion.
---

# React Bits — animated component recipes

Source of inspiration: https://reactbits.dev (a gallery of copy-paste animated React components).
This skill ports the ideas to **this repo's** stack so they drop in cleanly.

## Stack constraints (must follow)
- Next.js **16** App Router. Any component using hooks, `framer-motion`, or browser APIs must start with `"use client"`.
- Animation library already installed: **framer-motion 12** (`import { motion } from "framer-motion"`). Do NOT add new deps.
- Styling: **Tailwind v4** utilities + the brand tokens in `app/globals.css`
  (`--green-primary #052e16`, `--green-accent #16a34a`, `--green-light #f0fdf4`).
- Icons: `lucide-react`.
- Reusable primitives live in `components/ui/`. Import via the `@/` alias.
- Always respect `prefers-reduced-motion` (globals.css already dampens animations; for JS-driven motion, gate heavy loops behind `useReducedMotion()` from framer-motion).

## The component catalogue (all already created in components/ui/)
| Primitive | File | Use it for |
|---|---|---|
| `GradientText` | `components/ui/GradientText.tsx` | Headline words with a flowing animated gradient. |
| `SpotlightCard` | `components/ui/SpotlightCard.tsx` | Cards that light up a radial glow where the cursor is. |
| `CountUp` | `components/ui/CountUp.tsx` | Stat numbers that count up when scrolled into view. |
| `Aurora` | `components/ui/Aurora.tsx` | Soft animated aurora/beam backdrop for dark hero sections. |
| `Reveal` | `components/ui/Reveal.tsx` | Scroll-triggered fade/slide-in wrapper (stagger-friendly). |
| `MagneticButton` | `components/ui/MagneticButton.tsx` | Buttons/links that gently pull toward the cursor. |

## Usage patterns

### Animated gradient headline
```tsx
<h1 className="text-5xl font-bold">
  Where automation meets <GradientText>endless scale.</GradientText>
</h1>
```

### Spotlight cards for a services grid
Wrap each card in `SpotlightCard`. It renders a bordered rounded card and a cursor-tracked glow. Put your icon/title/copy as children.

### Count-up stats
```tsx
<CountUp to={25} suffix="+" />        // 25+
<CountUp to={98} suffix="%" />        // 98%
```
Pass non-numeric values (like "24/7") as a plain string instead.

### Aurora hero background
```tsx
<section className="relative overflow-hidden" style={{ backgroundColor: "#052e16" }}>
  <Aurora />
  <div className="relative z-10"> ...hero content... </div>
</section>
```

### Scroll reveal + stagger
```tsx
<Reveal>              {/* single element */}
<Reveal delay={0.1}>  {/* staggered children: bump delay per item */}
```

## Taste rules (do not skip)
- Motion is seasoning, not the meal. One hero flourish + subtle card/stat motion is plenty.
- Durations 0.4–0.7s, ease-out. Scroll reveals use `viewport={{ once: true }}`.
- Keep the brand palette: dark forest green surfaces, emerald accent, generous white space.
- Never animate layout-critical text opacity to 0 permanently; always end visible.
- Test at phone width — no horizontal scroll, backgrounds use `pointer-events-none`.
