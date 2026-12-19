import { useState } from 'react';
import { Button, Form } from 'react-bootstrap';

export default function CommentForm({ onSubmit }) {
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ author, content });
    setContent('');
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-2" controlId="comment-author">
        <Form.Label>Name</Form.Label>
        <Form.Control
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />
      </Form.Group>
      <Form.Group className="mb-2" controlId="comment-content">
        <Form.Label>Comment</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
      </Form.Group>
      <Button type="submit">Post comment</Button>
    </Form>
  );
}
