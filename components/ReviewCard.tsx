import type { Review } from '@/types'
import {
  getMetafieldValue,
  getReviewProduct,
  isVerifiedPurchase,
  parseRating,
} from '@/lib/utils'

export interface ReviewCardProps {
  review: Review
  showProduct?: boolean
  className?: string
}

function toRecord(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {}
}

export default function ReviewCard({
  review,
  showProduct = true,
  className = '',
}: ReviewCardProps) {
  const meta = toRecord(review.metadata)
  const rawRating = meta.rating ?? meta.stars ?? 5
  const rating = Math.min(5, Math.max(1, Math.round(parseRating(rawRating) || 5)))
  const verified = isVerifiedPurchase(review)
  const product = showProduct ? getReviewProduct(review) : null

  const reviewerName =
    getMetafieldValue(meta.reviewer_name) ||
    getMetafieldValue(meta.customer_name) ||
    getMetafieldValue(meta.author_name) ||
    getMetafieldValue(meta.author) ||
    'Happy Customer'

  const reviewBody =
    getMetafieldValue(meta.comment) ||
    getMetafieldValue(meta.review_text) ||
    getMetafieldValue(meta.review) ||
    getMetafieldValue(meta.content) ||
    (review.content ? review.content.replace(/<[^>]+>/g, '').trim() : '')

  const reviewHeadline =
    getMetafieldValue(meta.headline) ||
    getMetafieldValue(meta.review_title) ||
    review.title

  const initials = reviewerName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')

  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5 stars`}>
            {Array.from({ length: 5 }, (_, idx) => {
              const filled = idx < rating
              return (
                <svg
                  key={idx}
                  className={`h-4 w-4 ${filled ? 'text-amber-400' : 'text-slate-200'}`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              )
            })}
          </div>

          {verified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
              <span>✓</span>
              <span>Verified Purchase</span>
            </span>
          )}
        </div>

        {reviewHeadline && (
          <h3 className="mt-3 text-base font-semibold text-slate-900">
            {reviewHeadline}
          </h3>
        )}

        {reviewBody && (
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            &ldquo;{reviewBody}&rdquo;
          </p>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
            {initials || '★'}
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">{reviewerName}</p>
            {product && (
              <p className="text-xs text-slate-500 line-clamp-1">
                Reviewed <span className="font-medium text-slate-700">{product.title}</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}