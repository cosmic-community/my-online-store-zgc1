import Link from 'next/link'
import { getCategories, getProducts } from '@/lib/cosmic'
import { getProductCategory } from '@/lib/utils'
import ProductCard from '@/components/ProductCard'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'All Products',
}

interface ProductsPageProps {
  searchParams: Promise<{ category?: string }>
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { category: activeCategory } = await searchParams
  const [products, categories] = await Promise.all([getProducts(), getCategories()])

  const filtered = activeCategory
    ? products.filter((product) => getProductCategory(product)?.slug === activeCategory)
    : products

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-stone-900">Products</h1>
      <p className="mt-2 text-stone-600">Browse our full catalog.</p>

      <div className="mt-8 flex flex-wrap gap-2">
        <Link
          href="/products"
          className={`rounded-full px-4 py-2 text-sm font-medium ring-1 ring-inset ${
            !activeCategory
              ? 'bg-stone-900 text-white ring-stone-900'
              : 'bg-white text-stone-700 ring-stone-300 hover:bg-stone-100'
          }`}
        >
          All
        </Link>
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/products?category=${category.slug}`}
            className={`rounded-full px-4 py-2 text-sm font-medium ring-1 ring-inset ${
              activeCategory === category.slug
                ? 'bg-stone-900 text-white ring-stone-900'
                : 'bg-white text-stone-700 ring-stone-300 hover:bg-stone-100'
            }`}
          >
            {category.title}
          </Link>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <p className="text-stone-500">No products found.</p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product) => (
            <Link key={product.id} href={`/products/${product.slug}`} className="block">
              <ProductCard product={product} />
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
