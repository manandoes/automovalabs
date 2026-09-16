---
name: SynapseX
description: A neural-AI interface landing page where footage is the only light source and Space Mono is the only voice.
colors:
  ground-black: "#000000"
  ink-white: "#FFFFFF"
  ink-white-85: "rgba(255,255,255,0.85)"
  ink-white-70: "rgba(255,255,255,0.70)"
  ink-white-60: "rgba(255,255,255,0.60)"
  ink-white-50: "rgba(255,255,255,0.50)"
  ink-white-45: "rgba(255,255,255,0.45)"
  ink-white-40: "rgba(255,255,255,0.40)"
  ink-white-30: "rgba(255,255,255,0.30)"
  ink-white-25: "rgba(255,255,255,0.25)"
  chrome-white-15: "rgba(255,255,255,0.15)"
  hairline-white-10: "rgba(255,255,255,0.10)"
  scrollbar-white-22: "rgba(255,255,255,0.22)"
  watermark-mauve: "#8E7F94"
typography:
  hero-display:
    fontFamily: "'Space Mono', monospace"
    fontSize: "clamp(40px, 10vw, 100px)"
    fontWeight: 300
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  metrics-display:
    fontFamily: "'Space Mono', monospace"
    fontSize: "clamp(48px, 10vw, 96px)"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "-0.04em"
  technology-headline:
    fontFamily: "'Space Mono', monospace"
    fontSize: "clamp(36px, 8vw, 72px)"
    fontWeight: 300
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  architecture-headline:
    fontFamily: "'Space Mono', monospace"
    fontSize: "clamp(28px, 6vw, 56px)"
    fontWeight: 300
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  cinematic-statement:
    fontFamily: "'Space Mono', monospace"
    fontSize: "22px (base) / 30px (sm) / 36px (md) / 42px (lg)"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "-0.02em"
  body:
    fontFamily: "'Space Mono', monospace"
    fontSize: "12px–17px"
    fontWeight: 400
    lineHeight: "relaxed (1.6)"
  label:
    fontFamily: "'Space Mono', monospace"
    fontSize: "12px–15px"
    fontWeight: 400
    letterSpacing: "0.15em–0.2em"
    fontFeature: "uppercase"
  watermark:
    fontFamily: "'Anton SC', sans-serif"
    fontSize: "clamp(120px, 30vw, 521px)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-4px"
rounded:
  chrome: "14px"
  chrome-compact: "10px"
  chrome-inner: "11px"
  chrome-inner-compact: "8px"
  pill: "9999px"
  row: "8px"
spacing:
  nav-height: "80px"
  capsule-h: "48px"
  capsule-h-compact: "36px"
  capsule-open-w: "290px"
  download-h: "48px"
  download-h-compact: "36px"
components:
  nav-capsule-closed:
    backgroundColor: "{colors.chrome-white-15}"
    rounded: "{rounded.chrome}"
    height: "{spacing.capsule-h}"
    width: "{spacing.capsule-h}"
  nav-capsule-open:
    backgroundColor: "{colors.chrome-white-15}"
    rounded: "{rounded.chrome}"
    height: "{spacing.capsule-h}"
    width: "{spacing.capsule-open-w}"
  download-pill:
    backgroundColor: "{colors.ink-white}"
    textColor: "#000000"
    rounded: "{rounded.pill}"
    height: "{spacing.download-h}"
    padding: "0 24px"
  download-pill-hover:
    backgroundColor: "#e2e2e6"
    textColor: "#000000"
    rounded: "{rounded.pill}"
  architecture-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink-white}"
    rounded: "{rounded.row}"
    height: "72px"
    padding: "0 24px"
---

# Design System: SynapseX

## Overview

**Creative North Star: "The Instrument That Answers Back"**

SynapseX's landing page is built as a single dark instrument panel: pure black holds still under five real product videos, and the only things drawn in front of them are white type, white-glass chrome, and one oversized decorative wordmark. Nothing on the page competes with footage for color — there is no second hue anywhere in the shipped build, confirmed by direct inspection of every stylesheet and section. The system is spare on purpose: Space Mono, at whatever weight and slant a moment calls for, is the single typographic voice for every word a visitor reads, so headline, specification, and caption all sound like the same instrument.

This is a first-and-only-surface world — there is no incumbent system to reconcile against. Every rule below is read directly off `src/App.tsx` and its six sections as shipped, not off the direction contract's intentions. Where the brief specified a device (the mouse/touch-scrubbed hero, the 4-fold mark, the Anton SC watermark), the shipped code is the record; this file exists to keep future work on this project inside what actually built, not what was proposed.

Two decisions recorded here are inherited constraints, not open questions: three pinned text-alpha steps read below WCAG AA on pure black, and two eyebrow-style labels exist in a system whose craft floor would otherwise prohibit that device. Both are documented in `PRODUCT.md` as user-confirmed; this file carries them forward as constraints future surfaces on this project must respect, not defects to silently fix.

**Key Characteristics:**
- True black ground, zero second hue — video supplies all color and light
- One typeface (Space Mono, all weights/styles) for every word; one decorative display face (Anton SC) used exactly once
- White-glass capsule chrome (15% white, blurred, 14px radii) with no borders; 1px 10%-white hairlines for structural rows
- A single reusable scrim system (bottom / even / edges) that keeps text legible over unpredictable footage without ever using a hard vignette
- Motion answers the visitor: entrance is held and staged, not autoplayed at them, and the hero literally responds to pointer/touch input

## Colors

Black and white only, at exact alpha steps; the single hue exception is a one-time decorative device, not a reusable token.

### Primary
- **Ground Black** (`#000000`): the page background throughout — `html, body` and every section root (`bg-black`). Never a near-black or tinted dark; every section confirmed pure `#000`.
- **Ink White** (`#FFFFFF`): full-strength text — hero/metrics/technology/architecture headline numerals and words, nav wordmark, layer names, download-pill label on hover state text color.

### Neutral (white at alpha)
- **Ink White /85** (`rgba(255,255,255,0.85)`): nav link default text color, and the focus-visible outline color. The highest-contrast secondary text in the system.
- **Ink White /70** (`rgba(255,255,255,0.70)`): footer wordmark lockup.
- **Ink White /60** (`rgba(255,255,255,0.60)`): hero descriptive paragraph.
- **Ink White /50** (`rgba(255,255,255,0.50)`): Technology section's supporting paragraph.
- **Ink White /45** (`rgba(255,255,255,0.45)`): Architecture section's body paragraph.
- **Ink White /40** (`rgba(255,255,255,0.40)`) — *sub-AA, pinned, user-confirmed*: Metrics eyebrow ("Performance Metrics") and value labels, Technology capability descriptions, Architecture eyebrow ("Architecture"), Footer body copy. Measures 3.66:1 on pure black — below the 4.5:1 AA floor. Kept as specified; see PRODUCT.md's accepted-shortfall record.
- **Ink White /30** (`rgba(255,255,255,0.30)`) — *sub-AA, pinned, user-confirmed*: Architecture layer index labels ("Layer 1/2/3"). Measures 2.47:1.
- **Ink White /25** (`rgba(255,255,255,0.25)`) — *sub-AA, pinned, user-confirmed*: footer copyright line. Measures 2.02:1, the lowest-contrast text on the page.
- **Chrome White /15** (`rgba(255,255,255,0.15)`) + `backdrop-blur-md`: the fill for every nav capsule (logo pill, hamburger capsule).
- **Hairline White /10** (`rgba(255,255,255,0.10)`): 1px borders on the Architecture layer rows — the system's one bordered component.
- **Scrollbar White /22** (`rgba(255,255,255,0.22)`, hover `/38`): the custom scrollbar thumb; the only chrome element with a hover-brighten step recorded outside the nav.

### Named Rules
**The One Light Source Rule.** Every color a visitor sees beyond black and white comes from the video underneath, never from a UI fill. No accent hue, gradient brand color, or tinted surface exists anywhere in the shipped code.

**The Watermark Exception.** The Anton SC watermark's `radial-gradient(circle, rgba(142,127,148,0) 0%, #8E7F94 70%)` text-clip is the one non-black/white color value in the entire system. It is a one-time decorative device for the single 521px "Transcendence" watermark — not a reusable token, and not a precedent for introducing a second hue elsewhere.

## Typography

**Body/Display/Label Font:** Space Mono (400/700, upright and italic) — the sole typeface for every Tailwind `fontFamily` key that renders visible text (`sans`, `serif`, `mono` all resolve to it; `display` is wired to Anton SC but reaches the page through exactly one inline style, not a reusable class).
**Decorative Font:** Anton SC — one use only, the hero's background watermark.

**Character:** A single fixed-width voice carries headline, body, and label alike, so specifications read with the same weight as claims — reinforcing the product-principle that "specification is the proof." Numerals and prose share the same typeface deliberately; there is no display serif or humanist sans anywhere to soften it.

### Hierarchy
- **Hero Display** (weight 300, `clamp(40px,10vw,100px)`, leading 0.95, tracking -0.03em): "Brain / And Body" and "One / Network," the two hero headline stacks.
- **Metrics Display** (weight 300, `clamp(48px,10vw,96px)`, leading 1, tracking -0.04em): the three published metric values (2.4ms / 99.7% / 140B).
- **Technology Headline** (weight 300, `clamp(36px,8vw,72px)`, leading 0.95, tracking -0.03em): "Adaptive / Intelligence."
- **Architecture Headline** (weight 300, `clamp(28px,6vw,56px)`, leading 1.15, tracking -0.02em): "Three layers. Zero friction."
- **Cinematic Statement** (weight 400, 22px→42px across breakpoints, leading 1.35, tracking -0.02em): the single long-form paragraph, tilted in 3D as the visitor scrolls.
- **Body** (weight 400, 12–17px, relaxed leading): hero/technology/architecture supporting paragraphs, footer copy, capability descriptions.
- **Label** (weight 400, 12–15px, tracking 0.15em–0.2em, uppercase): "Performance Metrics," "Architecture," and the layer index labels — the system's only uppercase/tracked text.
- **Watermark** (Anton SC, weight 400, `clamp(120px,30vw,521px)`, tracking -4px, uppercase): "Transcendence," bled behind the hero once.

### Named Rules
**The One Voice Rule.** Every word a visitor reads — from hero headline to footer copyright — is set in Space Mono. No second text face is introduced for hierarchy; hierarchy comes from size, weight, and alpha only.
**The Once Rule.** Anton SC exists in the codebase for exactly one purpose: the hero watermark. It is never a candidate for headlines, labels, or any future component.

## Layout

Full-bleed, single-column sections stacked in fixed order (Hero → Cinematic → Metrics → Technology → Architecture → Footer), each its own `h-screen`/`min-h-screen` black stage. No shared grid container; each section sets its own `max-w` (Metrics/Architecture cap around `max-w-6xl`/`max-w-3xl`, Cinematic at `max-w-5xl`) and its own responsive padding scale (`px-6 sm:px-12 md:px-16` pattern repeated with section-appropriate steps). The nav is the one persistent element: `fixed`, 80px tall, present over every section. Responsive behavior is breakpoint-driven at Tailwind's default `sm`/`md` steps — the nav swaps from a two-pill desktop layout to a single-row mobile layout with a distinct compact capsule scale (36px vs. 48px height, 10px vs. 14px radius) rather than reflowing the desktop version.

## Elevation & Depth

Flat by construction — there is no shadow vocabulary. Depth over unpredictable video footage is conveyed entirely by the **Scrim system**: layered black gradients placed between the video and the content, tuned per section to where that section's content actually sits, rather than a single global vignette. This is the one system-level pattern this build adds beyond the pinned brief, and it is load-bearing for every below-fold section.

### Named Rules
**The Scrim, Not Shadow Rule.** Legibility over video is won with a gradient scrim keyed to content position, never with a text-shadow-as-crutch or a drop shadow on chrome. (The Cinematic paragraph's soft `text-shadow: 0 2px 20px rgba(0,0,0,0.55)` is a narrow exception for a single centered line over full-strength footage, not a general text-shadow policy.)

## Shapes

Two form languages, cleanly separated by role. **Chrome** (nav capsules, download pill) is soft: 14px radii on desktop capsules (10px at the mobile compact scale, 11px/8px on their inner hamburger sub-capsule), full-pill (`rounded-full`) on the download button — always white-glass fill, never a border. **Structure** (the Architecture layer rows) is a single hairline: `rounded-lg` (8px) with a 1px `white/10` border on bare black, no fill. No other radius or border value recurs; sections themselves are unrounded full-bleed rectangles.

## Components

### Navigation
Two-tier capsule nav, fixed 80px, opacity-fades in with the 800ms entrance hold. Logo capsule (SynapseXLogo mark + wordmark) sits beside a second capsule that springs its width between 48px and 290px (`stiffness 350, damping 28`) to reveal nav links; the trigger is a SquashHamburger (three bars, outer two rotate 45°/-45° into a cross while the middle bar scales to 0, `spring stiffness 300, damping 20`). Nav links use ScrambleText on hover. The download control — the only white-filled object on the page — is a white pill (`bg-white`, black text, `rounded-full`), springs to 1.03 scale and `#e2e2e6` on hover (`stiffness 400, damping 26`), and is deliberately inert: it announces "Not Yet Available" via `aria-live` rather than navigating to a fabricated destination. Mobile collapses to a single row with a compact 36px capsule scale; the logo capsule width-collapses to 0 when the menu opens rather than sitting beside it.

### SynapseXLogo (signature component)
One SVG path (`QUADRANT`) repeated at 0°/90°/180°/270° rotation — a genuinely 4-fold rotationally symmetric mark, not a decorative flourish. `currentColor` fill so it inherits the white-at-alpha context it's placed in (full white in nav, `/70` in the footer).

### Scrim (signature component)
Three placement variants, each a layered `linear-gradient` tuned to where that section's content sits, not a single reusable vignette:
- **bottom**: content is bottom-anchored (Hero) — gradient darkens from 88% at the bottom edge to transparent by 72%.
- **even**: content is vertically centered (Cinematic, Metrics) — two-sided band, 76% dark from 18–82% of the frame, lighter at both edges.
- **edges**: content is banked top and bottom (Technology) — dark at both edges, a transparent window in the middle.

### ScrambleIn / ScrambleText (signature components)
Two related but distinct scramble mechanics, both performing the product's own "filter noise into signal" operation on the page's type. **ScrambleIn** is a one-shot entrance reveal (hero headlines only): resolves left-to-right out of random characters at a fixed frame rate (25ms/frame, staggered start at 200/500/700/1000ms per line). **ScrambleText** is a hover-driven dissolve/resolve (nav links, download label): scrambles on hover-enter, restores instantly on hover-leave. Both fall back to plain, immediately-rendered text under reduced motion — a manual flatten, since both sit on `setInterval`, outside `MotionConfig`'s reach.

### SwipeCue (signature component)
Touch-only discoverability affordance for the hero's scrub interaction: a `lucide-react` `MoveHorizontal` glyph that drifts left-right once, appears 1400ms after entrance, and self-retires on the visitor's first touch (or after 4500ms unattended). Rendered only when `useHasTouch` is true; not present on pointer devices, where the mouse-scrub interaction is self-evident.

### BackgroundVideo (signature component)
The decorative full-bleed video contract used by every section but the hero: `poster` set to the section's extracted frame-0 still, `preload="metadata"` by default (hero overrides to `auto` since it's first paint), `autoPlay + loop + muted + playsInline`, and a reduced-motion contract that pauses playback and holds the poster frame instead of looping footage.

### Hero scrub surface
Not a conventional component but the system's signature interaction: `useScrubbedVideo` drives a paused video's `currentTime` from horizontal pointer delta (desktop) or horizontal touch-drag delta (mobile, vertical drag is treated as scroll intent and ignored), chaining seeks through the `seeked` event so rapid movement doesn't drop frames.

## Do's and Don'ts

### Do:
- **Do** keep every color on the page either pure black, white-at-alpha, or footage — no accent hue, ever.
- **Do** set all visible text in Space Mono; reserve Anton SC for the one existing watermark instance only.
- **Do** scrim video before laying text over it, and pick the scrim variant (bottom/even/edges) by where that section's content actually sits.
- **Do** build chrome as blurred white-glass capsules (15% white, 14px radii, no border); reserve hairline borders (white/10) for structural list rows only.
- **Do** give any Motion-driven entrance/hover animation a reduced-motion fallback; for scroll-linked (`useTransform`/`useMotionTemplate`) or interval-driven (scramble, video loop) effects that sit outside `MotionConfig`, flatten them manually — `MotionConfig reducedMotion="user"` alone will not reach them.

### Don't:
- **Don't** introduce a second hue, gradient brand color, or tinted surface anywhere on this project. Video is the only light source, by design invariant, not by omission.
- **Don't** treat the pinned sub-AA text alphas (`/40`, `/30`, `/25`) as a pattern to extend. They are a user-confirmed, accepted shortfall on specific pinned labels (recorded in PRODUCT.md) — not a house convention for future secondary text. New secondary text should default to `/45` or higher unless a future decision explicitly re-pins it.
- **Don't** canonize the two eyebrow-style labels ("Performance Metrics," "Architecture") or the glyph icons (`bi-apple` on the download control, `lucide` `MoveHorizontal` on the swipe cue) as reusable design-system devices. All four are brief-pinned, single-instance uses on this surface; a craft floor without this specific brief pin would refuse kickers/eyebrows and glyph icons, and future surfaces on this project should not inherit them as a default pattern.
- **Don't** add a drop shadow or hard offset to any chrome element. Depth here is scrim-and-blur, never a cast shadow.
