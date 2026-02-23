interface StarRatingProps {
  rating: number
  count: number
}

function StarRating({ rating, count }: StarRatingProps) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-4 h-4 ${
              i < Math.round(rating)
                ? 'text-yellow-400 fill-current'
                : 'text-gray-200 fill-current'
            } transition-colors duration-300`}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        ))}
      </div>
      <span className="text-xs font-semibold text-gray-500 tracking-tight">
        {rating.toFixed(1)} ({count} reviews)
      </span>
    </div>
  )
}

export default StarRating