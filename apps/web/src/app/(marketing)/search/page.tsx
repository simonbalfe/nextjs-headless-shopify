import { Breadcrumbs } from '@/components/breadcrumbs'
import { ProductCard } from '@/components/product-card'
import { listProducts } from '@/lib/shopify'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Search',
  description: 'Search the catalog.',
  alternates: { canonical: '/search' },
  robots: { index: false, follow: true },
}

type SearchParams = { q?: string }

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const { q = '' } = await searchParams
  const all = await listProducts()
  const query = q.trim().toLowerCase()
  const results = query
    ? all.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.tags.some((t) => t.includes(query)),
      )
    : []

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs
        items={[
          { name: 'Home', href: '/' },
          { name: 'Search', href: '/search' },
        ]}
      />
      <h1 className="mt-6 text-3xl font-semibold tracking-tight">
        {query ? `Results for "${q}"` : 'Search'}
      </h1>
      <form action="/search" method="get" className="mt-6">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Search products"
          className="w-full max-w-md rounded-md border border-zinc-300 px-3 py-2 text-sm"
          aria-label="Search"
        />
      </form>

      {query && (
        <div className="mt-10">
          {results.length === 0 ? (
            <p className="text-zinc-600">No products matched. Try a broader term.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {results.map((p) => (
                <ProductCard key={p.handle} product={p} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
