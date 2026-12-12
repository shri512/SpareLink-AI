# Project memory

## Product intent & audience

- SpareLink AI: hackathon prototype for Problem Statement 2, "The Missing Spare Part."
- Connects factories needing spare parts with stocking suppliers; AI-assisted part search plus a sourcing request/enquiry/quote workflow.
- Audiences: demo judges (hackathon), three roles — factory, supplier, admin — plus a public landing page.

## Brand personality & voice

- Practical, trustworthy industrial tone with "AI-powered" positioning; landing page tells a problem/solution story.
- Copy is honest about being a local demo (sessions are local-only).

## Visual design & UX direction

- Zero-build static SPA: `index.html` (marketing) → `app.html` (workspace); `css/base.css` (design system) + `css/app.css` (workspace), breakpoints 1080/980/860/680/560px.
- Hash-based routing (`js/app.js`) with role-specific sidebar, notification bell/popover, boot overlay, request-detail timeline (Open → Responded → Quoted → Fulfilled).
- Polish: staggered fade/slide entrances, hover lift + deeper shadow, animated popover, three-dot AI typing indicator, print-friendly "Save as PDF" view, global `prefers-reduced-motion` respect.
- Landing page now uses two interactive showcase templates (recent work):
  - **Rotating roadmap** ("One search bar across the city's spare-part network"): 5 clickable milestone nodes on a horizontal rail with filling track lines; detail panel with step counter (01/05), colored category tag, real-time progress bar; auto-rotates ~5s, but only while on-screen (IntersectionObserver-style visibility gating); manual controls (node click, Prev/Next, Pause/Resume). Demo-data notice + CTAs moved above it.
  - **Card deck** ("What is actually built in this MVP"): six playing-card-style feature cards with icon "suit" badge, corner pips, category footer, color-coded suits (blue/green/amber/red); fanned staggered entrance, tilted hover lift; Prev/Next + animated dots; 3/2/1 cards per page at desktop/tablet/phone, recalculated on resize.
- Responsive: AI chat height relaxes on smaller screens; hero metrics 2×2 grid on small phones; demo credential buttons stack vertically.
- All new landing templates respect `prefers-reduced-motion`; pacing/labels/per-page counts designed as one-line tweaks.

## Decisions, constraints & rationale

- Do not rebuild app code; preserve existing demo credentials, seed data, and business logic; no runtime dependencies or paid APIs. Work in small verified batches.
- Vanilla JS with `window.SL` global namespace; script load order: seed data → store → AI → UI helpers → five view files → app shell. No framework/npm/bundler at runtime.
- Persistence: `js/lib/store.js` simulates a database in localStorage (accounts with SHA-256-hashed passwords, suppliers, inventory, requests, enquiries, notifications, search_logs); seeds Nagpur demo data on first run. Intentionally not Supabase.
- "AI" is deterministic on-device matching in `js/lib/ai.js` (parses category, model code, dimensions, brand, quantity, urgency; scores inventory; Exact vs Alternative with reasons/cautions). Keep offline/deterministic.
- Refresh-on-focus sync: workspace re-renders on tab focus; skipped while a form field is focused or a dialog is open.
- Demo-only role switching: sidebar "Demo tools" section, labelled "DEMO ONLY".
- Print/PDF: letterhead-style print document via one print host element in `app.html`; screen rendering untouched.
- Preview fix (done): added minimal package.json + Vite config using Vite purely as a static file server (multi-page: root `index.html`, `/app.html`); Vite is dev-only tooling so the Bolt preview panel has a startable server. App code untouched. `package-lock.json` exists as a side effect.
- Before replacing landing-section markup, check that shared style classes aren't used elsewhere (verified for the roadmap work).
- Keep app workspace isolated from landing-page experiments; verify new landing scripts don't reach into app code.
- Preserve authentication structure and hashed-password storage; no plaintext secrets in code or memory.

## Open questions & assumptions

- Awaiting user visual confirmation of: preview serving correctly, the new roadmap rotation/pacing/labels, card deck pagination (cards per page), plus earlier items (animations, popover, typing indicator, demo-tools switching, print/PDF quality, small-screen layouts).
- User may want different rotation pacing, step labels, or cards-per-page — flagged as one-line tweaks.
- Assumption: localStorage-only remains fine for the hackathon; refresh-on-focus sync is single-browser-profile by design.
- Assumption: existing breakpoints are intentional; responsive changes are incremental.
- Confirm user is comfortable with Vite as dev-only tooling (rationale: preview panel requires a startable server definition).