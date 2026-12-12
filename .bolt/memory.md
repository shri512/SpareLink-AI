# Project memory

## Product intent & audience

- SpareLink AI: hackathon prototype for Problem Statement 2, "The Missing Spare Part."
- Connects factories that need spare parts with suppliers who stock them; includes an AI-assisted part search and a sourcing request/enquiry/quote workflow.
- Audiences: demo judges (hackathon), with three roles — factory, supplier, admin — plus a public landing page.

## Brand personality & voice

- Practical, trustworthy industrial-tone product with an "AI-powered" positioning; landing page tells a problem/solution story with feature grid and demo credentials.
- Product copy is honest about being a local demo (sessions are local-only).

## Visual design & UX direction

- Zero-build static SPA: `index.html` (marketing) → `app.html` (workspace); `css/base.css` (design system) + `css/app.css` (workspace), breakpoints at 1080/980/860/680/560px.
- Layout: hash-based routing (`js/app.js`) with role-specific sidebar, notification bell/popover, boot overlay, request-detail timeline (Open → Responded → Quoted → Fulfilled).
- Known polish gaps: little entrance animation (staggered fade/slide-ins suggested for cards, results, page transitions), no hover lift/shadow on result cards, instant-opening notification popover, AI chat fixed ~520px height, two-column splits and landing hero/credential cards cramped below 560px.

## Decisions, constraints & rationale

- No rebuild from scratch; existing working functionality must not change; no changes until user approves suggested improvements (analysis-first request).
- Vanilla JS with a `window.SL` global namespace; scripts load in dependency order: seed data → store → AI → UI helpers → five view files → app shell. No framework, no npm, no bundler — stray `package-lock.json` exists without `package.json`; npm errors are harmless, deletable.
- Persistence: `js/lib/store.js` simulates a database in localStorage (tables: accounts with SHA-256-hashed passwords, suppliers, inventory, requests, enquiries, notifications, search_logs); seeds Nagpur supplier/inventory demo data on first run. Keep as-is — intentionally not Supabase.
- Demo credentials exist for factory and supplier accounts (securely hashed in store); do not change demo credentials.
- "AI" is deterministic on-device matching in `js/lib/ai.js`: parses free text (category, model code, dimensions, brand, quantity, urgency), scores inventory, splits results into Exact vs Alternative with reasons/cautions; no external API. Keep offline/deterministic.
- Demo workflow verified end-to-end via code tracing and JS syntax checks (all 11 files pass): factory login → search → send request (writes request, per-supplier enquiries, notifications) → supplier login (new-badge + notification) → quote (updates enquiry/request to "quoted", notifies factory) → factory sees quote in request-detail panel. No dead ends.
- Could not visually click through in preview environment; live visual verification pending user confirmation.
- Preserve authentication structure and hashed-password storage in store.js; no plaintext secrets in code or memory.

## Open questions & assumptions

- Awaiting user approval on suggested improvements: entrance/hover animations, popover transitions, small-screen tightening of AI chat and split layouts, "AI is thinking…" typing indicator, same-browser refresh-on-focus for live demo sync, PDF export/print for sourcing requests, "Switch to supplier demo" shortcut in empty state, lockfile cleanup.
- Assumption: app will remain localStorage-based for the hackathon; no backend migration planned.
- Assumption: current breakpoints are intentional; responsive fixes should be incremental, not structural.