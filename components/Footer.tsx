import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-lg">
                🛍️
              </span>
              <span className="text-lg font-bold tracking-tight">My Online Store</span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Curated products, thoughtfully organized categories, flexible variants, and authentic customer reviews powered by Cosmic.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-slate-400 transition-colors hover:text-white">
                  Storefront Home
                </Link>
              </li>
              <li>
                <Link href="/#categories" className="text-slate-400 transition-colors hover:text-white">
                  Shop by Category
                </Link>
              </li>
              <li>
                <Link href="/#featured" className="text-slate-400 transition-colors hover:text-white">
                  Featured Products
                </Link>
              </li>
              <li>
                <Link href="/#reviews" className="text-slate-400 transition-colors hover:text-white">
                  Customer Reviews
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Store Highlights
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <span className="text-emerald-400">✓</span>
                <span>Quality-checked inventory</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-400">✓</span>
                <span>Verified buyer feedback</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-400">✓</span>
                <span>Multiple product variants</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-400">✓</span>
                <span>Real-time stock status</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {currentYear} My Online Store. All rights reserved.</p>
          <p>
            Powered by{' '}
            <a
              href="https://www.cosmicjs.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-300 transition-colors hover:text-white"
            >
              Cosmic
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}