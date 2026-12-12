import { createBucketClient } from '@cosmicjs/sdk'
import { getCosmic } from '@/lib/cosmic-preview'
import type { Category, Product, Review } from '@/types'
import { getDateValue, getMetafieldValue } from '@/lib/utils'

export { getMetafieldValue, getDateValue }

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export async function getCategories(): Promise<Category[]> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const query = client.objects
      .find({ type: 'categories' })
      .props(['id', 'title', 'slug', 'metadata', 'created_at', 'modified_at', 'published_at'])
      .depth(1)

    const response = previewToken ? await query.status('any') : await query
    const categories = (response.objects || []) as Category[]
    return categories.sort((a, b) => a.title.localeCompare(b.title))
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch categories')
  }
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const query = client.objects
      .findOne({ type: 'categories', slug })
      .props(['id', 'title', 'slug', 'metadata', 'created_at', 'modified_at', 'published_at'])
      .depth(1)

    const response = previewToken ? await query.status('any') : await query
    return (response.object as Category) || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error(`Failed to fetch category: ${slug}`)
  }
}

export async function getProducts(): Promise<Product[]> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const query = client.objects
      .find({ type: 'products' })
      .props(['id', 'title', 'slug', 'metadata', 'thumbnail', 'created_at', 'modified_at', 'published_at'])
      .depth(1)

    const response = previewToken ? await query.status('any') : await query
    const products = (response.objects || []) as Product[]
    return products.sort((a, b) => getDateValue(b) - getDateValue(a))
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch products')
  }
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const allProducts = await getProducts()
  const featured = allProducts.filter((product) => {
    const val = product.metadata?.featured
    return val === true || val === 'true'
  })

  if (featured.length > 0) {
    return featured.slice(0, 8)
  }

  return allProducts.slice(0, 6)
}

export async function getProductsByCategoryId(categoryId: string): Promise<Product[]> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const query = client.objects
      .find({ type: 'products', 'metadata.category': categoryId })
      .props(['id', 'title', 'slug', 'metadata', 'thumbnail', 'created_at', 'modified_at', 'published_at'])
      .depth(1)

    const response = previewToken ? await query.status('any') : await query
    const products = (response.objects || []) as Product[]
    return products.sort((a, b) => getDateValue(b) - getDateValue(a))
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch products for category')
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const query = client.objects
      .findOne({ type: 'products', slug })
      .props(['id', 'title', 'slug', 'content', 'metadata', 'thumbnail', 'created_at', 'modified_at', 'published_at'])
      .depth(1)

    const response = previewToken ? await query.status('any') : await query
    return (response.object as Product) || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error(`Failed to fetch product: ${slug}`)
  }
}

export async function getReviews(): Promise<Review[]> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const query = client.objects
      .find({ type: 'reviews' })
      .props(['id', 'title', 'slug', 'metadata', 'created_at', 'modified_at', 'published_at'])
      .depth(1)

    const response = previewToken ? await query.status('any') : await query
    const reviews = (response.objects || []) as Review[]
    return reviews.sort((a, b) => getDateValue(b) - getDateValue(a))
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch reviews')
  }
}

export async function getReviewsByProductId(productId: string): Promise<Review[]> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const query = client.objects
      .find({ type: 'reviews', 'metadata.product': productId })
      .props(['id', 'title', 'slug', 'metadata', 'created_at', 'modified_at', 'published_at'])
      .depth(1)

    const response = previewToken ? await query.status('any') : await query
    const reviews = (response.objects || []) as Review[]
    return reviews.sort((a, b) => getDateValue(b) - getDateValue(a))
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch product reviews')
  }
}