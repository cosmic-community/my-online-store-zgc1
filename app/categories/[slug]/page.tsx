import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getCategoryBySlug, getProductsByCategoryId } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/utils'
import ProductCard from '@/components/ProductCard'

export const dynamic = 'force-dynamic'

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  return { title: category ? category.title : 'Category' }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const products = await getProductsByCategoryId(category.id)
  const description = getMetafieldValue(category.metadata?.description)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/categories" className="text-sm font-medium text-stone-600 hover:text-stone-900">
        ← All categories
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-stone-900">{category.title}</h1>
      {description && <p className="mt-2 max-w-2xl text-stone-600">{description}</p>}

      {products.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <p className="text-stone-500">No products in this category yet.</p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Link key={product.id} href={`/products/${product.slug}`} className="block">
              <ProductCard product={product} />
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
