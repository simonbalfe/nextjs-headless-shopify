import { site } from '@/lib/site'
import Link from 'next/link'

export type Crumb = { name: string; href: string }

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${site.url}${c.href}`,
    })),
  }
  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires raw script content
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-zinc-500">
        <ol className="flex flex-wrap items-center gap-1">
          {items.map((c, i) => {
            const isLast = i === items.length - 1
            return (
              <li key={c.href} className="flex items-center gap-1">
                {isLast ? (
                  <span aria-current="page" className="text-zinc-700">
                    {c.name}
                  </span>
                ) : (
                  <Link href={c.href} className="hover:text-zinc-700">
                    {c.name}
                  </Link>
                )}
                {!isLast && <span aria-hidden="true">/</span>}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
