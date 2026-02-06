import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useArticles } from '@hooks'
import { ArticleForm, Card, CardBody, CardHeader, Spinner } from '@components'

export const ArticleEditPage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const articleId = parseInt(id || '0')

  const { currentArticle, loading, fetchArticle, updateArticle } = useArticles()

  useEffect(() => {
    if (articleId) {
      fetchArticle(articleId)
    }
  }, [articleId, fetchArticle])

  const handleSubmit = async (data: { title: string; content: string }) => {
    const article = await updateArticle(articleId, data)
    if (article) {
      navigate(`/articles/${article.id}`)
    }
  }

  if (loading && !currentArticle) {
    return <Spinner />
  }

  if (!currentArticle) {
    return (
      <div className='container pageContainer textCenter'>
        <h2 className='pageTitle mb4'>Article not found</h2>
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
      <div className='formWrapper'>
        <Card>
          <CardHeader>
            <h1 className='pageTitle'>Edit Article</h1>
          </CardHeader>
          <CardBody>
            <ArticleForm
              initialData={currentArticle}
              onSubmit={handleSubmit}
              loading={loading}
              mode='edit'
            />
          </CardBody>
        </Card>
      </div>
    </div>
  )
}
