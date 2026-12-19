import { Badge } from 'react-bootstrap';

// children = the rendered post body (see MarkdownView)
export default function PostDetail({ post, children }) {
  return (
    <article>
      <h1>{post.title}</h1>
      <p className="text-muted">
        {post.category} · {new Date(post.created_at).toLocaleDateString()}
      </p>
      <div className="mb-3">
        {post.tags?.map((tag) => (
          <Badge key={tag} bg="secondary" className="me-1">
            {tag}
          </Badge>
        ))}
      </div>
      <div className="mb-4">{children}</div>
    </article>
  );
}
