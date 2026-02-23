import { useEffect, type ReactNode } from 'react'
import Button from './Button'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: ReactNode
  footer?: ReactNode
}

function Modal({ isOpen, onClose, title, children, footer }: ModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    
    if (isOpen) {
      document.addEventListener('keydown', handleEsc)
      document.body.style.overflow = 'hidden'
    }
    
    return () => {
      document.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full p-8 lg:p-10 transform transition-all border border-border-gray animate-in zoom-in-95 duration-300"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        {title && (
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-gray-900 tracking-tight">{title}</h3>
            <div className="h-1 w-10 bg-brand-blue rounded-full mt-2" />
          </div>
        )}

        {/* Content */}
        <div className="mb-8 text-gray-600 font-medium leading-relaxed">{children}</div>

        {/* Footer */}
        {footer || (
          <div className="flex justify-end pt-4 border-t border-border-gray">
            <Button onClick={onClose} className="px-6">
              Close
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Modal