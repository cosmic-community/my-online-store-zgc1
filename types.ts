export interface CosmicMedia {
  url: string
  imgix_url: string
}

export interface CosmicObject {
  id: string
  slug: string
  title: string
  content?: string
  thumbnail?: string
  type?: string
  type_slug?: string
  created_at?: string | null
  modified_at?: string | null
  published_at?: string | null
  metadata?: Record<string, unknown>
}

export interface Category extends CosmicObject {
  type?: 'categories'
  metadata?: {
    name?: string
    description?: string
    image?: CosmicMedia | null
  }
}

export interface ProductVariantItem {
  name?: string
  title?: string
  label?: string
  size?: string
  color?: string
  option?: string
  value?: string
  sku?: string
  price?: number | string
  inventory_status?: string
  in_stock?: boolean
}

export interface Product extends CosmicObject {
  type?: 'products'
  metadata?: {
    sku?: string
    price?: number | string
    sale_price?: number | string | null
    description?: string
    images?: CosmicMedia[] | CosmicMedia | null
    image?: CosmicMedia | null
    inventory_status?: string | { key?: string; value?: string }
    variants?: Array<string | ProductVariantItem> | string | Record<string, unknown> | null
    category?: Category | string | null
    featured?: boolean | string
  }
}

export interface Review extends CosmicObject {
  type?: 'reviews'
  metadata?: {
    product?: Product | string | null
    reviewer_name?: string
    rating?: number | string | { key?: string; value?: string }
    comment?: string
    verified_purchase?: boolean | string
  }
}

export interface NormalizedVariant {
  id: string
  label: string
  detail?: string
}