# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion. Pinned by the user in the original brief, including exact dependency versions (`framer-motion ^12.40.0`, `lucide-react ^0.344.0`, `react ^18.3.1`, `react-dom ^18.3.1`). No router, no state library, no backend — single-page app.

## Users

Visitors evaluating SynapseX as a neural-AI interface product. They arrive from a link with no prior context and decide, inside one scroll, whether this is a serious piece of engineering or a concept render. They are technically literate and read specifications as proof.

## Product Purpose

SynapseX is a neural-AI interface: it maps neural pathways, cognitive load, and physiological states into a single adaptive intelligence layer. This surface is its public landing page — the first and only page. Success is a visitor who understands what the product does, believes it is real, and reaches the download action.

## Positioning

Built at the intersection of neuroscience and artificial intelligence. The mechanism a neighboring product could not truthfully copy: SynapseX translates synaptic activity into computational intelligence continuously, filtering biological noise into actionable cognitive patterns and reconstructing internal state as a dynamic neural map.

## Operating Context

The product learns a user's neural baseline within 72 hours, after which cognitive states are mapped, predicted, and optimized in real time. It ships as a downloadable client (Apple platform indicated by the download affordance).

## Capabilities and Constraints

Confirmed capabilities, stated as product facts on the surface:

- Cortical Mapping — real-time spatial reconstruction of active neural regions
- Signal Isolation — separates cognitive intent from biological noise
- State Prediction — anticipates cognitive transitions before they occur
- Loop Feedback — closed-loop adjustment based on outcome correlation
- Three-layer architecture: Capture (sensor, raw bioelectric signals) → Process (isolates intent) → Interface (structured output to any connected system)

Published metrics: 2.4ms synaptic latency, 99.7% signal accuracy, 140B neural parameters.

Undecided / deliberately absent:

- No App Store URL exists yet. The download control is inert by the user's decision; do not fabricate a destination.
- No pricing, customer, press, or testimonial material exists. Do not invent any.

## Brand Commitments

Binding constraints the user pinned in the brief:

- Name: SynapseX. Footer entity: SynapseX Labs.
- Black ground, white text, throughout.
- Typeface: Space Mono (400/700, upright and italic) for all text — every Tailwind `fontFamily` key is overridden to it. Anton SC appears only as the oversized background watermark.
- Five specific CloudFront video backgrounds, used in a fixed order and role.
- Bootstrap Icons, used solely for the Apple glyph in the download control.
- The custom 4-fold rotationally symmetric SynapseX mark (exact SVG path pinned).
- Copy throughout is pinned verbatim by the brief.

## Evidence on Hand

Five CloudFront-hosted video assets (hero, cinematic, metrics, technology, footer) supplied by the user as real product assets. No logos beyond the specified SVG mark, no photography, no customer proof. The metrics and capability claims above come from the user's brief and are treated as product truth.

## Product Principles

1. Specification is the proof. Numbers, layer names, and latencies carry belief here; adjectives do not.
2. The motion is the product demo. A page about signal responding to input must itself respond to input.
3. Black is structural, not stylistic. Video is the only light source; chrome never competes with it.
4. Claim nothing the product has not been stated to do. No invented destinations, prices, or customers.

## Accessibility & Inclusion

No standard was specified by the user. Baseline obligations apply: the mouse-scrub hero must have a touch equivalent (confirmed: horizontal touch-drag), video backgrounds are decorative and must not carry meaning, and text over video must hold contrast.

**Known, accepted shortfall — pinned text alpha on black.** The brief pins `text-white/40`, `text-white/30`, and `text-white/25` for several secondary labels ("Performance Metrics", "Architecture", the layer index labels, and the footer copyright line). Measured against pure black at their shipped sizes, these read 3.66:1, 2.47:1, and 2.02:1 — all below the WCAG AA body-text floor of 4.5:1, and no change of ground reaches it without changing the pinned alpha itself. Implemented as specified rather than silently overridden; flagged here as the user's call, not a defect to fix without asking.
