# Rare & Decided

A small web app with three parts:

1. **Poll** (`/`) — asks visitors how they like their steak cooked and their political affiliation. Anonymous; no accounts, names, or emails.
2. **Results** (`/results`) — a live cross-tab of doneness × affiliation, plus an overall breakdown.
3. **Steak house directory** (`/directory`) — a browsable list of restaurants with paid placement tiers (`/submit` lets owners apply), built to monetize.

Built with Next.js 16 (App Router) and Neon serverless Postgres. No native binaries, so it deploys cleanly to Vercel.

---

## How it works

- `app/` — pages and API routes (App Router).
  - `app/page.js` — the survey.
  - `app/results/page.js` — results dashboard.
  - `app/directory/page.js` — public directory.
  - `app/submit/page.js` — owner listing form with plan selection.
  - `app/api/*` — JSON endpoints for responses, results, and listings.
- `lib/db.js` — Neon SQL client.
- `lib/constants.js` — the answer options and the directory pricing plans (edit these to change wording or prices).
- `scripts/setup-db.mjs` — creates the tables and seeds sample steak houses.

Data model: two tables. `responses` (doneness, party, timestamp) and `listings` (restaurant info, `tier`, `status`). New listings arrive as `status = 'pending'` so nothing goes public until you approve it.

---

## Run it locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Get a free Postgres database from [Neon](https://neon.tech) (or Supabase / Vercel Postgres). Copy the two connection strings into `.env`:
   ```
   DATABASE_URL="postgresql://...-pooler...neon.tech/...?sslmode=require"
   DIRECT_URL="postgresql://...neon.tech/...?sslmode=require"
   ```
   (See `.env.example`.)

3. Create the tables and seed sample data:
   ```bash
   npm run db:setup
   ```

4. Start the dev server:
   ```bash
   npm run dev
   ```
   Open http://localhost:3000.

---

## Deploy to Vercel

1. Push this folder to a new GitHub repository.
2. Go to [vercel.com](https://vercel.com), **Add New → Project**, and import the repo.
3. Under **Environment Variables**, add `DATABASE_URL` and `DIRECT_URL` (the same Neon values from your `.env`).
4. Click **Deploy**.
5. After the first deploy, create the tables once. Either:
   - Run `npm run db:setup` locally (it points at the same Neon DB), **or**
   - Paste the SQL from `scripts/setup-db.mjs` into Neon's SQL editor.

That's it — your site is live on a `*.vercel.app` URL. Add a custom domain in Vercel's dashboard when ready.

> Tip: Neon has a free tier that's plenty for launch. The Neon serverless driver talks to it over HTTP, which is why this works on Vercel's serverless functions without connection-pool headaches.

---

## Approving and managing listings

Submitted listings sit at `status = 'pending'`. To approve one, run this in Neon's SQL editor (replace the id):

```sql
UPDATE listings SET status = 'approved' WHERE id = 'THE_ID';
```

To change a tier (e.g. after a customer pays for Featured):

```sql
UPDATE listings SET tier = 'featured' WHERE id = 'THE_ID';
```

A simple admin page is a good next step (see below).

---

## Monetization

Three tiers are defined in `lib/constants.js` (`LISTING_PLANS`):

- **Standard** — free, basic listing.
- **Featured** — paid, pinned above standard with a booking link.
- **Sponsored** — paid, top of the directory and promoted on the results page.

The form already captures the chosen tier. To actually charge:

1. Add [Stripe](https://stripe.com) (Payment Links are the fastest start — no code).
2. On submit for a paid tier, send the owner a Stripe Payment Link.
3. Use a Stripe webhook to set the listing's `status` to `approved` once payment succeeds.

Other revenue paths: affiliate links via OpenTable/Resy on the booking buttons, and display sponsorship on the results page.

---

## Good next steps

- **Admin page** to approve/reject listings without touching SQL.
- **Stripe** integration for self-serve paid listings.
- **Rate limiting / basic abuse protection** on the vote endpoint (e.g. one vote per session, or a simple captcha) so results aren't easily skewed.
- **A real privacy review** before promoting to EU/UK or California audiences — political opinion is a special category under GDPR.

---

## A note on the data

The correlation shown on the results page is a fun hook, not research. Responses are self-selected and unrepresentative. Don't present the numbers as a scientific finding.
