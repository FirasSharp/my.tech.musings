import { Badge, Button, Card } from 'react-bootstrap';

// post: { id, title, content, category, tags: [string], created_at }
export default function PostCard({ post, onSelect }) {
  const excerpt = post.content.slice(0, 150);

  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title>
          <Button variant="link" className="p-0" onClick={() => onSelect?.(post.id)}>
            {post.title}
          </Button>
        </Card.Title>
        <Card.Subtitle className="mb-2 text-muted">
          {post.category_name} · {new Date(post.created_at).toLocaleDateString()}
        </Card.Subtitle>
        <Card.Text>{excerpt}...</Card.Text>
        {post.tags?.map((tag) => (
          <Badge key={tag.id} bg="secondary" className="me-1">
            {tag.tag_name}
          </Badge>
        ))}
      </Card.Body>
    </Card>
  );
}
