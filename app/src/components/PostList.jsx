import PostCard from './PostCard';

export default function PostList({ posts, onSelect }) {
  if (!posts.length) {
    return <p className="text-muted">No posts yet.</p>;
  }

  return (
    <>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} onSelect={onSelect} />
      ))}
    </>
  );
}
