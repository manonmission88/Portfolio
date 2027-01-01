import { createContext, useContext, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { published } from './catalog';
import Markdown from './Markdown';

export const InitialPost = createContext(null);

function PostBody({ slug }) {
  const initial = useContext(InitialPost);
  const [body, setBody] = useState(initial?.slug === slug ? initial.body : null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (body !== null) return;
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(process.env.PUBLIC_URL + '/posts/' + encodeURIComponent(slug) + '.md', { signal: controller.signal });
        if (!response.ok || response.headers.get('content-type')?.includes('text/html')) {
          throw new Error('Post unavailable');
        }
        const text = await response.text();
        if (!controller.signal.aborted) setBody(text);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }
    load();
    return () => controller.abort();
  }, [slug, body]);
  if (failed) return <p role="alert">This post could not be loaded. Please refresh to try again.</p>;
  if (body === null) return <p role="status">Loading post…</p>;
  return <Markdown markdown={body}/>;
}

export default function PostPage() {
  const { slug } = useParams();
  const post = published.find(item => item.slug === slug);
  const poetry = post?.category === 'Poetry';
  return <div className="article-main">
    <Link to="/blog">← Blog archive</Link>
    {post ? <article>
      <p className="eyebrow">{post.category} · {post.date}</p><h1>{post.title}</h1>
      {post.author && <p className="byline">By {post.author}</p>}
      {!poetry && <p className="article-excerpt">{post.excerpt}</p>}
      {post.externalUrl
        ? <p><a href={post.externalUrl} target="_blank" rel="noreferrer">Read “{post.title}” on Substack ↗</a></p>
        : <div className={poetry ? 'markdown-body poetry' : 'markdown-body'}><PostBody key={slug} slug={slug}/></div>}
      {!!post.tags?.length && <p className="tags">Tags: {post.tags.join(', ')}</p>}
    </article> : <h1>Post not found</h1>}
  </div>;
}
