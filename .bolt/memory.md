# Project memory

## Product intent & audience

- SpareLink AI: hackathon prototype for Problem Statement 2, "The Missing Spare Part."
- Connects factories needing spare parts with stocking suppliers; AI-assisted part search plus a sourcing request/enquiry/quote workflow.
- Audiences: demo judges (hackathon), three roles — factory, supplier, admin — plus a public landing page.

## Brand personality & voice

- Practical, trustworthy industrial tone with "AI-powered" positioning; landing page tells a problem/solution story with feature grid and demo credentials.
- Copy is honest about being a local demo (sessions are local-only).

## Visual design & UX direction

- Zero-build static SPA: `index.html` (marketing) → `app.html` (workspace); `css/base.css` (design system) + `css/app.css` (workspace), breakpoints 1080/980/860/680/560px.
- Hash-based routing (`js/app.js`) with role-specific sidebar, notification bell/popover, boot overlay, request-detail timeline (Open → Responded → Quoted → Fulfilled).
- Polish implemented: staggered fade/slide entrance animations on page transitions, landing cards, and search-result cards; hover lift + deeper shadow on interactive cards; animated scale/fade notification popover; three-dot AI typing indicator; print-friendly "Save as PDF" sourcing-request view via browser Print dialog; global `prefers-reduced-motion` respect.
- Responsive: AI chat height relaxes on tablet/mobile; hero metrics 2×2 grid + full-width hero buttons on small phones; tightened padding; secondary titles hidden on tiny screens; demo credential buttons stack vertically.
- AI-reply animation timing slightly extended so the typing indicator reads naturally in demos.

## Decisions, constraints & rationale

- Do not rebuild app code; preserve existing demo credentials, seed data, and business logic; no paid APIs or runtime dependencies. Work delivered in small verified batches with syntax checks after each. User instruction: no further code changes until preview works (now resolved).
- Vanilla JS with `window.SL` global namespace; script load order: seed data → store → AI → UI helpers → five view files → app shell. No framework/npm/bundler.
- Persistence: `js/lib/store.js` simulates a database in localStorage (tables: accounts with SHA-256-hashed passwords, suppliers, inventory, requests, enquiries, notifications, search_logs); seeds Nagpur supplier/inventory demo data on first run. Intentionally not Supabase.
- "AI" is deterministic on-device matching in `js/lib/ai.js` (parses category, model code, dimensions, brand, quantity, urgency; scores inventory; Exact vs Alternative with reasons/cautions). No external API; keep offline/deterministic.
- Refresh-on-focus sync: workspace re-renders when the tab regains focus; skipped while a form field is focused or a dialog is open.
- Demo-only role switching: sidebar "Demo tools" section with one-click Factory/Supplier/Admin switches, labelled "DEMO ONLY".
- Print/PDF: dedicated letterhead-style print document (buyer details, priority, timeline status, supplier quotes) triggered from request-detail; screen rendering untouched; one print host element in `app.html`.
- **Preview fix (done):** app had no package.json/build step, so Bolt preview showed "No preview available." Added a minimal package.json defining a dev command using Vite as a pure static file server (multi-page: `index.html` at root, `app.html` at `/app.html`), plus Vite config; installed locally as dev-only. Test build verified both pages/assets resolve. App code untouched; Vite serves files as-is.
- Verify via code tracing only — visual click-through not possible in this environment; live visual verification pending user confirmation.
- Preserve authentication structure and hashed-password storage in store.js; no plaintext secrets in code or memory.

## Open questions & assumptions

- Awaiting user visual confirmation of: preview panel now serving correctly, entrance/hover animations, popover animation, typing indicator, demo-tools switching, print/PDF output quality, small-screen layouts.
- Assumption: localStorage-only remains fine for the hackathon; refresh-on-focus sync works within one browser profile only (intentional).
- Assumption: existing breakpoints are intentional; responsive fixes are incremental, not structural.
- Vite introduced as dev-only tooling for the preview; confirm user is comfortable with it (previously stated "no dependencies" — rationale: preview panel requires a startable server definition). `package-lock.json` now exists as a side effect of installing Vite; earlier note about deleting a stray lockfile is superseded.