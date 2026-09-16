# SynapseX

Single-page landing site for SynapseX, a neural-AI interface product.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build
```

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion. No router, no state library, no backend.

## Structure

```
src/
  App.tsx                    entrance timer, section order
  videos.ts                  the five CloudFront video URLs
  hooks/useScrubbedVideo.ts  pointer-driven video scrubbing
  components/
    Navbar.tsx               fixed nav, expanding menu capsule
    ScrambleIn.tsx           entrance reveal (resolves out of noise)
    ScrambleText.tsx         hover scramble for controls
    SquashHamburger.tsx      three bars that squash into a cross
    SynapseXLogo.tsx         the four-fold symmetric mark
    BackgroundVideo.tsx      autoplaying full-bleed footage
    Scrim.tsx                keeps text legible over the footage
  sections/                  Hero, Cinematic, Metrics, Technology, Architecture, Footer
```

## Notes

- **The hero video does not autoplay.** It holds frame zero and is scrubbed by horizontal pointer movement across the section — mouse on desktop, touch-drag on mobile. Seeks are chained through the `seeked` event because a browser mid-seek discards any `currentTime` written to it; movement arriving during a seek is accumulated and applied when the last one lands.
- **Type is Space Mono throughout.** Every Tailwind `fontFamily` key (`sans`, `serif`, `mono`) resolves to it. Anton SC is loaded for one thing only: the oversized `TRANSCENDENCE` watermark behind the hero.
- **Lenis is CSS-only.** `index.css` carries the `.lenis` utility classes, but the library is not installed and scrolling is native. Adding `lenis` and initializing it is all that is needed to make them live.
- **The Download button is inert.** No App Store URL exists yet; wire its `href` when one does.

## Design record

`PRODUCT.md` holds durable product truth. `DESIGN.md` holds the visual system. `.impeccable/surfaces/src-app-tsx.md` holds this surface's direction contract.
