import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useArticles, useComments } from '@hooks'
import { ArticleActions, CommentList, CommentForm, Spinner, Card, CardBody } from '@components'
import { formatDate } from '@utils'

export const ArticleDetailPage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const articleId = parseInt(id || '0')

  const { currentArticle, loading: articleLoading, fetchArticle, deleteArticle } = useArticles()
  const { createComment, loading: commentLoading } = useComments()

  useEffect(() => {
    if (articleId) {
      fetchArticle(articleId)
    }
  }, [articleId, fetchArticle])

  const handleDelete = async (id: number) => {
    await deleteArticle(id)
  }

  const handleCommentSubmit = async (data: { author_name: string; content: string }) => {
    await createComment(articleId, data)
    fetchArticle(articleId)
  }

  if (articleLoading && !currentArticle) {
    return <Spinner />
  }

  if (!currentArticle) {
    return (
      <div className='container pageContainer textCenter'>
        <h2 className='pageTitle mb4'>Article not found</h2>
        <p className='textGray mb6'>The article you're looking for doesn't exist.</p>
        <button
          onClick={() => navigate('/')}
          className='btn btnPrimary'
        >
          Back to Articles
        </button>
      </div>
    )
  }

  return (
    <div className='container pageContainer'>
      <article className='articleDetail'>
        <div className='mb8'>
          <div className='articleHeader'>
            <div>
              <h1 className='articleDetailTitle'>{currentArticle.title}</h1>
              <p className='articleDate'>
                Published on {formatDate(currentArticle.created_at)}
              </p>
            </div>
            <ArticleActions
              articleId={articleId}
              onDelete={handleDelete}
              loading={articleLoading}
            />
          </div>

          <Card>
            <CardBody>
              <div className='articleContent'>
                <p className='articleText'>
                  {currentArticle.content}
                </p>
              </div>
            </CardBody>
          </Card>
        </div>

        <div className='commentsSection'>
          {currentArticle.comments && (
            <CommentList comments={currentArticle.comments} />
          )}

          <Card>
            <CardBody>
              <CommentForm
                onSubmit={handleCommentSubmit}
                loading={commentLoading}
              />
            </CardBody>
          </Card>
        </div>
      </article>
    </div>
  )
}
