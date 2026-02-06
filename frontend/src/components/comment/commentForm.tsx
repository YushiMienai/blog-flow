// components/CommentForm.tsx
import { useState, FormEvent } from 'react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { validateName, validateComment } from '../../utils/validation'

interface CommentFormData {
  author_name: string
  content: string
}

interface CommentFormProps {
  onSubmit: (data: CommentFormData) => Promise<void>
  loading?: boolean
}

export const CommentForm = ({ onSubmit, loading = false }: CommentFormProps) => {
  const [formData, setFormData] = useState<CommentFormData>({
    author_name: '',
    content: ''
  })
  const [errors, setErrors] = useState<{ author_name?: string; content?: string }>({})

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {}

    newErrors.author_name = validateName(formData.author_name)
    newErrors.content = validateComment(formData.content)

    // Убираем null значения
    const filteredErrors = Object.fromEntries(
      Object.entries(newErrors).filter(([_, value]) => value !== null)
    ) as typeof errors

    setErrors(filteredErrors)
    return Object.keys(filteredErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    try {
      await onSubmit({
        author_name: formData.author_name.trim(),
        content: formData.content.trim()
      })

      // Сброс формы
      setFormData({ author_name: '', content: '' })
      setErrors({})
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))

    // Очищаем ошибку при изменении
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <form onSubmit={handleSubmit} className='commentForm'>
      <h3 className='commentFormTitle'>Add a Comment</h3>

      <Input
        label='Your Name'
        value={formData.author_name}
        onChange={(e) => handleChange('author_name', e.target.value)}
        error={errors.author_name}
        placeholder='Enter your name'
        disabled={loading}
      />

      <Textarea
        label='Comment'
        value={formData.content}
        onChange={(e) => handleChange('content', e.target.value)}
        error={errors.content}
        placeholder='Write your comment here...'
        rows={4}
        disabled={loading}
      />

      <div className='commentFormActions'>
        <Button
          type='submit'
          loading={loading}
          disabled={loading}
        >
          Add Comment
        </Button>
      </div>
    </form>
  )
}
