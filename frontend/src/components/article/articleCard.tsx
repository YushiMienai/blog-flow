import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Article } from '@types'
import { formatDate } from '@utils'

interface ArticleCardProps {
  article: Article
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/articles/${article.id}`)
  }

  const excerpt = article.content.length > 150
    ? article.content.substring(0, 150) + '...'
    : article.content

  return (
    <div className="card mb4 articleCard" onClick={handleClick}>
      <div className="cardBody">
        <div className="flexBetween mb2 articleHeader">
          <h3 className="articleTitle mb2">{article.title}</h3>
          <span className="textSm textGray articleDate">
            {formatDate(article.created_at)}
          </span>
        </div>

        <p className="mb4 articleExcerpt">{excerpt}</p>

        <div className="flexBetween articleFooter">
          <div className="textSm textGray articleComments">
            {article.comments_count || 0} comments
          </div>
          <button
            className="btn btnPrimary btnSmall"
            onClick={(e) => {
              e.stopPropagation()
              navigate(`/articles/${article.id}/edit`)
            }}
          >
            Edit
          </button>
        </div>
      </div>
    </div>
  )
}
