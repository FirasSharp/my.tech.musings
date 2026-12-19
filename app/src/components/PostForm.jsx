import { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import ContentEditor from './ContentEditor';

// initial: { title, content, category_id, tags: [string] } (omit for a new post)
// categories: [{ id, name }]
// onSubmit receives { title, content, category_id, tags: [string] }
export default function PostForm({ initial = {}, categories = [], onSubmit, onCancel }) {
  const [title, setTitle] = useState(initial.title ?? '');
  const [content, setContent] = useState(initial.content ?? '');
  const [categoryId, setCategoryId] = useState(initial.category_id ?? '');
  const [tags, setTags] = useState((initial.tags ?? []).join(', '));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      title,
      content,
      category_id: categoryId ? Number(categoryId) : null,
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
    });
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="post-title">
        <Form.Label>Title</Form.Label>
        <Form.Control value={title} onChange={(e) => setTitle(e.target.value)} required />
      </Form.Group>

      <Form.Group className="mb-3" controlId="post-category">
        <Form.Label>Category</Form.Label>
        <Form.Select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
          <option value="">No category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3" controlId="post-tags">
        <Form.Label>Tags</Form.Label>
        <Form.Control
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="comma, separated"
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Content (Markdown)</Form.Label>
        <ContentEditor value={content} onChange={setContent} />
      </Form.Group>

      <Button type="submit" className="me-2">
        Save
      </Button>
      {onCancel && (
        <Button variant="outline-secondary" onClick={onCancel}>
          Cancel
        </Button>
      )}
    </Form>
  );
}
