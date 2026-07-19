# Vintorex Digital Solution — Platform

A unified MERN platform for Vintorex Digital Solution: a public marketing website,
an authenticated CRM / lead-generation portal, and a shared REST API.

> **Stack notes**
> - Web: **Next.js 16** (App Router) + **Tailwind v4** + **framer-motion** + **lenis** (Apple-style smooth scroll).
> - API: **Node.js + Express** + **MongoDB (Mongoose)** + **Zod** validation, **JWT** auth, **helmet** + **express-rate-limit**.
> - Brand: primary `rgb(77, 10, 164)`; contact details carried over from vintorex.com.

This repo currently contains the **web app (root)** and the **API server (`/server`)**.
The mobile app (`/mobile`) and `/shared` packages are scaffolded in the spec and are
the next milestone.

---

## Monorepo layout

```
vintorex-full-stack/        # Next.js 16 web app (public site + CRM portal UI)
├── src/
│   ├── app/                # routes: /, /services, /portfolio, /blog, /about, /contact, /crm/leads
│   ├── components/         # SiteHeader, SiteFooter, LeadForm, NewsletterSignup, Reveal, SmoothScroll, CrmLeadsClient
│   └── lib/constants.ts   # brand + services + nav (single source of truth)
├── server/                 # Express + MongoDB API (see server/README below)
└── README.md
```

## Quick start

### 1. API server
```bash
cd server
cp .env.example .env        # fill MONGODB_URI, JWT secrets
npm install
npm run seed               # optional: seed admin/sales + sample leads
npm run dev                # listens on :4000
npm test                   # runs tests/api.test.mjs against in-memory MongoDB
```

### 2. Web app
```bash
cp .env.example .env.local # set NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api
npm install
npm run dev                # http://localhost:3000
```

### 3. Try the end-to-end flow
1. Open `http://localhost:3000/contact` and submit the lead form.
2. Open `http://localhost:3000/crm/leads`, sign in
   (`admin@vintorex.com` / `Vintorex@123` after seeding), and see the lead appear
   with an auto-calculated score and stage control.

---

## API contract (Express)

Base: `http://localhost:4000/api`

| Method | Path | Auth | Description |
|---|---|---|---|
| `POST` | `/leads` | public | Capture a lead (website/ads/newsletter). Auto-scores + round-robin assigns. Fires automation. |
| `GET` | `/leads` | CRM | List leads (filter `status`, `assignedTo`, `search`; paginate). |
| `GET` | `/leads/pipeline` | CRM | Group-by-stage aggregation for kanban/funnel. |
| `GET`/`PATCH`/`DELETE` | `/leads/:id` | CRM/admin | Lead detail / update stage / delete. |
| `POST`/`GET`/`GET`/`PATCH`/`DELETE` | `/deals` (+`/pipeline`) | CRM | Deal pipeline CRUD + forecast. |
| `POST`/`GET`/`GET`/`PATCH`/`DELETE` | `/crm/companies`, `/crm/contacts` | CRM | Companies & contacts (people). |
| `POST`/`GET`/`GET`/`PATCH`/`DELETE` | `/activities`, `/tasks` | CRM | Activity timeline + tasks/reminders. |
| `POST`/`GET`/`GET`/`PATCH`/`DELETE` | `/campaigns` (+`/roi`) | CRM | Campaigns + attributed ROI. |
| `POST`/`GET`/`GET`/`PATCH`/`DELETE` | `/projects` (+`/milestones`) | CRM | Client delivery projects + milestones. |
| `POST`/`GET`/`GET`/`PATCH`/`DELETE` | `/invoices` (+`/payments`) | admin | Invoices + payment recording → status recompute. |
| `GET`/`PATCH` | `/notifications`, `/unread-count`, `/read-all` | auth | In-app notifications. |
| `GET`/`POST`/`GET`/`PATCH`/`DELETE` | `/users` | admin | User & role management. |
| `GET`/`POST`/`GET`/`PATCH`/`DELETE` | `/forms`, `/forms/:slug/submit` | CRM/public | Dynamic form builder + public lead capture. |
| `GET` | `/reports`, `/reports/conversion`, `/revenue`, `/leaderboard`, `/activity` | CRM | Analytics endpoints. |
| `GET` | `/dashboard` | auth | Role-aware overview (counts, funnel, revenue, tasks due). |
| `POST` | `/auth/register` | public | Register user. |
| `POST` | `/auth/login` | public | Login → `{ accessToken, refreshToken, user }`. |
| `GET`  | `/auth/me` | auth | Current user. |

**Lead scoring** (`server/src/services/leadScoring.js`): base + phone/company/budget/source
quality bonuses, clamped 0–100. **Assignment**: round-robin across active `sales` reps.
**Automation** (`server/src/services/automation.js`): on lead create → welcome + assignment
notification + SLA reminder task; scheduled jobs enforce contact SLA and auto-close stale leads.

CRM roles (RBAC): `super_admin`, `admin`, `sales`, `support`, `client`.

### Admin dashboard (web, MUI)
`/crm` is a protected portal (MUI AppBar + persistent Drawer) with login gating:
- **Dashboard** (`/crm`): stat cards, lead funnel (BarChart), source breakdown, tasks-due, revenue.
- **Leads** (`/crm/leads`): table, stage select, score chips, "New lead" dialog.
- **Deals / Companies / Tasks / Campaigns / Projects / Invoices**: list views wired to the API.

Seed logins: `admin@vintorex.com` / `Vintorex@123` (super_admin).

---

## Roadmap (from the master spec)

- [x] Complete CRM backend: leads, deals, contacts/companies, activities, tasks, campaigns+ROI, projects, invoices+payments, notifications, users, forms, reports, dashboard, automation
- [x] Public site: Home, Services, Portfolio, About, Blog, Contact + newsletter capture
- [x] End-to-end lead capture → CRM list with stage moves
- [x] Admin dashboard (MUI) with analytics
- [ ] `/mobile` React Native app (shared API)
- [ ] `/shared` TS types + Zod schemas shared across web/mobile
- [ ] Meta/Google Ads lead sync, email/SMS/WhatsApp, payments gateway, push notifications
- [ ] CI/CD (GitHub Actions), Docker, production deploy + app-store packages
