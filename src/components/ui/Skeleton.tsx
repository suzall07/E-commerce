interface SkeletonProps {
  variant?: 'rectangular' | 'circular' | 'text'
  width?: string | number
  height?: string | number
  className?: string
}

function Skeleton({
  variant = 'rectangular',
  width,
  height,
  className = '',
}: SkeletonProps) {
  const baseStyles = 'bg-gray-200 animate-pulse'
  
  const variants = {
    rectangular: 'rounded-xl',
    circular: 'rounded-full',
    text: 'rounded-md h-4 w-full',
  }

  return (
    <div
      className={`${baseStyles} ${variants[variant]} ${className}`}
      style={{ width, height }}
    />
  )
}

export default Skeleton