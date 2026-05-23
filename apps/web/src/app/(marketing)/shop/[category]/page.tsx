import { Breadcrumbs } from '@/components/breadcrumbs'
import { ProductCard } from '@/components/product-card'
import { categories } from '@/content/products'
import { getCollectionByHandle } from '@/lib/shopify'
import { site } from '@/lib/site'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

type Params = { category: string }

export const dynamicParams = false

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category } = await params
  const data = await getCollectionByHandle(category)
  if (!data) return {}
  const canonical = `/shop/${category}`
  return {
    title: `${data.collection.title} — Shop`,
    description: data.collection.description,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      title: `${data.collection.title} — ${site.name}`,
      description: data.collection.description,
      url: canonical,
    },
  }
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const { category } = await params
  const data = await getCollectionByHandle(category)
  if (!data) notFound()

  const { collection, products } = data

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: collection.title,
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
          { name: collection.title, href: `/shop/${collection.handle}` },
        ]}
      />

      <header className="mt-6">
        <h1 className="text-4xl font-semibold tracking-tight">{collection.title}</h1>
        <p className="mt-2 max-w-2xl text-zinc-600">{collection.description}</p>
      </header>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.handle} product={p} />
        ))}
      </div>
    </div>
  )
}
