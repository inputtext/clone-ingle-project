# Civic / Signal

A citizen-first smart-city complaint platform concept.

## Current phase: landing page

This repository contains an original React landing page. The hero places an interactive HTML/CSS laptop mockup at the centre of the page. Its demo workspace uses a near-black civic operations interface and lets visitors switch between Overview, Reports, Insights, and Activity views. The dashboard includes illustrative complaint totals, recent reports, a multi-series trend graph, category bars, an activity feed, and a severity gauge. A custom animated WebGL shader paints a live blue, violet, and cyan gradient behind the black glass surfaces.

The dashboard shown inside the laptop is illustrative sample data only: it is not live municipal information and is not connected to a backend. Citizen authentication, complaint submission, admin operations, notifications, and live tracking are planned for later phases and are not connected yet.

## Stack

- React + Vite
- HTML5 and CSS3
- GSAP + ScrollTrigger
- Lenis smooth scrolling
- Custom WebGL fragment shader for animated ambient gradients
- Lucide React icons
- Sora typography (one consistent sans-serif family)
- Black glass surfaces with 5–10% gradient bleed-through

## Run locally

\`\`\`bash
npm install
npm run dev
\`\`\`

Production build:

\`\`\`bash
npm run build
npm run preview
\`\`\`

## Landing page sections

- Centered hero with a CSS-built laptop and a real HTML dashboard preview
- Civic issue categories
- Three-step reporting journey
- Citizen complaint tracking preview
- Citizen and municipal team introductions

## Product ideas

Feature direction is informed by the separate reference project's civic capabilities: photo-assisted reporting, suggested issue category and severity, reference IDs, complaint status history, rejection reasons, citizen notifications, complaint filtering, operational analytics, and an optional citizen assistant.

This repository has its own visual design, typography, React implementation, and frontend architecture. No source code, templates, fonts, brand assets, or page layout are copied from the reference project.

## Background treatment

The original ambient glow is replaced by a pitch-black base with a custom WebGL pixel-matrix effect. Sparse purple pixel columns fall at varied speeds, with brighter violet leading pixels and a CSS pixel-grid fallback when WebGL is unavailable. The effect respects reduced-motion preferences and sits behind all content.


## Motion system

- Lenis provides smooth wheel scrolling.
- Lenis is advanced by the GSAP ticker so ScrollTrigger stays synchronised.
- GSAP animates the hero, dashboard entry, chart drawing, data bars, severity gauge, and scroll-revealed sections.
- Animation and smooth-scroll behavior respect the user's reduced-motion preference.
