// Placeholder data so the pages render. Replace with calls to your API.

export const categories = [
  { id: 1, name: 'Tech' },
  { id: 2, name: 'Life' },
  { id: 3, name: 'Travel' },
];

export const posts = [
  {
    id: 1,
    title: 'First post',
    content: '# Hello\n\nThis is the **first** post. Replace me with data from the API.',
    category_id: 1,
    category: 'Tech',
    tags: ['js', 'web'],
    created_at: '2026-12-01T10:00:00Z',
  },
  {
    id: 2,
    title: 'Second post',
    content: 'Another post with a little more text so the excerpt has something to show.',
    category_id: 2,
    category: 'Life',
    tags: ['notes'],
    created_at: '2026-12-05T18:30:00Z',
  },
  {
    id: 3,
    title: 'Third post',
    content: 'A post about travelling, written for layout purposes only.',
    category_id: 3,
    category: 'Travel',
    tags: ['web', 'css'],
    created_at: '2026-12-10T08:15:00Z',
  },
];

export const comments = [
  { id: 1, post_id: 1, author: 'Alex', content: 'Nice post.', created_at: '2026-12-02T09:00:00Z' },
  { id: 2, post_id: 1, author: 'Sam', content: 'Thanks for sharing.', created_at: '2026-12-02T12:30:00Z' },
];

export const tags = ['js', 'web', 'css', 'notes'];
