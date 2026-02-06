import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useArticles } from '@hooks'
import { ArticleCard, Pagination, Spinner } from '@components'

export const HomePage: React.FC = () => {
  const { articles, loading, pagination, fetchArticles } = useArticles()
  const navigate = useNavigate()

  useEffect(() => {
    fetchArticles(pagination.currentPage)
  }, [pagination.currentPage, fetchArticles])

  const handlePageChange = (page: number) => {
    fetchArticles(page)
  }

  return (
    <div className='container p6'>
      <div className='flexBetween mb8' style={{ paddingBottom: '1rem', borderBottom: '1px solid #e5e7eb' }}>
        <h1>Blog Articles</h1>
        <button
          className='btn btnPrimary'
          onClick={() => navigate('/articles/new')}
        >
          New Article
        </button>
      </div>

      {loading && articles.length === 0 ? (
        <Spinner />
      ) : (
        <>
          <div className='grid gridCols1 mb8' style={{ gap: '1.5rem' }}>
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>

          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.lastPage}
            onPageChange={handlePageChange}
          />
        </>
      )}

      {!loading && articles.length === 0 && (
        <div className='textCenter p6'>
          <h3 className='mb4'>No articles yet</h3>
          <p className='mb4 textGray'>Be the first to create an article!</p>
          <button
            className='btn btnPrimary'
            onClick={() => navigate('/articles/new')}
          >
            Create First Article
          </button>
        </div>
      )}
    </div>
  )
}
