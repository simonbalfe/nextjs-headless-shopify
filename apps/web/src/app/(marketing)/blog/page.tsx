import { Breadcrumbs } from '@/components/breadcrumbs'
import { articles } from '@/content/articles'
import { listPseoEntries } from '@/content/pseo'
import { site } from '@/lib/site'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Buying guides',
  description: `Practical buying guides for home goods, kitchen gear, and bath essentials from the ${site.name} team.`,
  alternates: { canonical: '/blog' },
}

export default function BlogIndexPage() {
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date))
  const guides = listPseoEntries()
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Breadcrumbs
        items={[
          { name: 'Home', href: '/' },
          { name: 'Guides', href: '/blog' },
        ]}
      />

      <header className="mt-6 mb-12">
        <h1 className="text-4xl font-semibold tracking-tight">Buying guides</h1>
        <p className="mt-2 text-zinc-600">
          Notes from the team on what to buy, how to choose, and what lasts.
        </p>
      </header>

      <ul className="space-y-10">
        {sorted.map((a) => (
          <li key={a.slug} className="border-b border-zinc-200 pb-10 last:border-0">
            <Link href={`/blog/${a.slug}`} className="group">
              <div className="text-xs uppercase tracking-wider text-zinc-500">
                <time dateTime={a.date}>
                  {new Date(a.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
                <span className="mx-2">·</span>
                <span>{a.readingMinutes} min read</span>
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 group-hover:text-zinc-700">
                {a.title}
              </h2>
              <p className="mt-2 text-zinc-600">{a.description}</p>
            </Link>
          </li>
        ))}
      </ul>

      <section className="mt-16 rounded-lg border border-zinc-200 bg-zinc-50 p-6">
        <h2 className="text-lg font-semibold tracking-tight">Best of, by budget</h2>
        <ul className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
          {guides.map((e) => (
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
