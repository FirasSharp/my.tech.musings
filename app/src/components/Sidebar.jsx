import { useState } from 'react';
import { Badge, Button, Form, InputGroup, ListGroup } from 'react-bootstrap';

export default function Sidebar({
  categories = [],
  tags = [],
  activeCategoryId,
  onSearch,
  onCategorySelect,
  onTagSelect,
}) {
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch?.(query);
  };

  return (
    <aside>
      <Form onSubmit={handleSearch} className="mb-4">
        <InputGroup>
          <Form.Control
            placeholder="Search posts..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button type="submit" variant="outline-secondary">
            Search
          </Button>
        </InputGroup>
      </Form>

      <h2 className="h6">Categories</h2>
      <ListGroup className="mb-4">
        {categories.map((c) => (
          <ListGroup.Item
            key={c.id}
            action
            active={c.id === activeCategoryId}
            onClick={() => onCategorySelect?.(c.id)}
          >
            {c.name}
          </ListGroup.Item>
        ))}
      </ListGroup>

      <h2 className="h6">Tags</h2>
      <div>
        {tags.map((tag) => (
          <Badge
            key={tag.id}
            bg="secondary"
            className="me-1"
            role="button"
            onClick={() => onTagSelect?.(tag.id)}
          >
            {tag.name}
          </Badge>
        ))}
      </div>
    </aside>
  );
}
