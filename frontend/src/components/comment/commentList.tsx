import { Comment } from '../../types'
import { CommentItem } from './commentItem'

interface CommentListProps {
  comments: Comment[]
}

export const CommentList = ({ comments }: CommentListProps) => {
  if (comments.length === 0) {
    return (
      <div className='commentListEmpty'>
        No comments yet. Be the first to comment!
      </div>
    )
  }

  return (
    <div className='commentList'>
      <h3 className='commentListTitle'>Comments ({comments.length})</h3>
      {comments.map((comment) => (
        <CommentItem key={comment.id} comment={comment} />
      ))}
    </div>
  )
}
