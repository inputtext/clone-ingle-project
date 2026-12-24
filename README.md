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


## Functional prototype

The React app includes two local workspaces:
- Citizen: create an account, sign in, submit a photo complaint, receive a reference ID, view complaint history, track a report, and read status notifications.
- Municipal admin: review the complaint queue, search and filter reports, inspect details, update status to Pending / In Progress / Resolved / Rejected, provide a reason when rejecting, and review dashboard analytics.
- Built-in civic helper: answers common reporting and tracking questions from a local help guide.
- Demo data is seeded to make the admin dashboard and citizen demo usable immediately.

### Demo access
- Citizen: use **Continue as demo citizen** on the sign-in screen.
- Admin: open **For city teams** in the site navigation, then choose **Open demo admin workspace**.

### Storage and production boundary
This phase deliberately uses the existing React + Vite + browser APIs only. Accounts, complaint records, notifications and compressed photo previews are stored in this browser's localStorage; the signed-in demo session is stored in sessionStorage. The category/severity suggestion and civic helper are local rule-based helpers, not external AI. Changes do not sync across devices or browsers. This client-side prototype is not production authentication and should not be used for sensitive personal information. A trusted server/database, access controls, secure file storage, real AI service and email provider are still required for production deployment. No backend framework or additional frontend framework was added.


## Theme system

- A shared light/dark switch is available on the landing header, authentication screens, and citizen/admin workspaces.
- The selected mode is persisted in localStorage and restored before React paints to avoid a flash on reload.
- GSAP animates the theme icon and a restrained content settle when the user switches modes.
- Colour changes use short background, text, border and shadow transitions; layout and geometry are not animated.
- The laptop's embedded operations dashboard remains dark in light mode as a deliberate product-preview treatment.
- Respects `prefers-reduced-motion`.


### Demo entry and admin review
Both Citizen demo and Admin demo can now be selected from either portal sign-in screen. The admin overview includes an action-required complaint review panel with direct links to report details. The public landing header keeps its report CTA uncluttered; theme switching remains in the auth and signed-in workspaces.


## Experimental landing page branch

Branch: `feature/sentry-inspired-landing`

This branch replaces the public landing page with a Sentry-inspired civic product presentation while leaving the portal routes and local complaint prototype intact.

- A fixed black-to-electric-blue hero gradient (CSS only; no animated gradient or shader).
- Inline SVG isometric Civic / Signal platform artwork with location beacons and grid detailing.
- Pale editorial feature section with four custom line illustrations.
- A custom operations dashboard composition with illustrative report totals, activity chart, ward indicators, and priority digest.
- Responsive desktop, tablet, and mobile layouts.
- GSAP entrance and scroll reveals; Lenis remains the existing smooth-scroll engine.
- Existing Citizen/Admin routes, authentication prototype, report storage, notifications, and status workflow remain in place.

The chart and dashboard figures are illustrative preview data, not live municipal metrics. This branch has been source-checked against the repository files; a browser screenshot and production build have not yet been run in this environment.
