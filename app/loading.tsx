export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="animate-pulse space-y-8">
        <div className="h-8 w-56 rounded-lg bg-stone-200" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="rounded-2xl bg-white border border-stone-200 overflow-hidden"
            >
              <div className="aspect-[4/3] bg-stone-200" />
              <div className="p-5 space-y-3">
                <div className="h-4 w-24 rounded bg-stone-200" />
                <div className="h-6 w-3/4 rounded bg-stone-200" />
                <div className="h-5 w-1/3 rounded bg-stone-200" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}