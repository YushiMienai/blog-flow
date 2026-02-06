import { Comment } from '../../types'
import { formatDate } from '../../utils/format'

interface CommentItemProps {
  comment: Comment
}

export const CommentItem = ({ comment }: CommentItemProps) => {
  return (
    <div className='commentCard'>
      <div className='commentBody'>
        <div className='commentHeader'>
          <h4 className='commentAuthor'>{comment.author_name}</h4>
          <span className='commentDate'>
            {formatDate(comment.created_at)}
          </span>
        </div>
        <p className='commentContent'>{comment.content}</p>
      </div>
    </div>
  )
}
