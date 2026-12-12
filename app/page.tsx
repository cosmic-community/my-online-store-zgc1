import Link from 'next/link'
import { getCategories, getFeaturedProducts, getReviews } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard'
import CategoryCard from '@/components/CategoryCard'
import ReviewCard from '@/components/ReviewCard'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [featuredProducts, categories, reviews] = await Promise.all([
    getFeaturedProducts(),
    getCategories(),
    getReviews(),
  ])

  const recentReviews = reviews.slice(0, 3)

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-stone-900 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-stone-900 via-stone-800 to-amber-950/60" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-300 ring-1 ring-inset ring-amber-400/30">
              New Season Collection
            </span>
            <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Thoughtfully curated essentials for everyday living.
            </h1>
            <p className="mt-6 text-lg text-stone-300 leading-relaxed max-w-xl">
              Explore our handpicked catalog of quality products across every category, backed by transparent pricing and verified customer reviews.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-stone-900 shadow-sm hover:bg-amber-50 transition-colors"
              >
                Shop All Products
              </Link>
              <Link
                href="/categories"
                className="inline-flex items-center justify-center rounded-full bg-white/10 px-7 py-3.5 text-sm font-semibold text-white ring-1 ring-inset ring-white/25 hover:bg-white/20 transition-colors"
              >
                Browse Categories
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="border-b border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-700 text-lg">
                ✦
              </span>
              <div>
                <p className="text-sm font-semibold text-stone-900">Curated Quality</p>
                <p className="text-xs text-stone-500">Selected for durability, design, and value</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 text-lg">
                ✓
              </span>
              <div>
                <p className="text-sm font-semibold text-stone-900">Live Inventory Status</p>
                <p className="text-xs text-stone-500">Real-time stock indicators on every item</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stone-100 text-stone-700 text-lg">
                ★
              </span>
              <div>
                <p className="text-sm font-semibold text-stone-900">Verified Reviews</p>
                <p className="text-xs text-stone-500">Honest ratings from real store customers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
              Collections
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/categories"
            className="text-sm font-semibold text-stone-700 hover:text-amber-700 transition-colors"
          >
            View all categories →
          </Link>
        </div>

        {categories.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
            <p className="text-stone-500">No categories have been added yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        )}
      </section>

      {/* Featured Products */}
      <section className="bg-white border-y border-stone-200 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
                Handpicked Favorites
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900">
                Featured Products
              </h2>
            </div>
            <Link
              href="/products"
              className="text-sm font-semibold text-stone-700 hover:text-amber-700 transition-colors"
            >
              Browse full catalog →
            </Link>
          </div>

          {featuredProducts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50 p-12 text-center">
              <p className="text-stone-500">No products available right now. Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Customer Reviews Section */}
      {recentReviews.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
                Social Proof
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900">
                What Our Customers Say
              </h2>
            </div>
            <Link
              href="/reviews"
              className="text-sm font-semibold text-stone-700 hover:text-amber-700 transition-colors"
            >
              Read all reviews →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentReviews.map((review) => (
              <ReviewCard key={review.id} review={review} showProductLink />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}