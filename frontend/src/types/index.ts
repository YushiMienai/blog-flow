export interface Article {
  id: number
  title: string
  content: string
  created_at: string
  updated_at: string
  comments_count?: number
  comments?: Comment[]
}

export interface Comment {
  id: number
  article_id: number
  author_name: string
  content: string
  created_at: string
  updated_at: string
}

export interface PaginatedResponse<T> {
  data: T[]
  current_page: number
  total: number
  per_page: number
  last_page: number
  from: number
  to: number
}

export interface ApiResponse<T> {
  data?: T
  message?: string
  errors?: Record<string, string[]>
}

export type FormMode = 'create' | 'edit'
