import { Link, useParams } from 'react-router-dom';
import PostDetail from '../components/PostDetail';
import MarkdownView from '../components/MarkdownView';
import CommentList from '../components/CommentList';
import CommentForm from '../components/CommentForm';
import { comments, posts } from '../data/mockData';

export default function PostPage() {
  let { id } = useParams();
  id = parseInt(id)

  const post = posts.find((p) => p.id === id);
  const postComments = comments.filter((c) => c.post_id === id);

  if (!post) {
    return <p>Post not found.</p>;
  }

  return (
    <>
      <PostDetail post={post}>
        <MarkdownView content={post.content} />
      </PostDetail>
     <CommentList comments={postComments} />
      <CommentForm onSubmit={(data) => console.log('new comment', data)} />
    </>
  );
}
