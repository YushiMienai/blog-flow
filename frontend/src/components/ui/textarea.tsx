import { TextareaHTMLAttributes, forwardRef } from 'react'
import { clsx } from 'clsx'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  fullWidth?: boolean
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, fullWidth = true, required, ...props }, ref) => {
    return (
      <div className={clsx({ 'textareaContainerFull': fullWidth })}>
        {label && (
          <label className='formLabel'>
            {label}
            {required && <span className='requiredIndicator'>*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          className={clsx('formTextarea', { 'textareaError': error }, className)}
          {...props}
        />
        {error && <p className='formError'>{error}</p>}
      </div>
    )
  }
)

Textarea.displayName = 'Textarea'
