import { useState, useCallback } from 'react'
import toast from 'react-hot-toast'
import { commentApi } from '@api'

export const useComments = () => {
  const [loading, setLoading] = useState(false)

  const createComment = useCallback(async (
    articleId: number,
    data: { author_name: string; content: string }
  ) => {
    setLoading(true)
    try {
      const response = await commentApi.create(articleId, data)
      toast.success(response.data.message || 'Comment added successfully')
      return response.data.data
    } catch (error: unknown) {
      const message = error.response?.data?.message || 'Failed to add comment'
      toast.error(message)

      // ВАЖНО: Возвращаем ошибку, а не бросаем её
      // Это позволяет форме корректно обработать сценарий
      return Promise.reject(error)
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    loading,
    createComment,
  }
}
