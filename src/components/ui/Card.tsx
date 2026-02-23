import { memo, type ReactNode } from 'react'
import type { Product } from '../../types'
import Button from './Button'
import StarRating from './StarRating'

interface CardProps {
  product: Product
  children?: ReactNode
  className?: string
  onClick?: () => void
  onAddToCart?: (e: React.MouseEvent, product: Product) => void
}

function Card({ product, className = '', onClick, onAddToCart }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        group relative flex flex-col h-full bg-white border border-border-gray rounded-2xl overflow-hidden
        transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer
        ${className}
      `}
    >
      {/* Category Badge */}
      <div className="absolute top-3 left-3 z-10">
        <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold text-brand-blue uppercase tracking-widest shadow-sm border border-border-gray">
          {product.category}
        </span>
      </div>

      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-white p-6">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
      </div>

      {/* Product Details */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="text-sm font-bold text-gray-900 line-clamp-2 mb-2 group-hover:text-brand-blue transition-colors">
          {product.title}
        </h3>
        
        <div className="mt-auto space-y-3">
          <StarRating rating={product.rating.rate} count={product.rating.count} />
          
          <div className="flex items-center justify-between">
            <span className="text-xl font-extrabold text-gray-900 tracking-tighter">
              ${product.price.toFixed(2)}
            </span>
            
            {onAddToCart && (
              <Button
                size="sm"
                onClick={(e) => onAddToCart(e, product)}
                className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300"
              >
                Add to Cart
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default memo(Card)