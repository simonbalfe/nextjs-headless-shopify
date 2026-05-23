# nextjs-headless-shopify

A headless Shopify-style storefront boilerplate. Next.js 16 App Router, fully statically generated, SEO-optimised for ecommerce, deployable to Cloudflare Workers via OpenNext.

The Storefront API is wired through a thin `lib/shopify.ts` layer that today returns static fixtures shaped exactly like the Shopify Storefront GraphQL response. Swapping the fixtures for real GraphQL fetches gets you a production headless store with the same page components.

## Stack

- Next.js 16 (App Router, React 19, static export-friendly)
- OpenNext + Cloudflare Workers
- Better-Auth (account routes are pre-wired for customer login)
- Drizzle ORM (Postgres via Hyperdrive)
- Tailwind v4
- Turborepo + pnpm workspaces

## What's in

- Marketing home (`/`) with `WebSite` + `OnlineStore` JSON-LD and a `SearchAction` (Google sitelinks searchbox)
- Collection landing pages (`/shop`, `/shop/[category]`) with `ItemList` JSON-LD
- Product detail pages (`/products/[handle]`) with full `Product` schema: offers, price, currency, availability, brand, sku, condition
- pSEO buying guides (`/best/[category]/[budget]`) generated from a synthetic data table (category × budget = 9 pages out of the box). `ItemList` + `FAQPage` schema, internal linking to siblings.
- Editorial blog (`/blog`, `/blog/[slug]`) with `Article` schema and breadcrumbs
- `BreadcrumbList` JSON-LD on every deep page via `<Breadcrumbs />`
- `sitemap.xml` (Next.js native) listing static + product + collection + article + pSEO URLs, with image entries for products
- `robots.txt` (Next.js native) with `/dashboard`, `/login`, `/signup`, `/search` excluded
- `metadataBase`, canonical, OpenGraph, Twitter card defaults via `app/layout.tsx`
- `generateStaticParams` + `dynamicParams = false` on all dynamic routes for fully static builds
- Account routes from the original auth boilerplate (`/login`, `/signup`, `/dashboard`) kept under the auth segment

## Out

Cart, checkout (would live behind Shopify Storefront API mutations), payments, search index (the `/search` page is a basic in-memory filter for the demo), localisation/hreflang, reviews, customer accounts beyond auth scaffolding.

## Layout

```
apps/web                       Next.js app (only deployable)
  src/app/(marketing)          public storefront pages
    page.tsx                   home
    shop/                      collection index + [category]
    products/[slug]            product detail
    best/[category]/[budget]   pSEO buying guides
    blog/                      editorial blog
    about/, search/
  src/app/dashboard            protected customer area
  src/app/api/auth             Better-Auth handlers
  src/lib/shopify.ts           Storefront-API-shaped data layer (swap fixtures for GraphQL)
  src/lib/site.ts              brand + URL constants
  src/content/products.ts      static catalog
  src/content/articles.ts      blog posts
  src/content/pseo.ts          pSEO generator (synthetic combinatorial data)
  src/components               site-header, site-footer, breadcrumbs, product-card
packages/db                    Drizzle schema + Hyperdrive client (kept for accounts)
packages/auth                  Better-Auth config (kept for accounts)
```

## Setup

```bash
pnpm install
cp .env.example .env
# set DATABASE_URL and BETTER_AUTH_SECRET (use `openssl rand -base64 32`)
# optionally set NEXT_PUBLIC_SITE_URL for absolute canonical/JSON-LD URLs
pnpm db:push
pnpm dev
```

App runs at <http://localhost:3000>.

## Swap fixtures for real Shopify

In `apps/web/src/lib/shopify.ts`, replace the body of `listProducts`, `getProductByHandle`, `listCollections`, `getCollectionByHandle`, and `getRelatedProducts` with `fetch` calls against `https://{shop}.myshopify.com/api/2024-10/graphql.json` using the `X-Shopify-Storefront-Access-Token` header. The page components do not need to change — they consume the existing `StorefrontProduct` / `StorefrontCollection` shapes.

For pSEO, the synthetic generator in `apps/web/src/content/pseo.ts` is a placeholder. In production, replace it with a CMS fetch (Contentful, Sanity, Storyblok) keyed by `[category, budget]` or write the same combinations to JSON via an LLM batch job.

## Deploy

1. Create a Postgres DB, put the connection string in `.env` as `DATABASE_URL`.
2. Create a Hyperdrive binding (only needed for account routes; skip if you remove auth):
   ```
   pnpm --filter @repo/web exec wrangler hyperdrive create nextjs-headless-shopify-db \
     --connection-string="$DATABASE_URL"
   ```
3. Paste the returned ID into `apps/web/wrangler.jsonc` under `hyperdrive[0].id`.
4. Upload secrets:
   ```
   pnpm --filter @repo/web exec wrangler secret bulk ../../.env
   ```
5. Deploy:
   ```
   pnpm deploy
   ```

## Technical SEO checklist that ships with the boilerplate

- [x] Per-page canonical URLs (`alternates.canonical`)
- [x] `metadataBase` set from `NEXT_PUBLIC_SITE_URL`
- [x] OpenGraph + Twitter card defaults, overridden per page
- [x] `Product`, `Offer`, `ItemList`, `FAQPage`, `Article`, `BreadcrumbList`, `WebSite` (with `SearchAction`), `OnlineStore` JSON-LD
- [x] `sitemap.xml` with product image entries
- [x] `robots.txt` with private routes disallowed
- [x] Static generation for all SEO surfaces (`generateStaticParams` + `dynamicParams = false`)
- [x] Breadcrumb navigation on every deep page (visible + structured)
- [x] Out-of-stock products keep their page and update `availability` in the offer schema
- [x] Related products (internal linking) on every product page
- [x] Internal link blocks between sibling pSEO pages
