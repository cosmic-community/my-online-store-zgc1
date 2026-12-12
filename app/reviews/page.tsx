import { getReviews } from '@/lib/cosmic'
import ReviewCard from '@/components/ReviewCard'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Customer Reviews',
}

export default async function ReviewsPage() {
  const reviews = await getReviews()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-stone-900">Customer Reviews</h1>
      <p className="mt-2 text-stone-600">What our customers are saying.</p>

      {reviews.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <p className="text-stone-500">No reviews yet.</p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      )}
    </div>
  )
}
