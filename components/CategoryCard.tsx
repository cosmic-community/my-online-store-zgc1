import type { Category } from '@/types'
import { getMetafieldValue } from '@/lib/utils'

export interface CategoryCardProps {
  category: Category
  productCount?: number
  className?: string
}

function toRecord(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {}
}

function extractCategoryImage(category: Category): string | null {
  const meta = toRecord(category.metadata)
  const candidates = [meta.image, meta.featured_image, meta.banner, meta.cover_image]

  for (const candidate of candidates) {
    const rec = toRecord(candidate)
    if (typeof rec.imgix_url === 'string' && rec.imgix_url.length > 0) {
      return rec.imgix_url
    }
    if (typeof rec.url === 'string' && rec.url.length > 0) {
      return rec.url
    }
  }

  if (typeof category.thumbnail === 'string' && category.thumbnail.length > 0) {
    return category.thumbnail
  }

  return null
}

export default function CategoryCard({
  category,
  productCount,
  className = '',
}: CategoryCardProps) {
  const meta = toRecord(category.metadata)
  const imageUrl = extractCategoryImage(category)
  const description = getMetafieldValue(meta.description) || getMetafieldValue(meta.summary)
  const iconText = getMetafieldValue(meta.icon)

  return (
    <div
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${className}`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
        {imageUrl ? (
          <img
            src={`${imageUrl}?w=800&h=500&fit=crop&auto=format,compress`}
            alt={category.title}
            width={400}
            height={250}
            className="h-full w-full object-cover object-center opacity-90 transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 text-4xl text-white">
            {iconText || '🏷️'}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent" />

        {typeof productCount === 'number' && (
          <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-900 shadow-sm backdrop-blur-sm">
            {productCount} {productCount === 1 ? 'item' : 'items'}
          </span>
        )}

        <div className="absolute bottom-3 left-4 right-4">
          <h3 className="text-lg font-bold text-white">{category.title}</h3>
        </div>
      </div>

      {description && (
        <div className="p-4">
          <p className="line-clamp-2 text-sm leading-relaxed text-slate-600">
            {description}
          </p>
        </div>
      )}
    </div>
  )
}