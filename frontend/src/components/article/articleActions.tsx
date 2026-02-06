import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../ui/button'
import { ConfirmModal } from '../ui/confirmModal'

interface ArticleActionsProps {
  articleId: number
  onDelete: (id: number) => Promise<void>
  loading?: boolean
}

export const ArticleActions = ({ articleId, onDelete, loading }: ArticleActionsProps) => {
  const [showConfirm, setShowConfirm] = useState(false)
  const navigate = useNavigate()

  const handleDelete = async () => {
    await onDelete(articleId)
    setShowConfirm(false)
    navigate('/')
  }

  return (
    <>
      <div className="actionButtons">
        <Button
          variant="secondary"
          onClick={() => navigate(`/articles/${articleId}/edit`)}
          disabled={loading}
        >
          Edit
        </Button>
        <Button
          variant="danger"
          onClick={() => setShowConfirm(true)}
          disabled={loading}
        >
          Delete
        </Button>
      </div>

      <ConfirmModal
        isOpen={showConfirm}
        title="Delete Article"
        message="Are you sure you want to delete this article? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDelete}
        onCancel={() => setShowConfirm(false)}
        loading={loading}
      />
    </>
  )
}
