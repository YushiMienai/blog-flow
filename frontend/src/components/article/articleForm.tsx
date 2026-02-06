// components/ArticleForm.tsx
import { useState, FormEvent } from 'react'
import { Article } from '../../types'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { validateTitle, validateArticleContent } from '../../utils/validation'

interface ArticleFormData {
  title: string
  content: string
}

interface ArticleFormProps {
  initialData?: Partial<Article>
  onSubmit: (data: ArticleFormData) => Promise<void>
  loading?: boolean
  mode?: 'create' | 'edit'
}

export const ArticleForm = ({initialData, onSubmit, loading = false, mode = 'create'}: ArticleFormProps) => {
  const [formData, setFormData] = useState<ArticleFormData>({
    title: initialData?.title || '',
    content: initialData?.content || ''
  })
  const [errors, setErrors] = useState<{ title?: string; content?: string }>({})

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {}

    newErrors.title = validateTitle(formData.title)
    newErrors.content = validateArticleContent(formData.content)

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
        title: formData.title.trim(),
        content: formData.content.trim()
      })
    } catch (error) {
      console.error('Form submission error:', error)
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
    <form onSubmit={handleSubmit} className="formLayout" noValidate>
      <Input
        label="Title"
        value={formData.title}
        onChange={(e) => handleChange('title', e.target.value)}
        error={errors.title}
        placeholder="Enter article title"
        disabled={loading}
      />

      <Textarea
        label="Content"
        value={formData.content}
        onChange={(e) => handleChange('content', e.target.value)}
        error={errors.content}
        placeholder="Write your article content here..."
        rows={10}
        disabled={loading}
      />

      <div className="formActions">
        <Button type="submit" loading={loading}>
          {mode === 'create' ? 'Create Article' : 'Update Article'}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => window.history.back()}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}
