import { Link, generatePath } from 'react-router-dom';
import { postPath } from '../../paths';

export function PostList({ posts }) {
  if (!posts.length) return <p>No posts published yet.</p>;
  return <ul className="post-list">{posts.map(post =>
    <li key={post.slug}>
      {post.externalUrl
        ? <a href={post.externalUrl} target="_blank" rel="noreferrer">{post.title} ↗</a>
        : <Link to={generatePath(postPath, { slug: post.slug })}>{post.title}</Link>}
      <span>{post.date} · {post.category}</span><p>{post.excerpt}</p>
    </li>
  )}</ul>;
}
