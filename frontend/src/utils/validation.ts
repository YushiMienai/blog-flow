// utils/validation.ts

// Базовые функции валидации
export const validateRequired = (value: string, fieldName: string): string | null => {
  if (!value.trim()) return `${fieldName} is required`
  return null
}

export const validateMinLength = (value: string, min: number, fieldName: string): string | null => {
  if (value.trim().length < min) return `${fieldName} must be at least ${min} characters`
  return null
}

export const validateMaxLength = (value: string, max: number, fieldName: string): string | null => {
  if (value.trim().length > max) return `${fieldName} must be less than ${max} characters`
  return null
}

// Комбинированные валидаторы для конкретных полей
export const validateName = (name: string, min: number = 2, max: number = 100): string | null => {
  return (
    validateRequired(name, 'Name') ||
    validateMinLength(name, min, 'Name') ||
    validateMaxLength(name, max, 'Name')
  )
}

export const validateTitle = (title: string): string | null => {
  return (
    validateRequired(title, 'Title') ||
    validateMinLength(title, 3, 'Title') ||
    validateMaxLength(title, 255, 'Title')
  )
}

export const validateComment = (comment: string): string | null => {
  return (
    validateRequired(comment, 'Comment') ||
    validateMinLength(comment, 3, 'Comment') ||
    validateMaxLength(comment, 2000, 'Comment')
  )
}

export const validateArticleContent = (content: string): string | null => {
  return (
    validateRequired(content, 'Content') ||
    validateMinLength(content, 10, 'Content')
  )
}
