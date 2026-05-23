import { Breadcrumbs } from '@/components/breadcrumbs'
import { ProductCard } from '@/components/product-card'
import { categories, products } from '@/content/products'
import { getProductByHandle, getRelatedProducts } from '@/lib/shopify'
import { site } from '@/lib/site'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

type Params = { slug: string }

export const dynamicParams = false

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductByHandle(slug)
  if (!product) return {}
  const canonical = `/products/${slug}`
  return {
    title: product.title,
    description: product.description,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      title: `${product.title} — ${site.name}`,
      description: product.description,
      url: canonical,
      images: [
        {
          url: product.featuredImage.url,
          width: product.featuredImage.width,
          height: product.featuredImage.height,
          alt: product.featuredImage.altText,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: product.title,
      description: product.description,
      images: [product.featuredImage.url],
    },
  }
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const product = await getProductByHandle(slug)
  if (!product) notFound()
  const related = await getRelatedProducts(slug, 4)
  const category = categories.find((c) => c.slug === product.productType)

  const price = product.priceRange.minVariantPrice.amount
  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    sku: product.handle,
    mpn: product.handle,
    image: [product.featuredImage.url],
    brand: { '@type': 'Brand', name: site.name },
    category: category?.label ?? product.productType,
    offers: {
      '@type': 'Offer',
      url: `${site.url}/products/${product.handle}`,
      priceCurrency: product.priceRange.minVariantPrice.currencyCode,
      price,
      availability: product.availableForSale
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@type': 'Organization', name: site.name },
    },
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires raw script content
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <Breadcrumbs
        items={[
          { name: 'Home', href: '/' },
          { name: 'Shop', href: '/shop' },
          ...(category ? [{ name: category.label, href: `/shop/${category.slug}` }] : []),
          { name: product.title, href: `/products/${product.handle}` },
        ]}
      />

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="aspect-square w-full overflow-hidden rounded-md bg-zinc-100" />
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{product.title}</h1>
          <div className="mt-2 text-2xl text-zinc-900">
            {site.currencySymbol}
            {price}
          </div>
          <p className="mt-6 text-zinc-700 leading-relaxed">{product.description}</p>

          <dl className="mt-6 grid grid-cols-2 gap-y-2 text-sm">
            <dt className="text-zinc-500">Material</dt>
            <dd className="text-zinc-900">{product.tags[0]}</dd>
            <dt className="text-zinc-500">Category</dt>
            <dd className="text-zinc-900">{category?.label ?? product.productType}</dd>
            <dt className="text-zinc-500">Availability</dt>
            <dd className="text-zinc-900">
              {product.availableForSale ? 'In stock' : 'Out of stock'}
            </dd>
          </dl>

          <button
            type="button"
            disabled={!product.availableForSale}
            className="mt-8 w-full rounded-md bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-300"
          >
            {product.availableForSale ? 'Add to cart' : 'Notify me'}
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">You may also like</h2>
            {category && (
              <Link
                href={`/shop/${category.slug}`}
                className="text-sm text-zinc-600 hover:text-zinc-900"
              >
                View all {category.label.toLowerCase()} →
              </Link>
            )}
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.handle} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
