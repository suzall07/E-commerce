import type { Product } from '../../types'
import StarRating from './StarRating'

interface CardProps {
  product: Product
  onClick?: () => void
}

function Card({ product, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        bg-white rounded-xl shadow-sm border border-gray-200
        overflow-hidden transition-all duration-200
        ${onClick ? 'cursor-pointer hover:shadow-lg hover:scale-[1.02]' : ''}
      `}
    >
      {/* Product Image */}
      <div className="aspect-square bg-gray-50 flex items-center justify-center p-4">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain"
          loading="lazy"
        />
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-2">
        {/* Category Badge */}
        <span className="inline-block px-2 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded">
          {product.category}
        </span>

        {/* Title */}
        <h3 className="font-semibold text-gray-900 line-clamp-2 min-h-[3rem]">
          {product.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <StarRating rating={product.rating.rate} />
          <span className="text-xs text-gray-500">
            ({product.rating.count})
          </span>
        </div>

        {/* Price */}
        <p className="text-2xl font-bold text-gray-900">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </div>
  )
}

export default Card