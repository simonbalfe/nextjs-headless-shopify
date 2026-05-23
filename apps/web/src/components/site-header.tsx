import { site } from '@/lib/site'
import Link from 'next/link'

export function SiteHeader() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="font-semibold tracking-tight">
          {site.name}
        </Link>
        <ul className="flex items-center gap-6 text-sm text-zinc-700">
          <li>
            <Link href="/shop" className="hover:text-zinc-900">
              Shop
            </Link>
          </li>
          <li>
            <Link href="/blog" className="hover:text-zinc-900">
              Guides
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-zinc-900">
              About
            </Link>
          </li>
          <li>
            <Link href="/login" className="hover:text-zinc-900">
              Account
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}
