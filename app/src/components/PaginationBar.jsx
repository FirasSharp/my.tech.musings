import { Pagination } from 'react-bootstrap';

export default function PaginationBar({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  return (
    <Pagination>
      <Pagination.Prev disabled={page === 1} onClick={() => onChange(page - 1)} />
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <Pagination.Item key={n} active={n === page} onClick={() => onChange(n)}>
          {n}
        </Pagination.Item>
      ))}
      <Pagination.Next disabled={page === totalPages} onClick={() => onChange(page + 1)} />
    </Pagination>
  );
}
