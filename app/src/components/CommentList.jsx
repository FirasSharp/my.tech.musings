import { ListGroup } from 'react-bootstrap';

// comments: [{ id, author, content, created_at }]
export default function CommentList({ comments }) {
  return (
    <>
      <h2 className="h5">Comments ({comments.length})</h2>
      <ListGroup className="mb-3">
        {comments.map((comment) => (
          <ListGroup.Item key={comment.id}>
            <strong>{comment.author}</strong>{' '}
            <small className="text-muted">
              {new Date(comment.created_at).toLocaleString()}
            </small>
            <div>{comment.content}</div>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </>
  );
}
