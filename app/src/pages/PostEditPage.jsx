import { useNavigate, useParams } from 'react-router-dom';
import PostForm from '../components/PostForm';
import { categories, posts } from '../data/mockData';

export default function PostEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // TODO: fetch the post when editing
  const initial = id ? posts.find((p) => p.id === Number(id)) : undefined;

  const handleSubmit = (data) => {
    // TODO: POST (new) or PUT (edit) to the API
    console.log(id ? 'update' : 'create', data);
    navigate('/');
  };

  return (
    <>
      <h1 className="h3 mb-3">{id ? 'Edit post' : 'New post'}</h1>
      <PostForm
        initial={initial}
        categories={categories}
        onSubmit={handleSubmit}
        onCancel={() => navigate(-1)}
      />
    </>
  );
}
