/**
 * Headless Storefront API client.
 *
 * In production this would call the Shopify Storefront GraphQL API at
 *   https://{shop}.myshopify.com/api/2024-10/graphql.json
 *
 * For the demo, it returns static fixtures shaped like the Storefront API
 * response so all page components stay identical when wired to real Shopify.
 */
import {
  type Category,
  type Product,
  categories,
  getCategory,
  getProduct,
  getProductsByCategory,
  products,
} from '@/content/products'
import { site } from '@/lib/site'

export type StorefrontImage = {
  url: string
  altText: string
  width: number
  height: number
}

export type StorefrontMoney = {
  amount: string
  currencyCode: string
}

export type StorefrontProduct = {
  id: string
  handle: string
  title: string
  description: string
  vendor: string
  productType: string
  availableForSale: boolean
  featuredImage: StorefrontImage
  priceRange: {
    minVariantPrice: StorefrontMoney
    maxVariantPrice: StorefrontMoney
  }
  tags: string[]
}

export type StorefrontCollection = {
  id: string
  handle: string
  title: string
  description: string
  productsCount: number
}

function toMoney(amount: number): StorefrontMoney {
  return { amount: amount.toFixed(2), currencyCode: site.currency }
}

function placeholderImage(handle: string): StorefrontImage {
  return {
    url: `${site.url}/images/products/${handle}.jpg`,
    altText: handle.replace(/-/g, ' '),
    width: 1200,
    height: 1200,
  }
}

function toStorefrontProduct(p: Product): StorefrontProduct {
  return {
    id: `gid://shopify/Product/${p.slug}`,
    handle: p.slug,
    title: p.name,
    description: p.description,
    vendor: site.name,
    productType: p.category,
    availableForSale: p.inStock,
    featuredImage: placeholderImage(p.slug),
    priceRange: {
      minVariantPrice: toMoney(p.price),
      maxVariantPrice: toMoney(p.price),
    },
    tags: [p.material.toLowerCase()],
  }
}

function toStorefrontCollection(c: {
  slug: Category
  label: string
  description: string
}): StorefrontCollection {
  return {
    id: `gid://shopify/Collection/${c.slug}`,
    handle: c.slug,
    title: c.label,
    description: c.description,
    productsCount: getProductsByCategory(c.slug).length,
  }
}

export async function listProducts(): Promise<StorefrontProduct[]> {
  return products.map(toStorefrontProduct)
}

export async function getProductByHandle(handle: string): Promise<StorefrontProduct | null> {
  const p = getProduct(handle)
  return p ? toStorefrontProduct(p) : null
}

export async function listCollections(): Promise<StorefrontCollection[]> {
  return categories.map(toStorefrontCollection)
}

export async function getCollectionByHandle(
  handle: string,
): Promise<{ collection: StorefrontCollection; products: StorefrontProduct[] } | null> {
  const c = getCategory(handle)
  if (!c) return null
  return {
    collection: toStorefrontCollection(c),
    products: getProductsByCategory(c.slug).map(toStorefrontProduct),
  }
}

export async function getRelatedProducts(handle: string, limit = 3): Promise<StorefrontProduct[]> {
  const p = getProduct(handle)
  if (!p) return []
  return getProductsByCategory(p.category)
    .filter((r) => r.slug !== handle)
    .slice(0, limit)
    .map(toStorefrontProduct)
}
