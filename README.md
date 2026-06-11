# Mo-Omnitech Hub

Marketing site for Mo-Omnitech — design, development, and automation services.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

### Dashboard (recommended)

1. Import the repository in [Vercel](https://vercel.com).
2. Set **Root Directory** to `Moomnitech` if the repo root is `Mo-Omnitech`.
3. Framework preset: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

### CLI

```bash
npx vercel login
npx vercel --prod
```

`vercel.json` includes SPA rewrites so React Router paths work on refresh.

### Environment variables

Copy `.env.example` to `.env` for local development.

| Variable | Required | Notes |
|----------|----------|-------|
| `VITE_WEB3FORMS_ACCESS_KEY` | No (post-launch) | Contact form falls back to `mailto:projects@moomnitech.com` when unset |

**Post-deploy Web3Forms setup:**

1. Deploy the site first (mailto + WhatsApp work without the key).
2. Create a form at [web3forms.com](https://web3forms.com) with domain `www.moomnitech.com`.
3. Add `VITE_WEB3FORMS_ACCESS_KEY` in Vercel → Project → Settings → Environment Variables.
4. Redeploy.

## Regenerating public assets

Requires Google Chrome and network access. A fresh clone needs these assets before images render.

```bash
npm run capture:product-screenshots
npm run capture:product-logos
npm run capture:client-logos
```

Expected `public/` layout after generation:

| Path | Source |
|------|--------|
| `public/favicon.png` | Add manually |
| `public/brand/moomnitech-mark.png` | Add manually |
| `public/products/*.png` | `capture:product-screenshots`, `capture:product-logos` |
| `public/clients/*-logo.png` | `capture:client-logos` |
