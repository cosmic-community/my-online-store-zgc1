import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProductBySlug, getReviewsByProductId } from '@/lib/cosmic'
import {
  formatPrice,
  getDiscountPercentage,
  getInventoryBadgeStyle,
  getMetafieldValue,
  getNormalizedVariants,
  getProductCategory,
  getProductImages,
  hasActiveSale,
  parseRating,
} from '@/lib/utils'
import ReviewCard from '@/components/ReviewCard'

export const dynamic = 'force-dynamic'

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  return { title: product ? product.title : 'Product' }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  const reviews = await getReviewsByProductId(product.id)
  const images = getProductImages(product)
  const category = getProductCategory(product)
  const variants = getNormalizedVariants(product.metadata?.variants)
  const price = product.metadata?.price
  const salePrice = product.metadata?.sale_price
  const onSale = hasActiveSale(price, salePrice)
  const discount = onSale ? getDiscountPercentage(price, salePrice) : 0
  const stock = getInventoryBadgeStyle(product.metadata?.inventory_status)
  const sku = getMetafieldValue(product.metadata?.sku)
  const description = getMetafieldValue(product.metadata?.description)

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, review) => sum + parseRating(review.metadata?.rating), 0) /
        reviews.length
      : 0

  const mainImage = images[0]
  const extraImages = images.slice(1)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/products" className="text-sm font-medium text-stone-600 hover:text-stone-900">
        ← Back to products
      </Link>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <div className="aspect-square overflow-hidden rounded-2xl bg-stone-100">
            {mainImage ? (
              <img
                src={`${mainImage.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
                alt={product.title}
                width={600}
                height={600}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-6xl text-stone-400">📦</div>
            )}
          </div>
          {extraImages.length > 0 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {extraImages.map((image, index) => (
                <div key={`${image.imgix_url}-${index}`} className="aspect-square overflow-hidden rounded-xl bg-stone-100">
                  <img
                    src={`${image.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                    alt={`${product.title} ${index + 2}`}
                    width={150}
                    height={150}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          {category && (
            <Link
              href={`/categories/${category.slug}`}
              className="text-xs font-semibold uppercase tracking-widest text-amber-700"
            >
              {category.title}
            </Link>
          )}
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-stone-900">{product.title}</h1>

          {reviews.length > 0 && (
            <p className="mt-2 text-sm text-stone-600">
              ★ {averageRating.toFixed(1)} ({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})
            </p>
          )}

          <div className="mt-6 flex items-baseline gap-3">
            {onSale ? (
              <>
                <span className="text-3xl font-bold text-rose-600">{formatPrice(salePrice)}</span>
                <span className="text-lg text-stone-400 line-through">{formatPrice(price)}</span>
                {discount > 0 && (
                  <span className="rounded-full bg-rose-600 px-2.5 py-1 text-xs font-bold text-white">
                    -{discount}%
                  </span>
                )}
              </>
            ) : (
              <span className="text-3xl font-bold text-stone-900">{formatPrice(price)}</span>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${stock.badgeClass}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${stock.dotClass}`} />
              {stock.label}
            </span>
            {sku && <span className="text-xs text-stone-500">SKU: {sku}</span>}
          </div>

          {description && (
            <p className="mt-6 whitespace-pre-line leading-relaxed text-stone-700">{description}</p>
          )}

          {variants.length > 0 && (
            <div className="mt-8">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-900">Variants</h2>
              <ul className="mt-3 space-y-2">
                {variants.map((variant) => (
                  <li
                    key={variant.id}
                    className="flex items-center justify-between rounded-lg border border-stone-200 bg-white px-4 py-2.5 text-sm"
                  >
                    <span className="font-medium text-stone-800">{variant.label}</span>
                    {variant.detail && <span className="text-stone-500">{variant.detail}</span>}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <section className="mt-16">
        <h2 className="text-2xl font-bold text-stone-900">Customer Reviews</h2>
        {reviews.length === 0 ? (
          <p className="mt-4 text-stone-500">No reviews yet for this product.</p>
        ) : (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} showProduct={false} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
