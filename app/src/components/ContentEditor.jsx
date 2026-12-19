import { Form } from 'react-bootstrap';

// Placeholder: a plain textarea that edits Markdown.
// Replace with your Markdown editor; keep the value/onChange contract
// (value is a Markdown string, onChange receives the new string).
export default function ContentEditor({ value, onChange }) {
  return (
    <Form.Control
      as="textarea"
      rows={12}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required
    />
  );
}
