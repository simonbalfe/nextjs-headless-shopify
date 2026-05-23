import { Breadcrumbs } from '@/components/breadcrumbs'
import { ProductCard } from '@/components/product-card'
import { listCollections, listProducts } from '@/lib/shopify'
import { site } from '@/lib/site'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Shop all',
  description: `Every product in the ${site.name} catalog. Kitchen, living, and bath, in one place.`,
  alternates: { canonical: '/shop' },
}

export default async function ShopPage() {
  const [products, collections] = await Promise.all([listProducts(), listCollections()])

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'All products',
    numberOfItems: products.length,
    itemListElement: products.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${site.url}/products/${p.handle}`,
      name: p.title,
    })),
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires raw script content
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <Breadcrumbs
        items={[
          { name: 'Home', href: '/' },
          { name: 'Shop', href: '/shop' },
        ]}
      />

      <header className="mt-6">
        <h1 className="text-4xl font-semibold tracking-tight">All products</h1>
        <p className="mt-2 text-zinc-600">
          {products.length} products across {collections.length} categories.
        </p>
      </header>

      <nav aria-label="Categories" className="mt-6 flex flex-wrap gap-2">
        {collections.map((c) => (
          <a
            key={c.handle}
            href={`/shop/${c.handle}`}
            className="rounded-full border border-zinc-300 px-3 py-1 text-sm text-zinc-700 hover:border-zinc-500"
          >
            {c.title}
          </a>
        ))}
      </nav>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.handle} product={p} />
        ))}
      </div>
    </div>
  )
}
