import axios, { AxiosError } from 'axios'
import type { Article, Comment, PaginatedResponse, ApiResponse } from '../types'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
})

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`)
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiResponse<unknown>>) => {
    console.error('[API Error]', error.response?.data || error.message)

    // Show validation errors from Laravel
    if (error.response?.status === 422 && error.response.data?.errors) {
      const errors = Object.values(error.response.data.errors).flat()
      console.error('[Validation Errors]', errors)
    }

    return Promise.reject(error)
  }
)

// Articles API
export const articleApi = {
  getAll: (page = 1, perPage = 10) =>
    api.get<PaginatedResponse<Article>>('/articles', { params: { page, per_page: perPage } }),

  getOne: (id: number) =>
    api.get<Article>(`/articles/${id}`),

  create: (data: { title: string; content: string }) =>
    api.post<ApiResponse<Article>>('/articles', data),

  update: (id: number, data: { title?: string; content?: string }) =>
    api.put<ApiResponse<Article>>(`/articles/${id}`, data),

  delete: (id: number) =>
    api.delete<ApiResponse<void>>(`/articles/${id}`),
}

// Comments API
export const commentApi = {
  create: (articleId: number, data: { author_name: string; content: string }) =>
    api.post<ApiResponse<Comment>>(`/articles/${articleId}/comments`, data),
}

export default api
