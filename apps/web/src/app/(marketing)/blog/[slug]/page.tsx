import { Breadcrumbs } from '@/components/breadcrumbs'
import { articles } from '@/content/articles'
import { site } from '@/lib/site'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

type Params = { slug: string }

export const dynamicParams = false

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const article = articles.find((a) => a.slug === slug)
  if (!article) return {}
  const canonical = `/blog/${article.slug}`
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.description,
      url: canonical,
      publishedTime: article.date,
      authors: [article.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
    },
  }
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const article = articles.find((a) => a.slug === slug)
  if (!article) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    dateModified: article.date,
    author: { '@type': 'Organization', name: article.author },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
      logo: { '@type': 'ImageObject', url: `${site.url}/logo.png` },
    },
    mainEntityOfPage: `${site.url}/blog/${article.slug}`,
  }

  return (
    <article className="mx-auto max-w-2xl px-4 py-10">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires raw script content
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Breadcrumbs
        items={[
          { name: 'Home', href: '/' },
          { name: 'Guides', href: '/blog' },
          { name: article.title, href: `/blog/${article.slug}` },
        ]}
      />

      <header className="mt-6 mb-10">
        <div className="text-xs uppercase tracking-wider text-zinc-500">
          <time dateTime={article.date}>
            {new Date(article.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
          <span className="mx-2">·</span>
          <span>{article.readingMinutes} min read</span>
        </div>
        <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight">{article.title}</h1>
        <p className="mt-3 text-lg text-zinc-600">{article.description}</p>
      </header>

      <div className="space-y-5 text-zinc-800 leading-relaxed">
        {article.body.map((p, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static content
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="mt-12 border-t border-zinc-200 pt-6 text-sm">
        <Link href="/blog" className="text-zinc-600 hover:text-zinc-900">
          ← All buying guides
        </Link>
      </div>
    </article>
  )
}
