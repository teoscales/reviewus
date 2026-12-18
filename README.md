# ReviewUs

Google-style NFC review funnel for [reviewus.space](https://reviewus.space).

Configured businesses live under `/<slug>` (e.g. `/test`, `/hellfight`). Generic fallback: `/r/your-business`.

## Add a business

1. Add an entry in `src/lib/businesses.ts` (name, slug, tagline, logo, social links, theme, optional Google link / notify email / per-language `copy`).
2. Put assets in `public/businesses/<slug>/`.
3. Add `src/app/<slug>/page.tsx` that renders `<BusinessReviewPage slug="..." />` (same as `/test` and `/hellfight`).

## Admin (`/admin`)

Shared ReviewUs inbox for **all** business pages (`/hellfight`, `/podnik`, …). Credentials come **only** from environment variables — never commit them.

On Vercel (Production) set:

| Variable | Value |
|---|---|
| `ADMIN_USERNAME` | admin login name |
| `ADMIN_PASSWORD` | admin login password |
| `ADMIN_BUSINESS_SLUG` | leave empty / `all` for every business, or set a slug (e.g. `hellfight`) to lock the inbox to that page’s live stats |
| `ADMIN_SECRET` | any long random string (optional; falls back to other secrets) |

For Hell Fight production inbox (`/admin` → stats from `/hellfight`), set on Vercel:  
`ADMIN_USERNAME=hellfight`, `ADMIN_PASSWORD=hellfight12`, `ADMIN_BUSINESS_SLUG=hellfight`, then redeploy.

Locally, copy `.env.example` → `.env.local` and fill the same keys.

```bash
npm install
npm run dev
```
