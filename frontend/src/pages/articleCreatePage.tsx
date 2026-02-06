import { useNavigate } from 'react-router-dom'
import { useArticles } from '@hooks'
import { ArticleForm, Card, CardBody, CardHeader } from '@components'

export const ArticleCreatePage = () => {
  const navigate = useNavigate()
  const { createArticle, loading } = useArticles()

  const handleSubmit = async (data: { title: string; content: string }) => {
    const article = await createArticle(data)
    if (article) {
      navigate(`/articles/${article.id}`)
    }
  }

  return (
    <div className='container pageContainer'>
      <div className='formWrapper'>
        <Card>
          <CardHeader>
            <h1 className='pageTitle'>Create New Article</h1>
          </CardHeader>
          <CardBody>
            <ArticleForm
              onSubmit={handleSubmit}
              loading={loading}
              mode='create'
            />
          </CardBody>
        </Card>
      </div>
    </div>
  )
}
