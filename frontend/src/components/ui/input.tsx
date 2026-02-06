import { InputHTMLAttributes, forwardRef } from 'react'
import { clsx } from 'clsx'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  fullWidth?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, fullWidth = true, required, ...props }, ref) => {
    return (
      <div className={clsx({ 'inputContainerFull': fullWidth })}>
        {label && (
          <label className='formLabel'>
            {label}
            {required && <span className='requiredIndicator'>*</span>}
          </label>
        )}
        <input
          ref={ref}
          className={clsx('formInput', { 'inputError': error }, className)}
          {...props}
        />
        {error && <p className='formError'>{error}</p>}
      </div>
    )
  }
)

Input.displayName = 'Input'
