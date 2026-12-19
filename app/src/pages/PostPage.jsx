import { Link, useParams } from 'react-router-dom';
import PostDetail from '../components/PostDetail';
import MarkdownView from '../components/MarkdownView';
import CommentList from '../components/CommentList';
import CommentForm from '../components/CommentForm';
import { comments, posts } from '../data/mockData';

export default function PostPage() {
  const { id } = useParams();

  const post = posts.find((p) => p.id === Number(id));
  const postComments = comments.filter((c) => c.post_id === Number(id));

  if (!post) {
    return <p>Post not found.</p>;
  }

  return (
    <>
      <Link to={`/panel/edit/${post.id}`} className="float-end">
        Edit
      </Link>
      <PostDetail post={post}>
        <MarkdownView content={post.content} />
      </PostDetail>
      <CommentList comments={postComments} />
      <CommentForm onSubmit={(data) => console.log('new comment', data)} />
    </>
  );
}
