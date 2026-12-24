import { useSearchParams } from 'react-router-dom';
import Page from '../../shared/Page';
import { categories, searchPosts } from './catalog';
import { PostList } from './PostList';

export default function Archive() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || '';
  const query = params.get('q') || '';
  const years = new Map();
  for (const post of searchPosts(query, category)) {
    const year = post.date.slice(0, 4);
    if (!years.has(year)) years.set(year, []);
    years.get(year).push(post);
  }

  function update(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }

  return <Page title="Blog archive">
    <label className="search-label">Search posts
      <input type="search" value={query} onChange={e => update('q', e.target.value)}/>
    </label>
    <div className="filters" role="group" aria-label="Category">
      {['', ...categories].map(value => <button key={value} aria-pressed={category === value}
        className={category === value ? 'selected' : ''} onClick={() => update('category', value)}>
        {value || 'All'}
      </button>)}
    </div>
    {years.size === 0 && <p>No published posts match this selection.</p>}
    {Array.from(years, ([year, posts], index) =>
      <details className="archive" key={year} open={index === 0 || Boolean(query || category)}>
        <summary>{year} ({posts.length})</summary><PostList posts={posts}/>
      </details>
    )}
  </Page>;
}
