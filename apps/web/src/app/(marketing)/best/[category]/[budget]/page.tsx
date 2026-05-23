import { Breadcrumbs } from '@/components/breadcrumbs'
import type { Category } from '@/content/products'
import { categories } from '@/content/products'
import { type BudgetSlug, getPseoEntry, listPseoEntries } from '@/content/pseo'
import { site } from '@/lib/site'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

type Params = { category: string; budget: string }

export const dynamicParams = false

export function generateStaticParams() {
  return listPseoEntries().map((e) => ({ category: e.category, budget: e.budget }))
}

function parseParams(p: Params): { category: Category; budget: BudgetSlug } | null {
  const cat = categories.find((c) => c.slug === p.category)
  if (!cat) return null
  if (p.budget !== 'under-50' && p.budget !== 'under-100' && p.budget !== 'under-200') return null
  return { category: cat.slug, budget: p.budget }
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const resolved = await params
  const parsed = parseParams(resolved)
  if (!parsed) return {}
  const entry = getPseoEntry(parsed.category, parsed.budget)
  if (!entry) return {}
  const canonical = `/best/${entry.category}/${entry.budget}`
  const year = new Date().getFullYear()
  const title = `Best ${entry.categoryLabel} ${entry.budgetLabel} (${year})`
  const description = `${entry.picks.length} ${entry.categoryLabel} picks ${entry.budgetLabel}. Tested, not paid for.`
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { type: 'article', title, description, url: canonical },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export default async function PseoPage({ params }: { params: Promise<Params> }) {
  const resolved = await params
  const parsed = parseParams(resolved)
  if (!parsed) notFound()
  const entry = getPseoEntry(parsed.category, parsed.budget)
  if (!entry) notFound()

  const year = new Date().getFullYear()
  const title = `Best ${entry.categoryLabel} ${entry.budgetLabel} (${year})`

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: title,
    numberOfItems: entry.picks.length,
    itemListElement: entry.picks.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.name,
    })),
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: entry.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires raw script content
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires raw script content
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Breadcrumbs
        items={[
          { name: 'Home', href: '/' },
          { name: 'Guides', href: '/blog' },
          {
            name: `Best ${entry.categoryLabel} ${entry.budgetLabel}`,
            href: `/best/${entry.category}/${entry.budget}`,
          },
        ]}
      />

      <header className="mt-6">
        <h1 className="text-balance text-4xl font-semibold tracking-tight">{title}</h1>
        <div className="mt-4 space-y-4 text-zinc-700 leading-relaxed">
          {entry.intro.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: static content
            <p key={i}>{p}</p>
          ))}
        </div>
      </header>

      <section className="mt-12 space-y-6">
        {entry.picks.map((p, i) => (
          <article
            // biome-ignore lint/suspicious/noArrayIndexKey: static content
            key={i}
            className="rounded-lg border border-zinc-200 bg-white p-6"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-xl font-semibold text-zinc-900">
                {i + 1}. {p.name.charAt(0).toUpperCase() + p.name.slice(1)}
              </h2>
              <div className="shrink-0 text-zinc-600">
                {site.currencySymbol}
                {p.price}
              </div>
            </div>
            <p className="mt-2 text-sm text-zinc-600">{p.blurb}</p>
          </article>
        ))}
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Frequently asked</h2>
        <dl className="mt-6 space-y-6">
          {entry.faqs.map((f) => (
            <div key={f.q}>
              <dt className="font-medium text-zinc-900">{f.q}</dt>
              <dd className="mt-2 text-zinc-700">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-16 rounded-lg border border-zinc-200 bg-zinc-50 p-6">
        <div className="text-sm font-medium text-zinc-900">More buying guides</div>
        <ul className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
          {listPseoEntries()
            .filter((e) => e.category !== entry.category || e.budget !== entry.budget)
            .slice(0, 6)
            .map((e) => (
              <li key={`${e.category}-${e.budget}`}>
                <Link
                  href={`/best/${e.category}/${e.budget}`}
                  className="text-zinc-700 hover:text-zinc-900 hover:underline"
                >
                  Best {e.category} {e.budget.replace('-', ' ')}
                </Link>
              </li>
            ))}
        </ul>
      </section>
    </div>
  )
}
