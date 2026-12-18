# ReviewUs

Google-style NFC review funnel for [reviewus.space](https://reviewus.space).

Configured businesses live under `/<slug>` (e.g. `/test`, `/hellfight`). Generic fallback: `/r/your-business`.

## Add a business

1. Add an entry in `src/lib/businesses.ts` (name, slug, tagline, logo, social links, theme, optional Google link / notify email / per-language `copy`).
2. Put assets in `public/businesses/<slug>/`.
3. Add `src/app/<slug>/page.tsx` that renders `<BusinessReviewPage slug="..." />` (same as `/test` and `/hellfight`).

```bash
npm install
npm run dev
```
