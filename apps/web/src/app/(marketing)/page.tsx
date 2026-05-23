import { listCollections, listProducts } from '@/lib/shopify'
import { site } from '@/lib/site'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
  alternates: { canonical: '/' },
}

export default async function HomePage() {
  const [collections, allProducts] = await Promise.all([listCollections(), listProducts()])
  const featured = allProducts.slice(0, 4)

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: site.url,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${site.url}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  }

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'OnlineStore',
    name: site.name,
    url: site.url,
    logo: `${site.url}/logo.png`,
    sameAs: [`https://twitter.com/${site.twitter.replace('@', '')}`],
  }

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires raw script content
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires raw script content
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      <section className="border-b border-zinc-200 bg-gradient-to-b from-white to-zinc-50">
        <div className="mx-auto max-w-6xl px-4 py-24 text-center">
          <h1 className="mx-auto max-w-3xl text-balance text-5xl font-semibold tracking-tight text-zinc-900">
            Considered home goods, shipped fast
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-zinc-600">
            {site.description}
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link
              href="/shop"
              className="rounded-md bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
            >
              Shop everything
            </Link>
            <Link
              href="/blog"
              className="rounded-md border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Read buying guides
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl font-semibold tracking-tight">Shop by category</h2>
          <Link href="/shop" className="text-sm text-zinc-600 hover:text-zinc-900">
            View all →
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {collections.map((c) => (
            <Link
              key={c.handle}
              href={`/shop/${c.handle}`}
              className="group rounded-lg border border-zinc-200 bg-white p-6 transition hover:border-zinc-400"
            >
              <div className="text-xs uppercase tracking-wider text-zinc-500">
                {c.productsCount} products
              </div>
              <div className="mt-2 text-xl font-semibold text-zinc-900 group-hover:underline">
                {c.title}
              </div>
              <p className="mt-2 text-sm text-zinc-600">{c.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-semibold tracking-tight">Featured</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <Link key={p.handle} href={`/products/${p.handle}`} className="group block">
              <div className="aspect-square w-full overflow-hidden rounded-md bg-zinc-100" />
              <div className="mt-3 text-sm font-medium text-zinc-900 group-hover:underline">
                {p.title}
              </div>
              <div className="text-sm text-zinc-600">
                {site.currencySymbol}
                {p.priceRange.minVariantPrice.amount}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
