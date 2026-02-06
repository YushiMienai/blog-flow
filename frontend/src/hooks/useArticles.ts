import { useState, useCallback } from 'react'
import toast from 'react-hot-toast'
import { articleApi } from '@api'
import type { Article } from '@types'

export const useArticles = () => {
  const [articles, setArticles] = useState<Article[]>([])
  const [currentArticle, setCurrentArticle] = useState<Article | null>(null)
  const [loading, setLoading] = useState(false)
  const [pagination, setPagination] = useState({
    currentPage: 1,
    total: 0,
    perPage: 10,
    lastPage: 1,
  })

  const fetchArticles = useCallback(async (page = 1) => {
    setLoading(true)
    try {
      const response = await articleApi.getAll(page)
      setArticles(response.data.data)
      setPagination({
        currentPage: response.data.current_page,
        total: response.data.total,
        perPage: response.data.per_page,
        lastPage: response.data.last_page,
      })
    } catch (error) {
      toast.error('Failed to load articles')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchArticle = useCallback(async (id: number) => {
    setLoading(true)
    try {
      const response = await articleApi.getOne(id)
      setCurrentArticle(response.data)
    } catch (error) {
      toast.error('Failed to load article')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }, [])

  const createArticle = useCallback(async (data: { title: string; content: string }) => {
    setLoading(true)
    try {
      const response = await articleApi.create(data)
      toast.success(response.data.message || 'Article created successfully')
      return response.data.data
    } catch (error: unknown) {
      const message = error.response?.data?.message || 'Failed to create article'
      toast.error(message)
      throw error
    } finally {
      setLoading(false)
    }
  }, [])

  const updateArticle = useCallback(async (id: number, data: { title?: string; content?: string }) => {
    setLoading(true)
    try {
      const response = await articleApi.update(id, data)
      toast.success(response.data.message || 'Article updated successfully')
      return response.data.data
    } catch (error: unknown) {
      const message = error.response?.data?.message || 'Failed to update article'
      toast.error(message)
      throw error
    } finally {
      setLoading(false)
    }
  }, [])

  const deleteArticle = useCallback(async (id: number) => {
    setLoading(true)
    try {
      await articleApi.delete(id)
      toast.success('Article deleted successfully')
      setArticles(prev => prev.filter(article => article.id !== id))
    } catch (error: unknown) {
      const message = error.response?.data?.message || 'Failed to delete article'
      toast.error(message)
      throw error
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    articles,
    currentArticle,
    loading,
    pagination,
    fetchArticles,
    fetchArticle,
    createArticle,
    updateArticle,
    deleteArticle,
  }
}
