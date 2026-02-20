interface SkeletonProps {
  variant?: 'card' | 'text' | 'circular'
  className?: string
}

function Skeleton({ variant = 'text', className = '' }: SkeletonProps) {
  const baseStyles = 'animate-pulse bg-gray-200'
  
  if (variant === 'card') {
    return (
      <div className={`bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden ${className}`}>
        <div className="aspect-square bg-gray-200 animate-pulse" />
        
        
        <div className="p-4 space-y-3">
          <div className="h-4 bg-gray-200 rounded w-1/3 animate-pulse" />
          <div className="h-5 bg-gray-200 rounded animate-pulse" />
          <div className="h-5 bg-gray-200 rounded w-5/6 animate-pulse" />
          <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse" />
          <div className="h-8 bg-gray-200 rounded w-1/3 animate-pulse" />
        </div>
      </div>
    )
  }
  
  if (variant === 'circular') {
    return <div className={`${baseStyles} rounded-full ${className}`} />
  }
  
  // Default: text variant
  return <div className={`${baseStyles} rounded h-4 ${className}`} />
}

export default Skeleton