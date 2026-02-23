import { type InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
}

function Input({ label, error, helperText, className = '', id, ...props }: InputProps) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined)

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-semibold text-gray-700 tracking-tight"
        >
          {label}
        </label>
      )}
      <div className="relative group">
        <input
          id={inputId}
          className={`
            w-full transition-all duration-200 outline-none
            bg-white border text-gray-900 text-sm rounded-xl px-4 py-3
            ${error 
              ? 'border-red-500 focus:ring-4 focus:ring-red-500/10' 
              : 'border-border-gray focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10'
            }
            ${className}
          `}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
          {...props}
        />
      </div>
      {(error || helperText) && (
        <p
          id={error ? `${inputId}-error` : `${inputId}-helper`}
          className={`text-xs ${error ? 'text-red-600 font-medium' : 'text-gray-500'}`}
        >
          {error || helperText}
        </p>
      )}
    </div>
  )
}

export default Input