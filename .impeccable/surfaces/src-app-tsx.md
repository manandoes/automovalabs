---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: ["src/index.css"]
---

# Surface: SynapseX landing page (single page, `src/App.tsx`)

Scope: the entire public site. One route, six stacked sections plus fixed nav.
Visitor mode: **Persuade**.

Audience: technically literate visitors evaluating a neural-AI interface cold, from a link.
Action: understand the mechanism, believe it is real engineering, reach the Download control.
Proof: published metrics (2.4ms / 99.7% / 140B), named capabilities, the three-layer architecture, and five real product video assets.
Constraints: every value in this brief is pinned by the user's original request — copy, fonts, video URLs, class strings, timings, easing curves, breakpoint behavior. Deviation is failure, not taste.

## Direction contract

THESIS: A neural interface page whose first viewport does not play at the visitor — it answers them. Horizontal mouse movement scrubs the hero footage frame by frame, so the page demonstrates signal-in/state-out before a single claim is read. It refuses the category default: the autoplaying dark-tech hero with a centered headline, a gradient CTA, and a row of feature cards underneath.

OWN-WORLD: Pure black (#000) ground, white text, no second hue anywhere — video is the only source of color and light on the page. Space Mono at every weight for all text, so specifications, headings, and prose share one measured voice; Anton SC appears exactly once, as a 521px watermark bled behind the hero at 10% opacity through a radial-gradient mask. Chrome is white-at-15% blur capsules with 14px radii, never borders. Structure surfaces (architecture layer rows) are 1px white-at-10% hairlines on bare black. Recognizable with all content removed by: capsule nav, full-bleed video, hairline rows, and a 4-fold rotationally symmetric mark.

STORY: The visitor moves the mouse and the footage moves with them — this thing reads input. They read Brain / And Body / One / Network resolving character by character out of noise, which is the product's own filtering operation performed on the page's own type. Scrolling, they get the mechanism in one long paragraph tilted back in 3D space, then the numbers, then the four capabilities, then the three-layer architecture stated plainly on black. They leave knowing it captures, processes, and interfaces — and where Download is, because it has not moved from the top right since the first frame.

FIRST VIEWPORT: Full-bleed scrubbable video, paused at frame 0, under a 24px dot-grid at 5% and TRANSCENDENCE set enormous behind everything. Fixed 80px nav: logo capsule and a 48px capsule that springs open to 290px on click, top left; white pill Download button, top right. All hero content is pushed to the bottom edge by a flex spacer — h1 "Brain / And Body" bottom left at clamp(40px,10vw,100px) with the description paragraph beneath it, h1 "One / Network" bottom right, right-aligned. Everything fades up after an 800ms hold, the four headline lines scrambling in at 200/500/700/1000ms. Primary action: the Download pill, top right, the only white-filled object on the page.

FORM: Brief-pinned. The user supplied a complete specification — sections, copy, type scale, motion timings, and the five video assets — so the direction roll was not run; new-work.md's "a user- or brief-pinned direction beats the roll, always" governs. No concept seed key exists for this surface, and none should be invented. Mobile resolves the one gap the brief left open: horizontal touch-drag scrubs the hero exactly as the mouse does.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Confirmed decisions

- Mobile hero: horizontal touch-drag scrub, same delta logic as the mouse.
- Lenis: CSS utility classes only, no library — dependency list stays exactly as pinned.
- Download control: inert `<button>`. No App Store URL exists; do not fabricate one.

## Unresolved

- Real App Store destination for Download, when one exists.
