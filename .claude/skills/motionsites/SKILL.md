---
name: motionsites
description: Motion-design patterns for marketing websites, inspired by motionsites.ai (a gallery of award-style animated sites). Use when composing or refining full page sections — scroll-reveal rhythm, staggered entrances, sticky/parallax storytelling, hover micro-interactions, section pacing, and easing/typography tokens. Pairs with the reactbits skill (which provides the component primitives); this one governs how sections feel and flow.
---

# Motion Sites — page-level motion design

Source of inspiration: https://motionsites.ai (curated gallery of beautifully animated marketing sites).
reactbits = the parts; **motionsites = how the whole page moves and breathes.**

## Principles
1. **Entrance, not noise.** Each section reveals once as it enters the viewport (`whileInView` + `viewport={{ once: true }}`). Never loop attention-grabbing motion in body content.
2. **Stagger for hierarchy.** Reveal a section's children in sequence (label → heading → copy → cards), ~0.06–0.12s apart, so the eye is led top-down.
3. **Depth through contrast.** Alternate dark (forest-green) and light (white) sections. Dark sections get an `Aurora`/beam backdrop; light sections stay clean with one accent gradient word.
4. **Micro-interactions reward the cursor.** Cards lift (`y:-4`) and cast a softer-to-stronger shadow on hover; primary CTAs are magnetic; links slide their arrow on hover.
5. **Pacing / rhythm.** Vertical padding ~96px (`py-24`) between major sections; max content width `max-w-7xl mx-auto`; consistent section labels (`SectionLabel`).

## Easing & timing tokens
```ts
const EASE = [0.22, 1, 0.36, 1];     // "expo-out" — the signature smooth settle
// headline: duration 0.7   | copy: 0.6 delay 0.1 | cards: 0.5 stagger 0.08
// hover transitions: 0.25–0.3s
```

## Reusable section recipe
```tsx
<section className="py-24 px-6 bg-white">
  <div className="max-w-7xl mx-auto">
    <Reveal><SectionLabel label="Everything You Need" /></Reveal>
    <Reveal delay={0.08}>
      <h2 className="text-3xl md:text-4xl font-bold">
        One team. <GradientText>build, launch, scale.</GradientText>
      </h2>
    </Reveal>
    {/* grid of SpotlightCard, each wrapped/staggered */}
  </div>
</section>
```

## Scroll storytelling (optional, for feature sections)
- Use `whileInView` opacity+translate for the standard reveal.
- For a "sticky" highlight, keep a left column `sticky top-24` while the right column scrolls — a common motionsites pattern. Keep it subtle and reduced-motion safe.

## Accessibility & performance
- Honor `prefers-reduced-motion`: globals.css neutralizes CSS animations; for framer-motion use `useReducedMotion()` and skip transforms.
- Backgrounds decorative only: `aria-hidden`, `pointer-events-none`, behind content with `z-10` on the foreground.
- Keep total animated DOM light; prefer transform/opacity (GPU-friendly) over animating width/height/box-shadow in loops.

## Brand feel for Clyra
Confident, modern automation/software **agency**. Forest-green + emerald, crisp Inter type, lots of air, one tasteful motion moment per section. The site should feel engineered, not decorated.
