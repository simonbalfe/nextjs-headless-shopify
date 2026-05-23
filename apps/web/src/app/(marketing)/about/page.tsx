import { Breadcrumbs } from '@/components/breadcrumbs'
import { site } from '@/lib/site'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
  description: `About ${site.name}: a small home goods store focused on durability, design, and price.`,
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <Breadcrumbs
        items={[
          { name: 'Home', href: '/' },
          { name: 'About', href: '/about' },
        ]}
      />
      <h1 className="mt-6 text-4xl font-semibold tracking-tight">About {site.name}</h1>
      <div className="mt-6 space-y-5 text-zinc-700 leading-relaxed">
        <p>
          {site.name} is a small home goods store. We sell kitchen, living, and bath essentials
          chosen for durability, design, and price.
        </p>
        <p>
          The catalog is small on purpose. Every product earns its spot by being used in our own
          homes for at least three months before it ships. If something does not make the cut, it
          does not get added just to round out the page.
        </p>
        <p>
          Orders ship within one business day. Returns are free for 30 days, on any product, in any
          condition.
        </p>
      </div>
    </div>
  )
}
