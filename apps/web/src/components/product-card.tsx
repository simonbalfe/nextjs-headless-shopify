import type { StorefrontProduct } from '@/lib/shopify'
import { site } from '@/lib/site'
import Link from 'next/link'

export function ProductCard({ product }: { product: StorefrontProduct }) {
  return (
    <Link href={`/products/${product.handle}`} className="group block">
      <div className="relative aspect-square w-full overflow-hidden rounded-md bg-zinc-100">
        {!product.availableForSale && (
          <span className="absolute left-2 top-2 rounded bg-zinc-900/80 px-2 py-0.5 text-xs text-white">
            Out of stock
          </span>
        )}
      </div>
      <div className="mt-3 text-sm font-medium text-zinc-900 group-hover:underline">
        {product.title}
      </div>
      <div className="text-sm text-zinc-600">
        {site.currencySymbol}
        {product.priceRange.minVariantPrice.amount}
      </div>
    </Link>
  )
}
