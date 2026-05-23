import { site } from '@/lib/site'
import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-12 text-sm text-zinc-600 md:grid-cols-4">
        <div>
          <div className="font-semibold text-zinc-900">{site.name}</div>
          <p className="mt-2 text-zinc-500">{site.tagline}.</p>
        </div>
        <div>
          <div className="font-medium text-zinc-900">Shop</div>
          <ul className="mt-2 space-y-1">
            <li>
              <Link href="/shop">All products</Link>
            </li>
            <li>
              <Link href="/best/kitchen/under-100">Best kitchen under $100</Link>
            </li>
            <li>
              <Link href="/best/living/under-200">Best living under $200</Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="font-medium text-zinc-900">Learn</div>
          <ul className="mt-2 space-y-1">
            <li>
              <Link href="/blog">Buying guides</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="font-medium text-zinc-900">Account</div>
          <ul className="mt-2 space-y-1">
            <li>
              <Link href="/login">Log in</Link>
            </li>
            <li>
              <Link href="/signup">Create account</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-zinc-200 py-4 text-center text-xs text-zinc-500">
        &copy; {new Date().getFullYear()} {site.name}
      </div>
    </footer>
  )
}
