import type { Product } from '@/types'
import {
  formatPrice,
  getDiscountPercentage,
  getMetafieldValue,
  getNormalizedVariants,
  getProductCategory,
  getProductImages,
  hasActiveSale,
} from '@/lib/utils'

export interface ProductCardProps {
  product: Product
  className?: string
}

function toRecord(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {}
}

function extractMediaUrl(media: unknown): string | null {
  const record = toRecord(media)
  if (typeof record.imgix_url === 'string' && record.imgix_url.length > 0) {
    return record.imgix_url
  }
  if (typeof record.url === 'string' && record.url.length > 0) {
    return record.url
  }
  return null
}

function getStockBadge(statusText: string): { label: string; classes: string } {
  const normalized = statusText.toLowerCase()
  if (normalized.includes('out')) {
    return {
      label: statusText || 'Out of Stock',
      classes: 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20',
    }
  }
  if (normalized.includes('low') || normalized.includes('limited')) {
    return {
      label: statusText || 'Low Stock',
      classes: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20',
    }
  }
  return {
    label: statusText || 'In Stock',
    classes: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20',
  }
}

export default function ProductCard({ product, className = '' }: ProductCardProps) {
  const meta = toRecord(product.metadata)
  const images = getProductImages(product)
  const primaryImageUrl = extractMediaUrl(images[0])
  const category = getProductCategory(product)

  const priceRaw = meta.price
  const salePriceRaw = meta.sale_price
  const onSale = hasActiveSale(priceRaw, salePriceRaw)
  const discountPct = onSale ? getDiscountPercentage(priceRaw, salePriceRaw) : 0

  const inventoryRaw =
    meta.inventory_status ?? meta.stock_status ?? meta.availability ?? 'In Stock'
  const inventoryText = getMetafieldValue(inventoryRaw) || 'In Stock'
  const stockBadge = getStockBadge(inventoryText)

  const descriptionText =
    getMetafieldValue(meta.short_description) ||
    getMetafieldValue(meta.summary) ||
    getMetafieldValue(meta.description)

  const variants = getNormalizedVariants(meta.variants)
  const skuText = getMetafieldValue(meta.sku)

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${className}`}
    >
      <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
        {primaryImageUrl ? (
          <img
            src={`${primaryImageUrl}?w=800&h=800&fit=crop&auto=format,compress`}
            alt={product.title}
            width={400}
            height={400}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-slate-100 text-4xl text-slate-400">
            📦
          </div>
        )}

        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          {onSale && discountPct > 0 && (
            <span className="rounded-full bg-rose-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
              -{discountPct}%
            </span>
          )}
          {category && (
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-slate-800 shadow-sm backdrop-blur-sm">
              {category.title}
            </span>
          )}
        </div>

        <div className="absolute right-3 top-3">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium backdrop-blur-sm ${stockBadge.classes}`}
          >
            {stockBadge.label}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold text-slate-900 line-clamp-1">
            {product.title}
          </h3>
        </div>

        {descriptionText && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
            {descriptionText.replace(/[#*_`>-]/g, '').trim()}
          </p>
        )}

        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between gap-2 border-t border-slate-100 pt-3">
            <div className="flex items-baseline gap-2">
              {onSale ? (
                <>
                  <span className="text-lg font-bold text-rose-600">
                    {formatPrice(salePriceRaw)}
                  </span>
                  <span className="text-sm text-slate-400 line-through">
                    {formatPrice(priceRaw)}
                  </span>
                </>
              ) : (
                <span className="text-lg font-bold text-slate-900">
                  {formatPrice(priceRaw)}
                </span>
              )}
            </div>

            {variants.length > 0 ? (
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {variants.length} {variants.length === 1 ? 'variant' : 'variants'}
              </span>
            ) : skuText ? (
              <span className="text-xs text-slate-400">SKU: {skuText}</span>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  )
}