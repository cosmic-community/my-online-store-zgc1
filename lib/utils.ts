import type { Category, CosmicMedia, NormalizedVariant, Product, ProductVariantItem, Review } from '@/types'

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export function getDateValue(item: {
  published_at?: string | null
  modified_at?: string | null
  created_at?: string | null
}): number {
  const raw = item.published_at || item.modified_at || item.created_at
  const time = raw ? Date.parse(raw) : NaN
  return Number.isNaN(time) ? 0 : time
}

export function parseNumericPrice(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null
  if (typeof value === 'number') {
    return Number.isFinite(value) && value >= 0 ? value : null
  }
  const str = getMetafieldValue(value).replace(/[^0-9.-]+/g, '')
  if (!str) return null
  const parsed = Number.parseFloat(str)
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null
}

export function formatPrice(value: unknown): string {
  const num = parseNumericPrice(value)
  if (num === null) return '$0.00'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(num)
}

export function hasActiveSale(price: unknown, salePrice: unknown): boolean {
  const regular = parseNumericPrice(price)
  const sale = parseNumericPrice(salePrice)
  if (regular === null || sale === null) return false
  return sale > 0 && sale < regular
}

export function getDiscountPercentage(price: unknown, salePrice: unknown): number {
  const regular = parseNumericPrice(price)
  const sale = parseNumericPrice(salePrice)
  if (regular === null || sale === null || regular <= 0 || sale >= regular) return 0
  return Math.round(((regular - sale) / regular) * 100)
}

function isCosmicMedia(val: unknown): val is CosmicMedia {
  return (
    typeof val === 'object' &&
    val !== null &&
    'imgix_url' in val &&
    typeof (val as CosmicMedia).imgix_url === 'string' &&
    (val as CosmicMedia).imgix_url.length > 0
  )
}

export function getProductImages(product: Product): CosmicMedia[] {
  const rawImages = product.metadata?.images
  const results: CosmicMedia[] = []

  if (Array.isArray(rawImages)) {
    for (const item of rawImages) {
      if (isCosmicMedia(item)) {
        results.push(item)
      } else if (
        typeof item === 'object' &&
        item !== null &&
        'image' in item &&
        isCosmicMedia((item as { image?: unknown }).image)
      ) {
        results.push((item as { image: CosmicMedia }).image)
      }
    }
  } else if (isCosmicMedia(rawImages)) {
    results.push(rawImages)
  }

  if (results.length === 0 && isCosmicMedia(product.metadata?.image)) {
    results.push(product.metadata.image)
  }

  if (results.length === 0 && typeof product.thumbnail === 'string' && product.thumbnail.length > 0) {
    results.push({
      url: product.thumbnail,
      imgix_url: product.thumbnail,
    })
  }

  return results
}

export function getProductCategory(product: Product): Category | null {
  const cat = product.metadata?.category
  if (typeof cat === 'object' && cat !== null && 'title' in cat && 'slug' in cat) {
    return cat as Category
  }
  return null
}

export function getInventoryBadgeStyle(statusRaw: unknown): {
  label: string
  badgeClass: string
  dotClass: string
} {
  const label = getMetafieldValue(statusRaw).trim() || 'In Stock'
  const lower = label.toLowerCase()

  if (lower.includes('out') || lower.includes('unavailable') || lower.includes('sold')) {
    return {
      label,
      badgeClass: 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20',
      dotClass: 'bg-rose-500',
    }
  }

  if (lower.includes('low') || lower.includes('limited') || lower.includes('backorder')) {
    return {
      label,
      badgeClass: 'bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-600/20',
      dotClass: 'bg-amber-500',
    }
  }

  return {
    label,
    badgeClass: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20',
    dotClass: 'bg-emerald-500',
  }
}

export function getNormalizedVariants(variantsRaw: unknown): NormalizedVariant[] {
  if (!variantsRaw) return []

  if (typeof variantsRaw === 'string') {
    const trimmed = variantsRaw.trim()
    if (!trimmed) return []
    try {
      const parsed: unknown = JSON.parse(trimmed)
      if (Array.isArray(parsed) || (typeof parsed === 'object' && parsed !== null)) {
        return getNormalizedVariants(parsed)
      }
    } catch {
      // Plain comma-separated string
    }
    return trimmed
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean)
      .map((label, idx) => ({ id: `variant-${idx}`, label }))
  }

  if (Array.isArray(variantsRaw)) {
    const list: NormalizedVariant[] = []
    variantsRaw.forEach((entry, idx) => {
      if (typeof entry === 'string' || typeof entry === 'number') {
        const label = String(entry).trim()
        if (label) {
          list.push({ id: `variant-${idx}`, label })
        }
      } else if (typeof entry === 'object' && entry !== null) {
        const obj = entry as ProductVariantItem
        const parts: string[] = []
        if (obj.name) parts.push(String(obj.name))
        else if (obj.title) parts.push(String(obj.title))
        else if (obj.label) parts.push(String(obj.label))
        else if (obj.option) parts.push(String(obj.option))

        const attrs: string[] = []
        if (obj.color) attrs.push(String(obj.color))
        if (obj.size) attrs.push(String(obj.size))
        if (obj.value && parts.length === 0) parts.push(String(obj.value))
        else if (obj.value) attrs.push(String(obj.value))

        const mainLabel =
          parts.length > 0
            ? attrs.length > 0
              ? `${parts.join(' ')} (${attrs.join(' / ')})`
              : parts.join(' ')
            : attrs.join(' / ')

        const detailParts: string[] = []
        if (obj.price !== undefined && obj.price !== null && obj.price !== '') {
          detailParts.push(formatPrice(obj.price))
        }
        if (obj.inventory_status) {
          detailParts.push(String(obj.inventory_status))
        } else if (typeof obj.in_stock === 'boolean') {
          detailParts.push(obj.in_stock ? 'In Stock' : 'Out of Stock')
        }

        if (mainLabel) {
          list.push({
            id: `variant-${idx}`,
            label: mainLabel,
            detail: detailParts.length > 0 ? detailParts.join(' · ') : undefined,
          })
        }
      }
    })
    return list
  }

  if (typeof variantsRaw === 'object' && variantsRaw !== null) {
    return Object.entries(variantsRaw as Record<string, unknown>)
      .map(([key, val], idx) => {
        const formattedVal = Array.isArray(val)
          ? val.map((v) => getMetafieldValue(v)).filter(Boolean).join(', ')
          : getMetafieldValue(val)
        if (!formattedVal) return null
        return {
          id: `variant-${idx}`,
          label: `${key}: ${formattedVal}`,
        }
      })
      .filter((item): item is NormalizedVariant => item !== null)
  }

  return []
}

export function parseRating(ratingRaw: unknown): number {
  if (typeof ratingRaw === 'number') {
    return Math.min(5, Math.max(1, Math.round(ratingRaw)))
  }
  const str = getMetafieldValue(ratingRaw)
  const match = str.match(/\d+(\.\d+)?/)
  if (!match || !match[0]) return 5
  const num = Number.parseFloat(match[0])
  if (Number.isNaN(num)) return 5
  return Math.min(5, Math.max(1, Math.round(num)))
}

export function isVerifiedPurchase(review: Review): boolean {
  const val = review.metadata?.verified_purchase
  return val === true || val === 'true' || val === 'Yes'
}

export function getReviewProduct(review: Review): Product | null {
  const prod = review.metadata?.product
  if (typeof prod === 'object' && prod !== null && 'title' in prod && 'slug' in prod) {
    return prod as Product
  }
  return null
}