# Vintorex API Server

Express + MongoDB (Mongoose) REST API powering the web and (future) mobile apps.

## Structure
```
src/
├── config/      db.js, jwt.js, constants.js (roles, stages, scoring weights)
├── models/      User, Lead, Deal, Activity, Campaign
├── controllers/ authController, leadController
├── routes/      auth.js, leads.js
├── services/    leadScoring.js (score + round-robin assign)
├── middlewares/ auth.js (JWT + RBAC), errorHandler.js (incl. Zod 400)
├── server.js    app + helmet/cors/rate-limit; exports `app` for tests
└── seed.js      seeds super_admin, sales rep, campaign + sample leads
```

## Scripts
- `npm run dev` — watch mode
- `npm start` — production
- `npm run seed` — seed demo data (login `admin@vintorex.com` / `Vintorex@123`)
- `npm test` — API smoke test against in-memory MongoDB (`tests/api.test.mjs`)

## Env
Copy `.env.example` → `.env`. Required: `MONGODB_URI`, `JWT_ACCESS_SECRET`,
`JWT_REFRESH_SECRET`. See `.env.example` for all integration keys (SendGrid, Twilio, Meta, Stripe, Firebase).

## Quick start
Local MongoDB:
`Set-Location 'C:\Users\HP\.vscode\Github\vintorex-full-stack\server'; Remove-Item Env:MONGODB_URI -ErrorAction SilentlyContinue; npm run start`

Atlas MongoDB:
`Set-Location 'C:\Users\HP\.vscode\Github\vintorex-full-stack\server'; Remove-Item Env:MONGODB_URI -ErrorAction SilentlyContinue; $env:MONGODB_URI='mongodb+srv://admin_db_user:e9N8Ch7nTGpGHYnB@vintorex-full-stack.c5nnp0r.mongodb.net/'; npm run start`

## Startup note
- If `MONGODB_URI` points to a local MongoDB instance, run the API against that database directly.
- If you want to use Atlas, set `MONGODB_URI` to the Atlas connection string in `.env` and restart the server.
- Shell-level `MONGODB_URI` overrides can mask the `.env` value, so remove any stale session variable before starting the server if you switch between local Mongo and Atlas.
