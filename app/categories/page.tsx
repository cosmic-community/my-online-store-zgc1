import Link from 'next/link'
import { getCategories } from '@/lib/cosmic'
import CategoryCard from '@/components/CategoryCard'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Categories',
}

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-stone-900">Categories</h1>
      <p className="mt-2 text-stone-600">Shop by collection.</p>

      {categories.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <p className="text-stone-500">No categories have been added yet.</p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link key={category.id} href={`/categories/${category.slug}`} className="block">
              <CategoryCard category={category} />
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
