# Kanak Silver & Gemstone

E-commerce storefront for 925 sterling silver and natural gemstone jewellery.

**Stack:** Next.js 16 (App Router, Cache Components, Turbopack) · React 19 · TypeScript · Tailwind CSS 4 · Supabase (Auth + Postgres) · Zustand (cart/wishlist) · deployed on Vercel.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional: the site runs on the built-in catalogue without it
npm run dev                  # http://localhost:3000
```

## What's included

| Area | Routes |
| --- | --- |
| Home | `/`: hero carousel, categories, bestsellers, gifting by budget, signature collections, shop by gemstone, occasions, him/her, testimonials, stores, USPs |
| Listing | `/collections/[slug]` (44 collections) with filters (price, type, gemstone, metal, style, occasion, gender), sort and load-more |
| Product | `/products/[slug]` with gallery and zoom, sizes and size guide, offers, pincode delivery check, buy now, details accordion, reviews, complete-the-look, similar, recently viewed |
| Cart & checkout | slide-out cart, `/cart`, `/checkout` (coupons, gift wrap, COD/UPI/card), `/order-confirmed` |
| Account | `/account/login`, `/account/signup`, `/account/reset`, `/account` (orders, addresses, profile), Google sign-in |
| Search | header live search plus `/search?q=` |
| Content | `/pages/*` (about, FAQ, contact, store locator, track order, gift cards, gift store, size guide, care, gemstone guide…), `/policies/*` |
| SEO | per-page metadata, Product JSON-LD, `sitemap.xml`, `robots.txt` |

## Connect Supabase

1. Create a project at supabase.com.
2. **SQL Editor** → run `supabase/schema.sql`, then `supabase/seed.sql` (123 starter products).
3. Copy the keys from **Project Settings → API** into `.env.local` (and into Vercel env vars):
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server only; used to save orders)
   - `NEXT_PUBLIC_SITE_URL` (your domain), `REVALIDATE_SECRET` (any random string)
4. **Authentication → URL Configuration**: set Site URL to your domain and add `https://YOUR_DOMAIN/auth/callback` to Redirect URLs.
5. Optional: **Authentication → Providers → Google** to turn on "Continue with Google".

Once the keys are set, products load from the `products` table (with a fallback to the local catalogue). Login, signup, the address book, orders, newsletter and contact form all go live.

### Product photos
Upload images to a public Storage bucket (for example `products`) and put their public URLs in `products.images` (first URL = main image). Until then, each product shows an illustrated render.

### Refresh the site after editing products
The catalogue is cached for an hour. To refresh straight away, call:

```bash
curl -X POST https://YOUR_DOMAIN/api/revalidate -H "x-revalidate-secret: $REVALIDATE_SECRET"
```

(You can also add this as a Supabase Database Webhook on the `products` table.)

## Deploy

**Vercel (recommended):** push to GitHub → import the repo at vercel.com/new → add the env vars → deploy. Add your domain under Project → Domains.

**GitHub Pages (static preview):** every push to `main` runs `.github/workflows/pages.yml`, which builds a static copy with `scripts/build-pages.mjs`. GitHub Pages has no server, so in this preview search runs in the browser, checkout makes a demo order, and API routes and the auth callback are left out. Build it locally with `BASE_PATH=/kanak-silver-gemstone node scripts/build-pages.mjs` (output in `out/`).

**Hostinger:** use a Node.js hosting plan (VPS or Cloud with Node), run `npm run build && npm start` behind their proxy. Shared/static hosting won't work, because auth, checkout and the API routes need a server.

## Before going live

- Connect a payment gateway (e.g. Razorpay) in `src/app/api/orders/route.ts` for UPI/card orders. COD works now.
- Replace placeholder store addresses, phone numbers and social links in `src/lib/site.ts` and `src/components/pages/StoreList.tsx`.
- Upload real product photos and descriptions, and review the policy texts in `src/lib/data/content.tsx`.
- Starter reviews and ratings are placeholders (`src/lib/reviews.ts`). Switch to the `reviews` table before launch.

## Useful scripts

- `npm run seed:sql`: regenerate `supabase/seed.sql` from `src/lib/data/products.ts`
- `npm run typecheck`, `npm run lint`, `npm run build`
