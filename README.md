# SpareLink AI — Industrial Spare Parts Marketplace (Nagpur)

Hackathon MVP: an AI-powered marketplace that finds nearby industrial spare-part inventory for
factories in the Nagpur–Butibori–MIHAN belt, distinguishes **exact matches** from **potential
alternatives**, and turns a part requirement into a tracked sourcing request in one flow.

> **Demo data notice.** All suppliers, stock quantities and prices are **simulated** Nagpur-area
> records — not live verified inventory. This is labelled throughout the UI. The database, AI
> matching engine, request workflow, quotes, notifications and dashboards are real and functional.

---

## Entry points

| Path | Purpose |
|---|---|
| `index.html` | Landing page — problem, solution, how matching works, demo logins |
| `app.html` | The application (routing via `#/…` hashes) |

### Demo logins (all passwords `demo1234`)

| Role | Email | What you see |
|---|---|---|
| Factory | `factory@demo.in` | Suryodaya Precision Components — search, compare, raise requests |
| Supplier | `supplier@demo.in` | Bharat Bearings — inventory desk, enquiries inbox, quoting |
| Admin | `admin@demo.in` | Network overview, demand signals, suppliers, accounts |

Also seeded: `navbharat@demo.in` (second factory) and one login per supplier
(`vid@supplier.demo.in`, `htm@supplier.demo.in`, `shp@…`, `mas@…`, `kew@…`, `wps@…`, `dmp@…`,
`npt@…`, `bsh@…`). Sign-up also works — it creates a real account row.

### Demo flow (2 minutes)

1. Sign in as **factory** → dashboard → **▶ Run urgent bearing demo**
   (or paste: *“Urgent — line is stopped. Need 4 nos of SKF 6205-2RS ball bearing, bore 25 mm…”*).
2. AI extracts category `Bearings`, code `6205-2RS`, brand `SKF`, bore `25 mm`, qty `4`, priority `urgent`.
3. Results split into **Exact matches** and **Potential alternatives**, each card showing *why* it matched,
   price, stock, distance, lead time and rating. Use filters (radius/condition/sort) and the map.
4. **+ Compare** up to 3 suppliers → side-by-side table → **Send enquiry**.
5. A `requests` row + `enquiries` rows + supplier `notifications` are written to the database.
6. Sign in as **supplier** → **Enquiries** → **Send quote** → the linked request and the buyer's
   notification update. Factory sees the quote on **Sourcing requests → request detail** timeline.

---

## Features built

1. **Landing page** — problem framing, solution, 5-step explainer, feature grid, demo credentials.
2. **Login + dashboards** — demo auth (SHA-256 hashed passwords, session in `localStorage`),
   factory/supplier/admin workspaces with role-based navigation.
3. **AI search** — free text, natural language, part/model number, and **photo upload** (filename-driven
   hint extraction; on-device only). Extracts category, model code, brand, bore/OD, HP/kW, rpm,
   quantity, urgency, area, plus a confidence score. Requirement can be **refined** field by field.
4. **Explainable matching** — deterministic weighted engine (`js/lib/ai.js`):
   category gate → model code (exact / same family) → dimensions → power rating → keyword coverage →
   stock & condition → proximity + supplier rating. Every result carries `reasons[]` and `cautions[]`.
   Confidence is banded so exact (71–97%) and alternative (34–68%) never overlap.
5. **Marketplace** — 55 part lines across 10 suppliers, searchable/filterable/sortable with paging.
6. **Urgent sourcing requests** — priority (critical/urgent/standard), quantity, needed-by, message,
   target supplier or broadcast to top-3 matches; status flow open → responded → quoted → fulfilled.
7. **AI assistant** — chat that re-parses requirements, explains matches, ranks who to contact first,
   discusses refurb risk, fitment checks and pricing. Seeded from your last search.
8. **Supplier inventory management** — add/edit/delete part lines, stock, price, lead time, status,
   CSV export. Changes are immediately searchable by the AI engine.
9. **Notifications & enquiries** — in-app channel is **genuinely delivered** (DB rows + trays with
   unread counts). Email/WhatsApp channel is recorded and labelled **simulated**.
10. **Admin dashboard** — marketplace value, request funnel, quote conversion, demand signal by
    searched category, enquiry delivery status, supplier coverage map, supplier/account directories.

**UI:** white/charcoal surfaces, deep-blue accents, Sora + Inter + IBM Plex Mono, responsive
grid down to phone width, interactive SVG corridor map of Nagpur, modal/compare/toast interactions.

---

## Data model (`.tables/schema.json`)

`accounts`, `suppliers`, `inventory`, `requests`, `enquiries`, `notifications`, `search_logs`.

Browser access is via the relative Table API (`tables/<name>`, `tables/<name>/<id>`).
Seeding is **idempotent per record key**: an interrupted or partially seeded database is repaired by
adding only missing records, never wiping or re-keying existing rows.

**Preview vs live:** the editor/preview store and the deployed Cloudflare D1 database are separate.
Deployed sites start empty; to copy editor rows into live D1, approve a
`HostedDbSyncFromPreview` run after a Hosted Deploy.

---

## Setup / run

Static site — no build step, no npm, no bundler.

1. Open `index.html` (landing) or `app.html` (app). Serve over HTTP(S) so the Table API is same-origin
   (the platform preview/deploy does this automatically).
2. First load seeds ~55 inventory rows, 10 suppliers, 13 accounts and 2 example requests.
   A boot overlay shows progress.
3. Use a demo login above, or create an account on the sign-in screen.

Files: `css/base.css` (landing/foundation), `css/app.css` (app shell, dashboards),
`js/data/seed.js` (simulated dataset), `js/lib/{store,ai,ui}.js`, `js/views/{auth,search,factory,supplier,admin,shared}.js`,
`js/app.js` (router/shell/notifications).

---

## Limitations (honest list)

- **No external LLM call.** Requirement extraction and matching are a deterministic on-device engine,
  chosen because no model API key/endpoint is available to this build and inventing a call would be a
  fake integration. It is explainable and fully offline; swapping in a hosted LLM later only requires
  replacing `SL.ai.parse` / `SL.ai.explain`.
- **Image search is not true vision.** The uploaded photo is read for filename hints only and never
  leaves the browser; the UI states this explicitly and lets you correct the extracted fields.
- **Authentication is demo-grade.** Passwords are hashed and stored in the `accounts` table and the
  session is in `localStorage`. Client-side code cannot enforce real access control — production use
  needs server-side auth plus Hosted Access Rules.
- **No real email / WhatsApp / SMS / Composio integration.** The in-app channel is real (database
  records and notification trays); other channels are marked `simulated` and never claim delivery.
- **All inventory is simulated.** Prices, stock and lead times are demo values, labelled in the UI.
- Payment, transport/logistics booking, GST invoicing and live stock sync are out of scope.
- Maps are a schematic SVG of the Nagpur corridors, not a tile-based geographic map.

---

## Recommended next steps

1. Wire a real LLM (Claude/Gemini/OpenAI) behind `SL.ai.parse` for messy free-text and true image
   part recognition, keeping the same structured output contract.
2. Publish a `/files/**` method rule + Hosted Deploy so part photos are stored as real uploads.
3. Add Hosted Access Rules (v2 method policy) so supplier writes are owner-only while GET stays public.
4. Supplier self-service stock sync (CSV/ERP webhook) and a real notification provider via Composio.
5. Escrow/RFQ comparison scoring for multi-supplier quotes, and per-request chat threads.
